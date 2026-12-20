use super::*;
use axum::extract::{Path, Query};
use futures_util::StreamExt;
use sha2::{Digest, Sha256};
use std::io::{Read, Seek, Write};
use tokio::io::{AsyncReadExt, AsyncSeekExt};
use tokio_util::io::ReaderStream;

struct OutgoingGuard {
    app: App,
    id: String,
}
impl OutgoingGuard {
    fn start(app: &App, name: String, total: u64) -> (Self, Arc<OutgoingTransfer>) {
        let id = uuid::Uuid::new_v4().to_string();
        let transfer = Arc::new(OutgoingTransfer {
            name,
            total,
            sent: AtomicU64::new(0),
            paused: tokio::sync::watch::channel(false).0,
            cancel: tokio_util::sync::CancellationToken::new(),
        });
        app.0
            .outgoing
            .lock()
            .unwrap()
            .insert(id.clone(), transfer.clone());
        (
            Self {
                app: app.clone(),
                id,
            },
            transfer,
        )
    }
}
impl Drop for OutgoingGuard {
    fn drop(&mut self) {
        let transfer = self.app.0.outgoing.lock().unwrap().remove(&self.id);
        if let Some(transfer) = transfer {
            let sent = transfer.sent.load(Ordering::Relaxed);
            if sent < transfer.total {
                self.app.event(format!("Download stream ended early: {} ({} of {} bytes sent)", transfer.name, sent, transfer.total));
            }
        }
    }
}

