# SendSpan (LanShare core)

The current local Windows x64 test build is v1.0.2, for diagnosing Android Chrome downloads. It is not a verified public release. Installers belong in GitHub Releases, not in this repository. See [testing status](TESTING.md) and the earlier [v1.0.0 release notes](RELEASE_NOTES_v1.0.0.md). The MSI is unsigned, requires WebView2 Runtime, and does not auto-update.

Update information and available versions: https://spend-span-web.vercel.app/

The 0.1.15 test installer adds Nearby discovery diagnostics and surfaces advertisement failures. It also includes the 0.1.14 phone-download queuing, expandable shared-folder trees, compact phone upload controls, and History redesign. See [TESTING.md](TESTING.md) for verification status; physical-device testing is still required.

The 0.1.12 test installer places the Send files and phone connection cards side by side on wide screens and moves Advanced network & security to Settings. The cards stack on narrower windows.

The current 0.1.15 test installer places Connect inside the Nearby laptops card. Opening Nearby does not start discovery; clicking Connect reveals the map and changes the button to Refresh. If discovery finds no peers, the panel reports the local address and what it observed. It also includes clickable map devices, device-name editing in Settings, and progress-bar-adjacent transfer controls. Folder compression remains off. See [TESTING.md](TESTING.md) for physical-device checks.

The phone connection card now uses a two-column grid. A phone QR is one-use and valid for two minutes; the create action is hidden while an active QR is visible and returns after use or expiry. Multiple paired devices may download the same shared file, with up to four simultaneous server transfer slots sharing the available network bandwidth. These changes are in the 0.1.8 test installer.

The 0.1.9 **test installer** adds receiver approval, certificate-pinned two-way laptop pairing, native/receiver pause-resume-cancel controls, editable nearby names, a nearby map, and the default `SendSpan_Received` folder. Automated Rust and browser UI checks pass, but physical two-laptop discovery, sustained speed, and installer/upgrade acceptance remain open. See [TESTING.md](TESTING.md). The older 0.1.8 installer described below does not contain these changes.

Android Chrome downloads use native browser download handling for visible Chrome progress and history; direct-save success UI is retained for non-Android browsers that support it. This change is in the 0.1.8 test installer and still needs a physical-phone check.

The 0.1.8 test installer uses lightweight CSS bubble styling on desktop and phone instead of the runtime React/WebGL Bubble UI. The separate opening logo animation is unchanged.

Current Windows test build: 0.1.15. Nearby connections and on-demand phone QR are on Share; both laptops can send after explicit approval. HTTPS connections are reused across native transfer chunks. The installer and verification status are documented in [TESTING.md](TESTING.md). Physical two-laptop, Android, and RAM/speed checks are still required.

Windows-first desktop file sharing using Rust, Tauri and a browser client for phones. See PLAN.md for implementation progress. The Python files are retained as reference.

The app uses the name SendSpan and tagline “Share files across devices.” The supplied metallic logo is retained unchanged. The transfer logic remains JavaScript and Rust; lightweight CSS controls replace runtime Bubble effects while the React startup animation remains. Current desktop source has Share, History, Settings and Guide & updates; nearby laptops and phone pairing are both on Share. The phone browser has responsive Downloads, Send and Guide views. Version 0.1.15 is an unsigned test build, not a signed production release.

The desktop discovers SendSpan laptops by mDNS/DNS-SD on the local network. A laptop advertises its receive-only endpoint while the app is open on its selected private IPv4 interface; the list is unverified and grants no access. Multicast can be blocked by network isolation or firewall policy. Discovery is separate from HTTPS file transfer and has not been tested on two physical laptops yet.

The desktop starts a receive-only local endpoint when it opens and advertises itself for nearby pairing before files are selected. Unknown laptops cannot transfer without explicit recipient approval. Both people must compare the displayed security code before selecting “Codes match” on their respective laptops. After approval, the requesting desktop exchanges the one-time secret through its certificate-pinned Rust client, then lists, downloads, and sends files inside SendSpan; no browser certificate warning is needed for this laptop-to-laptop path. Requests can be turned off. Phone QR/browser pairing is generated on request and still requires certificate verification. Real two-laptop pairing and discovery remain manual acceptance checks.

