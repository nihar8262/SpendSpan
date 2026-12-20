# Verification record

## 1.0.2 corrected installer (20 December 2026)

The first local 1.0.2 MSI was deleted before distribution and replaced by the corrected installer documented below. The desktop CSP blocked the `data:` SVG QR image, and a CSS rule hid **Create another phone QR** after a one-time code was used. The source now permits `data:` for images only and displays the re-pair button when the code is consumed. The desktop confirms the server's actual shared-file count before reporting success, while the phone page retries an initially empty file list when sharing begins later.

The **optimized release executable** passed the desktop-to-browser smoke test: rendered QR, pairing, connected-device count, shared-file listing, download and upload bytes, interrupted-upload resume, revocation, and a fresh QR. The Rust HTTPS integration suite passed 11 tests (one manual throughput test ignored). Physical Android Chrome and another-laptop installation remain unverified. This corrected installer retains 1.0.2 only because the first local MSI was not distributed.

## SendSpan 1.0.2 download-diagnostic test build (20 December 2026)

Installer: `target/release/bundle/msi/SendSpan_1.0.2_x64_en-US.msi` (8,306,688 bytes; SHA-256 `59DD0A03D6E6CB5D1B62E9167E91B524C910DFFCA99302E0A6A737517E972027`). This is an unsigned test build, not a verified stable release.

Physical Android Chrome on 1.0.1 reports Paused for single-file, selected-file, and ZIP downloads; the laptop shows no outgoing transfer. This is not reproduced by loopback HTTPS byte/range/ZIP tests or the simulated mobile-browser test. The multi-select implementation did have a separate defect: it launched delayed synthetic clicks, which are unreliable for Chrome downloads. Version 1.0.2 uses one real link tap per file and includes a one-byte Check download connection button. The desktop activity log now records rejected download requests and streams that end before their advertised length. Physical Android verification remains open.

Automated verification: the Rust HTTPS download/range/ZIP integrity test, mobile-browser UI test, and native desktop smoke test passed; JavaScript syntax and `git diff --check` passed. Optimized x64 build and MSI bundling completed. The installer has not been installed or tested on a second machine here.

For the next physical test, close 1.0.1, install 1.0.2, pair with a fresh QR, and share a small file. Tap Check download connection. If it fails, record the exact message and the desktop activity entry. If it passes but tapping the file still shows Paused in Chrome with no desktop activity, investigate Chrome's download permission/state on that phone; the server never received a file request. Also test Selected as ZIP and two separate files with a tap for each. Do not claim the regression fixed until all paths work on the phone.

## SendSpan 1.0.1 Windows test build (19 December 2026)

Installer: `target/release/bundle/msi/SendSpan_1.0.1_x64_en-US.msi` (8,306,688 bytes; SHA-256 `962FC3F20444F55452EBA07256F9DAA218F9EFDA314183510CF89E3694586349`). Optimized executable: `target/release/lanshare-desktop.exe` (19,225,088 bytes; Windows product/file version 1.0.1).

This build includes the nearby discovery rescan, retry after denied or expired laptop access, peer-state race fixes, phone multi-selection, and persistent receive-folder changes currently in the worktree. The Rust workspace suite passed: 11 core unit tests, 11 HTTPS integration tests, and 3 desktop peer tests; the manual throughput test remains ignored. JavaScript syntax, nearby diagnosis, intro build, and native Nearby desktop smoke passed. The smoke check verified the local UI and IPC path, not discovery between physical laptops.

Install 1.0.1 on both laptops and test discovery in both directions, revoke from either laptop, then refresh and reconnect without restarting. Record the nearby diagnostics if a device is absent. Also verify phone multi-file downloads and receive-folder persistence. The MSI is unsigned, does not bundle WebView2 Runtime, and has not been installation- or upgrade-tested here. Do not publish it as a verified public release until physical-device checks pass.

## SendSpan 0.1.15 test build (15 December 2026)

Installer: `target/release/bundle/msi/SendSpan_0.1.15_x64_en-US.msi` (8,269,824 bytes; SHA-256 `08ACD73B17EBC30A4A0521045EB76E1E93174BBD85177D35A636C684606539DB`). Optimized executable: `target/release/lanshare-desktop.exe` (19,109,888 bytes; Windows product version 0.1.15).

