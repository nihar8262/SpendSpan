use crate::discovery::{Discovery, NearbyDevice};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::{
    collections::HashMap,
    net::IpAddr,
    sync::{
        atomic::{AtomicBool, AtomicU8, Ordering},
        Arc,
    },
    time::Duration,
};
use tokio::sync::Mutex;

pub struct Peers(pub Mutex<HashMap<String, Peer>>);
type Progress<'a> = Option<&'a (dyn Fn(&str, u64, u64) + Send + Sync)>;

pub async fn disconnect(peers: &Peers, id: &str) {
    let peer = peers.0.lock().await.remove(id);
    if let Some(peer) = peer {
        peer.control.store(2, Ordering::Release);
        if let Some(cookie) = peer.session_cookie {
            // Best effort: the peer may already be offline. The local session is
            // revoked independently, and the remote health check catches that.
            let _ = peer.client
                .delete(format!("{}/api/session", peer.address))
                .header(reqwest::header::COOKIE, cookie)
                .header(reqwest::header::ORIGIN, &peer.address)
                .send().await;
        }
    }
}

pub async fn disconnect_all(peers: &Peers) {
    let ids: Vec<String> = peers.0.lock().await.keys().cloned().collect();
    for id in ids { disconnect(peers, &id).await; }
}

#[derive(Clone)]
pub struct Peer {
    client: reqwest::Client,
    transfer_client: reqwest::Client,
    address: String,
    request: Option<Claim>,
    session_cookie: Option<String>,
    control: Arc<AtomicU8>,
    busy: Arc<AtomicBool>,
}

struct ActiveTransfer(Arc<AtomicBool>);
impl ActiveTransfer {
    fn start(peer: &Peer) -> Result<Self, String> {
        peer.busy
            .compare_exchange(false, true, Ordering::AcqRel, Ordering::Relaxed)
            .map_err(|_| "A transfer is already active with this laptop".to_owned())?;
        peer.control.store(0, Ordering::Release);
        Ok(Self(peer.busy.clone()))
    }
}
impl Drop for ActiveTransfer {
    fn drop(&mut self) {
        self.0.store(false, Ordering::Release);
    }
}
pub async fn control(peers: &Peers, id: &str, action: &str) -> Result<(), String> {
    let peer = peers
        .0
        .lock()
        .await
        .get(id)
        .cloned()
        .ok_or("Laptop not connected")?;
    if !peer.busy.load(Ordering::Acquire) {
        return Err("No active transfer to control".into());
    }
    let state = match action {
        "resume" => 0,
        "pause" => 1,
        "cancel" => 2,
        _ => return Err("Unknown transfer action".into()),
    };
    peer.control.store(state, Ordering::Release);
    Ok(())
}
async fn wait_control(peer: &Peer) -> Result<(), String> {
    loop {
        match peer.control.load(Ordering::Acquire) {
            0 => return Ok(()),
            1 => tokio::time::sleep(Duration::from_millis(150)).await,
            _ => return Err("Transfer cancelled".into()),
        }
    }
}
async fn active_peer_transfer(peers: &Peers, id: &str) -> Result<ActiveTransfer, String> {
    let peer = peers
        .0
        .lock()
        .await
        .get(id)
        .cloned()
        .ok_or("Connect to a nearby laptop first")?;
    ActiveTransfer::start(&peer)
}
async fn wait_upload_control(peer: &Peer, cookie: &str, endpoint: &str) -> Result<(), String> {
    if let Err(error) = wait_control(peer).await {
        let _ = peer
            .transfer_client
            .delete(endpoint)
            .header(reqwest::header::COOKIE, cookie)
            .header(reqwest::header::ORIGIN, &peer.address)
            .send()
            .await;
        return Err(error);
    }
    Ok(())
}

#[derive(Clone)]
struct Claim {
    id: String,
    secret: String,
}

#[derive(Serialize)]
pub struct Prepared {
    pub id: String,
    pub name: String,
    pub code: String,
}

#[derive(Deserialize)]
struct Created {
    id: String,
    claim: String,
}

#[derive(Deserialize, Serialize)]
pub struct ResultState {
    pub status: String,
    pub url: Option<String>,
}
#[derive(Clone, Deserialize, Serialize)]
pub struct RemoteFile {
    pub id: String,
    pub name: String,
    pub size: u64,
}
#[derive(Deserialize)]
struct RemoteUpload {
    id: String,
    offset: u64,
    decision: String,
}

async fn transfer_response(
    response: reqwest::Response,
    action: &str,
) -> Result<reqwest::Response, String> {
    if response.status().is_success() {
        return Ok(response);
    }
    let status = response.status();
    let mut response = response;
    let mut detail = Vec::new();
    while let Some(chunk) = response.chunk().await.map_err(|error| error.to_string())? {
        if detail.len() + chunk.len() > 512 {
            break;
        }
        detail.extend_from_slice(&chunk);
    }
    let detail = String::from_utf8_lossy(&detail);
    let detail = detail.trim();
    if detail.is_empty() {
        Err(format!("{action} failed ({status})"))
    } else {
        Err(format!("{action} failed ({status}): {detail}"))
    }
}