The unsigned 0.1.15 Windows test installer is `target/release/bundle/msi/SendSpan_0.1.15_x64_en-US.msi` (SHA-256 `08ACD73B17EBC30A4A0521045EB76E1E93174BBD85177D35A636C684606539DB`). It does not install WebView2; the test laptop must already have Microsoft Edge WebView2 Runtime. The installer was produced without WiX ICE validation because Windows Installer service was inaccessible in the build environment, so test installation before wider distribution. See TESTING.md for the checks and remaining limitations.

## Build

Install Rust 1.100 or newer (MSVC), Microsoft C++ Build Tools with the Windows SDK, and WebView2. From this directory:

```powershell
cargo test -p lanshare-core
cargo clippy --workspace --all-targets -- -D warnings
cargo run -p lanshare-desktop
```

Build the desktop logo animation before Cargo. The phone frontend needs no JavaScript build:

```powershell
cd intro
npm ci
npm run build
cd ..
```

`cargo build -p lanshare-desktop` produces `target/debug/lanshare-desktop.exe`. Use `cargo build --release -p lanshare-desktop` for an optimized executable. The phone frontend has no JavaScript build step. The Windows icon is generated from `assets/Omni Drop Logo.png` by build.rs. Dependencies are locked in Cargo.lock and `intro/package-lock.json`.

The desktop opens a receive-only listener on launch and prefers a physical Ethernet or Wi-Fi private IPv4 address over virtual adapters. Port 0 selects an available port. Firewall access may need to be allowed on the private network; the application does not change firewall settings. Nearby laptops can pair before any files are selected; a phone link is created only when requested. Choose files later and select Share selected files to publish them without replacing the listener or certificate. Stop sharing files removes the published selection but keeps paired devices connected; Disconnect all devices revokes sessions. Stop sharing before editing the shared files: Windows handles prevent replacement and writes while they are published. Changing the receive folder or applying a different network address explicitly restarts the endpoint and disconnects existing devices.

The Devices page now holds the connection controls, nearby laptop search, QR code, Copy link button, and native remote-file actions. The default address uses port 0; the displayed link contains the actual port assigned when the app comes online. Nearby discovery refreshes automatically while the Devices page is open. Compare the security code on both laptops and approve access on the receiving laptop; a discovered name alone is not proof of identity. Files can be selected and published after pairing; stopping file sharing leaves the listener and paired devices connected. Disconnect all devices explicitly revokes their sessions. Desktop transfer activity shows total bytes sent and the current aggregate send rate while data is flowing. Chrome-managed phone downloads may report speed only in Chrome's download manager.

## Pairing

Scan the QR code. The server uses a fresh self-signed TLS certificate on each launch. The phone must inspect and trust that certificate; compare its SHA-256 fingerprint with the desktop display. Some mobile browsers do not offer a practical fingerprint inspection flow. Do not bypass a warning when you cannot verify the peer. A trusted certificate provisioning flow remains release work.

Pairing URLs expire in two minutes and are single use. The browser removes the fragment after loading and receives a secure HttpOnly session cookie valid for one hour. Use Create phone QR & link to connect a phone or browser; repeat for another device without stopping transfers. Up to eight devices can be paired. Stop sharing files only removes the published files; Revoke or Disconnect devices from this laptop terminates access, and changing the network endpoint restarts the listener. Already downloaded bytes cannot be revoked.

## Transfers and security limits