The Nearby panel now reports the local advertised address and counts of announcements, resolved records, and accepted peers. If no laptop appears after a few seconds, it distinguishes an inactive selected adapter, an unstarted search, an unresolved announcement, an incompatible or invalid announcement, a self-only result, and no announcements received. These are observations, not proof of a specific firewall or router fault. Starting Nearby also surfaces an advertisement failure instead of silently treating it as success.

Verification: 9 core unit and 11 HTTPS integration tests passed; the manual throughput benchmark was skipped. Rust formatting, JavaScript syntax, and 10 Nearby diagnosis cases passed. The optimized release compiled, but the focused desktop WebView2 smoke test could not connect to its debugging port in this environment; the new UI/IPC path remains unverified end to end. WiX ICE validation could not access Windows Installer Service, so the MSI was linked from the generated WiX object with `-sval`. It is unsigned and does not bundle WebView2 Runtime. Installation and upgrade from 0.1.14 have not been tested here.

For a two-laptop test, install 0.1.15 on both laptops and record both selected addresses and the exact Nearby message on each. If a direct connection link works but announcements remain at zero, the transfer listener is reachable and discovery needs investigation. Do not compare two different app versions when testing protocol compatibility.

## SendSpan 0.1.14 test build (14 December 2026)

Installer: `target/release/bundle/msi/SendSpan_0.1.14_x64_en-US.msi` (8,265,728 bytes; SHA-256 `2881DBC99218510E510FBB336F4EEA8D3ABC1633FCE409306BC503353E97C15D`). Optimized executable: `target/release/lanshare-desktop.exe` (19,100,160 bytes).

Phone/browser file and ZIP downloads now wait for an available transfer slot instead of failing immediately when another Chrome download or range retry still holds one. The phone shows nested shared folders as expandable trees and places compact send/resume, pause, and cancel icons beside its upload progress bar. The desktop Downloads page has been removed; History now distinguishes received and sent records by color and uses aligned custom filters. The desktop transfer controls were not changed. These changes are included in this MSI, but still require an Android Chrome multi-download test on a physical device.

Verification: 9 core unit, 11 HTTPS integration, and 2 native-peer tests passed; Rust formatting and strict Clippy passed. Desktop pairing UI and desktop/phone layout tests passed, including nested folders and two consecutive simulated Android Chrome download gestures. This does not substitute for a real Android Chrome transfer or a long folder transfer.

The optimized release compiled successfully. WiX ICE validation failed because Windows Installer Service was inaccessible in this build environment; the MSI was linked from the generated WiX object with `-sval`. It is unsigned and does not bundle WebView2 Runtime. Installation, upgrade from 0.1.13, and physical-device transfers remain unverified; use this as a test build only.

## SendSpan 0.1.13 test build (13 December 2026)

Installer: `target/release/bundle/msi/SendSpan_0.1.13_x64_en-US.msi` (8,261,632 bytes; SHA-256 `4FAC34BE9A6468355684A2FFBC41DD2496310CCEB87106388C91D63D6E48AC36`). Optimized executable: `target/release/lanshare-desktop.exe` (19,090,944 bytes). This package includes the changes below.

Nearby sharing can now be stopped and restarted from the Nearby card without closing the app. Disconnect/revoke clears the selected peer UI immediately, and a paired laptop's chosen discovery name appears in the connected-device list. Used phone QRs remain visible for their original two-minute display period, clearly marked unusable, with an option to create a replacement sooner. Transfer controls show immediate pending feedback.

Desktop and phone-to-laptop multi-file sends now offer a numbered batch for one receiver approval, then stream files sequentially. Batch approval checks the owner, batch identifier, count, and unique indexes. Partial offers are cleaned up on detected creation failure; a crash may leave temporary offers until the existing 15-minute expiry. Physical two-laptop/Android verification is still required, particularly a sustained 20 GB batch, pause/resume/cancel, and reconnect after revoke. No speed or long-duration reliability guarantee is implied by the automated checks.

Source verification: Rust formatting and strict Clippy passed; 9 core unit tests, 11 HTTPS integration tests, and 2 native-peer tests passed, including batch approval and a two-file native transfer. Desktop pairing/consent/control UI and desktop/phone layout checks passed. JavaScript syntax checks passed. The throughput benchmark remains manual and ignored.

The release binary compiled successfully. WiX ICE validation failed because Windows Installer Service was inaccessible in this build environment; the MSI was linked from the generated WiX object with `-sval`. It is unsigned and does not bundle WebView2 Runtime. Installation and physical-device transfer remain unverified; use this as a test build only.