pub(super) struct Upload {
    pub(super) owner: String,
    name: String,
    pub(super) batch_id: Option<String>,
    pub(super) batch_count: Option<usize>,
    pub(super) batch_index: Option<usize>,
    size: u64,
    offset: u64,
    temp: Option<tempfile::NamedTempFile>,
    hash: Sha256,
    done: bool,
    pub(super) decision: UploadDecision,
    pub touched: Instant,
}
#[derive(Clone, Copy, PartialEq, Eq)]
pub(super) enum UploadDecision {
    Pending,
    Approved,
    Paused,
    Rejected,
}
impl UploadDecision {
    fn as_str(self) -> &'static str {
        match self {
            Self::Pending => "pending",
            Self::Approved => "approved",
            Self::Paused => "paused",
            Self::Rejected => "rejected",
        }
    }
}
#[derive(Deserialize)]
pub(super) struct NewUpload {
    name: String,
    size: u64,
    #[serde(default)]
    batch_id: Option<String>,
    #[serde(default)]
    batch_count: Option<usize>,
    #[serde(default)]
    batch_index: Option<usize>,
}
#[derive(Serialize)]
pub(super) struct UploadStatus {
    id: String,
    offset: u64,
    size: u64,
    complete: bool,
    sha256: Option<String>,
    decision: &'static str,
}
impl Upload {
    pub(super) fn is_done(&self) -> bool {
        self.done
    }
    pub(super) fn incoming_status(&self, id: String) -> IncomingStatus {
        IncomingStatus {
            id,
            name: self.name.clone(),
            size: self.size,
            received: self.offset,
            decision: self.decision.as_str(),
            batch_id: self.batch_id.clone(),
            batch_count: self.batch_count,
            batch_index: self.batch_index,
        }
    }
    pub(super) fn decide(&mut self, accept: bool) -> Result<(), &'static str> {
        if self.done || self.decision != UploadDecision::Pending {
            return Err("Transfer already decided");
        }
        self.decision = if accept {
            UploadDecision::Approved
        } else {
            UploadDecision::Rejected
        };
        if !accept {
            // Rejection must release the temporary file immediately; retain only
            // a short status record so the sender can observe the decision.
            self.temp.take();
        }
        self.touched = Instant::now();
        Ok(())
    }
    pub(super) fn control(&mut self, action: &str) -> Result<(), &'static str> {
        self.decision = match (self.decision, action) {
            (UploadDecision::Approved, "pause") => UploadDecision::Paused,
            (UploadDecision::Paused, "resume") => UploadDecision::Approved,
            (
                UploadDecision::Pending | UploadDecision::Approved | UploadDecision::Paused,
                "cancel",
            ) => UploadDecision::Rejected,
            _ => return Err("Transfer cannot be changed in its current state"),
        };
        if self.decision == UploadDecision::Rejected {
            self.temp.take();
        }
        self.touched = Instant::now();
        Ok(())
    }
    fn status(&self, id: String) -> UploadStatus {
        UploadStatus {
            id,
            offset: self.offset,
            size: self.size,
            complete: self.done,
            sha256: self.done.then(|| hex::encode(self.hash.clone().finalize())),
            decision: self.decision.as_str(),
        }
    }
    pub(super) fn expired(&self) -> bool {
        let limit = if self.done || self.decision == UploadDecision::Rejected {
            Duration::from_secs(60)
        } else {
            Duration::from_secs(900)
        };
        self.touched.elapsed() >= limit
    }
}
fn valid_relative(name: &str) -> bool {
    !name.is_empty()
        && name.len() <= 1024
        && name.split('/').count() <= 32
        && name.split('/').all(files::safe_name)
}
fn lookup(
    app: &App,
    headers: &HeaderMap,
    id: &str,
) -> ApiResult<(String, Arc<tokio::sync::Mutex<Upload>>)> {
    let owner = authorize(app, headers, false)?;
    let upload = app.0.uploads.lock().unwrap().get(id).cloned().ok_or((
        StatusCode::NOT_FOUND,
        "Upload expired; select the file again",
    ))?;
    Ok((owner, upload))
}
fn own(upload: &Upload, owner: &str) -> ApiResult<()> {
    if upload.owner != owner {
        Err((StatusCode::NOT_FOUND, "Upload not found"))
    } else {
        Ok(())
    }
}
pub(super) async fn create(
    State(app): State<App>,
    headers: HeaderMap,
    body: Body,
) -> ApiResult<Json<UploadStatus>> {
    let owner = authorize(&app, &headers, true)?;
    let bytes = axum::body::to_bytes(body, 4096)
        .await
        .map_err(|_| (StatusCode::BAD_REQUEST, "Upload metadata too large"))?;
    let input: NewUpload = serde_json::from_slice(&bytes)
        .map_err(|_| (StatusCode::BAD_REQUEST, "Invalid upload metadata"))?;
    if !valid_relative(&input.name) {
        return Err((StatusCode::BAD_REQUEST, "Invalid filename"));
    }
    if input.batch_id.is_some() != input.batch_count.is_some()
        || input.batch_id.is_some() != input.batch_index.is_some()
        || input
            .batch_id
            .as_ref()
            .is_some_and(|id| uuid::Uuid::parse_str(id).is_err())
        || input
            .batch_count
            .is_some_and(|count| !(2..=64).contains(&count))
        || input
            .batch_index
            .zip(input.batch_count)
            .is_some_and(|(index, count)| index >= count)
    {
        return Err((StatusCode::BAD_REQUEST, "Invalid transfer batch"));
    }
    if fs2::available_space(&app.0.receive).unwrap_or(0)
        < input.size.saturating_add(64 * 1024 * 1024)
    {
        return Err((StatusCode::INSUFFICIENT_STORAGE, "Not enough disk space"));
    }
    let mut uploads = app.0.uploads.lock().unwrap();
    uploads.retain(|_, upload| match upload.try_lock() {
        Ok(upload) => !upload.expired(),
        Err(_) => true,
    });
    if uploads.len() >= 64 {
        return Err((
            StatusCode::TOO_MANY_REQUESTS,
            "Too many pending uploads; cancel or wait for expiry",
        ));
    }
    let temp = tempfile::NamedTempFile::new_in(&app.0.receive)
        .map_err(|_| (StatusCode::INSUFFICIENT_STORAGE, "Cannot create upload"))?;
    let id = uuid::Uuid::new_v4().to_string();
    let upload = Upload {
        owner,
        name: input.name,
        batch_id: input.batch_id,
        batch_count: input.batch_count,
        batch_index: input.batch_index,
        size: input.size,
        offset: 0,
        temp: Some(temp),
        hash: Sha256::new(),
        done: false,
        decision: UploadDecision::Pending,
        touched: Instant::now(),
    };
    let status = upload.status(id.clone());
    uploads.insert(id, Arc::new(tokio::sync::Mutex::new(upload)));
    Ok(Json(status))
}
pub(super) async fn offset(
    State(app): State<App>,
    headers: HeaderMap,
    Path(id): Path<String>,
) -> ApiResult<Json<UploadStatus>> {
    let (owner, upload) = lookup(&app, &headers, &id)?;
    let upload = upload.lock().await;
    own(&upload, &owner)?;
    Ok(Json(upload.status(id)))
}
pub(super) async fn chunk(
    State(app): State<App>,
    headers: HeaderMap,
    Path(id): Path<String>,
    body: Body,
) -> ApiResult<Json<UploadStatus>> {
    let (owner, upload) = lookup(&app, &headers, &id)?;
    let _permit = app
        .0
        .slots
        .clone()
        .try_acquire_owned()
        .map_err(|_| (StatusCode::TOO_MANY_REQUESTS, "Transfer limit reached"))?;
    let offset = headers
        .get("upload-offset")
        .and_then(|v| v.to_str().ok())
        .and_then(|v| v.parse::<u64>().ok())
        .ok_or((StatusCode::BAD_REQUEST, "Upload-Offset required"))?;
    let expected_hash = headers
        .get("x-chunk-sha256")
        .and_then(|v| v.to_str().ok())
        .ok_or((StatusCode::BAD_REQUEST, "Chunk hash required"))?;
    {
        let upload = upload.lock().await;
        own(&upload, &owner)?;
        if upload.decision == UploadDecision::Paused {
            return Err((StatusCode::TOO_MANY_REQUESTS, "Transfer paused by receiver"));
        }
        if upload.decision != UploadDecision::Approved {
            return Err((StatusCode::FORBIDDEN, "Transfer has not been accepted"));
        }
        if upload.done || upload.offset != offset {
            return Err((StatusCode::CONFLICT, "Query upload offset before retrying"));
        }
    }
    let bytes = tokio::time::timeout(Duration::from_secs(30), axum::body::to_bytes(body, CHUNK))
        .await
        .map_err(|_| (StatusCode::REQUEST_TIMEOUT, "Chunk timed out"))?
        .map_err(|_| {
            (
                StatusCode::PAYLOAD_TOO_LARGE,
                "Chunk exceeds 4 MiB or was interrupted",
            )
        })?;
    if bytes.is_empty() || hex::encode(Sha256::digest(&bytes)) != expected_hash {
        return Err((StatusCode::BAD_REQUEST, "Chunk checksum mismatch"));
    }
    if fs2::available_space(&app.0.receive).unwrap_or(0) < bytes.len() as u64 + 64 * 1024 * 1024 {
        return Err((StatusCode::INSUFFICIENT_STORAGE, "Disk reserve reached"));
    }
    tokio::task::spawn_blocking(move || {
        let mut upload = upload.blocking_lock();
        own(&upload, &owner)?;
        if upload.decision == UploadDecision::Paused {
            return Err((StatusCode::TOO_MANY_REQUESTS, "Transfer paused by receiver"));
        }
        if upload.decision != UploadDecision::Approved {
            return Err((StatusCode::FORBIDDEN, "Transfer has not been accepted"));
        }
        if upload.done || upload.offset != offset {
            return Err((StatusCode::CONFLICT, "Upload offset changed"));
        }
        if bytes.len() as u64 > upload.size - upload.offset {
            return Err((
                StatusCode::PAYLOAD_TOO_LARGE,
                "Chunk exceeds declared file size",
            ));
        }
        let file = upload
            .temp
            .as_mut()
            .ok_or((StatusCode::CONFLICT, "Upload already completed"))?
            .as_file_mut();
        file.seek(std::io::SeekFrom::Start(offset))
            .and_then(|_| file.write_all(&bytes))
            .map_err(|_| (StatusCode::INSUFFICIENT_STORAGE, "Cannot write chunk"))?;
        upload.hash.update(&bytes);
        upload.offset += bytes.len() as u64;
        app.0
            .received
            .fetch_add(bytes.len() as u64, Ordering::Relaxed);
        upload.touched = Instant::now();
        Ok(Json(upload.status(id)))
    })
    .await
    .map_err(|_| (StatusCode::INTERNAL_SERVER_ERROR, "Upload worker failed"))?
}
pub(super) async fn complete(
    State(app): State<App>,
    headers: HeaderMap,
    Path(id): Path<String>,
) -> ApiResult<Json<UploadStatus>> {
    let (owner, upload) = lookup(&app, &headers, &id)?;
    tokio::task::spawn_blocking(move || {
        let mut upload = upload.blocking_lock();
        own(&upload, &owner)?;
        if upload.decision != UploadDecision::Approved
            && !(upload.decision == UploadDecision::Paused && upload.offset == upload.size)
        {
            return Err((StatusCode::FORBIDDEN, "Transfer has not been accepted"));
        }
        if upload.done {
            return Ok(Json(upload.status(id)));
        }
        if upload.offset != upload.size {
            return Err((StatusCode::CONFLICT, "Upload is incomplete"));
        }
        let destination = app.0.receive.join(&upload.name);
        let parent = destination.parent().unwrap();
        // Walk one component at a time, validating and pinning before descending.
        let mut current = app.0.receive.clone();
        let mut pins = Vec::new();
        for part in parent
            .strip_prefix(&app.0.receive)
            .map_err(|_| (StatusCode::FORBIDDEN, "Invalid destination"))?
            .components()
        {
            current.push(part);
            match std::fs::create_dir(&current) {
                Ok(()) => {}
                Err(e) if e.kind() == std::io::ErrorKind::AlreadyExists => {}
                Err(_) => return Err((StatusCode::INSUFFICIENT_STORAGE, "Cannot create folder")),
            };
            files::checked_path(&current)
                .map_err(|_| (StatusCode::FORBIDDEN, "Unsafe destination folder"))?;
            pins.extend(
                files::pin_directories(&current)
                    .map_err(|_| (StatusCode::FORBIDDEN, "Cannot lock destination folder"))?,
            );
        }
        let temp = upload
            .temp
            .take()
            .ok_or((StatusCode::CONFLICT, "Upload already completed"))?;
        if temp.as_file().sync_all().is_err() {
            upload.temp = Some(temp);
            return Err((StatusCode::INSUFFICIENT_STORAGE, "Cannot flush file"));
        }
        if let Err(error) = temp.persist_noclobber(destination) {
            upload.temp = Some(error.file);
            return Err((
                StatusCode::CONFLICT,
                "File already exists or cannot be saved",
            ));
        }
        upload.done = true;
        upload.touched = Instant::now();
        app.event(format!(
            "Received {} ({:.1} MiB)",
            upload.name,
            upload.size as f64 / 1_048_576.0
        ));
        Ok(Json(upload.status(id)))
    })
    .await
    .map_err(|_| (StatusCode::INTERNAL_SERVER_ERROR, "Save worker failed"))?
}
pub(super) async fn cancel(
    State(app): State<App>,
    headers: HeaderMap,
    Path(id): Path<String>,
) -> ApiResult<StatusCode> {
    let (owner, upload) = lookup(&app, &headers, &id)?;
    let upload = upload.lock().await;
    own(&upload, &owner)?;
    app.0.uploads.lock().unwrap().remove(&id);
    Ok(StatusCode::NO_CONTENT)
}

