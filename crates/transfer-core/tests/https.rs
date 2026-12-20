use lanshare_core::{byte_range, safe_name, Server};
use reqwest::{Client, StatusCode};
use serde_json::{json, Value};
use sha2::{Digest, Sha256};
use std::time::Duration;

struct Fixture {
    server: Server,
    client: Client,
    origin: String,
    root: tempfile::TempDir,
}
impl Fixture {
    async fn new() -> Self {
        let root = tempfile::tempdir().unwrap();
        let source = root.path().join("source");
        std::fs::create_dir(&source).unwrap();
        std::fs::write(source.join("report's.txt"), b"0123456789").unwrap();
        let server = lanshare_core::start(
            "127.0.0.1:0".parse().unwrap(),
            vec![source],
            root.path().join("received"),
        )
        .await
        .unwrap();
        let client = Client::builder()
            .add_root_certificate(reqwest::Certificate::from_der(&server.certificate_der).unwrap())
            .no_proxy()
            .timeout(Duration::from_secs(10))
            .build()
            .unwrap();
        let origin = server.url.split("/#").next().unwrap().to_owned();
        Self {
            server,
            client,
            origin,
            root,
        }
    }
    async fn pair(&self, url: &str) -> String {
        let secret = url.split("#pair=").nth(1).unwrap();
        let response = self
            .client
            .post(format!("{}/api/pair", self.origin))
            .header("Origin", &self.origin)
            .json(&json!({"secret":secret}))
            .send()
            .await
            .unwrap();
        assert_eq!(response.status(), StatusCode::OK);
        let cookie = response.headers()["set-cookie"].to_str().unwrap();
        assert!(cookie.contains("Secure; HttpOnly; SameSite=Strict"));
        cookie.split(';').next().unwrap().to_owned()
    }
    async fn create(&self, cookie: &str, name: &str, size: u64) -> Value {
        let response = self
            .client
            .post(format!("{}/api/uploads", self.origin))
            .header("Origin", &self.origin)
            .header("Cookie", cookie)
            .json(&json!({"name":name,"size":size}))
            .send()
            .await
            .unwrap();
        assert_eq!(
            response.status(),
            StatusCode::OK,
            "{}",
            response.text().await.unwrap()
        );
        let created: Value = response.json().await.unwrap();
        self.server
            .decide_upload(created["id"].as_str().unwrap(), true)
            .await
            .unwrap();
        created
    }
    async fn chunk(&self, cookie: &str, id: &str, offset: u64, bytes: &[u8]) -> reqwest::Response {
        self.client
            .put(format!("{}/api/uploads/{id}", self.origin))
            .header("Origin", &self.origin)
            .header("Cookie", cookie)
            .header("Upload-Offset", offset)
            .header("X-Chunk-SHA256", hex::encode(Sha256::digest(bytes)))
            .body(bytes.to_vec())
            .send()
            .await
            .unwrap()
    }
    async fn complete(&self, cookie: &str, id: &str) -> reqwest::Response {
        self.client
            .post(format!("{}/api/uploads/{id}/complete", self.origin))
            .header("Origin", &self.origin)
            .header("Cookie", cookie)
            .send()
            .await
            .unwrap()
    }
}

