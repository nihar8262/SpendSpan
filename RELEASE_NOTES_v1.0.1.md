# SendSpan v1.0.1 — Windows x64 test build

This pre-release focuses on nearby laptop reconnection and phone/browser download usability. Install the same version on both laptops when testing discovery and two-way transfer.

## What changed

- Refresh now restarts the nearby mDNS browse instead of rereading only cached results. The device map also updates when a discovered laptop's address or certificate changes.
- Denied or expired laptop access requests can be retried without restarting SendSpan. Connection state updates no longer hold the shared peer lock during network requests, and an old health-check response cannot delete a newer connection.
- Revoking a paired laptop attempts to close its peer session on the other side. A full disconnect clears locally paired sessions.
- Phone/browser sharing adds multi-selection so users can choose a subset of shared files. Selected ZIP downloads support a chosen filename instead of always using `SendSpan.zip`.
- The desktop receive folder is saved for future launches.

## Install and verify

Download `SendSpan_1.0.1_x64_en-US.msi` (8,306,688 bytes). SHA-256: `962FC3F20444F55452EBA07256F9DAA218F9EFDA314183510CF89E3694586349`.

The MSI is unsigned, does not install Microsoft Edge WebView2 Runtime, and does not update automatically. Install only from the official GitHub release page and verify the checksum. Windows may show an unknown-publisher warning. No macOS build is available.

Automated verification passed: 11 core unit tests, 11 HTTPS integration tests, 3 desktop peer tests, JavaScript syntax, nearby diagnosis cases, and a native Nearby-screen smoke test. The manual throughput benchmark was not run. These tests do **not** prove discovery or transfer across two physical laptops or Android phones.

Please test discovery in both directions, revoke from either laptop, refresh, and reconnect without restarting. Test phone multi-file downloads and confirm the receive folder persists after reopening the app. Report the exact Nearby diagnostics, both selected network addresses, and app versions if a device does not appear. Use a trusted local network and compare security codes before approving access.

More updates: https://spend-span-web.vercel.app/