fn checked_address(device: &NearbyDevice) -> Result<String, String> {
    let url = reqwest::Url::parse(&device.address).map_err(|_| "Invalid discovered address")?;
    let ip: IpAddr = url
        .host_str()
        .ok_or("Missing discovered host")?
        .parse()
        .map_err(|_| "Discovered host is not an IP address")?;
    if !matches!(ip, IpAddr::V4(v4) if v4.is_private() || v4.is_loopback())
        || url.scheme() != "https"
        || url.port().is_none()
        || url.path() != "/"
        || url.query().is_some()
        || url.fragment().is_some()
    {
        return Err("Discovered address is not a private HTTPS listener".into());
    }
    Ok(format!("https://{}:{}", ip, url.port().unwrap()))
}

pub async fn prepare(discovery: &Discovery, peers: &Peers, id: &str) -> Result<Prepared, String> {
    let device = discovery
        .nearby()?
        .into_iter()
        .find(|device| device.id == id)
        .ok_or("Device is no longer nearby")?;
    let address = checked_address(&device)?;
    // The first call retrieves public certificate bytes only. No secret or approval
    // request crosses this untrusted TLS connection. A human must compare the
    // short code with the recipient before an access request can be sent.
    let bootstrap = reqwest::Client::builder()
        .no_proxy()
        .danger_accept_invalid_certs(true)
        .redirect(reqwest::redirect::Policy::none())
        .timeout(Duration::from_secs(5))
        .build()
        .map_err(|error| error.to_string())?;
    let mut response = bootstrap
        .get(format!("{address}/api/certificate"))
        .send()
        .await
        .map_err(|error| error.to_string())?
        .error_for_status()
        .map_err(|error| error.to_string())?;
    let mut der = Vec::new();
    while let Some(chunk) = response.chunk().await.map_err(|error| error.to_string())? {
        if der.len() + chunk.len() > 16 * 1024 {
            return Err("Certificate response too large".into());
        }
        der.extend_from_slice(&chunk);
    }
    let fingerprint = hex::encode(Sha256::digest(&der));
    if fingerprint != device.fingerprint.to_ascii_lowercase() {
        return Err("Discovery fingerprint differs from the server certificate".into());
    }
    let cert = reqwest::Certificate::from_der(&der).map_err(|error| error.to_string())?;
    let client = reqwest::Client::builder()
        .no_proxy()
        .tls_built_in_root_certs(false)
        .add_root_certificate(cert.clone())
        .redirect(reqwest::redirect::Policy::none())
        .timeout(Duration::from_secs(8))
        .build()
        .map_err(|error| error.to_string())?;
    let transfer_client = reqwest::Client::builder()
        .no_proxy()
        .tls_built_in_root_certs(false)
        .add_root_certificate(cert)
        .redirect(reqwest::redirect::Policy::none())
        .connect_timeout(Duration::from_secs(5))
        .build()
        .map_err(|error| error.to_string())?;
    peers.0.lock().await.insert(
        id.to_owned(),
        Peer {
            client,
            transfer_client,
            address,
            request: None,
            session_cookie: None,
            control: Arc::new(AtomicU8::new(0)),
            busy: Arc::new(AtomicBool::new(false)),
        },
    );
    Ok(Prepared {
        id: id.to_owned(),
        name: device.name,
        code: fingerprint[..16].to_ascii_uppercase(),
    })
}

pub async fn connect_reverse(
    peers: &Peers,
    invitation: &lanshare_core::ReverseInvitation,
    name: String,
    local_name: String,
) -> Result<Prepared, String> {
    let id = uuid::Uuid::new_v4().to_string();
    let device = NearbyDevice {
        id: id.clone(),
        name: name.clone(),
        address: invitation.address.clone(),
        fingerprint: invitation.fingerprint.clone(),
    };
    let address = checked_address(&device)?;
    let bootstrap = reqwest::Client::builder()
        .no_proxy()
        .danger_accept_invalid_certs(true)
        .redirect(reqwest::redirect::Policy::none())
        .timeout(Duration::from_secs(5))
        .build()
        .map_err(|error| error.to_string())?;
    let mut response = bootstrap
        .get(format!("{address}/api/certificate"))
        .send()
        .await
        .map_err(|error| error.to_string())?
        .error_for_status()
        .map_err(|error| error.to_string())?;
    let mut der = Vec::new();
    while let Some(chunk) = response.chunk().await.map_err(|error| error.to_string())? {
        if der.len() + chunk.len() > 16 * 1024 {
            return Err("Return certificate response too large".into());
        }
        der.extend_from_slice(&chunk);
    }
    if hex::encode(Sha256::digest(&der)) != invitation.fingerprint.to_ascii_lowercase() {
        return Err("Return certificate fingerprint does not match the approved request".into());
    }
    let certificate = reqwest::Certificate::from_der(&der).map_err(|error| error.to_string())?;
    let client = reqwest::Client::builder()
        .no_proxy()
        .tls_built_in_root_certs(false)
        .add_root_certificate(certificate.clone())
        .redirect(reqwest::redirect::Policy::none())
        .timeout(Duration::from_secs(8))
        .build()
        .map_err(|error| error.to_string())?;
    let transfer_client = reqwest::Client::builder()
        .no_proxy()
        .tls_built_in_root_certs(false)
        .add_root_certificate(certificate)
        .redirect(reqwest::redirect::Policy::none())
        .connect_timeout(Duration::from_secs(5))
        .build()
        .map_err(|error| error.to_string())?;
    let response = client
        .post(format!("{address}/api/pair"))
        .header(reqwest::header::ORIGIN, &address)
        .json(&serde_json::json!({"secret":invitation.secret,"name":local_name}))
        .send()
        .await
        .map_err(|error| error.to_string())?
        .error_for_status()
        .map_err(|error| error.to_string())?;
    let cookie = response
        .headers()
        .get(reqwest::header::SET_COOKIE)
        .and_then(|value| value.to_str().ok())
        .and_then(|value| value.split(';').next())
        .and_then(|value| value.strip_prefix("__Host-lanshare="))
        .ok_or("Return pairing did not provide a session cookie")?;
    uuid::Uuid::parse_str(cookie).map_err(|_| "Invalid return session cookie")?;
    peers.0.lock().await.insert(
        id.clone(),
        Peer {
            client,
            transfer_client,
            address,
            request: None,
            session_cookie: Some(format!("__Host-lanshare={cookie}")),
            control: Arc::new(AtomicU8::new(0)),
            busy: Arc::new(AtomicBool::new(false)),
        },
    );
    Ok(Prepared {
        id,
        name,
        code: invitation.fingerprint[..16].to_ascii_uppercase(),
    })
}