- HTTPS, opaque file IDs, per-launch one-time pairing, expiring browser sessions.
- Static browser UI with strict CSP and DOM text rendering.
- File streaming and single HTTP byte-range downloads. The phone page saves through the browser's direct-to-disk picker when available; for files up to 128 MiB it can fetch in-page before handing a local Blob to the browser. Larger files without the picker still use the browser's native download manager.
- Folder contents can be shared, downloaded individually, or collected into a ZIP preserving paths. Empty directories are not transferred.
- Resumable uploads use 4 MiB chunks with mandatory SHA-256 checks, a server-side offset, and a final file hash. Pause/resume works while the tab remains open and the session/upload remains valid. Refreshing the tab loses its selected browser File objects.
- Four simultaneous transfer operations, 32 connections, 16 active requests, bounded HTTP headers, and ten-second TLS/header deadlines. Active downloads are not cut off at ten minutes. Upload chunks have a 30-second deadline.
- No fixed per-file or session byte quota. Uploads remain bounded by available disk space, a 64 MiB free-disk reserve, 64 pending uploads, and 15-minute idle expiry. Browser, filesystem, and network limits still apply. ZIP creation needs temporary free space in the laptop receive directory approximately equal to the source data, so a pre-zipped game file is more efficient for very large shares.
- Temporary files and exclusive publication prevent partial files and overwrites. Existing destination names produce an explicit conflict; rename the source or choose another receive directory.
- Windows unsafe names and reparse points are rejected. Shared files and directory ancestors are held open against replacement. Folder snapshots are capped at 10,000 files and 32 levels.
- The desktop controls and filesystem picker commands are local Tauri IPC; remote browser clients cannot invoke them.

## Automated UI test

```powershell
npm ci --ignore-scripts
npm ci --prefix intro
npm run build:intro
node tests/intro-smoke.mjs
cargo build -p lanshare-desktop
npm run test:desktop
```

The smoke test uses installed Microsoft Edge, a temporary loopback server, generated dummy files and an isolated WebView profile. It verifies the server certificate fingerprint before allowing that certificate in the test browser. A debugging port is enabled only for the child process launched by the test. Screenshots and fixtures are retained under ignored `test-results/` for inspection.

## Windows installer and manual device checks

The current test MSI is `target/release/bundle/msi/SendSpan_0.1.15_x64_en-US.msi` (SHA-256 `08ACD73B17EBC30A4A0521045EB76E1E93174BBD85177D35A636C684606539DB`). Copy it to the second Windows laptop, verify the hash and ensure Microsoft Edge WebView2 Runtime is installed first. Install this same version on both laptops to test two-way transfer. The installer is unsigned, so Windows may warn about an unknown publisher. The identifier remains `app.lanshare.desktop`, but upgrade from 0.1.14 and from the old Omni Drop product name has not been tested; back up important receive-folder data first. The MSI was generated without WiX ICE validation because Windows Installer service was inaccessible in the build environment; test installation before wider distribution.

Desktop History keeps up to 500 transfer activity records in this Windows user's WebView profile. It records completed phone uploads and download starts observed while the app is running; it is not a guaranteed audit log of completed downloads. Select one or several records to delete, or clear all. Deleting records never deletes files. The Downloads view lists completed files in the configured receive folder, including nested files, but does not delete or move them. The Guide & updates page contains local release notes and instructions; automatic updates are not enabled.

To reproduce the optimized executable and MSI on a Windows machine with WiX working normally:

```powershell
cargo tauri build --bundles msi
```

Run from the repository root after building the intro bundle. The current MSI configuration skips WebView2 installation, so install that runtime separately on the target laptop. To attempt the native smoke test, set `LANSHARE_EXE` to `target/release/lanshare-desktop.exe` and run `node tests/desktop-smoke.mjs`; this test currently cannot attach to the WebView2 debugging port in this environment. `node tests/ui-layout.mjs` verifies the responsive layouts without the native runtime.

See TESTING.md for verification evidence and remaining physical-device checks. Signed installers, automatic updates and trusted certificate provisioning remain future release work. mDNS discovery is implemented but not yet verified across two laptops. Self-signed certificate trust remains a deliberate manual step. Do not expose the service through port forwarding. Native processes running as the same OS user remain trusted; use a receive directory owned by that user. The Windows filesystem locking policy has not been validated on other operating systems.
