# LanShare Rust/Tauri rebuild

Current transfer UX update: phone downloads show a green success state only after a direct file write closes. Chrome-managed downloads stay labeled as handed to Chrome, since the page cannot verify final disk commit. Desktop status includes each outgoing browser download’s file name and byte progress; archive bytes are counted as they are sent. Physical large-ZIP/Android verification is pending.

Current source update: desktop and phone no longer load the ReactDrops Bubble runtime. Controls have static CSS bubble-inspired styling; the initial logo animation is retained. Recheck physical RAM and phone transfer speed after a new build.

## 0.1.7 SendSpan transfer and memory checkpoint

- Moved nearby search, connected devices, and access requests onto the Share page. A connected laptop now has explicit Send files, Send folder, and Receive files actions. The nearby area shows which local files are selected/shared.
- Phone QR and link appear only after the user presses Create phone QR & link. The listener and secure approval flow still start before files are selected.
- Preferred physical Ethernet/Wi-Fi addresses over virtual adapters. Kept certificate pinning, explicit code comparison, recipient approval, and safe destination checks. Native folder sending preserves relative paths; duplicate names surface the receiver's actual error.
- Changed Bubble backdrop capture to a stable shared visual instead of the entire status-updating page, retaining the installed Bubble renderer for key controls and using lightweight bubble styling for other buttons.
- Added native upload progress events and a desktop progress bar/rate. Rust tests (18), strict Clippy, TypeScript, layout, and simulated peer UI checks pass. The optimized 0.1.7 executable and MSI exist, but native WebView2 debug attachment, physical two-laptop transfers, installer upgrade, and memory behavior on the user's laptops remain acceptance checks. See TESTING.md.

## 0.1.5 SendSpan UI and test-build checkpoint

- Kept the supplied logo artwork and adopted SendSpan as the visible product name.
- Reworked the desktop into a compact sidebar workspace with Share, Downloads, History, Devices, Settings and Guide views. Network and certificate details remain available in an expandable section. QR and access-request behavior still use the existing Rust APIs.
- Post-0.1.5 source changes: connection and QR controls moved to Devices; automatic nearby search and laptop/phone line icons added; active pairing links can be copied; default listener port changed to 0; aggregate sending bytes/rate added to desktop status. The desktop now starts a receive-only endpoint on launch and advertises before file selection. Shared files can be atomically replaced or cleared without disconnecting paired devices; an in-progress stream retains its file-lock snapshot. First-time pairing keeps explicit code comparison and recipient approval. The requester exchanges the one-time approval secret over a pinned Rust TLS client and can list, download, and upload files in the native UI. Persistent device identity and remembered trust remain future work; a fresh build and physical-device checks are pending.
- Post-0.1.5 Bubble UI source: installed the ReactDrops `soap-bubble` registry files under `intro/src/components/soap-bubble` and built dark Rainbow-glass React islands for selected desktop and phone controls. Material values and reflection settings follow the supplied configuration; the installed renderer retains its shared WebGL/backdrop and CSS fallback behavior. The non-React transfer logic and logo remain unchanged. Browser layout and TypeScript checks pass; device performance and end-to-end transfer validation remain pending.
- Added functional desktop download search/sort, history search/type/direction/date filters, select-all and confirmed record deletion. Received-file dates, per-transfer speed and time remaining are not recorded by the current backend, so the UI does not invent them.
- Redesigned the phone browser views for narrow screens without adding a frontend framework or changing transfer endpoints. In-page download progress remains for streamed saves; Chrome owns progress when a large download is handed to its download manager.
- Added a layout smoke check at 1100 px desktop and 390/320 px phone widths. Native WebView/phone transfer automation still needs a successful WebView2 debugging connection and physical two-laptop/Android testing remains manual.
- An optimized 0.1.5 executable and unsigned MSI were produced for verification. The MSI was linked offline with WiX ICE validation skipped because Windows Installer service is inaccessible here; it requires WebView2 already installed. Installation and upgrade from Omni Drop are not yet verified. Do not treat this as a security-certified production release or assume automatic updates.

## Scope

Build a Windows-first Tauri desktop application with a reusable Rust transfer core and a browser client for phones. Preserve the existing Python prototype as a reference. Do not claim production readiness until builds and device tests pass.

## 0.1.9 two-laptop transfer work (in progress)

The 0.1.10 test installer includes user-initiated nearby search, keyboard-accessible map connect targets, Settings-based device renaming, native/incoming progress-bar icon controls, and laptop-side phone-download controls. Optional folder compression was deferred because the existing direct laptop folder flow and stored ZIP for phones favor speed on already-compressed game assets.