pub async fn request(
    peers: &Peers,
    id: &str,
    name: &str,
    reverse: Option<lanshare_core::ReverseInvitation>,
) -> Result<(), String> {
    let peer = peers.0.lock().await.get(id).cloned().ok_or("Verify the nearby device first")?;
    if peer.request.is_some() || peer.session_cookie.is_some() {
        return Err("Request already sent".into());
    }
    let name: String = name
        .chars()
        .filter(|ch| !ch.is_control())
        .take(64)
        .collect();
    let response = peer
        .client
        .post(format!("{}/api/access-requests", peer.address))
        .header("x-sendspan-desktop", "1")
        .json(&serde_json::json!({"name":name,"reverse":reverse}))
        .send()
        .await
        .map_err(|error| error.to_string())?
        .error_for_status()
        .map_err(|error| error.to_string())?;
    let created: Created = response.json().await.map_err(|error| error.to_string())?;
    let mut guard = peers.0.lock().await;
    let current = guard.get_mut(id).ok_or("Nearby connection was cancelled")?;
    if current.address != peer.address || current.request.is_some() || current.session_cookie.is_some() {
        return Err("Nearby connection changed; retry from the device list".into());
    }
    current.request = Some(Claim {
        id: created.id,
        secret: created.claim,
    });
    Ok(())
}

pub async fn poll(peers: &Peers, id: &str) -> Result<ResultState, String> {
    let peer = peers.0.lock().await.get(id).cloned().ok_or("Verify the nearby device first")?;
    let claim = peer.request.as_ref().ok_or("Request access first")?;
    let response = peer
        .client
        .get(format!("{}/api/access-requests/{}", peer.address, claim.id))
        .header("x-sendspan-desktop", "1")
        .header("x-access-claim", &claim.secret)
        .send()
        .await
        .map_err(|error| error.to_string())?;
    if response.status() == reqwest::StatusCode::NOT_FOUND {
        if let Some(current) = peers.0.lock().await.get_mut(id) {
            if current.request.as_ref().is_some_and(|request| request.id == claim.id) {
                current.request = None;
            }
        }
        return Err("Access request expired. Request access again.".into());
    }
    let response = response.error_for_status().map_err(|error| error.to_string())?;
    let mut state: ResultState = response.json().await.map_err(|error| error.to_string())?;
    if state.status == "denied" {
        if let Some(current) = peers.0.lock().await.get_mut(id) {
            if current.request.as_ref().is_some_and(|request| request.id == claim.id) {
                current.request = None;
            }
        }
        return Ok(state);
    }
    if state.status == "approved" {
        let url = state
            .url
            .as_ref()
            .ok_or("Approved request has no pairing URL")?;
        let parsed = reqwest::Url::parse(url).map_err(|_| "Invalid pairing URL")?;
        let fragment = parsed
            .fragment()
            .and_then(|value| value.strip_prefix("pair="))
            .ok_or("Missing pairing token")?;
        uuid::Uuid::parse_str(fragment).map_err(|_| "Invalid pairing token")?;
        if format!(
            "{}://{}:{}",
            parsed.scheme(),
            parsed.host_str().unwrap_or(""),
            parsed.port().unwrap_or(0)
        ) != peer.address
        {
            return Err("Pairing URL points to another server".into());
        }
        // Exchange the approved one-time secret over the pinned TLS client.
        // The session cookie remains in Rust and never enters the WebView.
        let response = peer
            .client
            .post(format!("{}/api/pair", peer.address))
            .header(reqwest::header::ORIGIN, &peer.address)
            .json(&serde_json::json!({"secret": fragment}))
            .send()
            .await
            .map_err(|error| error.to_string())?
            .error_for_status()
            .map_err(|error| error.to_string())?;
        let cookie = response
            .headers()
            .get(reqwest::header::SET_COOKIE)
            .and_then(|value| value.to_str().ok())
            .and_then(|value| value.split(';').next())
            .and_then(|value| value.strip_prefix("__Host-lanshare="))
            .ok_or("Pairing did not return a session cookie")?;
        uuid::Uuid::parse_str(cookie).map_err(|_| "Invalid session cookie")?;
        let mut guard = peers.0.lock().await;
        let current = guard.get_mut(id).ok_or("Nearby connection was cancelled")?;
        if current.address != peer.address || !current.request.as_ref().is_some_and(|request| request.id == claim.id) {
            return Err("Nearby connection changed; retry from the device list".into());
        }
        current.session_cookie = Some(format!("__Host-lanshare={cookie}"));
        current.request = None;
        state.status = "connected".into();
        state.url = None;
    }
    Ok(state)
}

