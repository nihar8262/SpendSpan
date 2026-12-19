#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
mod discovery;
mod peer;
use tauri::{Emitter, Manager};
use tokio::sync::Mutex;
#[derive(Default)]
struct Runtime(Mutex<Option<lanshare_core::Server>>);
#[derive(serde::Serialize)]
struct Started {
    url: String,
    fingerprint: String,
    qr: String,
    discovery_warning: Option<String>,
}
#[derive(serde::Serialize)]
struct Defaults {
    addresses: Vec<String>,
    receive: String,
    name: String,
}
#[derive(serde::Serialize)]
struct ReceivedFile {
    name: String,
    size: u64,
}
#[tauri::command]
fn received_files(folder: String) -> Result<Vec<ReceivedFile>, String> {
    let mut files = Vec::new();
    let root = std::path::PathBuf::from(folder);
    let mut pending = vec![root.clone()];
    while let Some(directory) = pending.pop() {
        for entry in std::fs::read_dir(directory).map_err(|e| e.to_string())? {
            let entry = entry.map_err(|e| e.to_string())?;
            let name = entry.file_name().to_string_lossy().into_owned();
            if name.starts_with(".tmp") {
                continue;
            }
            let metadata = std::fs::symlink_metadata(entry.path()).map_err(|e| e.to_string())?;
            if metadata.file_type().is_symlink() {
                continue;
            }
            #[cfg(windows)]
            if std::os::windows::fs::MetadataExt::file_attributes(&metadata) & 0x400 != 0 {
                continue;
            }
            if metadata.is_dir() {
                if pending.len() < 500 {
                    pending.push(entry.path());
                }
            } else if metadata.is_file() {
                let path = entry.path();
                files.push(ReceivedFile {
                    name: path
                        .strip_prefix(&root)
                        .unwrap_or(&path)
                        .to_string_lossy()
                        .into_owned(),
                    size: metadata.len(),
                });
                if files.len() >= 500 {
                    break;
                }
            }
        }
        if files.len() >= 500 {
            break;
        }
    }
    files.sort_by(|a, b| a.name.cmp(&b.name));
    Ok(files)
}
#[tauri::command]
fn defaults(app: tauri::AppHandle, discovery: tauri::State<'_, discovery::Discovery>) -> Defaults {
    let fallback = dirs::download_dir()
        .unwrap_or_else(std::env::temp_dir)
        .join("SendSpan_Received");
    let saved = app.path().app_config_dir().ok()
        .and_then(|folder| std::fs::read_to_string(folder.join("receive-folder.txt")).ok())
        .map(|value| std::path::PathBuf::from(value.trim()))
        .filter(|folder| folder.is_dir());
    Defaults {
        addresses: lanshare_core::network_addresses(),
        receive: saved.unwrap_or(fallback).to_string_lossy().into_owned(),
        name: discovery.name(),
    }
}
#[tauri::command]
fn remember_receive_folder(app: tauri::AppHandle, folder: String) -> Result<(), String> {
    let folder = std::path::PathBuf::from(folder);
    if !folder.is_dir() { return Err("Choose an existing receive folder".into()); }
    let config = app.path().app_config_dir().map_err(|error| error.to_string())?;
    std::fs::create_dir_all(&config).map_err(|error| error.to_string())?;
    std::fs::write(config.join("receive-folder.txt"), folder.to_string_lossy().as_bytes())
        .map_err(|error| format!("Could not save receive folder: {error}"))
}
#[tauri::command]
fn set_discovery_name(
    name: String,
    discovery: tauri::State<'_, discovery::Discovery>,
) -> Result<(), String> {
    discovery.set_name(&name)
}
#[tauri::command]
fn pick_files() -> Vec<String> {
    rfd::FileDialog::new()
        .pick_files()
        .unwrap_or_default()
        .into_iter()
        .map(|p| p.to_string_lossy().into_owned())
        .collect()
}
#[tauri::command]
fn pick_receive() -> Option<String> {
    rfd::FileDialog::new()
        .pick_folder()
        .map(|p| p.to_string_lossy().into_owned())
}
#[tauri::command]
async fn start(
    address: String,
    paths: Vec<String>,
    receive: String,
    state: tauri::State<'_, Runtime>,
    discovery: tauri::State<'_, discovery::Discovery>,
) -> Result<Started, String> {
    let mut running = state.0.lock().await;
    if let Some(server) = running.as_ref() {
        server
            .replace_shared(paths.into_iter().map(Into::into).collect())
            .await
            .map_err(|error| error.to_string())?;
        return describe_server(server, &discovery, false);
    }
    let server = lanshare_core::start(
        address
            .parse()
            .map_err(|_| "Use an address such as 192.168.1.10:0")?,
        paths.into_iter().map(Into::into).collect(),
        receive.into(),
    )
    .await
    .map_err(|e| e.to_string())?;
    // Discovery is still untrusted, but each access request requires an explicit
    // recipient approval before a one-time pairing credential is issued.
    server.set_access_enabled(true);
    let result = describe_server(&server, &discovery, true)?;
    *running = Some(server);
    Ok(result)
}
fn describe_server(
    server: &lanshare_core::Server,
    discovery: &discovery::Discovery,
    advertise: bool,
) -> Result<Started, String> {
    // Laptop discovery does not need a phone pairing token. Create the QR
    // only when the user explicitly chooses the phone-link action.
    let url = String::new();
    let qr = String::new();
    let discovery_warning = if advertise {
        server
            .url
            .trim_start_matches("https://")
            .split('/')
            .next()
            .and_then(|address| address.parse().ok())
            .map(|address| discovery.advertise(address, &server.fingerprint).err())
            .unwrap_or_else(|| Some("Could not determine listener address".into()))
    } else {
        None
    };
    Ok(Started {
        url,
        fingerprint: server.fingerprint.clone(),
        qr,
        discovery_warning,
    })
}
#[tauri::command]
async fn ensure_online(
    address: String,
    receive: String,
    state: tauri::State<'_, Runtime>,
    discovery: tauri::State<'_, discovery::Discovery>,
) -> Result<Started, String> {
    let mut running = state.0.lock().await;
    if let Some(server) = running.as_ref() {
        return describe_server(server, &discovery, false);
    }
    let server = lanshare_core::start(
        address
            .parse()
            .map_err(|_| "Choose a private IPv4 address with port 0")?,
        Vec::new(),
        receive.into(),
    )
    .await
    .map_err(|error| error.to_string())?;
    server.set_access_enabled(true);
    let result = describe_server(&server, &discovery, true)?;
    *running = Some(server);
    Ok(result)
}
#[tauri::command]
async fn clear_shared(state: tauri::State<'_, Runtime>) -> Result<(), String> {
    let running = state.0.lock().await;
    let server = running.as_ref().ok_or("No active connection")?;
    server
        .replace_shared(Vec::new())
        .await
        .map_err(|error| error.to_string())?;
    Ok(())
}
#[tauri::command]
async fn stop(
    state: tauri::State<'_, Runtime>,
    discovery: tauri::State<'_, discovery::Discovery>,
) -> Result<(), String> {
    discovery.stop_advertising();
    let server = state.0.lock().await.take();
    if let Some(server) = server {
        server.shutdown().await;
    }
    Ok(())
}
#[tauri::command]
async fn status(state: tauri::State<'_, Runtime>) -> Result<Option<lanshare_core::Status>, String> {
    Ok(state.0.lock().await.as_ref().map(|s| s.status()))
}
#[tauri::command]
async fn decide_upload(
    id: String,
    accept: bool,
    state: tauri::State<'_, Runtime>,
) -> Result<(), String> {
    let guard = state.0.lock().await;
    guard
        .as_ref()
        .ok_or("No active connection")?
        .decide_upload(&id, accept)
        .await
        .map_err(str::to_owned)
}
#[tauri::command]
async fn decide_batch(
    ids: Vec<String>,
    accept: bool,
    state: tauri::State<'_, Runtime>,
) -> Result<(), String> {
    let guard = state.0.lock().await;
    guard
        .as_ref()
        .ok_or("No active connection")?
        .decide_batch(&ids, accept)
        .await
        .map_err(str::to_owned)
}
#[tauri::command]
async fn control_upload(
    id: String,
    action: String,
    state: tauri::State<'_, Runtime>,
) -> Result<(), String> {
    let guard = state.0.lock().await;
    guard
        .as_ref()
        .ok_or("No active connection")?
        .control_upload(&id, &action)
        .await
        .map_err(str::to_owned)
}
#[tauri::command]
async fn control_outgoing(
    id: String,
    action: String,
    state: tauri::State<'_, Runtime>,
) -> Result<(), String> {
    let guard = state.0.lock().await;
    guard
        .as_ref()
        .ok_or("No active connection")?
        .control_outgoing(&id, &action)
        .map_err(str::to_owned)
}
#[tauri::command]
async fn pair_again(state: tauri::State<'_, Runtime>) -> Result<Started, String> {
    let guard = state.0.lock().await;
    let server = guard.as_ref().ok_or("Start sharing first")?;
    let url = server.new_pairing();
    let qr = qrcode::QrCode::new(&url)
        .map_err(|e| e.to_string())?
        .render::<qrcode::render::svg::Color>()
        .build();
    Ok(Started {
        url,
        fingerprint: server.fingerprint.clone(),
        qr,
        discovery_warning: None,
    })
}
#[tauri::command]
fn nearby(
    discovery: tauri::State<'_, discovery::Discovery>,
) -> Result<discovery::ScanSnapshot, String> {
    discovery.snapshot()
}
#[tauri::command]
fn refresh_nearby(discovery: tauri::State<'_, discovery::Discovery>) -> Result<(), String> {
    discovery.refresh()
}
#[tauri::command]
async fn set_nearby_enabled(
    enabled: bool,
    state: tauri::State<'_, Runtime>,
    discovery: tauri::State<'_, discovery::Discovery>,
) -> Result<(), String> {
    let guard = state.0.lock().await;
    let server = guard.as_ref().ok_or("No active connection")?;
    if enabled {
        if !discovery.is_advertised() {
            if let Some(warning) = describe_server(server, &discovery, true)?.discovery_warning {
                return Err(format!("Nearby advertisement failed: {warning}"));
            }
        }
        server.set_access_enabled(true);
    } else {
        server.set_access_enabled(false);
        discovery.stop_advertising();
        discovery.stop_browsing();
    }
    Ok(())
}
#[tauri::command]
async fn prepare_peer(
    id: String,
    discovery: tauri::State<'_, discovery::Discovery>,
    peers: tauri::State<'_, peer::Peers>,
) -> Result<peer::Prepared, String> {
    peer::prepare(&discovery, &peers, &id).await
}
#[tauri::command]
async fn request_access(
    id: String,
    peers: tauri::State<'_, peer::Peers>,
    state: tauri::State<'_, Runtime>,
    discovery: tauri::State<'_, discovery::Discovery>,
) -> Result<(), String> {
    let reverse = state
        .0
        .lock()
        .await
        .as_ref()
        .ok_or("Local connection unavailable")?
        .reverse_invitation();
    peer::request(&peers, &id, &discovery.name(), Some(reverse)).await
}
#[tauri::command]
async fn poll_access(
    id: String,
    peers: tauri::State<'_, peer::Peers>,
) -> Result<peer::ResultState, String> {
    peer::poll(&peers, &id).await
}
#[tauri::command]
async fn remote_files(
    id: String,
    peers: tauri::State<'_, peer::Peers>,
) -> Result<Vec<peer::RemoteFile>, String> {
    peer::list(&peers, &id).await
}
#[tauri::command]
async fn download_remote(
    id: String,
    file_id: String,
    receive: String,
    app: tauri::AppHandle,
    peers: tauri::State<'_, peer::Peers>,
) -> Result<String, String> {
    let report = |file: &str, received: u64, total: u64| {
        let _ = app.emit(
            "sendspan-transfer-progress",
            serde_json::json!({"direction":"receive","file":file,"sent":received,"total":total}),
        );
    };
    peer::download(&peers, &id, &file_id, &receive, Some(&report)).await
}
#[tauri::command]
async fn send_remote(
    id: String,
    path: String,
    app: tauri::AppHandle,
    peers: tauri::State<'_, peer::Peers>,
) -> Result<String, String> {
    let report = |file: &str, sent: u64, total: u64| {
        let _ = app.emit(
            "sendspan-transfer-progress",
            serde_json::json!({"file":file,"sent":sent,"total":total}),
        );
    };
    peer::send_file(&peers, &id, &path, Some(&report)).await
}
#[tauri::command]
async fn send_remote_folder(
    id: String,
    path: String,
    app: tauri::AppHandle,
    peers: tauri::State<'_, peer::Peers>,
) -> Result<usize, String> {
    let report = |file: &str, sent: u64, total: u64| {
        let _ = app.emit(
            "sendspan-transfer-progress",
            serde_json::json!({"file":file,"sent":sent,"total":total}),
        );
    };
    peer::send_folder(&peers, &id, &path, Some(&report)).await
}
#[tauri::command]
async fn send_remote_batch(
    id: String,
    paths: Vec<String>,
    app: tauri::AppHandle,
    peers: tauri::State<'_, peer::Peers>,
) -> Result<usize, String> {
    let report = |file: &str, sent: u64, total: u64| {
        let _ = app.emit(
            "sendspan-transfer-progress",
            serde_json::json!({"file":file,"sent":sent,"total":total}),
        );
    };
    peer::send_batch(&peers, &id, &paths, Some(&report)).await
}
#[tauri::command]
async fn control_remote(
    id: String,
    action: String,
    peers: tauri::State<'_, peer::Peers>,
) -> Result<(), String> {
    peer::control(&peers, &id, &action).await
}
#[tauri::command]
async fn approve_access(
    id: String,
    state: tauri::State<'_, Runtime>,
    peers: tauri::State<'_, peer::Peers>,
    discovery: tauri::State<'_, discovery::Discovery>,
) -> Result<Option<peer::Prepared>, String> {
    let guard = state.0.lock().await;
    let server = guard.as_ref().ok_or("Start sharing first")?;
    let name = server
        .status()
        .access_requests
        .into_iter()
        .find(|request| request.id == id)
        .map(|request| request.name)
        .ok_or("Request expired")?;
    let reverse = server.approve_access(&id).map_err(str::to_owned)?;
    drop(guard);
    match reverse {
        Some(invitation) => peer::connect_reverse(&peers, &invitation, name, discovery.name())
            .await
            .map(Some)
            .map_err(|error| format!("Access approved, but return connection failed: {error}")),
        None => Ok(None),
    }
}
#[tauri::command]
async fn deny_access(id: String, state: tauri::State<'_, Runtime>) -> Result<(), String> {
    state
        .0
        .lock()
        .await
        .as_ref()
        .ok_or("Start sharing first")?
        .deny_access(&id)
        .map_err(str::to_owned)
}
#[tauri::command]
async fn set_access_requests(
    enabled: bool,
    state: tauri::State<'_, Runtime>,
) -> Result<(), String> {
    state
        .0
        .lock()
        .await
        .as_ref()
        .ok_or("Start sharing first")?
        .set_access_enabled(enabled);
    Ok(())
}
#[tauri::command]
async fn revoke(id: String, peer_id: Option<String>, state: tauri::State<'_, Runtime>, peers: tauri::State<'_, peer::Peers>) -> Result<(), String> {
    if let Some(server) = state.0.lock().await.as_ref() {
        server.revoke(&id);
    }
    if let Some(peer_id) = peer_id { peer::disconnect(&peers, &peer_id).await; }
    Ok(())
}
#[tauri::command]
async fn revoke_all(state: tauri::State<'_, Runtime>, peers: tauri::State<'_, peer::Peers>) -> Result<(), String> {
    if let Some(server) = state.0.lock().await.as_ref() {
        server.revoke_all();
    }
    peer::disconnect_all(&peers).await;
    Ok(())
}
fn main() {
    tauri::Builder::default()
        .manage(Runtime::default())
        .manage(discovery::Discovery::new())
        .manage(peer::Peers(tokio::sync::Mutex::new(
            std::collections::HashMap::new(),
        )))
        .on_window_event(|window, event| {
            if matches!(event, tauri::WindowEvent::CloseRequested { .. }) {
                let state = window.state::<Runtime>();
                window.state::<discovery::Discovery>().stop_advertising();
                tauri::async_runtime::block_on(async {
                    state.0.lock().await.take();
                });
            }
        })
        .invoke_handler(tauri::generate_handler![
            pick_files,
            pick_receive,
            defaults,
            remember_receive_folder,
            set_discovery_name,
            received_files,
            nearby,
            refresh_nearby,
            set_nearby_enabled,
            prepare_peer,
            request_access,
            poll_access,
            remote_files,
            download_remote,
            send_remote,
            send_remote_folder,
            send_remote_batch,
            control_remote,
            approve_access,
            deny_access,
            set_access_requests,
            status,
            decide_upload,
            decide_batch,
            control_upload,
            control_outgoing,
            ensure_online,
            clear_shared,
            pair_again,
            revoke,
            revoke_all,
            start,
            stop
        ])
        .run(tauri::generate_context!())
        .expect("Cannot start LanShare");
}