// Loopback measures protocol/CPU/disk overhead, not Wi-Fi or Ethernet capacity.
// Run with: cargo test -p lanshare-core --release --test https throughput_smoke -- --ignored --nocapture
#[tokio::test]
#[ignore = "manual release-mode throughput measurement"]
async fn throughput_smoke() {
    let fixture = Fixture::new().await;
    let cookie = fixture.pair(&fixture.server.url).await;
    let client = Client::builder()
        .add_root_certificate(
            reqwest::Certificate::from_der(&fixture.server.certificate_der).unwrap(),
        )
        .no_proxy()
        .build()
        .unwrap();
    let chunk = vec![0x5a; 4 * 1024 * 1024];
    let size = 128 * 1024 * 1024u64;
    let created = fixture.create(&cookie, "benchmark.bin", size).await;
    let id = created["id"].as_str().unwrap();
    let start = std::time::Instant::now();
    for offset in (0..size).step_by(chunk.len()) {
        let response = client
            .put(format!("{}/api/uploads/{id}", fixture.origin))
            .header("Origin", &fixture.origin)
            .header("Cookie", &cookie)
            .header("Upload-Offset", offset)
            .header("X-Chunk-SHA256", hex::encode(Sha256::digest(&chunk)))
            .body(chunk.clone())
            .send()
            .await
            .unwrap();
        assert_eq!(response.status(), StatusCode::OK, "{offset}");
    }
    assert_eq!(fixture.complete(&cookie, id).await.status(), StatusCode::OK);
    let upload_secs = start.elapsed().as_secs_f64();
    let shared = fixture.root.path().join("benchmark-download.bin");
    std::fs::write(&shared, vec![0x5a; size as usize]).unwrap();
    fixture.server.replace_shared(vec![shared]).await.unwrap();
    let files: Value = client
        .get(format!("{}/api/files", fixture.origin))
        .header("Cookie", &cookie)
        .send()
        .await
        .unwrap()
        .json()
        .await
        .unwrap();
    let file_id = files[0]["id"].as_str().unwrap();
    let start = std::time::Instant::now();
    let mut response = client
        .get(format!("{}/api/files/{file_id}", fixture.origin))
        .header("Cookie", &cookie)
        .send()
        .await
        .unwrap();
    let mut received = 0u64;
    while let Some(bytes) = response.chunk().await.unwrap() {
        received += bytes.len() as u64;
    }
    assert_eq!(received, size);
    let download_secs = start.elapsed().as_secs_f64();
    println!(
        "loopback upload {:.1} MiB/s; download {:.1} MiB/s (128 MiB each)",
        128.0 / upload_secs,
        128.0 / download_secs
    );
    fixture.server.shutdown().await;
}
#[test]
fn path_and_range_rules() {
    for name in [
        "../x",
        "a/b",
        "a\\b",
        "CON.txt",
        "NUL",
        "COM1",
        "LPT².txt",
        "CON .txt",
        "x:y",
        "x.",
        "x ",
        "",
        "x\n",
    ] {
        assert!(!safe_name(name), "{name}");
    }
    for name in ["report's.txt", "नमस्ते.txt", "safe-file.zip"] {
        assert!(safe_name(name));
    }
    assert_eq!(byte_range("bytes=2-4", 10), Some((2, 3)));
    assert_eq!(byte_range("bytes=-3", 10), Some((7, 3)));
    assert_eq!(byte_range("bytes=8-99", 10), Some((8, 2)));
    assert_eq!(byte_range("bytes=0-", 0), None);
    for range in [
        "bytes=10-",
        "bytes=4-2",
        "bytes=-0",
        "bytes=0-1,3-4",
        "bytes=x-y",
    ] {
        assert_eq!(byte_range(range, 10), None);
    }
}