async fn fetch_list(peer: &Peer, cookie: &str) -> Result<Vec<RemoteFile>, String> {
    let mut response = peer
        .client
        .get(format!("{}/api/files", peer.address))
        .header(reqwest::header::COOKIE, cookie)
        .send()
        .await
        .map_err(|error| error.to_string())?
        .error_for_status()
        .map_err(|error| error.to_string())?;
    let mut body = Vec::new();
    while let Some(chunk) = response.chunk().await.map_err(|error| error.to_string())? {
        if body.len() + chunk.len() > 4 * 1024 * 1024 {
            return Err("Remote file list is too large".into());
        }
        body.extend_from_slice(&chunk);
    }
    serde_json::from_slice(&body).map_err(|error| error.to_string())
}
pub async fn list(peers: &Peers, id: &str) -> Result<Vec<RemoteFile>, String> {
    let guard = peers.0.lock().await;
    let peer = guard
        .get(id)
        .cloned()
        .ok_or("Connect to a nearby laptop first")?;
    drop(guard);
    let cookie = peer
        .session_cookie
        .as_ref()
        .ok_or("Approve the connection first")?;
    match fetch_list(&peer, cookie).await {
        Err(error) if error.contains("401 Unauthorized") => {
            let mut guard = peers.0.lock().await;
            if guard.get(id).and_then(|current| current.session_cookie.as_ref()) == Some(cookie) {
                guard.remove(id);
            }
            Err("Connection revoked or expired on the other laptop".into())
        }
        result => result,
    }
}
pub async fn download(
    peers: &Peers,
    id: &str,
    file_id: &str,
    receive: &str,
    progress: Progress<'_>,
) -> Result<String, String> {
    uuid::Uuid::parse_str(file_id).map_err(|_| "Invalid remote file ID")?;
    let guard = peers.0.lock().await;
    let peer = guard
        .get(id)
        .cloned()
        .ok_or("Connect to a nearby laptop first")?;
    drop(guard);
    let _active = ActiveTransfer::start(&peer)?;
    let cookie = peer
        .session_cookie
        .as_ref()
        .ok_or("Approve the connection first")?;
    let listing = fetch_list(&peer, cookie).await?;
    let item = listing
        .into_iter()
        .find(|item| item.id == file_id)
        .ok_or("File is no longer shared")?;
    if item.name.len() > 1024
        || item.name.split('/').count() > 32
        || !item.name.split('/').all(lanshare_core::safe_name)
    {
        return Err("Invalid remote filename".into());
    }
    let destination_dir = std::path::PathBuf::from(receive);
    std::fs::create_dir_all(&destination_dir).map_err(|error| error.to_string())?;
    let destination = destination_dir.join(item.name.replace('/', std::path::MAIN_SEPARATOR_STR));
    let parent = destination.parent().ok_or("Invalid remote filename")?;
    std::fs::create_dir_all(parent).map_err(|error| error.to_string())?;
    let root = std::fs::canonicalize(&destination_dir).map_err(|error| error.to_string())?;
    let checked_parent = std::fs::canonicalize(parent).map_err(|error| error.to_string())?;
    if !checked_parent.starts_with(root) {
        return Err("Unsafe download destination".into());
    }
    let mut response = peer
        .transfer_client
        .get(format!("{}/api/files/{}", peer.address, file_id))
        .header(reqwest::header::COOKIE, cookie)
        .send()
        .await
        .map_err(|error| error.to_string())?
        .error_for_status()
        .map_err(|error| error.to_string())?;
    if response.content_length() != Some(item.size) {
        return Err("Remote file size changed; refresh and retry".into());
    }
    let temp =
        tempfile::NamedTempFile::new_in(&destination_dir).map_err(|error| error.to_string())?;
    let mut output = tokio::fs::File::from_std(temp.reopen().map_err(|error| error.to_string())?);
    use tokio::io::AsyncWriteExt;
    let mut received = 0u64;
    loop {
        wait_control(&peer).await?;
        let Some(chunk) = response.chunk().await.map_err(|error| error.to_string())? else {
            break;
        };
        received = received
            .checked_add(chunk.len() as u64)
            .ok_or("File too large")?;
        if received > item.size {
            return Err("Remote file exceeded its declared size".into());
        }
        output
            .write_all(&chunk)
            .await
            .map_err(|error| error.to_string())?;
        if let Some(report) = progress {
            report(&item.name, received, item.size);
        }
    }
    if received != item.size {
        return Err("Download ended before the file was complete".into());
    }
    output.sync_all().await.map_err(|error| error.to_string())?;
    drop(output);
    temp.persist_noclobber(&destination).map_err(|error| {
        format!(
            "Cannot save {}: {} (check whether it already exists)",
            item.name, error.error
        )
    })?;
    Ok(destination.to_string_lossy().into_owned())
}
pub async fn send_file(
    peers: &Peers,
    id: &str,
    path: &str,
    progress: Progress<'_>,
) -> Result<String, String> {
    let _active = active_peer_transfer(peers, id).await?;
    let source = std::path::Path::new(path);
    let name = source
        .file_name()
        .and_then(|value| value.to_str())
        .ok_or("Invalid filename")?;
    send_named_file(peers, id, path, name, None, progress).await
}