## SendSpan 0.1.12 test build (13 December 2026)

Installer: `target/release/bundle/msi/SendSpan_0.1.12_x64_en-US.msi` (8,216,576 bytes; SHA-256 `524066622BFD0A7DCEFC9AF2ECF725FC99C188CD878A68B8F296D2677BFD6B4D`). The optimized executable is `target/release/lanshare-desktop.exe` (18,939,904 bytes). On wide desktop windows, the Send files and Connect a phone or browser cards share a responsive grid row; narrower windows keep them stacked. Advanced network & security has moved from Share to Settings, including network address, certificate fingerprint, and Apply network address. Changing the address still warns that it disconnects paired devices.

Verification: desktop layout checks at 1600 and 1100 pixels, simulated pairing UI, startup/reduced-motion UI, JavaScript syntax, Rust formatting, 9 core unit, 10 HTTPS integration, and 2 native-peer tests passed. Strict Clippy passed; the throughput benchmark remained ignored. The wide desktop screenshot was visually inspected. The MSI was linked after WiX ICE validation failed because Windows Installer Service was inaccessible in this environment. It is unsigned, does not bundle WebView2 Runtime, and has not been installed or tested with physical laptops or a phone. Test installation, upgrade from 0.1.11, discovery, transfers, and sustained speed before wider use.

## SendSpan 0.1.11 corrected Nearby layout (13 December 2026)

Installer: `target/release/bundle/msi/SendSpan_0.1.11_x64_en-US.msi` (8,216,576 bytes; SHA-256 `CB555EFD4CE65BD925D3DFCD1DC224E080174A554D524A9829C757DC98898685`). The Nearby laptops tab now opens idle without browsing; the Connect button is inside the Nearby laptops card. Clicking it reveals the map, starts discovery, and changes that button to Refresh. The redundant Share-header Connect button is removed. Browser UI tests verified no discovery call before Connect, the button transition, map visibility, and the existing pairing flow. JavaScript syntax passed. The 0.1.10 Rust tests and strict Clippy remain the most recent core checks; this correction changed only desktop UI and version metadata.

The optimized executable and unsigned MSI were built. WiX ICE validation failed because Windows Installer Service was inaccessible here; the MSI was linked with `-sval -ext WixUIExtension`. Installation and upgrade from 0.1.10, actual two-laptop discovery, and phone transfers remain physical tests. Install 0.1.11 on both laptops to test this corrected flow.

## SendSpan 0.1.10 test build (13 December 2026)

Installer: `target/release/bundle/msi/SendSpan_0.1.10_x64_en-US.msi` (8,216,576 bytes; SHA-256 `D4858D96871AC43C099C9F514F7CA3C24AC3559232E998FB70A0914F1C55A7A2`). Optimized executable: `target/release/lanshare-desktop.exe` (18,939,904 bytes). This build includes user-triggered nearby search, clickable map devices, Settings-based device renaming, progress-bar-adjacent icon controls, and laptop-side pause/resume/cancel for phone downloads. Folder compression was intentionally not added; laptop folders transfer as files, while phone folder ZIPs use stored entries.

Verification: 9 core unit, 10 HTTPS integration, and 2 native-peer tests passed; the separate throughput benchmark was ignored. Strict Clippy, Rust formatting, JavaScript syntax, startup/reduced-motion, desktop/phone layout, and simulated pairing/consent/transfer UI checks passed. Physical two-laptop discovery, sustained speed, Chrome pause/resume behavior, and MSI installation/upgrade have **not** been tested. WiX ICE validation failed because the Windows Installer Service was inaccessible here; the MSI was linked with `light.exe -sval -ext WixUIExtension`. It is unsigned and requires WebView2 Runtime on the target laptop. Use it as a test build only.

On both laptops, install 0.1.10, click Connect nearby, confirm each name appears, compare security codes, approve access, and send a file and folder in both directions. On Android Chrome, test a file download, a short pause/resume from the laptop, and cancel; a long server-side pause may time out in Chrome. Confirm Chrome's download history and file integrity. Record real throughput rather than assuming the 30 MB/s target is met.

## SendSpan 0.1.9 test build — two-laptop acceptance pending