pub fn byte_range(value: &str, size: u64) -> Option<(u64, u64)> {
    if size == 0 {
        return None;
    }
    let (left, right) = value.strip_prefix("bytes=")?.split_once('-')?;
    if left.is_empty() {
        let suffix = right.parse::<u64>().ok()?.min(size);
        return (suffix > 0).then_some((size - suffix, suffix));
    }
    let start = left.parse::<u64>().ok()?;
    let end = if right.is_empty() {
        size - 1
    } else {
        right.parse::<u64>().ok()?.min(size - 1)
    };
    (start <= end && start < size).then(|| (start, end - start + 1))
}
pub(super) async fn download(
    State(app): State<App>,
    headers: HeaderMap,
    Path(id): Path<String>,
) -> ApiResult<Response> {
    let shared = app.0.shared.read().unwrap().clone();
    let entry = shared
        .files
        .iter()
        .find(|f| f.id == id)
        .cloned()
        .ok_or((StatusCode::NOT_FOUND, "File not shared"))?;
    // Chrome may open a follow-up download or a range retry before the prior
    // response has released its slot. Queue briefly instead of failing it.
    let permit = tokio::time::timeout(
        std::time::Duration::from_secs(60),
        app.0.slots.clone().acquire_owned(),
    )
    .await
    .map_err(|_| (StatusCode::SERVICE_UNAVAILABLE, "Transfer queue timed out"))?
    .map_err(|_| (StatusCode::SERVICE_UNAVAILABLE, "Transfer service stopped"))?;
    let path = entry.path.clone();
    let file = tokio::task::spawn_blocking(move || files::open_shared(&path))
        .await
        .map_err(|_| (StatusCode::INTERNAL_SERVER_ERROR, "Read worker failed"))?
        .map_err(|_| (StatusCode::NOT_FOUND, "File unavailable"))?;
    let size = file
        .metadata()
        .map_err(|_| (StatusCode::INTERNAL_SERVER_ERROR, "Cannot read file"))?
        .len();
    let mut file = tokio::fs::File::from_std(file);
    let requested = headers.get(header::RANGE).and_then(|v| v.to_str().ok());
    let (start, length) = match requested {
        Some(value) => match byte_range(value, size) {
            Some(range) => range,
            None => {
                return Ok((
                    StatusCode::RANGE_NOT_SATISFIABLE,
                    [(header::CONTENT_RANGE, format!("bytes */{size}"))],
                )
                    .into_response())
            }
        },
        None => (0, size),
    };
    file.seek(std::io::SeekFrom::Start(start))
        .await
        .map_err(|_| (StatusCode::INTERNAL_SERVER_ERROR, "Cannot seek"))?;
    let stream = ReaderStream::with_capacity(file.take(length), 1024 * 1024);
    let sent = app.0.clone();
    let (guard, progress) = OutgoingGuard::start(&app, entry.name.clone(), length);
    let paused = progress.paused.subscribe();
    let cancel = progress.cancel.clone();
    let stream = futures_util::stream::unfold(
        (
            stream, permit, sent, shared, guard, progress, paused, cancel,
        ),
        |(mut stream, permit, sent, shared, guard, progress, mut paused, cancel)| async move {
            while *paused.borrow() {
                tokio::select! { _ = cancel.cancelled() => return None, changed = paused.changed() => if changed.is_err() { return None } }
            }
            let chunk = tokio::select! {
                _ = cancel.cancelled() => return None,
                chunk = tokio::time::timeout(Duration::from_secs(60), stream.next()) => match chunk {
                    Ok(chunk) => chunk,
                    Err(_) => return None,
                },
            };
            chunk.map(|chunk| {
                if let Ok(ref bytes) = chunk {
                    sent.sent.fetch_add(bytes.len() as u64, Ordering::Relaxed);
                    progress
                        .sent
                        .fetch_add(bytes.len() as u64, Ordering::Relaxed);
                }
                (
                    chunk,
                    (
                        stream, permit, sent, shared, guard, progress, paused, cancel,
                    ),
                )
            })
        },
    );
    let name = entry.name.rsplit('/').next().unwrap_or("download");
    let disposition = format!(
        "attachment; filename*=UTF-8''{}",
        percent_encoding::utf8_percent_encode(name, percent_encoding::NON_ALPHANUMERIC)
    );
    let mut response = (
        [
            (header::CONTENT_TYPE, "application/octet-stream".to_owned()),
            (header::CONTENT_LENGTH, length.to_string()),
            (header::ACCEPT_RANGES, "bytes".into()),
            (header::CONTENT_DISPOSITION, disposition),
        ],
        Body::from_stream(stream),
    )
        .into_response();
    if requested.is_some() {
        *response.status_mut() = StatusCode::PARTIAL_CONTENT;
        response.headers_mut().insert(
            header::CONTENT_RANGE,
            format!("bytes {start}-{}/{size}", start + length - 1)
                .parse()
                .unwrap(),
        );
    }
    app.event(format!("Sending {}", entry.name));
    Ok(response)
}
#[derive(Deserialize)]
pub(super) struct ArchiveQuery {
    prefix: Option<String>,
    ids: Option<String>,
    name: Option<String>,
}
fn archive_entries(shared: &SharedSet, query: &ArchiveQuery) -> ApiResult<Vec<SharedFile>> {
    if query.prefix.is_some() && query.ids.is_some() {
        return Err((StatusCode::BAD_REQUEST, "Choose a folder or selected files"));
    }
    if let Some(ids) = &query.ids {
        if ids.len() > 64 * 37 {
            return Err((StatusCode::BAD_REQUEST, "Select at most 64 files"));
        }
        let wanted: Vec<&str> = ids.split(',').collect();
        if wanted.is_empty() || wanted.len() > 64 || wanted.iter().any(|id| uuid::Uuid::parse_str(id).is_err()) {
            return Err((StatusCode::BAD_REQUEST, "Select 1 to 64 valid files"));
        }
        let unique: std::collections::HashSet<_> = wanted.iter().copied().collect();
        if unique.len() != wanted.len() {
            return Err((StatusCode::BAD_REQUEST, "Duplicate file selection"));
        }
        let entries: Vec<_> = shared.files.iter().filter(|entry| unique.contains(entry.id.as_str())).cloned().collect();
        if entries.len() != unique.len() {
            return Err((StatusCode::NOT_FOUND, "A selected file is no longer shared; refresh the list"));
        }
        return Ok(entries);
    }
    Ok(shared.files.iter().filter(|entry| query.prefix.as_ref().is_none_or(|prefix| entry.name.starts_with(&format!("{prefix}/")))).cloned().collect())
}
fn archive_filename(query: &ArchiveQuery, entries: &[SharedFile]) -> ApiResult<String> {
    let default_name = if entries.len()==1 {
        let filename = entries[0].name.rsplit('/').next().unwrap_or("SendSpan");
        format!("{}.zip", filename.rsplit_once('.').map(|(stem, _)| stem).unwrap_or(filename))
    } else { "SendSpan-files.zip".into() };
    let name = query.name.as_deref().filter(|name| !name.trim().is_empty())
        .map(|name| if name.to_ascii_lowercase().ends_with(".zip") { name.to_owned() } else { format!("{name}.zip") })
        .unwrap_or(default_name);
    if !files::safe_name(&name) { return Err((StatusCode::BAD_REQUEST, "Invalid ZIP filename")); }
    Ok(name)
}
#[cfg(test)]
mod archive_selection_tests {
    use super::*;
    #[test]
    fn selected_archive_rejects_unknown_and_duplicate_ids() {
        let id = uuid::Uuid::new_v4().to_string();
        let shared = SharedSet { files: vec![SharedFile { id: id.clone(), name: "a.txt".into(), size: 1, path: PathBuf::from("a.txt") }], _pins: vec![] };
        let selected = archive_entries(&shared, &ArchiveQuery { prefix: None, ids: Some(id.clone()), name: None }).unwrap();
        assert_eq!(selected.len(), 1);
        assert_eq!(archive_filename(&ArchiveQuery { prefix: None, ids: None, name: None }, &selected).unwrap(), "a.zip");
        assert_eq!(archive_filename(&ArchiveQuery { prefix: None, ids: None, name: Some("My movies".into()) }, &selected).unwrap(), "My movies.zip");
        assert_eq!(archive_filename(&ArchiveQuery { prefix: None, ids: None, name: Some("../bad".into()) }, &selected).err().unwrap().0, StatusCode::BAD_REQUEST);
        assert_eq!(archive_entries(&shared, &ArchiveQuery { prefix: None, ids: Some(format!("{id},{id}")), name: None }).err().unwrap().0, StatusCode::BAD_REQUEST);
        assert_eq!(archive_entries(&shared, &ArchiveQuery { prefix: None, ids: Some(uuid::Uuid::new_v4().to_string()), name: None }).err().unwrap().0, StatusCode::NOT_FOUND);
    }
}
static ARCHIVE_BUILD_SLOTS: std::sync::LazyLock<Arc<tokio::sync::Semaphore>> =
    std::sync::LazyLock::new(|| Arc::new(tokio::sync::Semaphore::new(1)));