pub async fn send_folder(
    peers: &Peers,
    id: &str,
    path: &str,
    progress: Progress<'_>,
) -> Result<usize, String> {
    let _active = active_peer_transfer(peers, id).await?;
    let entries = lanshare_core::collect_send_paths(std::path::Path::new(path))
        .map_err(|error| error.to_string())?;
    if entries.is_empty() {
        return Err("The selected folder is empty".into());
    }
    let count = entries.len();
    for (name, source) in entries {
        send_named_file(
            peers,
            id,
            source.to_str().ok_or("Invalid file path")?,
            &name,
            None,
            progress,
        )
        .await
        .map_err(|error| format!("{name}: {error}"))?;
    }
    Ok(count)
}

pub async fn send_batch(
    peers: &Peers,
    id: &str,
    paths: &[String],
    progress: Progress<'_>,
) -> Result<usize, String> {
    if !(2..=64).contains(&paths.len()) {
        return Err("Choose 2–64 files for a batch".into());
    }
    let _active = active_peer_transfer(peers, id).await?;
    let peer = peers
        .0
        .lock()
        .await
        .get(id)
        .cloned()
        .ok_or("Connect to a nearby laptop first")?;
    let cookie = peer
        .session_cookie
        .as_ref()
        .ok_or("Approve the connection first")?;
    let batch_id = uuid::Uuid::new_v4().to_string();
    let mut prepared: Vec<(String, String, RemoteUpload)> = Vec::with_capacity(paths.len());
    let mut names = std::collections::HashSet::new();
    for path in paths {
        let source = std::path::Path::new(path);
        let name = source
            .file_name()
            .and_then(|value| value.to_str())
            .ok_or("Invalid filename")?;
        if !lanshare_core::safe_name(name) || !names.insert(name.to_lowercase()) {
            return Err("Invalid or duplicate filename in batch".into());
        }
        let metadata = std::fs::symlink_metadata(source).map_err(|error| error.to_string())?;
        if !metadata.is_file() || metadata.file_type().is_symlink() {
            return Err("Select regular files only".into());
        }
        #[cfg(windows)]
        if std::os::windows::fs::MetadataExt::file_attributes(&metadata) & 0x400 != 0 {
            return Err("Reparse-point files are not supported".into());
        }
    }
    for (index, path) in paths.iter().enumerate() {
        wait_control(&peer).await?;
        let source = std::path::Path::new(path);
        let name = source
            .file_name()
            .and_then(|value| value.to_str())
            .ok_or("Invalid filename")?;
        if !lanshare_core::safe_name(name) {
            return Err("Unsupported filename".into());
        }
        let metadata = std::fs::symlink_metadata(source).map_err(|error| error.to_string())?;
        if !metadata.is_file() || metadata.file_type().is_symlink() {
            return Err("Select regular files only".into());
        }
        #[cfg(windows)]
        if std::os::windows::fs::MetadataExt::file_attributes(&metadata) & 0x400 != 0 {
            return Err("Reparse-point files are not supported".into());
        }
        let response = peer.transfer_client.post(format!("{}/api/uploads", peer.address))
            .header(reqwest::header::COOKIE, cookie)
            .header(reqwest::header::ORIGIN, &peer.address)
            .json(&serde_json::json!({"name":name,"size":metadata.len(),"batch_id":batch_id,"batch_count":paths.len(),"batch_index":index}))
            .send().await;
        let offer: Result<RemoteUpload, String> = async {
            let response = response.map_err(|error| format!("Could not offer {name}: {error}"))?;
            transfer_response(response, "Offering transfer batch")
                .await?
                .json()
                .await
                .map_err(|error| error.to_string())
        }
        .await;
        let offer = match offer {
            Ok(offer) => offer,
            Err(error) => {
                for (_, _, offered) in &prepared {
                    let _ = peer
                        .transfer_client
                        .delete(format!("{}/api/uploads/{}", peer.address, offered.id))
                        .header(reqwest::header::COOKIE, cookie)
                        .header(reqwest::header::ORIGIN, &peer.address)
                        .send()
                        .await;
                }
                return Err(error);
            }
        };
        prepared.push((path.clone(), name.to_owned(), offer));
    }
    let count = prepared.len();
    for index in 0..count {
        let (path, name, offer) = prepared.remove(0);
        let offer_id = offer.id.clone();
        if let Err(error) = send_named_file(peers, id, &path, &name, Some(offer), progress).await {
            for pending in
                std::iter::once(offer_id).chain(prepared.iter().map(|(_, _, item)| item.id.clone()))
            {
                let _ = peer
                    .transfer_client
                    .delete(format!("{}/api/uploads/{pending}", peer.address))
                    .header(reqwest::header::COOKIE, cookie)
                    .header(reqwest::header::ORIGIN, &peer.address)
                    .send()
                    .await;
            }
            return Err(format!("File {} of {count} ({name}): {error}", index + 1));
        }
    }
    Ok(count)
}