Test-build checkpoint: Rust workspace tests (9 core unit, 10 HTTPS integration, 2 native peer) and strict Clippy pass; desktop pairing/consent and desktop/phone layout smoke tests pass. The optimized 0.1.9 executable and unsigned MSI are built; WiX ICE validation was skipped because Windows Installer Service is unavailable here. Physical asymmetric-discovery diagnosis, 10-minute session stability, both-way folder transfer, Android Chrome, and the 30 MB/s laptop target are not verified. Native/receiver controls are implemented; Chrome-managed downloads use Chrome's own controls. A folder currently asks for approval per file rather than one aggregate folder offer.

1. Fix discovery entries expiring after three minutes; keep live sessions independent of the nearby list, and add a visible, editable laptop name. Diagnose asymmetric discovery on two physical machines, including adapter and firewall behavior.
2. Show every incoming upload's filename, size, received bytes, and progress on the recipient before publication.
3. Add per-transfer consent before accepting file bytes, with accept/reject states and expiry. Keep pairing and ownership checks; support both desktop and phone senders without bypassing consent.
4. Add true two-way connected-device actions and a single Send/Receive flow, including file and folder selection, receiver download progress, and safe pause/resume/cancel semantics.
5. Simplify Share so local file publication is clearly for phone/browser downloads; the nearby panel holds laptop actions. Rename the default receive directory to SendSpan_Received without deleting or migrating existing files.
6. Build the nearby device map with a restrained sky/blue signal and reduced-motion fallback, then verify keyboard and small-window layouts.
7. Benchmark on two laptops and Android Chrome; target 30 MB/s laptop-to-laptop where link and storage permit. Do not claim that a loopback benchmark proves physical-network speed.

## Implementation sequence

1. **Foundation:** create a Cargo workspace, transfer-core crate, Tauri shell, dependency manifests and documented development commands. Check the installed Rust, Windows C++ and WebView2 prerequisites.
2. **Secure server:** use Tokio/Axum, bounded request concurrency, timeouts, strict request limits and structured errors. Listen only when the user starts sharing; select the advertised interface explicitly.
3. **Pairing and transport:** generate a per-launch TLS certificate and cryptographically random one-time pairing secret. Put the secret in the QR URL fragment, exchange it for an expiring HttpOnly/Secure/SameSite session cookie, remove it from browser history and support session revocation. Reject cross-origin mutations. Explain the self-signed certificate trust step honestly; browser-only phones cannot silently pin a certificate from a QR code.
4. **Filesystem policy:** expose opaque share IDs, never absolute paths. Reject traversal, platform-specific unsafe names and symlink/reparse-point entries. Canonicalize roots and targets. Restrict uploads to a private receive directory, create files exclusively, stream into temporary files, enforce quotas and exact byte counts, then publish only complete files. Document remaining local filesystem race assumptions.
5. **Transfers:** implement listing, streamed downloads with correct single-range handling, bounded uploads, cancellation on disconnect and transfer status. Add resumable transfer and directory/ZIP support as separately tested follow-ups after the basic protocol works.
6. **Phone UI:** responsive static HTML/CSS/JavaScript with safe DOM construction, pairing, file selection, upload progress and downloads. No inline handlers, localStorage credentials or bearer tokens in query strings. Apply CSP and no-store/security headers.
7. **Tauri desktop:** native file/directory pickers, start/stop, sharing list, receive folder, QR pairing, connected-state/status display and clean shutdown. Keep privileged commands inaccessible to the remote browser client.
8. **Verification:** unit tests for filename/path policy, sessions, range parsing and quotas; integration tests for unauthorized requests, expired/reused pairing, interrupted uploads, collisions and downloads. Run Cargo formatting, tests, Clippy and Tauri build when prerequisites are available.
9. **Release preparation:** document certificate trust, network/firewall setup, limitations, installer prerequisites and manual laptop/phone acceptance tests. Signing and publishing require separate release credentials.

## Acceptance criteria

- Desktop can explicitly start and stop sharing selected files.
- A phone can pair using QR and transfer files over TLS.
- Unpaired clients cannot list, download or upload.
- Files remain within configured roots; partial uploads are not published.
- Resource limits and expiration are enforced server-side.
- Source builds and automated tests pass; manual device checks are recorded honestly.

## Current status

