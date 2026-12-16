# SendSpan v1.0.0 — Windows x64

SendSpan shares files directly between laptops and phone browsers on the same local network. This is the first public Windows release; it is not a signed or automatically updating installer.

## Included

- Two-way laptop sharing with recipient approval and security-code comparison.
- On-demand phone/browser pairing by QR code.
- Sequential multi-file transfers, progress, estimated time remaining, and pause/resume/cancel controls.
- Nearby discovery diagnostics and local transfer history.
- Refreshed midnight-blue desktop and phone interface matching the SendSpan website.

## Install

Download `SendSpan_1.0.0_x64_en-US.msi` from this release (8,273,920 bytes) and verify SHA-256 `1E994CA7F75444F784F04981DB38EE3871CDA70B46B24C2D430886FB03BBADB4`. Microsoft Edge WebView2 Runtime must already be installed. The MSI is unsigned, so Windows may display an unknown-publisher warning. Only install from the official release page after verifying the checksum. There is no macOS build yet.

Keep both laptops on the same trusted local network. Compare security codes before approving a laptop, and do not forward the transfer port to the internet. Phone access uses a local browser and QR code. Automatic updates are not enabled; see https://spend-span-web.vercel.app/ for release information.

## Verification and limitations

Automated core and UI checks are recorded in `TESTING.md`. The user has confirmed a transfer from v0.1.15 to v0.1.12, but this does not establish general compatibility across versions. Physical installation, upgrade from earlier installers, sustained large transfers, and performance across different networks should still be tested before relying on this release for important data. The installer skips WebView2 installation and is not code-signed.