#[tokio::test]
async fn incoming_upload_requires_acceptance_and_rejection_blocks_bytes() {
    let fixture = Fixture::new().await;
    let cookie = fixture.pair(&fixture.server.url).await;
    let created: Value = fixture
        .client
        .post(format!("{}/api/uploads", fixture.origin))
        .header("Origin", &fixture.origin)
        .header("Cookie", &cookie)
        .json(&json!({"name":"declined.bin","size":4}))
        .send()
        .await
        .unwrap()
        .json()
        .await
        .unwrap();
    let id = created["id"].as_str().unwrap();
    assert_eq!(created["decision"], "pending");
    assert_eq!(fixture.server.status().incoming[0].name, "declined.bin");
    assert_eq!(
        fixture.chunk(&cookie, id, 0, b"test").await.status(),
        StatusCode::FORBIDDEN
    );
    fixture.server.decide_upload(id, false).await.unwrap();
    assert_eq!(
        fixture.chunk(&cookie, id, 0, b"test").await.status(),
        StatusCode::FORBIDDEN
    );
    assert!(!fixture.root.path().join("received/declined.bin").exists());
    fixture.server.shutdown().await;
}
#[tokio::test]
async fn batch_requires_one_complete_owner_matched_approval() {
    let fixture = Fixture::new().await;
    let cookie = fixture.pair(&fixture.server.url).await;
    let batch = uuid::Uuid::new_v4().to_string();
    let mut ids = Vec::new();
    for index in 0..2 {
        let response = fixture
            .client
            .post(format!("{}/api/uploads", fixture.origin))
            .header("Origin", &fixture.origin)
            .header("Cookie", &cookie)
            .json(&json!({"name":format!("part{index}.bin"),"size":4,
                "batch_id":batch,"batch_count":2,"batch_index":index}))
            .send()
            .await
            .unwrap();
        assert_eq!(response.status(), StatusCode::OK);
        let created: Value = response.json().await.unwrap();
        ids.push(created["id"].as_str().unwrap().to_owned());
    }
    assert!(fixture.server.decide_batch(&ids[..1], true).await.is_err());
    assert_eq!(
        fixture.chunk(&cookie, &ids[0], 0, b"test").await.status(),
        StatusCode::FORBIDDEN
    );
    fixture.server.decide_batch(&ids, true).await.unwrap();
    for id in &ids {
        assert_eq!(
            fixture.chunk(&cookie, id, 0, b"test").await.status(),
            StatusCode::OK
        );
    }
    fixture.server.shutdown().await;
}
#[tokio::test]
async fn receiver_can_pause_resume_and_cancel_without_publishing_partial_file() {
    let fixture = Fixture::new().await;
    let cookie = fixture.pair(&fixture.server.url).await;
    let created = fixture.create(&cookie, "controlled.bin", 8).await;
    let id = created["id"].as_str().unwrap();
    fixture.server.control_upload(id, "pause").await.unwrap();
    assert_eq!(
        fixture.chunk(&cookie, id, 0, b"test").await.status(),
        StatusCode::TOO_MANY_REQUESTS
    );
    fixture.server.control_upload(id, "resume").await.unwrap();
    assert_eq!(
        fixture.chunk(&cookie, id, 0, b"test").await.status(),
        StatusCode::OK
    );
    assert_eq!(fixture.server.status().incoming[0].received, 4);
    fixture.server.control_upload(id, "cancel").await.unwrap();
    assert!(fixture.server.status().incoming.is_empty());
    assert_eq!(
        fixture.chunk(&cookie, id, 4, b"more").await.status(),
        StatusCode::NOT_FOUND
    );
    assert!(!fixture.root.path().join("received/controlled.bin").exists());
    fixture.server.shutdown().await;
}
#[tokio::test]
async fn tls_pairing_auth_and_revocation() {
    let f = Fixture::new().await;
    assert!(
        Client::builder()
            .no_proxy()
            .build()
            .unwrap()
            .get(&f.origin)
            .send()
            .await
            .is_err(),
        "Untrusted TLS certificate must be rejected"
    );
    assert_eq!(
        f.client
            .get(format!("{}/api/files", f.origin))
            .send()
            .await
            .unwrap()
            .status(),
        StatusCode::UNAUTHORIZED
    );
    let page = f.client.get(&f.origin).send().await.unwrap();
    assert!(page.headers().contains_key("content-security-policy"));
    assert!(!page
        .text()
        .await
        .unwrap()
        .contains(f.server.url.split("#pair=").nth(1).unwrap()));
    let cookie = f.pair(&f.server.url).await;
    let replay = f
        .client
        .post(format!("{}/api/pair", f.origin))
        .header("Origin", &f.origin)
        .json(&json!({"secret":f.server.url.split("#pair=").nth(1).unwrap()}))
        .send()
        .await
        .unwrap();
    assert_eq!(replay.status(), StatusCode::UNAUTHORIZED);
    let cross = f
        .client
        .post(format!("{}/api/uploads", f.origin))
        .header("Origin", "https://untrusted.invalid")
        .header("Cookie", &cookie)
        .json(&json!({"name":"x","size":0}))
        .send()
        .await
        .unwrap();
    assert_eq!(cross.status(), StatusCode::FORBIDDEN);
    f.server.revoke(&f.server.status().devices[0].id);
    assert_eq!(
        f.client
            .get(format!("{}/api/files", f.origin))
            .header("Cookie", cookie)
            .send()
            .await
            .unwrap()
            .status(),
        StatusCode::UNAUTHORIZED
    );
}
#[tokio::test]
async fn downloads_ranges_and_zip_preserve_bytes() {
    let f = Fixture::new().await;
    let cookie = f.pair(&f.server.url).await;
    let listing: Value = f
        .client
        .get(format!("{}/api/files", f.origin))
        .header("Cookie", &cookie)
        .send()
        .await
        .unwrap()
        .json()
        .await
        .unwrap();
    assert!(listing[0].get("path").is_none());
    let url = format!(
        "{}/api/files/{}",
        f.origin,
        listing[0]["id"].as_str().unwrap()
    );
    let file = f
        .client
        .get(&url)
        .header("Cookie", &cookie)
        .send()
        .await
        .unwrap();
    assert!(file.headers()["content-disposition"]
        .to_str()
        .unwrap()
        .contains("report%27s%2Etxt"));
    assert_eq!(file.bytes().await.unwrap().as_ref(), b"0123456789");
    assert!(f.server.status().outgoing.is_empty());
    let range = f
        .client
        .get(&url)
        .header("Cookie", &cookie)
        .header("Range", "bytes=2-4")
        .send()
        .await
        .unwrap();
    assert_eq!(range.status(), StatusCode::PARTIAL_CONTENT);
    assert_eq!(range.headers()["content-range"], "bytes 2-4/10");
    assert_eq!(range.bytes().await.unwrap().as_ref(), b"234");
    assert_eq!(
        f.client
            .get(&url)
            .header("Cookie", &cookie)
            .header("Range", "bytes=100-")
            .send()
            .await
            .unwrap()
            .status(),
        StatusCode::RANGE_NOT_SATISFIABLE
    );
    assert!(f.server.status().events.iter().any(|event| event.message.contains("Download request failed (416")));
    let head = f
        .client
        .head(&url)
        .header("Cookie", &cookie)
        .send()
        .await
        .unwrap();
    assert_eq!(head.headers()["content-length"], "10");
    assert!(head.bytes().await.unwrap().is_empty());
    let zip = f
        .client
        .get(format!("{}/api/archive", f.origin))
        .header("Cookie", &cookie)
        .send()
        .await
        .unwrap();
    assert_eq!(zip.status(), StatusCode::OK);
    let zip_length: usize = zip.headers()["content-length"].to_str().unwrap().parse().unwrap();
    let zip = zip.bytes().await.unwrap();
    assert_eq!(zip.len(), zip_length, "Chrome needs the complete advertised response");
    let mut archive = zip::ZipArchive::new(std::io::Cursor::new(zip)).unwrap();
    let mut entry = archive.by_name("source/report's.txt").unwrap();
    let mut bytes = Vec::new();
    std::io::Read::read_to_end(&mut entry, &mut bytes).unwrap();
    assert_eq!(bytes, b"0123456789");
    let selected = f.client.get(format!("{}/api/archive?ids={}&name=Report.zip", f.origin, listing[0]["id"].as_str().unwrap()))
        .header("Cookie", &cookie).send().await.unwrap();
    assert_eq!(selected.status(), StatusCode::OK);
    assert!(selected.headers()["content-disposition"].to_str().unwrap().contains("Report%2Ezip"));
    let selected_length: usize = selected.headers()["content-length"].to_str().unwrap().parse().unwrap();
    let selected_bytes = selected.bytes().await.unwrap();
    assert_eq!(selected_bytes.len(), selected_length);
    let selected_archive = zip::ZipArchive::new(std::io::Cursor::new(selected_bytes)).unwrap();
    assert_eq!(selected_archive.len(), 1);
}
#[tokio::test]
async fn resumable_upload_is_atomic_verified_and_idempotent() {
    let f = Fixture::new().await;
    let cookie = f.pair(&f.server.url).await;
    let upload = f.create(&cookie, "folder/phone.txt", 10).await;
    let id = upload["id"].as_str().unwrap();
    assert_eq!(
        f.chunk(&cookie, id, 0, b"01234").await.status(),
        StatusCode::OK
    );
    assert!(!f.root.path().join("received/folder/phone.txt").exists());
    assert_eq!(f.complete(&cookie, id).await.status(), StatusCode::CONFLICT);
    assert_eq!(
        f.chunk(&cookie, id, 0, b"01234").await.status(),
        StatusCode::CONFLICT
    );
    let state: Value = f
        .client
        .get(format!("{}/api/uploads/{id}", f.origin))
        .header("Cookie", &cookie)
        .send()
        .await
        .unwrap()
        .json()
        .await
        .unwrap();
    assert_eq!(state["offset"], 5);
    assert_eq!(
        f.chunk(&cookie, id, 5, b"56789").await.status(),
        StatusCode::OK
    );
    let completed: Value = f.complete(&cookie, id).await.json().await.unwrap();
    assert_eq!(
        completed["sha256"],
        hex::encode(Sha256::digest(b"0123456789"))
    );
    assert_eq!(f.complete(&cookie, id).await.status(), StatusCode::OK);
    assert_eq!(
        std::fs::read(f.root.path().join("received/folder/phone.txt")).unwrap(),
        b"0123456789"
    );
    let collision = f.create(&cookie, "folder/phone.txt", 0).await;
    assert_eq!(
        f.complete(&cookie, collision["id"].as_str().unwrap())
            .await
            .status(),
        StatusCode::CONFLICT
    );
}
#[tokio::test]
async fn upload_owner_hash_size_and_paths_are_enforced() {
    let f = Fixture::new().await;
    let first = f.pair(&f.server.url).await;
    let second = f.pair(&f.server.new_pairing()).await;
    let upload = f.create(&first, "test.txt", 3).await;
    let id = upload["id"].as_str().unwrap();
    assert_eq!(
        f.chunk(&second, id, 0, b"abc").await.status(),
        StatusCode::NOT_FOUND
    );
    assert_eq!(
        f.chunk(&first, id, 0, b"abcd").await.status(),
        StatusCode::PAYLOAD_TOO_LARGE
    );
    let bad = f
        .client
        .put(format!("{}/api/uploads/{id}", f.origin))
        .header("Cookie", &first)
        .header("Origin", &f.origin)
        .header("Upload-Offset", "0")
        .header("X-Chunk-SHA256", "invalid")
        .body("abc")
        .send()
        .await
        .unwrap();
    assert_eq!(bad.status(), StatusCode::BAD_REQUEST);
    for name in [
        "../escape",
        "a/../../escape",
        "C:/escape",
        "folder/NUL.txt",
        "/absolute",
    ] {
        assert_eq!(
            f.client
                .post(format!("{}/api/uploads", f.origin))
                .header("Cookie", &first)
                .header("Origin", &f.origin)
                .json(&json!({"name":name,"size":0}))
                .send()
                .await
                .unwrap()
                .status(),
            StatusCode::BAD_REQUEST
        );
    }
    assert_eq!(
        f.client
            .delete(format!("{}/api/uploads/{id}", f.origin))
            .header("Cookie", &first)
            .header("Origin", &f.origin)
            .send()
            .await
            .unwrap()
            .status(),
        StatusCode::NO_CONTENT
    );
    assert_eq!(
        std::fs::read_dir(f.root.path().join("received"))
            .unwrap()
            .count(),
        0
    );
}
#[tokio::test]
async fn shutdown_closes_listener() {
    let f = Fixture::new().await;
    f.server.stop();
    tokio::time::sleep(Duration::from_millis(100)).await;
    assert!(f.client.get(&f.origin).send().await.is_err());
}
#[cfg(windows)]
#[tokio::test]
async fn shared_files_are_locked_against_replacement() {
    let f = Fixture::new().await;
    let path = f.root.path().join("source/report's.txt");
    assert!(std::fs::write(&path, b"replacement").is_err());
    assert!(std::fs::rename(&path, f.root.path().join("moved")).is_err());
}