Post-installer source changes (not in the MSI below): the Share page now opens on Phone or browser, and the first nearby mDNS browse starts only after Connect nearby/Nearby laptops is chosen. The receive-only listener and local advertisement still start with the app so an approved incoming request or phone connection can work; choosing not to search does not make the laptop invisible to other SendSpan users. Discovered device names are clickable in the map and still lead to security-code comparison and recipient approval. The map marker makes one short arrival orbit, then settles so it remains clickable. Device renaming is an inline Settings form; the footer only displays the name. Native and incoming transfer pause/resume/cancel icons now sit immediately beside their progress bars. Rebuild before testing these changes on another laptop.

Optimized x64 executable: `target/release/lanshare-desktop.exe` (18,878,464 bytes). Unsigned Windows installer: `target/release/bundle/msi/SendSpan_0.1.9_x64_en-US.msi` (8,200,192 bytes; SHA-256 `578F1F853E2D2D7AE47AD87ABC861F4FE4B25C577F2115A4721F883161250702`). The standard WiX linker failed ICE validation because Windows Installer Service is inaccessible in this environment; the MSI was linked from the generated WiX object with `-sval`. Installation and upgrade from 0.1.8 have not been tested. WebView2 Runtime must already be installed on the test laptop. This is a test build, not a signed or performance-certified release.

Verification: `cargo test --workspace --offline` passed 9 core unit, 10 HTTPS integration, and 2 native-peer tests (one separate benchmark ignored). `cargo clippy --workspace --all-targets --offline -- -D warnings`, formatting, intro/reduced-motion, desktop/phone layout, and simulated peer/consent UI checks passed. The release executable compiled. The native WebView2 CDP smoke test could not attach (`Desktop WebView2 did not start`); its older scripted flow also predates receiver consent, so a real installed-app check is required before treating the UI as fully tested.

These changes are not in the 0.1.8 installer below. Install this same 0.1.9 test build on both laptops before testing two-way pairing. Verify both directions on the same private LAN: each laptop should discover the other, compare the displayed security code, request and approve access, then send a file and a folder in both directions. Each receiver must see the filename, format, size, and an Accept/Reject prompt before bytes arrive; verify incoming progress and pause/resume/cancel on both sides. Keep the app open for at least ten minutes during a transfer and confirm the connected device stays visible. A rejected/cancelled transfer must not appear as a complete received file. The new default receive folder is `SendSpan_Received`; existing `LanShare_Received` files are not moved or deleted.

For the requested 30 MB/s laptop target, transfer a single 4–10 GiB local file (not a generated ZIP) and record bytes divided by wall time, the negotiated Ethernet/Wi-Fi link rate on both laptops, sender/receiver CPU and disk activity, and whether a VPN or guest-network isolation is active. 30 MB/s is about 240 Mb/s of payload before network overhead. The previous release-mode 128 MiB loopback upload benchmark exceeded 100 MiB/s, which suggests the basic protocol can exceed 30 MB/s locally, but does not prove this version or the physical network can. Also test both discovery directions with Windows Defender Firewall allowing private-network mDNS/UDP 5353; the discovery list now relies on removal events instead of a three-minute expiry. Do not label this performance or discovery work verified until two physical laptops pass it.

Android Chrome's native download manager owns download pause/cancel, progress, and history for files it downloads. The web page cannot safely control or verify Chrome's final disk write. The in-page upload controls and desktop native/receiver transfer controls are separate.

## SendSpan 0.1.8 test build (13 December 2026)

Optimized x64 executable: `target/release/lanshare-desktop.exe`. Unsigned installer: `target/release/bundle/msi/SendSpan_0.1.8_x64_en-US.msi` (8,134,656 bytes; SHA-256 `8953B9009C086132A939BA1A5CC669094C2AF7A7DA5F95A20C8A690C975D710F`). This includes HTTPS connection reuse for native 4 MiB chunks, bounded 1 MiB download streaming, native Chrome download handling, CSS-only bubble controls, and the updated pairing layout. It does not install WebView2 Runtime.

Verification: 9 release-mode core unit tests and 8 regular HTTPS tests passed; the separate 128 MiB loopback benchmark measured 119.7 MiB/s upload and 365.3 MiB/s download. Rust formatting, strict core Clippy, JavaScript syntax and the intro/reduced-motion smoke test passed. The desktop WebView2 automation did not start, so neither a native UI transfer nor physical two-laptop/Android throughput was verified here. Normal WiX MSI linking failed because the Windows Installer Service could not run ICE validation; the MSI was linked with `light.exe -sval`, as for 0.1.7. Installation and upgrade from 0.1.7 are untested. Do not treat this as a signed or performance-certified release.

