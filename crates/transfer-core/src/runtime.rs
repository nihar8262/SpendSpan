mod files;
mod transfers;
mod transport;
use axum::{
    body::Body,
    extract::{DefaultBodyLimit, Path, State},
    http::{header, HeaderMap, StatusCode},
    response::{IntoResponse, Response},
    routing::{get, post},
    Json, Router,
};
pub use files::safe_name;
pub fn collect_send_paths(path: &std::path::Path) -> anyhow::Result<Vec<(String, PathBuf)>> {
    files::collect(&[path.to_path_buf()])
}
use futures_util::StreamExt;
use serde::{Deserialize, Serialize};
use std::{
    collections::HashMap,
    net::SocketAddr,
    path::PathBuf,
    sync::{
        atomic::{AtomicU64, Ordering},
        Arc, Mutex, RwLock,
    },
    time::{Duration, Instant},
};
use subtle::ConstantTimeEq;
use tokio::sync::{watch, Semaphore};
use tokio_util::sync::CancellationToken;
pub use transfers::byte_range;
const CHUNK: usize = 4 * 1024 * 1024;
type ApiResult<T> = Result<T, (StatusCode, &'static str)>;
#[derive(Clone, Serialize)]
pub struct SharedFile {
    pub id: String,
    pub name: String,
    pub size: u64,
    #[serde(skip)]
    path: PathBuf,
}
struct Session {
    id: String,
    name: Option<String>,
    expires: Instant,
}
struct Auth {
    pairing: Option<(String, Instant)>,
    access_enabled: bool,
    approved_pairings: HashMap<String, Instant>,
    access_requests: HashMap<String, AccessRequest>,
    access_attempts: u32,
    access_window: Instant,
    sessions: HashMap<String, Session>,
    attempts: u32,
    window: Instant,
}
struct AccessRequest {
    name: String,
    claim: String,
    expires: Instant,
    decision: AccessDecision,
    reverse: Option<ReverseInvitation>,
}
#[derive(Clone, Serialize, Deserialize)]
pub struct ReverseInvitation {
    pub address: String,
    pub fingerprint: String,
    pub secret: String,
}
enum AccessDecision {
    Waiting,
    Approved(String),
    Denied,
}
struct SharedSet {
    files: Vec<SharedFile>,
    _pins: Vec<std::fs::File>,
}
struct Inner {
    shared: RwLock<Arc<SharedSet>>,
    certificate_der: Vec<u8>,
    receive: PathBuf,
    origin: String,
    auth: Mutex<Auth>,
    slots: Arc<Semaphore>,
    requests: Arc<Semaphore>,
    received: AtomicU64,
    sent: AtomicU64,
    outgoing: Mutex<HashMap<String, Arc<OutgoingTransfer>>>,
    uploads: Mutex<HashMap<String, Arc<tokio::sync::Mutex<transfers::Upload>>>>,
    events: Mutex<Vec<Event>>,
    stop: CancellationToken,
    _receive_pins: Vec<std::fs::File>,
}
struct OutgoingTransfer {
    name: String,
    total: u64,
    sent: AtomicU64,
    paused: watch::Sender<bool>,
    cancel: CancellationToken,
}
#[derive(Serialize)]
pub struct OutgoingStatus {
    pub id: String,
    pub name: String,
    pub total: u64,
    pub sent: u64,
    pub paused: bool,
}
#[derive(Serialize)]
pub struct IncomingStatus {
    pub id: String,
    pub name: String,
    pub size: u64,
    pub received: u64,
    pub decision: &'static str,
    pub batch_id: Option<String>,
    pub batch_count: Option<usize>,
    pub batch_index: Option<usize>,
}
#[derive(Clone)]
struct App(Arc<Inner>);
#[derive(Clone, Serialize)]
pub struct Event {
    pub id: String,
    pub message: String,
}
#[derive(Serialize)]
pub struct Device {
    pub id: String,
    pub name: Option<String>,
    pub expires_in: u64,
}
#[derive(Serialize)]
pub struct Status {
    pub devices: Vec<Device>,
    pub access_enabled: bool,
    pub pairing_expires_in: Option<u64>,
    pub access_requests: Vec<PendingAccess>,
    pub events: Vec<Event>,
    pub received_bytes: u64,
    pub sent_bytes: u64,
    pub outgoing: Vec<OutgoingStatus>,
    pub incoming: Vec<IncomingStatus>,
    pub active_transfers: usize,
    pub shared_files: usize,
    pub running: bool,
}
#[derive(Serialize)]
pub struct PendingAccess {
    pub id: String,
    pub name: String,
    pub expires_in: u64,
}
pub struct Server {
    pub url: String,
    pub fingerprint: String,
    pub certificate_der: Vec<u8>,
    app: App,
    transport: Option<tokio::task::JoinHandle<()>>,
}
impl Server {
    pub fn reverse_invitation(&self) -> ReverseInvitation {
        let secret = uuid::Uuid::new_v4().to_string();
        self.app
            .0
            .auth
            .lock()
            .unwrap()
            .approved_pairings
            .insert(secret.clone(), Instant::now() + Duration::from_secs(300));
        ReverseInvitation {
            address: self.app.0.origin.clone(),
            fingerprint: self.fingerprint.clone(),
            secret,
        }
    }
    pub async fn decide_upload(&self, id: &str, accept: bool) -> Result<(), &'static str> {
        let upload = self
            .app
            .0
            .uploads
            .lock()
            .unwrap()
            .get(id)
            .cloned()
            .ok_or("Transfer expired")?;
        let result = upload.lock().await.decide(accept);
        result
    }
    pub async fn decide_batch(&self, ids: &[String], accept: bool) -> Result<(), &'static str> {
        if ids.is_empty() || ids.len() > 64 {
            return Err("Invalid transfer batch");
        }
        let uploads = {
            let all = self.app.0.uploads.lock().unwrap();
            ids.iter()
                .map(|id| all.get(id).cloned().ok_or("Transfer expired"))
                .collect::<Result<Vec<_>, _>>()?
        };
        let mut guards = Vec::with_capacity(uploads.len());
        for upload in &uploads {
            guards.push(upload.lock().await);
        }
        let batch_id = guards[0]
            .batch_id
            .as_deref()
            .ok_or("Not a transfer batch")?;
        let owner = guards[0].owner.as_str();
        let indices: std::collections::HashSet<_> = guards
            .iter()
            .filter_map(|upload| upload.batch_index)
            .collect();
        if guards.len() != guards[0].batch_count.unwrap_or(0)
            || indices.len() != guards.len()
            || guards.iter().any(|upload| {
                upload.batch_id.as_deref() != Some(batch_id)
                    || upload.owner != owner
                    || upload.is_done()
                    || upload.decision != transfers::UploadDecision::Pending
            })
        {
            return Err("Transfer batch changed; refresh and try again");
        }
        for upload in &mut guards {
            upload.decide(accept)?;
        }
        Ok(())
    }
    pub async fn control_upload(&self, id: &str, action: &str) -> Result<(), &'static str> {
        let upload = self
            .app
            .0
            .uploads
            .lock()
            .unwrap()
            .get(id)
            .cloned()
            .ok_or("Transfer expired")?;
        upload.lock().await.control(action)?;
        if action == "cancel" {
            self.app.0.uploads.lock().unwrap().remove(id);
        }
        Ok(())
    }
    pub fn control_outgoing(&self, id: &str, action: &str) -> Result<(), &'static str> {
        let transfer = self
            .app
            .0
            .outgoing
            .lock()
            .unwrap()
            .get(id)
            .cloned()
            .ok_or("Transfer ended")?;
        match action {
            "pause" => transfer.paused.send_replace(true),
            "resume" => transfer.paused.send_replace(false),
            "cancel" => {
                transfer.cancel.cancel();
                false
            }
            _ => return Err("Unknown transfer action"),
        };
        Ok(())
    }
    pub async fn replace_shared(&self, paths: Vec<PathBuf>) -> anyhow::Result<usize> {
        let next = tokio::task::spawn_blocking(move || prepare_shared(&paths)).await??;
        let count = next.files.len();
        *self.app.0.shared.write().unwrap() = Arc::new(next);
        Ok(count)
    }
    pub fn stop(&self) {
        self.app.0.stop.cancel();
        let mut auth = self.app.0.auth.lock().unwrap();
        auth.sessions.clear();
        auth.access_requests.clear();
        auth.approved_pairings.clear();
        drop(auth);
        self.app.0.uploads.lock().unwrap().clear();
    }
    pub async fn shutdown(mut self) {
        self.stop();
        if let Some(transport) = self.transport.take() {
            let _ = transport.await;
        }
    }
    pub fn new_pairing(&self) -> String {
        let secret = uuid::Uuid::new_v4().to_string();
        self.app.0.auth.lock().unwrap().pairing =
            Some((secret.clone(), Instant::now() + Duration::from_secs(120)));
        format!("{}/#pair={secret}", self.app.0.origin)
    }
    pub fn revoke(&self, id: &str) {
        self.app
            .0
            .auth
            .lock()
            .unwrap()
            .sessions
            .retain(|_, s| s.id != id);
    }
    pub fn revoke_all(&self) {
        let mut auth = self.app.0.auth.lock().unwrap();
        auth.sessions.clear();
        auth.access_requests.clear();
        auth.approved_pairings.clear();
        auth.pairing = None;
    }
    pub fn approve_access(&self, id: &str) -> Result<Option<ReverseInvitation>, &'static str> {
        let mut auth = self.app.0.auth.lock().unwrap();
        let now = Instant::now();
        auth.access_requests
            .retain(|_, request| request.expires > now);
        auth.approved_pairings.retain(|_, expiry| *expiry > now);
        if auth.sessions.len() >= 8 {
            return Err("Revoke a device before approving another");
        }
        let request = auth.access_requests.get_mut(id).ok_or("Request expired")?;
        if request.expires <= Instant::now() || !matches!(request.decision, AccessDecision::Waiting)
        {
            return Err("Request expired or already decided");
        }
        let reverse = request.reverse.clone();
        let secret = uuid::Uuid::new_v4().to_string();
        request.decision = AccessDecision::Approved(secret.clone());
        request.expires = Instant::now() + Duration::from_secs(120);
        auth.approved_pairings
            .insert(secret, Instant::now() + Duration::from_secs(120));
        Ok(reverse)
    }
    pub fn deny_access(&self, id: &str) -> Result<(), &'static str> {
        let mut auth = self.app.0.auth.lock().unwrap();
        let request = auth.access_requests.get_mut(id).ok_or("Request expired")?;
        if request.expires <= Instant::now() || !matches!(request.decision, AccessDecision::Waiting)
        {
            return Err("Request expired or already decided");
        }
        request.decision = AccessDecision::Denied;
        Ok(())
    }
    pub fn set_access_enabled(&self, enabled: bool) {
        let mut auth = self.app.0.auth.lock().unwrap();
        auth.access_enabled = enabled;
        if !enabled {
            auth.access_requests.clear();
            auth.approved_pairings.clear();
        }
    }
    pub fn status(&self) -> Status {
        let now = Instant::now();
        let mut auth = self.app.0.auth.lock().unwrap();
        auth.sessions.retain(|_, s| s.expires > now);
        auth.access_requests
            .retain(|_, request| request.expires > now);
        auth.approved_pairings.retain(|_, expiry| *expiry > now);
        Status {
            access_enabled: auth.access_enabled,
            pairing_expires_in: auth.pairing.as_ref().and_then(|(_, expiry)| {
                (*expiry > now).then(|| expiry.saturating_duration_since(now).as_secs())
            }),
            devices: auth
                .sessions
                .values()
                .map(|s| Device {
                    id: s.id.clone(),
                    name: s.name.clone(),
                    expires_in: s.expires.saturating_duration_since(now).as_secs(),
                })
                .collect(),
            access_requests: auth
                .access_requests
                .iter()
                .filter(|(_, request)| matches!(request.decision, AccessDecision::Waiting))
                .map(|(id, request)| PendingAccess {
                    id: id.clone(),
                    name: request.name.clone(),
                    expires_in: request.expires.saturating_duration_since(now).as_secs(),
                })
                .collect(),
            events: self.app.0.events.lock().unwrap().clone(),
            received_bytes: self.app.0.received.load(Ordering::Relaxed),
            sent_bytes: self.app.0.sent.load(Ordering::Relaxed),
            outgoing: self
                .app
                .0
                .outgoing
                .lock()
                .unwrap()
                .iter()
                .map(|(id, transfer)| OutgoingStatus {
                    id: id.clone(),
                    name: transfer.name.clone(),
                    total: transfer.total,
                    sent: transfer.sent.load(Ordering::Relaxed),
                    paused: *transfer.paused.borrow(),
                })
                .collect(),
            incoming: self
                .app
                .0
                .uploads
                .lock()
                .unwrap()
                .iter()
                .filter_map(|(id, upload)| {
                    upload
                        .try_lock()
                        .ok()
                        .filter(|upload| !upload.is_done())
                        .map(|upload| upload.incoming_status(id.clone()))
                })
                .collect(),
            active_transfers: 4 - self.app.0.slots.available_permits(),
            shared_files: self.app.0.shared.read().unwrap().files.len(),
            running: !self.app.0.stop.is_cancelled(),
        }
    }
}
impl Drop for Server {
    fn drop(&mut self) {
        self.stop();
    }
}
impl App {
    fn event(&self, message: String) {
        let mut events = self.0.events.lock().unwrap();
        if events.len() >= 100 {
            events.remove(0);
        }
        events.push(Event {
            id: uuid::Uuid::new_v4().to_string(),
            message,
        });
    }
}
pub fn network_addresses() -> Vec<String> {
    let mut addresses: Vec<_> = if_addrs::get_if_addrs()
        .unwrap_or_default()
        .into_iter()
        .filter_map(|i| match i.ip() {
            std::net::IpAddr::V4(ip) if ip.is_private() => {
                Some((interface_priority(&i.name), format!("{ip}:0")))
            }
            _ => None,
        })
        .collect();
    addresses.sort();
    addresses.dedup();
    addresses.into_iter().map(|(_, address)| address).collect()
}
fn interface_priority(name: &str) -> u8 {
    let name = name.to_ascii_lowercase();
    if [
        "vethernet",
        "wsl",
        "hyper-v",
        "virtual",
        "vmware",
        "virtualbox",
        "docker",
        "tailscale",
        "zerotier",
        "loopback",
    ]
    .iter()
    .any(|part| name.contains(part))
    {
        2
    } else if name.contains("ethernet")
        || name.contains("wi-fi")
        || name.contains("wifi")
        || name.contains("wireless")
    {
        0
    } else {
        1
    }
}
fn prepare_shared(paths: &[PathBuf]) -> anyhow::Result<SharedSet> {
    let mut pins = Vec::new();
    let mut shared = Vec::new();
    for (name, path) in files::collect(paths)? {
        pins.extend(files::pin_directories(&path)?);
        let file = files::open_shared(&path)?;
        let size = file.metadata()?.len();
        pins.push(file);
        shared.push(SharedFile {
            id: uuid::Uuid::new_v4().to_string(),
            name,
            size,
            path,
        });
    }
    Ok(SharedSet {
        files: shared,
        _pins: pins,
    })
}
pub async fn start(
    address: SocketAddr,
    paths: Vec<PathBuf>,
    receive: PathBuf,
) -> anyhow::Result<Server> {
    anyhow::ensure!(
        match address.ip() {
            std::net::IpAddr::V4(ip) => ip.is_private() || ip.is_loopback(),
            std::net::IpAddr::V6(ip) => ip.is_loopback(),
        },
        "Choose a private IPv4 interface or localhost"
    );
    let (shared, receive, receive_pins) =
        tokio::task::spawn_blocking(move || -> anyhow::Result<_> {
            std::fs::create_dir_all(&receive)?;
            let receive = files::checked_path(&receive)?;
            let receive_pins = files::pin_directories(&receive)?;
            let shared = prepare_shared(&paths)?;
            Ok((shared, receive, receive_pins))
        })
        .await??;
    let (listener, tls, certificate_der, fingerprint) = transport::prepare(address).await?;
    let origin = format!("https://{}", listener.local_addr()?);
    let app = App(Arc::new(Inner {
        shared: RwLock::new(Arc::new(shared)),
        certificate_der: certificate_der.clone(),
        receive,
        origin,
        auth: Mutex::new(Auth {
            pairing: None,
            access_enabled: false,
            approved_pairings: HashMap::new(),
            access_requests: HashMap::new(),
            access_attempts: 0,
            access_window: Instant::now(),
            sessions: HashMap::new(),
            attempts: 0,
            window: Instant::now(),
        }),
        slots: Arc::new(Semaphore::new(4)),
        requests: Arc::new(Semaphore::new(16)),
        received: AtomicU64::new(0),
        sent: AtomicU64::new(0),
        outgoing: Mutex::new(HashMap::new()),
        uploads: Mutex::new(HashMap::new()),
        events: Mutex::new(Vec::new()),
        stop: CancellationToken::new(),
        _receive_pins: receive_pins,
    }));
    let transport = transport::serve(listener, tls, router(app.clone()), app.0.stop.clone());
    let cleaner = app.clone();
    tokio::spawn(async move {
        let mut tick = tokio::time::interval(Duration::from_secs(30));
        loop {
            tokio::select! {_=cleaner.0.stop.cancelled()=>break,_=tick.tick()=>{cleaner.0.uploads.lock().unwrap().retain(|_,upload|match upload.try_lock(){Ok(upload)=>!upload.expired(),Err(_)=>true});}}
        }
    });
    let mut server = Server {
        url: String::new(),
        fingerprint,
        certificate_der,
        app,
        transport: Some(transport),
    };
    server.url = server.new_pairing();
    Ok(server)
}
fn router(app: App) -> Router {
    Router::new()
        .route("/", get(index))
        .route("/app.js", get(script))
        .route("/style.css", get(style))
        .route("/brand.css", get(brand_style))
        .route("/polish.css", get(polish_style))
        .route("/omni-logo.png", get(logo))
        .route("/omni-wordmark.png", get(wordmark))
        .route("/api/pair", post(pair))
        .route("/api/certificate", get(certificate))
        .route("/api/access-requests", post(request_access))
        .route("/api/access-requests/{id}", get(access_result))
        .route("/api/files", get(list))
        .route("/api/session", axum::routing::delete(disconnect_session))
        .route("/api/files/{id}", get(transfers::download))
        .route("/api/archive", get(transfers::archive))
        .route("/api/uploads", post(transfers::create))
        .route(
            "/api/uploads/{id}",
            get(transfers::offset)
                .put(transfers::chunk)
                .delete(transfers::cancel),
        )
        .route("/api/uploads/{id}/complete", post(transfers::complete))
        .layer(DefaultBodyLimit::max(CHUNK + 1024))
        .layer(axum::middleware::from_fn_with_state(app.clone(), guard))
        .with_state(app)
}
async fn guard(
    State(app): State<App>,
    req: axum::extract::Request,
    next: axum::middleware::Next,
) -> Response {
    let public = is_public_api(req.uri().path());
    let handler_timeout = if req.uri().path() == "/api/archive" {
        Duration::from_secs(3600)
    } else {
        Duration::from_secs(120)
    };
    let protected = req.uri().path().starts_with("/api/") && !public;
    let download_request = req.method() == axum::http::Method::GET
        && (req.uri().path().starts_with("/api/files/") || req.uri().path() == "/api/archive");
    let session_headers = req.headers().clone();
    let Ok(_permit) = app.0.requests.clone().try_acquire_owned() else {
        return StatusCode::TOO_MANY_REQUESTS.into_response();
    };
    if req.uri().path().starts_with("/api/") && !public {
        if let Err(error) = authorize(
            &app,
            req.headers(),
            req.method() != axum::http::Method::GET && req.method() != axum::http::Method::HEAD,
        ) {
            if download_request { app.event(format!("Download request rejected ({})", error.0)); }
            return error.into_response();
        }
    }
    let mut response = match tokio::time::timeout(handler_timeout, next.run(req)).await {
        Ok(response) => response,
        Err(_) => StatusCode::REQUEST_TIMEOUT.into_response(),
    };
    if download_request && !response.status().is_success() {
        app.event(format!("Download request failed ({})", response.status()));
    }
    for(name,value)in[("cache-control","no-store"),("referrer-policy","no-referrer"),("x-content-type-options","nosniff"),("content-security-policy","default-src 'self'; script-src 'self'; style-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")]{response.headers_mut().insert(header::HeaderName::from_static(name),header::HeaderValue::from_static(value));}
    if protected {
        let (parts, body) = response.into_parts();
        let stream = body.into_data_stream();
        let stream = futures_util::stream::unfold(
            (stream, app, session_headers),
            |(mut stream, app, headers)| async move {
                if authorize(&app, &headers, false).is_err() {
                    return None;
                }
                stream
                    .next()
                    .await
                    .map(|item| (item, (stream, app, headers)))
            },
        );
        Response::from_parts(parts, Body::from_stream(stream))
    } else {
        response
    }
}
fn is_public_api(path: &str) -> bool {
    path == "/api/pair"
        || path == "/api/certificate"
        || path == "/api/access-requests"
        || path.starts_with("/api/access-requests/")
}
async fn certificate(State(app): State<App>) -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "application/pkix-cert")],
        app.0.certificate_der.clone(),
    )
}
#[derive(Deserialize)]
struct AccessInput {
    name: String,
    reverse: Option<ReverseInvitation>,
}
#[derive(Serialize)]
struct AccessCreated {
    id: String,
    claim: String,
}
#[derive(Serialize)]
struct AccessResult {
    status: &'static str,
    url: Option<String>,
}
fn desktop_request(headers: &HeaderMap) -> ApiResult<()> {
    if headers.contains_key(header::ORIGIN)
        || headers
            .get("x-sendspan-desktop")
            .and_then(|value| value.to_str().ok())
            != Some("1")
    {
        return Err((StatusCode::FORBIDDEN, "Desktop request required"));
    }
    Ok(())
}
async fn request_access(
    State(app): State<App>,
    headers: HeaderMap,
    body: Body,
) -> ApiResult<Json<AccessCreated>> {
    desktop_request(&headers)?;
    if headers
        .get(header::CONTENT_TYPE)
        .and_then(|value| value.to_str().ok())
        != Some("application/json")
    {
        return Err((StatusCode::UNSUPPORTED_MEDIA_TYPE, "JSON required"));
    }
    // Apply the opt-in and attempt budget before waiting for an untrusted body.
    {
        let mut auth = app.0.auth.lock().unwrap();
        let now = Instant::now();
        if !auth.access_enabled {
            return Err((StatusCode::FORBIDDEN, "Laptop access requests are disabled"));
        }
        if auth.access_window.elapsed() > Duration::from_secs(60) {
            auth.access_window = now;
            auth.access_attempts = 0;
        }
        if auth.access_attempts >= 10 {
            return Err((StatusCode::TOO_MANY_REQUESTS, "Request rate limit"));
        }
        auth.access_attempts += 1;
        auth.access_requests.retain(|_, request| request.expires > now);
        if auth.access_requests.len() >= 8 {
            return Err((StatusCode::TOO_MANY_REQUESTS, "Too many pending requests"));
        }
    }
    let bytes = tokio::time::timeout(Duration::from_secs(8), axum::body::to_bytes(body, 1024))
        .await
        .map_err(|_| (StatusCode::REQUEST_TIMEOUT, "Request body timed out"))?
        .map_err(|_| (StatusCode::BAD_REQUEST, "Request too large"))?;
    let input: AccessInput =
        serde_json::from_slice(&bytes).map_err(|_| (StatusCode::BAD_REQUEST, "Invalid JSON"))?;
    let name = input.name.trim();
    if name.is_empty() || name.chars().count() > 64 || name.chars().any(char::is_control) {
        return Err((StatusCode::BAD_REQUEST, "Invalid device name"));
    }
    if let Some(reverse) = &input.reverse {
        let address = reverse
            .address
            .strip_prefix("https://")
            .and_then(|value| value.parse::<SocketAddr>().ok())
            .ok_or((StatusCode::BAD_REQUEST, "Invalid return address"))?;
        if !matches!(address.ip(), std::net::IpAddr::V4(ip) if ip.is_private() || ip.is_loopback())
            || address.port() == 0
            || reverse.address != format!("https://{address}")
            || reverse.fingerprint.len() != 64
            || !reverse
                .fingerprint
                .bytes()
                .all(|byte| byte.is_ascii_hexdigit())
            || uuid::Uuid::parse_str(&reverse.secret).is_err()
        {
            return Err((StatusCode::BAD_REQUEST, "Invalid return invitation"));
        }
    }
    let mut auth = app.0.auth.lock().unwrap();
    let now = Instant::now();
    if !auth.access_enabled {
        return Err((StatusCode::FORBIDDEN, "Laptop access requests are disabled"));
    }
    auth.access_requests
        .retain(|_, request| request.expires > now);
    auth.approved_pairings.retain(|_, expiry| *expiry > now);
    if auth.access_requests.len() >= 8 {
        return Err((StatusCode::TOO_MANY_REQUESTS, "Too many pending requests"));
    }
    let id = uuid::Uuid::new_v4().to_string();
    let claim = uuid::Uuid::new_v4().to_string();
    auth.access_requests.insert(
        id.clone(),
        AccessRequest {
            name: name.to_owned(),
            claim: claim.clone(),
            expires: now + Duration::from_secs(120),
            decision: AccessDecision::Waiting,
            reverse: input.reverse,
        },
    );
    Ok(Json(AccessCreated { id, claim }))
}
async fn access_result(
    State(app): State<App>,
    Path(id): Path<String>,
    headers: HeaderMap,
) -> ApiResult<Json<AccessResult>> {
    desktop_request(&headers)?;
    let claim = headers
        .get("x-access-claim")
        .and_then(|value| value.to_str().ok())
        .unwrap_or("");
    let auth = app.0.auth.lock().unwrap();
    let request = auth
        .access_requests
        .get(&id)
        .ok_or((StatusCode::NOT_FOUND, "Request expired"))?;
    if request.expires <= Instant::now()
        || !bool::from(request.claim.as_bytes().ct_eq(claim.as_bytes()))
    {
        return Err((StatusCode::NOT_FOUND, "Request expired"));
    }
    let (status, url) = match &request.decision {
        AccessDecision::Waiting => ("pending", None),
        AccessDecision::Denied => ("denied", None),
        AccessDecision::Approved(secret) => {
            ("approved", Some(format!("{}/#pair={secret}", app.0.origin)))
        }
    };
    Ok(Json(AccessResult { status, url }))
}
async fn index() -> impl IntoResponse {
    axum::response::Html(include_str!("../../../web/index.html"))
}
async fn script() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "text/javascript")],
        include_str!("../../../web/app.js"),
    )
}
async fn style() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "text/css")],
        include_str!("../../../web/style.css"),
    )
}
async fn brand_style() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "text/css")],
        include_str!("../../../web/brand.css"),
    )
}
async fn polish_style() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "text/css")],
        include_str!("../../../web/polish.css"),
    )
}
async fn logo() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "image/png")],
        include_bytes!("../../../assets/Omni Drop Logo.png").as_slice(),
    )
}
async fn wordmark() -> impl IntoResponse {
    (
        [(header::CONTENT_TYPE, "image/png")],
        include_bytes!("../../../assets/Omni Drop.png").as_slice(),
    )
}
fn authorize(app: &App, headers: &HeaderMap, mutation: bool) -> ApiResult<String> {
    if mutation
        && headers.get(header::ORIGIN).and_then(|v| v.to_str().ok()) != Some(app.0.origin.as_str())
    {
        return Err((StatusCode::FORBIDDEN, "Invalid origin"));
    }
    let token = headers
        .get(header::COOKIE)
        .and_then(|v| v.to_str().ok())
        .and_then(|v| {
            v.split(';')
                .find_map(|p| p.trim().strip_prefix("__Host-lanshare="))
        })
        .unwrap_or("");
    let mut auth = app.0.auth.lock().unwrap();
    auth.sessions.retain(|_, s| s.expires > Instant::now());
    auth.sessions.get(token).map(|s| s.id.clone()).ok_or((
        StatusCode::UNAUTHORIZED,
        "Pair this device using a new QR code",
    ))
}
#[derive(Deserialize)]
struct Pair {
    secret: String,
    name: Option<String>,
}
async fn pair(State(app): State<App>, headers: HeaderMap, body: Body) -> ApiResult<Response> {
    if headers.get(header::ORIGIN).and_then(|v| v.to_str().ok()) != Some(app.0.origin.as_str()) {
        return Err((StatusCode::FORBIDDEN, "Invalid origin"));
    }
    {
        let mut auth = app.0.auth.lock().unwrap();
        if auth.window.elapsed() > Duration::from_secs(60) {
            auth.window = Instant::now();
            auth.attempts = 0;
        }
        auth.attempts += 1;
        if auth.attempts > 20 {
            return Err((
                StatusCode::TOO_MANY_REQUESTS,
                "Pairing rate limit; wait one minute",
            ));
        }
    }
    let bytes = axum::body::to_bytes(body, 1024)
        .await
        .map_err(|_| (StatusCode::BAD_REQUEST, "Pairing request too large"))?;
    let input: Pair =
        serde_json::from_slice(&bytes).map_err(|_| (StatusCode::BAD_REQUEST, "Invalid JSON"))?;
    let mut auth = app.0.auth.lock().unwrap();
    auth.approved_pairings
        .retain(|_, expiry| *expiry > Instant::now());
    let qr_valid = auth.pairing.as_ref().is_some_and(|(secret, expiry)| {
        bool::from(secret.as_bytes().ct_eq(input.secret.as_bytes())) && *expiry > Instant::now()
    });
    let access_valid = auth
        .approved_pairings
        .get(&input.secret)
        .is_some_and(|expiry| *expiry > Instant::now());
    if !qr_valid && !access_valid {
        return Err((
            StatusCode::UNAUTHORIZED,
            "Pairing code expired or already used",
        ));
    }
    if auth.sessions.len() >= 8 {
        return Err((
            StatusCode::TOO_MANY_REQUESTS,
            "Revoke a device before pairing another",
        ));
    }
    if qr_valid {
        auth.pairing = None;
    }
    let device_name = if access_valid {
        let name = auth.access_requests.values()
            .find(|request| matches!(&request.decision, AccessDecision::Approved(secret) if secret == &input.secret))
            .map(|request| request.name.clone());
        auth.approved_pairings.remove(&input.secret);
        auth.access_requests.retain(|_, request| !matches!(&request.decision, AccessDecision::Approved(secret) if secret == &input.secret));
        name.or_else(|| input.name.as_ref().map(|name| name.chars().filter(|ch| !ch.is_control()).take(32).collect()))
    } else {
        None
    };
    let token = uuid::Uuid::new_v4().to_string();
    let id = uuid::Uuid::new_v4().to_string();
    auth.sessions.insert(
        token.clone(),
        Session {
            id,
            name: device_name,
            expires: Instant::now() + Duration::from_secs(3600),
        },
    );
    drop(auth);
    app.event("A device paired".into());
    Ok((
        [(
            header::SET_COOKIE,
            format!(
                "__Host-lanshare={token}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=3600"
            ),
        )],
        "Paired",
    )
        .into_response())
}
async fn list(State(app): State<App>) -> Json<Vec<SharedFile>> {
    Json(app.0.shared.read().unwrap().files.clone())
}
async fn disconnect_session(State(app): State<App>, headers: HeaderMap) -> ApiResult<StatusCode> {
    let id = authorize(&app, &headers, true)?;
    app.0.auth.lock().unwrap().sessions.retain(|_, session| session.id != id);
    Ok(StatusCode::NO_CONTENT)
}

