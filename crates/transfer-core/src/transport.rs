use sha2::{Digest, Sha256};
use std::{net::SocketAddr, pin::Pin, sync::{Arc, atomic::{AtomicU64, Ordering}}, task::{Context, Poll}, time::{Duration, Instant}};
use tokio::{io::{AsyncRead, AsyncWrite, ReadBuf}, net::TcpListener, sync::Semaphore};
use tokio_util::sync::CancellationToken;

// Bound connections that have stopped making progress without imposing an
// absolute lifetime on multi-gigabyte transfers.
const CONNECTION_IDLE_LIMIT: Duration = Duration::from_secs(120);

struct ActivityIo<T> {
    inner: T,
    started: Instant,
    last_io_ms: Arc<AtomicU64>,
}

impl<T: AsyncRead + Unpin> AsyncRead for ActivityIo<T> {
    fn poll_read(mut self: Pin<&mut Self>, cx: &mut Context<'_>, buf: &mut ReadBuf<'_>) -> Poll<std::io::Result<()>> {
        let before = buf.filled().len();
        let result = Pin::new(&mut self.inner).poll_read(cx, buf);
        if matches!(&result, Poll::Ready(Ok(()))) && buf.filled().len() > before {
            self.last_io_ms.store(self.started.elapsed().as_millis() as u64, Ordering::Relaxed);
        }
        result
    }
}

impl<T: AsyncWrite + Unpin> AsyncWrite for ActivityIo<T> {
    fn poll_write(mut self: Pin<&mut Self>, cx: &mut Context<'_>, buf: &[u8]) -> Poll<std::io::Result<usize>> {
        let result = Pin::new(&mut self.inner).poll_write(cx, buf);
        if let Poll::Ready(Ok(n)) = &result {
            if *n > 0 { self.last_io_ms.store(self.started.elapsed().as_millis() as u64, Ordering::Relaxed); }
        }
        result
    }
    fn poll_flush(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<std::io::Result<()>> {
        Pin::new(&mut self.inner).poll_flush(cx)
    }
    fn poll_shutdown(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<std::io::Result<()>> {
        Pin::new(&mut self.inner).poll_shutdown(cx)
    }
}
pub async fn prepare(
    address: SocketAddr,
) -> anyhow::Result<(TcpListener, tokio_rustls::TlsAcceptor, Vec<u8>, String)> {
    let cert = rcgen::generate_simple_self_signed(vec![address.ip().to_string()])?;
    let der = cert.cert.der().to_vec();
    let fingerprint = hex::encode(Sha256::digest(&der));
    // Ring remains an explicit interoperable TLS provider for this LAN client.
    // Its deprecation concerns post-quantum support, not TLS correctness.
    #[allow(deprecated)]
    let tls = rustls::ServerConfig::builder_with_provider(Arc::new(
        rustls::crypto::ring::default_provider(),
    ))
    .with_safe_default_protocol_versions()?
    .with_no_client_auth()
    .with_single_cert(
        vec![cert.cert.der().clone()],
        rustls::pki_types::PrivatePkcs8KeyDer::from(cert.key_pair.serialize_der()).into(),
    )?;
    Ok((
        TcpListener::bind(address).await?,
        tokio_rustls::TlsAcceptor::from(Arc::new(tls)),
        der,
        fingerprint,
    ))
}
pub fn serve(
    listener: TcpListener,
    acceptor: tokio_rustls::TlsAcceptor,
    router: axum::Router,
    cancel: CancellationToken,
) -> tokio::task::JoinHandle<()> {
    tokio::spawn(async move {
        let connections = Arc::new(Semaphore::new(32));
        let mut tasks = tokio::task::JoinSet::new();
        loop {
            tokio::select! {
                _=cancel.cancelled()=>break,
                Some(_)=tasks.join_next(),if !tasks.is_empty()=>{},
                accepted=listener.accept()=>{
                    let Ok((socket,_))=accepted else{break};let Ok(permit)=connections.clone().try_acquire_owned()else{continue};
                    let acceptor=acceptor.clone();let router=router.clone();let cancel=cancel.clone();
                    tasks.spawn(async move{
                        let _permit=permit;let Ok(Ok(tls))=tokio::time::timeout(Duration::from_secs(10),acceptor.accept(socket)).await else{return};
                        let started = Instant::now();
                        let last_io_ms = Arc::new(AtomicU64::new(0));
                        let io=hyper_util::rt::TokioIo::new(ActivityIo { inner: tls, started, last_io_ms: last_io_ms.clone() });let mut builder=hyper_util::server::conn::auto::Builder::new(hyper_util::rt::TokioExecutor::new());
                    // Native uploads use consecutive bounded PUTs. Reusing the TLS
                    // connection avoids a handshake for every 4 MiB chunk.
                    builder.http1().timer(hyper_util::rt::TokioTimer::new()).header_read_timeout(Duration::from_secs(10)).max_headers(48).max_buf_size(32*1024).keep_alive(true);
                    builder.http2().max_concurrent_streams(16).max_header_list_size(16*1024);
                        let service=hyper_util::service::TowerToHyperService::new(router);
                        let connection = builder.serve_connection(io, service);
                        tokio::pin!(connection);
                        loop {
                            tokio::select! {
                                _ = cancel.cancelled() => break,
                                _ = &mut connection => break,
                                _ = tokio::time::sleep(Duration::from_secs(15)) => {
                                    let idle_ms = started.elapsed().as_millis() as u64 - last_io_ms.load(Ordering::Relaxed);
                                    if idle_ms >= CONNECTION_IDLE_LIMIT.as_millis() as u64 { break; }
                                }
                            }
                        }
                    });
                }
            }
        }
        cancel.cancel();
        tasks.abort_all();
        while tasks.join_next().await.is_some() {}
    })
}