Current UI check: the phone pairing card is arranged as a grid, with QR left and link/actions/status right. The create button disappears while the QR is displayed. Re-test on a real laptop that it returns after a phone pairs or two minutes expire, and verify two paired devices can download the same published file. Included in the 0.1.8 MSI.

Current Android change: file and ZIP links now stay in Chrome's native download flow even if a save picker is available, so Chrome should own progress, notification, and Downloads history. Automated browser test confirms a simulated Android user agent triggers a native download without calling the picker. Physical Android Chrome verification is still required; an MP4 is not unpacked, and any lingering 0 B display after Chrome reports completion needs device-specific investigation. Included in the 0.1.8 MSI.

Current source also distinguishes direct-save completion from Chrome-managed downloads: only a successfully closed direct file write shows green success. The desktop now shows per-file progress for outgoing phone downloads and generated ZIPs. Android Chrome’s download completion, file-manager indexing, ZIP extraction, and 2 GB free-space behavior remain manual tests; the page cannot observe Chrome’s final save state. Included in the 0.1.8 MSI.

The 0.1.8 MSI removes the runtime Bubble renderer from desktop and phone controls, replacing it with CSS-only highlights and rims. The initial logo animation remains. Compare phone speed and RAM with the older installer.

## SendSpan 0.1.7 test build (13 December 2026)

The optimized x64 executable and unsigned MSI contain the Share-page Nearby/Phone connection switch, on-demand phone QR/link, selected-file summary, native Send files / Send folder / Receive files actions, upload progress messages, and receiver error details. Physical Ethernet/Wi-Fi interfaces are preferred over virtual adapters. Bubble controls now capture a stable backdrop rather than repeatedly rasterizing the entire live app. Installer: `target/release/bundle/msi/SendSpan_0.1.7_x64_en-US.msi` (8,368,128 bytes; SHA-256 `805CF888859150DB957EFCE177C9E7B4B0F5A1C2A21017B0A6C8E6625C05DC2E`). WebView2 Runtime must already be installed.

Automated checks: `cargo test --workspace --offline` passed 18 Rust tests, including folder upload, nested download, duplicate-name error, and adapter priority. Strict Clippy and formatting passed. TypeScript, desktop/390px/320px phone layout, and simulated nearby pairing/send/receive UI checks passed. The native release smoke harness still failed to attach to WebView2's remote-debugging port (`Desktop WebView2 did not start`), before exercising transfers. The real two-laptop transfer failure and 3 GB RAM report cannot be confirmed resolved without a physical test. On both laptops, verify the chosen address is the actual Ethernet/Wi-Fi subnet (not `172.29.x.x` from a virtual adapter), compare security codes, send and receive both a file and a folder, and record the exact error if any transfer fails. Let the app idle for 10 minutes and observe combined SendSpan/WebView2 memory; then repeat during a large transfer. Also test phone QR, download, and upload.

The normal Tauri MSI step again failed WiX ICE validation because Windows Installer service was inaccessible here. The generated WiX object was linked with `light.exe -sval`. The MSI is unsigned; installation and upgrade from 0.1.6 are not yet verified. Do not treat this as a security- or performance-certified production release.

## Earlier build records

## SendSpan 0.1.6 test build (13 December 2026)

The optimized x64 executable and unsigned MSI were built from the connect-first pairing, sky/blue palette, intro fix, and ReactDrops Bubble UI source. Installer: `target/release/bundle/msi/SendSpan_0.1.6_x64_en-US.msi` (8,351,744 bytes; SHA-256 `0C7B5F5F83D9F1747A2318DCA5808F5E8C11D86D89796B4150220D50357528AD`). The app retains the `app.lanshare.desktop` identifier and uses version 0.1.6, but upgrade from 0.1.5 has not been tested. WebView2 Runtime must already be installed. The MSI is unsigned.

`cargo test --workspace --offline` passed all 17 Rust tests, including native peer upload/download and in-session file replacement. `cargo fmt --all -- --check`, TypeScript, desktop/390px/320px phone layout, and intro/reduced-motion checks passed. The optimized release executable built. The native desktop/browser smoke harness still could not connect to WebView2's remote debugging port (`Desktop WebView2 did not start`); this does not verify actual transfer behavior. Test installation, pairing, phone download/upload, and transfer speed on physical devices before distributing.