async fn send_named_file(
    peers: &Peers,
    id: &str,
    path: &str,
    upload_name: &str,
    prepared: Option<RemoteUpload>,
    progress: Progress<'_>,
) -> Result<String, String> {
    use tokio::io::{AsyncReadExt, AsyncSeekExt};
    let guard = peers.0.lock().await;
    let peer = guard
        .get(id)
        .cloned()
        .ok_or("Connect to a nearby laptop first")?;
    drop(guard);
    let cookie = peer
        .session_cookie
        .as_ref()
        .ok_or("Approve the connection first")?;
    let source = std::path::PathBuf::from(path);
    let name = source
        .file_name()
        .and_then(|value| value.to_str())
        .ok_or("Invalid filename")?;
    if !lanshare_core::safe_name(name)
        || upload_name.len() > 1024
        || upload_name.split('/').count() > 32
        || !upload_name.split('/').all(lanshare_core::safe_name)
    {
        return Err("Unsupported filename".into());
    }
    let metadata = std::fs::symlink_metadata(&source).map_err(|error| error.to_string())?;
    if !metadata.is_file() || metadata.file_type().is_symlink() {
        return Err("Select a regular file".into());
    }
    #[cfg(windows)]
    if std::os::windows::fs::MetadataExt::file_attributes(&metadata) & 0x400 != 0 {
        return Err("Reparse-point files are not supported".into());
    }
    let mut options = std::fs::OpenOptions::new();
    options.read(true);
    #[cfg(windows)]
    {
        use std::os::windows::fs::OpenOptionsExt;
        options.share_mode(1).custom_flags(0x00200000);
    }
    let opened = options.open(&source).map_err(|error| error.to_string())?;
    let opened_metadata = opened.metadata().map_err(|error| error.to_string())?;
    if !opened_metadata.is_file() {
        return Err("Select a regular file".into());
    }
    #[cfg(windows)]
    if std::os::windows::fs::MetadataExt::file_attributes(&opened_metadata) & 0x400 != 0 {
        return Err("Reparse-point files are not supported".into());
    }
    let size = opened_metadata.len();
    if let Some(report) = progress {
        report(upload_name, 0, size);
    }
    let mut input = tokio::fs::File::from_std(opened);
    wait_control(&peer).await?;
    let mut created: RemoteUpload = if let Some(prepared) = prepared {
        prepared
    } else {
        let response = peer
            .transfer_client
            .post(format!("{}/api/uploads", peer.address))
            .header(reqwest::header::COOKIE, cookie)
            .header(reqwest::header::ORIGIN, &peer.address)
            .json(&serde_json::json!({"name":upload_name,"size":size}))
            .send()
            .await
            .map_err(|error| format!("Could not start upload to {}: {error}", peer.address))?;
        transfer_response(response, "Starting upload")
            .await?
            .json()
            .await
            .map_err(|error| error.to_string())?
    };
    uuid::Uuid::parse_str(&created.id).map_err(|_| "Invalid upload ID")?;
    let endpoint = format!("{}/api/uploads/{}", peer.address, created.id);
    let approval_deadline = tokio::time::Instant::now() + Duration::from_secs(300);
    while created.decision == "pending" {
        wait_upload_control(&peer, cookie, &endpoint).await?;
        if tokio::time::Instant::now() >= approval_deadline {
            let _ = peer
                .transfer_client
                .delete(&endpoint)
                .header(reqwest::header::COOKIE, cookie)
                .header(reqwest::header::ORIGIN, &peer.address)
                .send()
                .await;
            return Err("Receiver did not accept the transfer within five minutes".into());
        }
        tokio::time::sleep(Duration::from_millis(500)).await;
        created = peer
            .transfer_client
            .get(&endpoint)
            .header(reqwest::header::COOKIE, cookie)
            .send()
            .await
            .map_err(|error| format!("Could not check receiver approval: {error}"))?
            .error_for_status()
            .map_err(|error| error.to_string())?
            .json()
            .await
            .map_err(|error| error.to_string())?;
    }
    if created.decision != "approved" {
        let _ = peer
            .transfer_client
            .delete(&endpoint)
            .header(reqwest::header::COOKIE, cookie)
            .header(reqwest::header::ORIGIN, &peer.address)
            .send()
            .await;
        return Err("Receiver rejected the transfer".into());
    }
    let mut offset = created.offset;
    let mut buffer = vec![0u8; 4 * 1024 * 1024];
    let mut failures = 0;
    while offset < size {
        wait_upload_control(&peer, cookie, &endpoint).await?;
        input
            .seek(std::io::SeekFrom::Start(offset))
            .await
            .map_err(|error| error.to_string())?;
        let wanted = (size - offset).min(buffer.len() as u64) as usize;
        let count = input
            .read(&mut buffer[..wanted])
            .await
            .map_err(|error| error.to_string())?;
        if count == 0 {
            return Err("Source file changed during transfer".into());
        }
        let hash = hex::encode(Sha256::digest(&buffer[..count]));
        let sent = peer
            .transfer_client
            .put(&endpoint)
            .header(reqwest::header::COOKIE, cookie)
            .header(reqwest::header::ORIGIN, &peer.address)
            .header("upload-offset", offset.to_string())
            .header("x-chunk-sha256", hash)
            .body(buffer[..count].to_vec())
            .send()
            .await;
        match sent {
            Ok(response) if response.status().is_success() => {
                let state: RemoteUpload =
                    response.json().await.map_err(|error| error.to_string())?;
                if state.offset <= offset || state.offset > size {
                    return Err("Invalid remote upload offset".into());
                }
                offset = state.offset;
                if let Some(report) = progress {
                    report(upload_name, offset, size);
                }
                failures = 0;
            }
            Ok(response) if response.status().as_u16() == 429 => {
                drop(response);
                let resume_deadline = tokio::time::Instant::now() + Duration::from_secs(300);
                loop {
                    wait_upload_control(&peer, cookie, &endpoint).await?;
                    let state: RemoteUpload = peer
                        .transfer_client
                        .get(&endpoint)
                        .header(reqwest::header::COOKIE, cookie)
                        .send()
                        .await
                        .map_err(|error| error.to_string())?
                        .error_for_status()
                        .map_err(|error| error.to_string())?
                        .json()
                        .await
                        .map_err(|error| error.to_string())?;
                    if state.decision == "rejected" {
                        return Err("Receiver cancelled the transfer".into());
                    }
                    if state.decision == "approved" {
                        offset = state.offset;
                        failures = 0;
                        break;
                    }
                    if tokio::time::Instant::now() >= resume_deadline {
                        return Err("Receiver kept the transfer paused for five minutes".into());
                    }
                    tokio::time::sleep(Duration::from_millis(500)).await;
                }
            }
            Ok(response) if response.status().as_u16() == 409 => {
                failures += 1;
                if failures > 3 {
                    return Err("Upload interrupted; retry the file".into());
                }
                tokio::time::sleep(Duration::from_secs(1)).await;
                let state: RemoteUpload = peer
                    .transfer_client
                    .get(&endpoint)
                    .header(reqwest::header::COOKIE, cookie)
                    .send()
                    .await
                    .map_err(|error| error.to_string())?
                    .error_for_status()
                    .map_err(|error| error.to_string())?
                    .json()
                    .await
                    .map_err(|error| error.to_string())?;
                if state.offset > size {
                    return Err("Invalid remote upload offset".into());
                }
                offset = state.offset;
            }
            Ok(response) => {
                return Err(transfer_response(response, "Sending file chunk")
                    .await
                    .unwrap_err())
            }
            Err(error) => {
                failures += 1;
                if failures > 3 {
                    return Err(format!(
                        "Connection to {} failed while sending at {} bytes: {error}",
                        peer.address, offset
                    ));
                }
                tokio::time::sleep(Duration::from_secs(1)).await;
                let state: RemoteUpload = peer
                    .transfer_client
                    .get(&endpoint)
                    .header(reqwest::header::COOKIE, cookie)
                    .send()
                    .await
                    .map_err(|error| error.to_string())?
                    .error_for_status()
                    .map_err(|error| error.to_string())?
                    .json()
                    .await
                    .map_err(|error| error.to_string())?;
                if state.offset > size {
                    return Err("Invalid remote upload offset".into());
                }
                offset = state.offset;
            }
        }
    }
    wait_upload_control(&peer, cookie, &endpoint).await?;
    let completed = peer
        .transfer_client
        .post(format!("{endpoint}/complete"))
        .header(reqwest::header::COOKIE, cookie)
        .header(reqwest::header::ORIGIN, &peer.address)
        .send()
        .await
        .map_err(|error| format!("Could not finish upload to {}: {error}", peer.address))?;
    transfer_response(completed, "Saving received file").await?;
    Ok(upload_name.to_owned())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[tokio::test]
    async fn return_invitation_pins_certificate_and_pairs_once() {
        let root = tempfile::tempdir().unwrap();
        let server = lanshare_core::start(
            "127.0.0.1:0".parse().unwrap(),
            Vec::new(),
            root.path().join("receive"),
        )
        .await
        .unwrap();
        let invitation = server.reverse_invitation();
        let peers = Peers(Mutex::new(HashMap::new()));
        let connected = connect_reverse(&peers, &invitation, "Other laptop".into(), "This laptop".into())
            .await
            .unwrap();
        assert!(list(&peers, &connected.id).await.unwrap().is_empty());
        assert!(connect_reverse(&peers, &invitation, "Replay".into(), "This laptop".into())
            .await
            .is_err());
        let mut wrong = server.reverse_invitation();
        wrong.fingerprint = "0".repeat(64);
        assert!(connect_reverse(&peers, &wrong, "Wrong certificate".into(), "This laptop".into())
            .await
            .is_err());
        server.shutdown().await;
    }
    async fn approve_next(server: &lanshare_core::Server) {
        loop {
            if let Some(offer) = server
                .status()
                .incoming
                .into_iter()
                .find(|offer| offer.decision == "pending")
            {
                server.decide_upload(&offer.id, true).await.unwrap();
                return;
            }
            tokio::time::sleep(Duration::from_millis(20)).await;
        }
    }
    #[tokio::test]
    async fn denied_request_can_be_sent_again() {
        let root = tempfile::tempdir().unwrap();
        let server = lanshare_core::start(
            "127.0.0.1:0".parse().unwrap(),
            Vec::new(),
            root.path().join("receive"),
        ).await.unwrap();
        server.set_access_enabled(true);
        let address = server.url.split('/').take(3).collect::<Vec<_>>().join("/");
        let cert = reqwest::Certificate::from_der(&server.certificate_der).unwrap();
        let client = reqwest::Client::builder().no_proxy().tls_built_in_root_certs(false)
            .add_root_certificate(cert.clone()).build().unwrap();
        let transfer_client = reqwest::Client::builder().no_proxy().tls_built_in_root_certs(false)
            .add_root_certificate(cert).build().unwrap();
        let peers = Peers(Mutex::new(HashMap::from([("peer".into(), Peer {
            client, transfer_client, address, request: None, session_cookie: None,
            control: Arc::new(AtomicU8::new(0)), busy: Arc::new(AtomicBool::new(false)),
        })])));
        request(&peers, "peer", "Laptop", None).await.unwrap();
        let first = server.status().access_requests[0].id.clone();
        server.deny_access(&first).unwrap();
        assert_eq!(poll(&peers, "peer").await.unwrap().status, "denied");
        request(&peers, "peer", "Laptop", None).await.unwrap();
        assert_eq!(server.status().access_requests.len(), 1);
        server.shutdown().await;
    }
    #[tokio::test]
    async fn approved_native_peer_can_transfer_after_files_are_selected() {
        let root = tempfile::tempdir().unwrap();
        let server = lanshare_core::start(
            "127.0.0.1:0".parse().unwrap(),
            Vec::new(),
            root.path().join("server-receive"),
        )
        .await
        .unwrap();
        server.set_access_enabled(true);
        let address = server.url.split('/').take(3).collect::<Vec<_>>().join("/");
        let cert = reqwest::Certificate::from_der(&server.certificate_der).unwrap();
        let client = reqwest::Client::builder()
            .no_proxy()
            .tls_built_in_root_certs(false)
            .add_root_certificate(cert.clone())
            .redirect(reqwest::redirect::Policy::none())
            .build()
            .unwrap();
        let transfer_client = reqwest::Client::builder()
            .no_proxy()
            .tls_built_in_root_certs(false)
            .add_root_certificate(cert)
            .redirect(reqwest::redirect::Policy::none())
            .build()
            .unwrap();
        let peers = Peers(Mutex::new(HashMap::from([(
            "peer".to_owned(),
            Peer {
                client,
                transfer_client,
                address,
                request: None,
                session_cookie: None,
                control: Arc::new(AtomicU8::new(0)),
                busy: Arc::new(AtomicBool::new(false)),
            },
        )])));
        request(&peers, "peer", "Test laptop", None).await.unwrap();
        let request_id = server.status().access_requests[0].id.clone();
        server.approve_access(&request_id).unwrap();
        assert_eq!(poll(&peers, "peer").await.unwrap().status, "connected");
        assert!(list(&peers, "peer").await.unwrap().is_empty());
        let offered = root.path().join("offered.txt");
        std::fs::write(&offered, b"from server").unwrap();
        server.replace_shared(vec![offered]).await.unwrap();
        let files = list(&peers, "peer").await.unwrap();
        assert_eq!(files.len(), 1);
        let client_receive = root.path().join("client-receive");
        let saved = download(
            &peers,
            "peer",
            &files[0].id,
            client_receive.to_str().unwrap(),
            None,
        )
        .await
        .unwrap();
        assert_eq!(std::fs::read(saved).unwrap(), b"from server");
        let sending = root.path().join("sending.txt");
        std::fs::write(&sending, b"from client").unwrap();
        let (sent, _) = tokio::join!(
            send_file(&peers, "peer", sending.to_str().unwrap(), None),
            approve_next(&server)
        );
        sent.unwrap();
        assert_eq!(
            std::fs::read(root.path().join("server-receive/sending.txt")).unwrap(),
            b"from client"
        );
        let (duplicate, _) = tokio::join!(
            send_file(&peers, "peer", sending.to_str().unwrap(), None),
            approve_next(&server)
        );
        let duplicate = duplicate.unwrap_err();
        assert!(duplicate.contains("File already exists"), "{duplicate}");
        let folder = root.path().join("album");
        std::fs::create_dir(&folder).unwrap();
        std::fs::write(folder.join("nested.txt"), b"nested contents").unwrap();
        let (sent_folder, _) = tokio::join!(
            send_folder(&peers, "peer", folder.to_str().unwrap(), None),
            approve_next(&server)
        );
        assert_eq!(sent_folder.unwrap(), 1);
        assert_eq!(
            std::fs::read(root.path().join("server-receive/album/nested.txt")).unwrap(),
            b"nested contents"
        );
        server.replace_shared(vec![folder]).await.unwrap();
        let nested = list(&peers, "peer").await.unwrap();
        assert_eq!(nested[0].name, "album/nested.txt");
        let saved_nested = download(
            &peers,
            "peer",
            &nested[0].id,
            client_receive.to_str().unwrap(),
            None,
        )
        .await
        .unwrap();
        assert_eq!(std::fs::read(saved_nested).unwrap(), b"nested contents");
        let batch_a = root.path().join("batch-a.txt");
        let batch_b = root.path().join("batch-b.txt");
        std::fs::write(&batch_a, b"first").unwrap();
        std::fs::write(&batch_b, b"second").unwrap();
        let paths = vec![
            batch_a.to_string_lossy().into_owned(),
            batch_b.to_string_lossy().into_owned(),
        ];
        let approve_batch = async {
            tokio::time::timeout(Duration::from_secs(5), async {
                loop {
                    let pending: Vec<_> = server
                        .status()
                        .incoming
                        .into_iter()
                        .filter(|offer| offer.batch_id.is_some() && offer.decision == "pending")
                        .collect();
                    if pending.len() == 2 {
                        server
                            .decide_batch(
                                &pending
                                    .iter()
                                    .map(|offer| offer.id.clone())
                                    .collect::<Vec<_>>(),
                                true,
                            )
                            .await
                            .unwrap();
                        break;
                    }
                    tokio::time::sleep(Duration::from_millis(20)).await;
                }
            })
            .await
            .expect("Batch offer did not arrive");
        };
        let (sent_batch, _) = tokio::join!(send_batch(&peers, "peer", &paths, None), approve_batch);
        assert_eq!(sent_batch.unwrap(), 2);
        assert_eq!(
            std::fs::read(root.path().join("server-receive/batch-a.txt")).unwrap(),
            b"first"
        );
        assert_eq!(
            std::fs::read(root.path().join("server-receive/batch-b.txt")).unwrap(),
            b"second"
        );
        server.shutdown().await;
    }
}
