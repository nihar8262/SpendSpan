# SendSpan v0.1.15 — Windows x64 test build

SendSpan shares files between laptops and phones on the same local network. This is an **unsigned test release**, not a production-ready or automatically updating build.

## What changed in v0.1.15

- Nearby discovery now explains what it observed when another laptop does not appear. It reports the selected local address and distinguishes an inactive adapter, a search that has not started, unresolved or invalid announcements, an incompatible protocol announcement, a self-only result, and no announcements received.
- Starting Nearby now surfaces an advertisement failure instead of silently appearing to succeed.

## Included from earlier test builds

- Two-way laptop transfers with recipient approval and security-code comparison.
- Phone/browser access through an on-demand, one-use QR code.
- Sequential multi-file sends with one approval for the batch.
- Transfer progress and pause, resume, and cancel controls.
- A responsive phone interface with expandable shared-folder trees and browser-managed downloads on Android Chrome.
- A local transfer history with sent/received distinction.

## Download and installation

Attach `SendSpan_0.1.15_x64_en-US.msi` to this GitHub Release. Its SHA-256 checksum is:

`08ACD73B17EBC30A4A0521045EB76E1E93174BBD85177D35A636C684606539DB`

The installer is for **Windows x64** and does **not** install Microsoft Edge WebView2 Runtime. Make sure WebView2 Runtime is present before installing. Because this MSI is unsigned, Windows may warn about an unknown publisher. Only proceed if you trust the source and have verified the checksum. There is no macOS desktop build yet.

For laptop-to-laptop testing, install **the same version on both laptops**. Mixed-version compatibility has not been verified. Keep both devices on the same private network, compare the security codes before approving, and do not expose the local transfer service to the internet.

## Verification and known limitations

The release compiled and passed 9 core unit tests, 11 HTTPS integration tests, JavaScript syntax checks, Rust formatting, and 10 Nearby diagnosis tests. However, physical two-laptop discovery, sustained large transfers, Android phone behavior, installation, and upgrades from v0.1.14 still need real-device verification. The desktop WebView2 smoke test could not attach to its debugging port in the build environment. WiX ICE validation could not run because Windows Installer Service was inaccessible there; the MSI was linked without that validation. Performance and cross-version compatibility are **not guaranteed** by the automated checks.

If Nearby fails, record the exact message shown on both laptops and the selected network address. A working direct link with zero announcements suggests a discovery problem, but is not by itself proof of a particular firewall or router cause.