#[cfg(test)]
mod tests {
    use super::*;
    #[tokio::test]
    async fn disconnect_only_revokes_authenticated_session() {
        let (_root, server) = fixture().await;
        let mut headers = HeaderMap::new();
        headers.insert(header::ORIGIN, server.app.0.origin.parse().unwrap());
        assert_eq!(disconnect_session(State(server.app.clone()), headers.clone()).await.unwrap_err().0, StatusCode::UNAUTHORIZED);
        {
            let mut auth = server.app.0.auth.lock().unwrap();
            for (token, id) in [("first", "one"), ("second", "two")] {
                auth.sessions.insert(token.into(), Session {
                    id: id.into(), name: None,
                    expires: Instant::now() + Duration::from_secs(60),
                });
            }
        }
        headers.insert(header::COOKIE, "__Host-lanshare=first".parse().unwrap());
        assert_eq!(disconnect_session(State(server.app.clone()), headers).await.unwrap(), StatusCode::NO_CONTENT);
        assert_eq!(server.status().devices.len(), 1);
        assert_eq!(server.status().devices[0].id, "two");
    }
    #[test]
    fn physical_adapters_precede_virtual_adapters() {
        assert!(interface_priority("Ethernet") < interface_priority("vEthernet (WSL)"));
        assert!(interface_priority("Wi-Fi") < interface_priority("DockerNAT"));
    }
    async fn fixture() -> (tempfile::TempDir, Server) {
        let root = tempfile::tempdir().unwrap();
        let server = start(
            "127.0.0.1:0".parse().unwrap(),
            vec![],
            root.path().join("receive"),
        )
        .await
        .unwrap();
        (root, server)
    }
    #[tokio::test]
    async fn replacing_shared_files_keeps_paired_sessions() {
        let (root, server) = fixture().await;
        let first = root.path().join("first.txt");
        let second = root.path().join("second.txt");
        std::fs::write(&first, b"first").unwrap();
        std::fs::write(&second, b"second").unwrap();
        server.app.0.auth.lock().unwrap().sessions.insert(
            "paired".into(),
            Session {
                id: "laptop".into(),
                name: None,
                expires: Instant::now() + Duration::from_secs(60),
            },
        );
        assert_eq!(server.replace_shared(vec![first]).await.unwrap(), 1);
        let old_id = server.app.0.shared.read().unwrap().files[0].id.clone();
        assert_eq!(server.replace_shared(vec![second]).await.unwrap(), 1);
        assert_ne!(server.app.0.shared.read().unwrap().files[0].id, old_id);
        assert_eq!(server.status().devices.len(), 1);
        assert_eq!(server.replace_shared(Vec::new()).await.unwrap(), 0);
        assert_eq!(server.status().shared_files, 0);
        assert_eq!(server.status().devices.len(), 1);
    }
    #[tokio::test]
    async fn expired_session_is_removed() {
        let (_root, server) = fixture().await;
        server.app.0.auth.lock().unwrap().sessions.insert(
            "expired".into(),
            Session {
                id: "test".into(),
                name: None,
                expires: Instant::now() - Duration::from_secs(1),
            },
        );
        let mut headers = HeaderMap::new();
        headers.insert(header::COOKIE, "__Host-lanshare=expired".parse().unwrap());
        assert!(authorize(&server.app, &headers, false).is_err());
        assert!(server.status().devices.is_empty());
    }
    #[tokio::test]
    async fn expired_pairing_is_rejected() {
        let (_root, server) = fixture().await;
        server.app.0.auth.lock().unwrap().pairing =
            Some(("test".into(), Instant::now() - Duration::from_secs(1)));
        let mut headers = HeaderMap::new();
        headers.insert(header::ORIGIN, server.app.0.origin.parse().unwrap());
        let result = pair(
            State(server.app.clone()),
            headers,
            Body::from(r#"{"secret":"test"}"#),
        )
        .await;
        assert_eq!(result.unwrap_err().0, StatusCode::UNAUTHORIZED);
    }
    #[tokio::test]
    async fn pairing_attempts_are_bounded() {
        let (_root, server) = fixture().await;
        server.app.0.auth.lock().unwrap().attempts = 20;
        let mut headers = HeaderMap::new();
        headers.insert(header::ORIGIN, server.app.0.origin.parse().unwrap());
        assert_eq!(
            pair(State(server.app.clone()), headers, Body::from("{}"))
                .await
                .unwrap_err()
                .0,
            StatusCode::TOO_MANY_REQUESTS
        );
    }
    #[tokio::test]
    async fn desktop_access_requires_opt_in_approval_and_single_use() {
        let (_root, server) = fixture().await;
        let mut desktop = HeaderMap::new();
        desktop.insert("x-sendspan-desktop", "1".parse().unwrap());
        desktop.insert(header::CONTENT_TYPE, "application/json".parse().unwrap());
        let body = || Body::from(r#"{"name":"Test laptop"}"#);
        assert!(matches!(
            request_access(State(server.app.clone()), desktop.clone(), body()).await,
            Err((StatusCode::FORBIDDEN, _))
        ));
        server.set_access_enabled(true);
        let Json(created) = request_access(State(server.app.clone()), desktop.clone(), body())
            .await
            .unwrap();
        assert_eq!(server.status().access_requests.len(), 1);
        let mut claim_headers = desktop;
        claim_headers.insert("x-access-claim", created.claim.parse().unwrap());
        let Json(waiting) = access_result(
            State(server.app.clone()),
            Path(created.id.clone()),
            claim_headers.clone(),
        )
        .await
        .unwrap();
        assert_eq!(waiting.status, "pending");
        assert!(waiting.url.is_none());
        let mut wrong_claim = claim_headers.clone();
        wrong_claim.insert("x-access-claim", "wrong".parse().unwrap());
        assert!(matches!(
            access_result(
                State(server.app.clone()),
                Path(created.id.clone()),
                wrong_claim
            )
            .await,
            Err((StatusCode::NOT_FOUND, _))
        ));
        assert!(matches!(
            access_result(
                State(server.app.clone()),
                Path(created.id.clone()),
                HeaderMap::new()
            )
            .await,
            Err((StatusCode::FORBIDDEN, _))
        ));
        server.approve_access(&created.id).unwrap();
        let Json(approved) =
            access_result(State(server.app.clone()), Path(created.id), claim_headers)
                .await
                .unwrap();
        let secret = approved
            .url
            .unwrap()
            .split("#pair=")
            .nth(1)
            .unwrap()
            .to_owned();
        let mut browser = HeaderMap::new();
        browser.insert(header::ORIGIN, server.app.0.origin.parse().unwrap());
        pair(
            State(server.app.clone()),
            browser.clone(),
            Body::from(format!(r#"{{"secret":"{secret}"}}"#)),
        )
        .await
        .unwrap();
        assert!(matches!(
            pair(
                State(server.app.clone()),
                browser,
                Body::from(format!(r#"{{"secret":"{secret}"}}"#))
            )
            .await,
            Err((StatusCode::UNAUTHORIZED, _))
        ));
        assert_eq!(server.status().devices.len(), 1);
        assert_eq!(
            server.status().devices[0].name.as_deref(),
            Some("Test laptop")
        );
    }
    #[tokio::test]
    async fn disabling_access_invalidates_approved_requests() {
        let (_root, server) = fixture().await;
        server.set_access_enabled(true);
        let mut headers = HeaderMap::new();
        headers.insert("x-sendspan-desktop", "1".parse().unwrap());
        headers.insert(header::CONTENT_TYPE, "application/json".parse().unwrap());
        let Json(created) = request_access(
            State(server.app.clone()),
            headers,
            Body::from(r#"{"name":"Laptop"}"#),
        )
        .await
        .unwrap();
        server.approve_access(&created.id).unwrap();
        server.set_access_enabled(false);
        assert!(server.status().access_requests.is_empty());
        assert!(server
            .app
            .0
            .auth
            .lock()
            .unwrap()
            .approved_pairings
            .is_empty());
    }
    #[tokio::test]
    async fn denied_access_never_issues_pairing_link() {
        let (_root, server) = fixture().await;
        server.set_access_enabled(true);
        let mut headers = HeaderMap::new();
        headers.insert("x-sendspan-desktop", "1".parse().unwrap());
        headers.insert(header::CONTENT_TYPE, "application/json".parse().unwrap());
        let Json(created) = request_access(
            State(server.app.clone()),
            headers.clone(),
            Body::from(r#"{"name":"Laptop"}"#),
        )
        .await
        .unwrap();
        server.deny_access(&created.id).unwrap();
        headers.insert("x-access-claim", created.claim.parse().unwrap());
        let Json(result) = access_result(State(server.app.clone()), Path(created.id), headers)
            .await
            .unwrap();
        assert_eq!(result.status, "denied");
        assert!(result.url.is_none());
        assert!(server
            .app
            .0
            .auth
            .lock()
            .unwrap()
            .approved_pairings
            .is_empty());
    }
    #[tokio::test]
    async fn upload_free_space_is_enforced_without_writing_large_files() {
        let (_root, server) = fixture().await;
        server.app.0.auth.lock().unwrap().sessions.insert(
            "token".into(),
            Session {
                id: "device".into(),
                name: None,
                expires: Instant::now() + Duration::from_secs(60),
            },
        );
        let mut headers = HeaderMap::new();
        headers.insert(header::ORIGIN, server.app.0.origin.parse().unwrap());
        headers.insert(header::COOKIE, "__Host-lanshare=token".parse().unwrap());
        let result = transfers::create(
            State(server.app.clone()),
            headers,
            Body::from(r#"{"name":"file.txt","size":18446744073709551615}"#),
        )
        .await;
        assert!(matches!(result, Err((StatusCode::INSUFFICIENT_STORAGE, _))));
    }
}