Tauri's standard MSI step failed WiX ICE validation because the Windows Installer service was unavailable in this build environment. The generated WiX object was linked with `light.exe -sval`; therefore MSI validation and real installation/upgrade testing remain outstanding.

The connection-flow changes after 0.1.5 are source-only and are **not** in the MSI listed below. The unreleased desktop source starts a receive-only listener on launch, uses `:0`, and advertises nearby before files are selected. The Devices page holds the connection controls, search, QR, Copy link, and native file actions. Each unknown laptop still requires explicit receiver approval after both users compare the security code. The requester exchanges the approved one-time secret over its certificate-pinned Rust client; laptop-to-laptop listing, downloads, and uploads stay inside the desktop app. Phone QR/browser pairing still requires certificate verification. Files can be published and cleared without dropping the listener or paired sessions. These changes still need a Windows build, install, and two-laptop/Android verification before they can be considered tested. Persistent identity and remembered trust have not been implemented.

New source-level regression tests cover replacing the published file set without losing a paired session and an approved native peer listing, downloading, and uploading over loopback. These tests have been added but **not run** in this session; no build or installer has been produced for the connect-first changes.

The unreleased Bubble UI source uses the installed ReactDrops `soap-bubble` component for key desktop actions, nearby search/access toggle, and phone send/download actions. The supplied dark Rainbow material and lighting values are used without changing transfer logic or the logo. TypeScript and desktop/390px/320px phone layout checks passed; GPU fallback, Android Chrome performance, native WebView2 behavior, and complete transfer smoke tests still need validation before packaging. The existing 0.1.5 MSI does not contain this UI.

Version 0.1.5 is the SendSpan UI and pairing test build. The 0.1.4 Omni Drop MSI and its verification record below predate these changes. The current redesign keeps the supplied logo, adds a compact desktop workspace and responsive phone browser UI, and does not change the transfer protocol. See the current checks below before installing on another laptop.

The unsigned x64 test MSI is `target/release/bundle/msi/SendSpan_0.1.5_x64_en-US.msi` (8,007,680 bytes; SHA-256 `A260B8BE2CE113B733F2B398AD842A861226C408B0E5769759630C0586E2E1B3`). The optimized executable is `target/release/lanshare-desktop.exe`. The regular Tauri MSI bundling step could not download the Microsoft WebView2 bootstrapper because outbound socket access was denied; the bundle was generated offline with WebView installation mode `skip`. **The test laptop must already have Microsoft Edge WebView2 Runtime.** WiX's ICE validation could not access the Windows Installer service here, so the final MSI was linked with `light.exe -sval`; its installation and upgrade behavior must be verified on a real laptop before distribution. The MSI is unsigned and may trigger Windows SmartScreen.

Nearby discovery has not been verified across two physical laptops. Run both apps on the same private network; start sharing on one, confirm it appears on the other's Devices page, then stop and confirm it disappears. Test Ethernet-to-Wi-Fi, Windows firewall prompts, guest/client isolation, multiple network adapters and name collisions. A discovered device is untrusted; use explicit access approval or the recipient's QR to pair. Measure file-transfer throughput with and without discovery to check for regression.

For the new connect-first laptop flow, launch both apps without selecting files. Laptop A should appear on B's Devices page. Compare the same security code on both screens before choosing “Codes match · Request access” on B and “Codes match · Accept” on A. Confirm that B connects inside SendSpan without opening a browser. Then select files on A and publish them; B should see them without reconnecting. Download from A to B and use “Send files to this laptop” from B to A, comparing hashes. Stop sharing files on A and verify B remains paired but no longer sees the files. Publish a second selection and verify it appears without a new pairing. Test that an in-progress download finishes while an old selection is replaced, then test Disconnect all devices interrupts access. Repeat with Decline, mismatched codes (do not approve), disabled nearby requests, expired request, and an unexpected laptop. This is required manual validation, not a completed test result.

The earlier access-request code passed its Rust tests, but the new native connect-first changes have not been compiled or run. Before treating them as verified for release, run the full Rust and UI suites and manually test code mismatch, TLS pin failure, expiry, replay, rate/pending limits, browser certificate warning, two-laptop end-to-end transfer and throughput. Do not distribute this as a security-verified pairing feature yet.

## Automated checks