#[tokio::test]
async fn interrupted_chunk_never_advances_or_publishes() {
    let f = Fixture::new().await;
    let cookie = f.pair(&f.server.url).await;
    let upload = f.create(&cookie, "interrupted.txt", 100).await;
    let id = upload["id"].as_str().unwrap();
    let stream = futures_util::stream::iter(vec![
        Ok(vec![1u8; 10]),
        Err(std::io::Error::new(
            std::io::ErrorKind::ConnectionReset,
            "simulated disconnect",
        )),
    ]);
    let _ = f
        .client
        .put(format!("{}/api/uploads/{id}", f.origin))
        .header("Cookie", &cookie)
        .header("Origin", &f.origin)
        .header("Upload-Offset", "0")
        .header("X-Chunk-SHA256", "unused")
        .body(reqwest::Body::wrap_stream(stream))
        .send()
        .await;
    let state: Value = f
        .client
        .get(format!("{}/api/uploads/{id}", f.origin))
        .header("Cookie", &cookie)
        .send()
        .await
        .unwrap()
        .json()
        .await
        .unwrap();
    assert_eq!(state["offset"], 0);
    assert!(!f.root.path().join("received/interrupted.txt").exists());
    assert_eq!(f.complete(&cookie, id).await.status(), StatusCode::CONFLICT);
}