struct ArchiveBuildGuard(tokio_util::sync::CancellationToken);
impl Drop for ArchiveBuildGuard {
    fn drop(&mut self) { self.0.cancel(); }
}

pub(super) async fn archive(
    State(app): State<App>,
    Query(query): Query<ArchiveQuery>,
) -> ApiResult<Response> {
    let build_permit = tokio::time::timeout(
        std::time::Duration::from_secs(60),
        ARCHIVE_BUILD_SLOTS.clone().acquire_owned(),
    )
    .await
    .map_err(|_| (StatusCode::SERVICE_UNAVAILABLE, "Transfer queue timed out"))?
    .map_err(|_| (StatusCode::SERVICE_UNAVAILABLE, "Transfer service stopped"))?;
    let shared = app.0.shared.read().unwrap().clone();
    let entries = archive_entries(&shared, &query)?;
    let archive_name = archive_filename(&query, &entries)?;
    let total = entries
        .iter()
        .try_fold(0u64, |sum, e| sum.checked_add(e.size))
        .ok_or((StatusCode::PAYLOAD_TOO_LARGE, "Archive too large"))?;
    if fs2::available_space(&app.0.receive).unwrap_or(0) < total.saturating_add(64 * 1024 * 1024) {
        return Err((
            StatusCode::INSUFFICIENT_STORAGE,
            "ZIP requires enough free disk space",
        ));
    }
    let receive = app.0.receive.clone();
    let build_guard = ArchiveBuildGuard(app.0.stop.child_token());
    let cancel = build_guard.0.clone();
    let progress = Arc::new(AtomicU64::new(0));
    let worker_progress = progress.clone();
    let worker = tokio::task::spawn_blocking(move || -> ApiResult<_> {
        let _build_permit = build_permit;
        let _shared = shared;
        let mut temp = tempfile::NamedTempFile::new_in(receive)
            .map_err(|_| (StatusCode::INSUFFICIENT_STORAGE, "Cannot create archive"))?;
        {
            let mut zip = zip::ZipWriter::new(temp.as_file_mut());
            let options = zip::write::SimpleFileOptions::default()
                .compression_method(zip::CompressionMethod::Stored);
            let mut buffer = vec![0u8; 1024 * 1024];
            for entry in entries {
                zip.start_file(entry.name, options)
                    .map_err(|_| (StatusCode::INTERNAL_SERVER_ERROR, "Cannot archive file"))?;
                let mut file = files::open_shared(&entry.path)
                    .map_err(|_| (StatusCode::NOT_FOUND, "File unavailable"))?;
                loop {
                    if cancel.is_cancelled() {
                        return Err((StatusCode::REQUEST_TIMEOUT, "Archive cancelled"));
                    }
                    let n = file
                        .read(&mut buffer)
                        .map_err(|_| (StatusCode::INTERNAL_SERVER_ERROR, "Cannot read file"))?;
                    if n == 0 {
                        break;
                    }
                    zip.write_all(&buffer[..n])
                        .map_err(|_| (StatusCode::INSUFFICIENT_STORAGE, "Cannot write archive"))?;
                    worker_progress.fetch_add(n as u64, Ordering::Relaxed);
                }
            }
            zip.finish()
                .map_err(|_| (StatusCode::INSUFFICIENT_STORAGE, "Cannot finish archive"))?;
        }
        temp.as_file_mut()
            .rewind()
            .map_err(|_| (StatusCode::INTERNAL_SERVER_ERROR, "Cannot seek archive"))?;
        Ok(temp)
    });
    tokio::pin!(worker);
    let mut last_progress = 0;
    let mut idle_ticks = 0;
    let temp = loop {
        tokio::select! {
            result = &mut worker => {
                break result.map_err(|_| (StatusCode::INTERNAL_SERVER_ERROR, "Archive worker failed"))??;
            }
            _ = tokio::time::sleep(Duration::from_secs(30)) => {
                let current = progress.load(Ordering::Relaxed);
                idle_ticks = if current == last_progress { idle_ticks + 1 } else { 0 };
                last_progress = current;
                if idle_ticks >= 3 {
                    return Err((StatusCode::REQUEST_TIMEOUT, "Archive build stalled"));
                }
            }
        }
    };
    drop(build_guard);
    let permit = tokio::time::timeout(
        Duration::from_secs(60), app.0.slots.clone().acquire_owned(),
    ).await
        .map_err(|_| (StatusCode::SERVICE_UNAVAILABLE, "Transfer queue timed out"))?
        .map_err(|_| (StatusCode::SERVICE_UNAVAILABLE, "Transfer service stopped"))?;
    let size = temp
        .as_file()
        .metadata()
        .map_err(|_| (StatusCode::INTERNAL_SERVER_ERROR, "Cannot read archive"))?
        .len();
    let file = tokio::fs::File::from_std(
        temp.reopen()
            .map_err(|_| (StatusCode::INTERNAL_SERVER_ERROR, "Cannot open archive"))?,
    );
    let stream = ReaderStream::with_capacity(file, 1024 * 1024);
    let (guard, progress) = OutgoingGuard::start(&app, archive_name.clone(), size);
    let paused = progress.paused.subscribe();
    let cancel = progress.cancel.clone();
    let sent = app.0.clone();
    let stream = futures_util::stream::unfold(
        (stream, temp, permit, guard, progress, sent, paused, cancel),
        |(mut stream, temp, permit, guard, progress, sent, mut paused, cancel)| async move {
            while *paused.borrow() {
                tokio::select! { _ = cancel.cancelled() => return None, changed = paused.changed() => if changed.is_err() { return None } }
            }
            let chunk = tokio::select! {
                _ = cancel.cancelled() => return None,
                chunk = tokio::time::timeout(Duration::from_secs(60), stream.next()) => match chunk {
                    Ok(chunk) => chunk,
                    Err(_) => return None,
                },
            };
            chunk.map(|chunk| {
                if let Ok(ref bytes) = chunk {
                    sent.sent.fetch_add(bytes.len() as u64, Ordering::Relaxed);
                    progress
                        .sent
                        .fetch_add(bytes.len() as u64, Ordering::Relaxed);
                }
                (
                    chunk,
                    (stream, temp, permit, guard, progress, sent, paused, cancel),
                )
            })
        },
    );
    Ok((
        [
            (header::CONTENT_TYPE, "application/zip".to_owned()),
            (header::CONTENT_LENGTH, size.to_string()),
            (
                header::CONTENT_DISPOSITION,
                format!("attachment; filename*=UTF-8''{}", percent_encoding::utf8_percent_encode(&archive_name, percent_encoding::NON_ALPHANUMERIC)),
            ),
        ],
        Body::from_stream(stream),
    )
        .into_response())
}