For 0.1.5: `cargo check --workspace`, `cargo fmt --all -- --check`, strict workspace Clippy, the intro/reduced-motion test, and the desktop/phone layout test passed. The layout test checked desktop navigation and download filtering, plus phone pages at 390 px and 320 px without horizontal overflow. The Rust test suite passed all 15 tests; it was rerun after the last Rust source change. JavaScript syntax checks passed. The native WebView/phone-browser transfer smoke test did **not** pass: two debug-executable attempts and one optimized-executable attempt could not attach to WebView2's remote-debugging port and stopped before exercising UI transfers. This is a test-harness limitation or runtime issue still to investigate, not evidence of a successful native transfer test. Physical Android and second-laptop checks remain required.

- Rust/Cargo and Microsoft C++ Build Tools installation completed.
- Initial seven HTTPS integration tests passed after fixing Windows verbatim drive-prefix handling.
- Full updated Rust suite passed: four internal tests and eight HTTPS integration tests, including interrupted upload, TLS rejection/trust, pairing replay/revocation, origin checks, ranges, ZIP contents, checksums, owner isolation, atomic publication, collisions, Windows replacement locks and listener shutdown.
- Strict Clippy passed for the workspace and all targets with `-D warnings`; Rust formatting and JavaScript syntax checks passed.
- Native Tauri executable built and launched. WebView/Edge smoke test passed pairing, verified certificate trust, file transfer both ways, revocation, QR renewal and stop-sharing without JavaScript errors.
- Screenshot inspection found mobile hash overflow; CSS was corrected and the final rebuilt executable passed the no-horizontal-overflow assertion at a 390-pixel mobile viewport.
- Final expanded smoke test passed a 5 MiB upload paused after the server committed its first 4 MiB chunk but before the browser received the acknowledgment. Resume queried the existing offset, uploaded the remainder and produced byte-identical output.
- Final tested executable: `target/debug/lanshare-desktop.exe` (unsigned development build). Tests stop their servers and close their app/browser processes. Final screenshots: `test-results/desktop.png` and `test-results/phone.png`.

The integration suite exercises actual HTTPS on random loopback ports using only temporary dummy data. Clients explicitly trust the generated certificate; the untrusted-certificate test verifies rejection without that trust.

## Physical-device acceptance checklist

### Changes first included in the 0.1.10 installer

The desktop now shows pause/resume and cancel icons beside each active phone-download progress bar. Pause stops sending response bytes; cancel closes that download stream without revoking the paired phone. Test a short pause and resume on Android Chrome, then a cancellation, before relying on this for large files. A long server-side pause can exceed Chrome or network idle timeouts, so Chrome's own download pause/resume remains the more reliable control for lengthy pauses. These changes are in 0.1.10 but need physical Android verification.

Folder transfers currently have two paths: native laptop-to-laptop sends files in the folder directly, while the phone browser receives a temporary ZIP with stored (uncompressed) entries. No new compression mode is enabled yet; for a 20 GB game, test available staging disk space and avoid assuming ZIP will reduce size.

### Throughput target check (current source, not the older MSI)

Run `cargo test -p lanshare-core --release --test https throughput_smoke -- --ignored --nocapture` to measure 128 MiB upload and download over TLS on the same laptop. This isolates protocol overhead; it **does not** establish LAN or phone speed. The receiver now reuses HTTP/1 connections across the native client's 4 MiB chunks and streams downloads in bounded 1 MiB pieces. Authentication, per-chunk SHA-256 and the four-transfer limit remain enabled.

On 13 December 2026, this release-mode loopback test measured **119.7 MiB/s upload** and **365.3 MiB/s download** on the development laptop. The 9 core unit tests and 8 regular HTTPS tests passed; strict core Clippy and formatting checks passed. These numbers are not before/after comparisons, do not include the native file picker or Android Chrome, and must not be treated as real-device throughput.

For real measurements, use a single 4–10 GiB file (not a ZIP generated on demand), one sender and one receiver, and time from first byte to last byte. Record sender/receiver CPU, disk activity, Ethernet link rate or Wi-Fi band/link rate, and actual elapsed seconds. Test laptop-to-laptop with gigabit Ethernet first, then Android Chrome on 5/6 GHz Wi-Fi near the access point. Compute MB/s as file bytes divided by elapsed seconds and 1,000,000. The requested 80 MB/s and 25–30 MB/s are targets, not guaranteed speeds; if the link or storage cannot sustain them, software changes alone cannot meet them. Recheck Chrome's completed file size and SHA-256 separately from SendSpan's displayed sending speed.