- Plan written before implementation; Python prototype preserved.
- Rust 1.100.1 MSVC and Microsoft C++ Build Tools installed successfully.
- Shell builds require the approved execution path because the Windows sandbox launcher fails with error 1920.

### Implementation checkpoint

1. Foundation: complete; Cargo workspace, dependency locks, generated icon and build prerequisites established.
2. Server: implemented; TLS/header/connection/request/transfer bounds enforced. Core compiles.
3. Pairing: implemented; one-time QR fragments, rate limits, expiring HttpOnly sessions, origin checks, device revocation and new QR generation.
4. Filesystem: implemented for Windows; safe names, opaque IDs, reparse rejection, pinned directories/source handles, private temporary files and no-clobber publication. Same-user native processes remain trusted.
5. Transfers: implemented; folder snapshots, ranged downloads, ZIP, resumable checksummed uploads, pause/cancel, concurrency limits and free-space checks. Fixed byte caps and the ten-minute active-connection cutoff were removed in 0.1.1. Empty directories and resume across app restarts are not supported; ZIP creation still requires temporary laptop disk space.
6. Phone UI: implemented; safe DOM updates, paged rendering, progress/speed, retry/resume and folder upload. Version 0.1.2 added in-page download progress, direct-to-disk streaming through the browser save picker when available, and a 128 MiB Blob fallback for smaller files. The user confirmed Android Chrome downloads working at 17 MB/s. Version 0.1.3 adds a separate Downloads view, Send view, Guide and dark styling; physical-phone UI verification remains pending.
7. Desktop: network choices, file/folder pickers, start/stop, pairing QR, device list/revoke and window-close cleanup. Version 0.1.3 adds separate Share, Downloads, History and Guide & updates views. Transfer activity history is retained locally in the WebView profile with single/multiple record deletion; it is not a complete audit log and deletion does not touch transferred files. The Downloads view lists completed received files.
8. Verification: 12 Rust tests pass (4 internal and 8 HTTPS integration tests); strict Clippy and formatting checks pass. Final native/browser smoke test passes pairing, certificate fingerprint verification, byte-exact uploads/downloads, lost-acknowledgment pause/resume, revocation, QR renewal, stop-sharing and mobile overflow checks. Screenshots inspected. Physical-phone and native file-picker checks are explicitly listed in TESTING.md.
9. Release preparation: README.md and TESTING.md describe operation, security limits and manual physical-device checks. Signing/automatic updates/trusted certificate provisioning remain future release work.

## Handoff

The 0.1.5 SendSpan test build includes the name, responsive phone UI, desktop history filters, nearby discovery and opt-in access requests. The user chose to retain the supplied logo. Bluetooth is still optional and does not carry file bytes. Two-laptop discovery/pairing, physical Android transfers, install/upgrade behavior and throughput remain unverified.

Nearby discovery: the desktop browses `_sendspan._tcp.local.` and advertises only while sharing on the selected private IPv4 interface. Resolved peers remain **unverified** until code comparison and approval. Discovery grants no file access and carries no file bytes. The code compiled and was included in the optimized build, but still lacks a two-laptop/mDNS/firewall test.

Access requests: the recipient opts in per session. The requester compares the full TLS certificate SHA-256 with the mDNS record and manually compares a 16-hex-character security code before requesting access over a certificate-pinned client. The recipient approves or denies; approval yields a one-time, two-minute browser pairing link. Limits remain eight outstanding requests, ten new requests per minute, eight sessions and 120-second request lifetime. Rust tests cover the state machine, but real two-laptop pinning/code comparison and browser trust behavior are not yet verified. Do not present this as security-certified production pairing.

Version 0.1.4 adds Omni Drop branding from the supplied logo assets and the installed ReactDrops Liquid Glass Logo React component. The component itself ends on the original logo against black; the desktop shell then moves the logo into the header and separately reveals the supplied wordmark. The phone page uses lightweight static logo assets. Stop sharing remains a session-revoking shutdown and is now labeled Stop & disconnect. A live update of the shared selection without reconnecting devices is future work.

The optimized 0.1.4 executable passed the desktop/phone-browser smoke test and is packaged as `target/release/bundle/msi/Omni Drop_0.1.4_x64_en-US.msi`. Physical device and upgrade checks remain in TESTING.md.

Working unsigned development executable: `target/debug/lanshare-desktop.exe`.
All automated acceptance checks available in this environment are complete. Physical Android/iOS/network acceptance is still manual; no claim is made that real phones or camera scanning were tested here. The app is not yet a signed, automatically updated production distribution.