Version 0.1.4 is branded Omni Drop. Its optimized executable passed the desktop/phone-browser smoke test on 12 December 2026, including the glass-logo startup, phone logo assets, transfer flows, and stop/reselect/start. The dedicated intro smoke test also passed its reduced-motion check. The unsigned MSI is `target/release/bundle/msi/Omni Drop_0.1.4_x64_en-US.msi` (SHA-256 `1F93603DA91C184BC3C6FC4B804080A65607678DE313C49021793E50B8B29C6A`). Physical Android Chrome, QR-camera, second-laptop installer, and old-name upgrade checks remain manual for this build. Stop & disconnect intentionally terminates phone sessions; restarting sharing requires a new QR scan. To change shared files without reconnecting devices, a future in-session selection-update feature is needed.

The optimized `target/release/lanshare-desktop.exe` version 0.1.3 passed the desktop/phone-browser smoke test on 12 December 2026, including stop/reselect/start, file and ZIP downloads, phone upload and resume, separate views, received-file listing, and single/multiple history-record deletion. Tauri produced the unsigned x64 MSI at `target/release/bundle/msi/LanShare_0.1.3_x64_en-US.msi` (SHA-256 `5E4DC9E5BCDBCF17409CB48CAA26055F6BDEBD3C74C44B76C8BA40C060803D0C`). The user confirmed that 0.1.2 Android Chrome downloads work at a steady 17 MB/s in their test. The redesigned 0.1.3 UI still needs physical-phone verification. Installer execution on a second laptop and sustained multi-GB real-phone transfer remain untested here. Actual throughput depends on the phone, Wi-Fi, Ethernet and disk.

These checks require the user's laptop/phone network and have not been simulated as actual hardware tests:

1. Connect laptop and phone to the same private Wi-Fi. Select the correct LAN interface and start sharing.
2. Inspect and trust the displayed certificate on the phone, then scan the QR. If the browser cannot show the fingerprint, do not skip verification; use a browser/device that can or provision a trusted certificate in a future release.
3. On Android Chrome, download a 2 MiB file and a ZIP. Watch the page's download status and the Downloads app; report the exact status if either stalls. Then download a large file and compare SHA-256 with the originals. The direct-save picker may depend on browser/secure-context support; the in-memory fallback is limited to 128 MiB.
4. Upload a file and folder. Pause, disconnect/reconnect Wi-Fi, and resume within 15 minutes while keeping the tab open.
5. Download a ZIP and verify names and folder structure. Check duplicate destination conflicts.
6. Revoke the phone, verify requests fail, create a new QR and pair again.
7. Stop sharing and close the desktop app; verify the listener is gone.
8. Repeat from a second laptop and with Android Chrome / iOS Safari. Record device, OS and browser versions plus any certificate/file-picker limitations.

## Limits of automated verification

Mobile viewport tests cover browser layout and protocol flows, not QR camera scanning, Wi-Fi isolation, firewall consent, iOS background suspension or platform file-picker behavior. Native picker dialogs require a manual check if the Windows automation helper is unavailable. This session's native automation helper failed with CreateProcessWithLogonW error 1920; WebView automation provides an independent UI test path.
## SendSpan 1.0.0 release candidate (16 December 2026)

The core suite passed 9 unit tests and 11 HTTPS integration tests (one manual throughput test remains ignored). The desktop/phone UI smoke test passed, including consecutive Chrome downloads. The optimized Windows MSI built successfully at `target/release/bundle/msi/SendSpan_1.0.0_x64_en-US.msi` (8,273,920 bytes; SHA-256 `1E994CA7F75444F784F04981DB38EE3871CDA70B46B24C2D430886FB03BBADB4`). The executable reports Windows product version 1.0.0 and the MSI is unsigned. Physical installation, upgrade from an older MSI, two-laptop discovery, Android transfers, and sustained large-file performance are not covered by these automated checks. The user reported a successful v0.1.15-to-v0.1.12 transfer, which is a useful observation but not a blanket compatibility guarantee.

The 1.0.0 installer is unsigned, does not bundle WebView2 Runtime, and does not auto-update. Publish the MSI as a GitHub Release asset, not in Git. The latest release information belongs at https://spend-span-web.vercel.app/.
