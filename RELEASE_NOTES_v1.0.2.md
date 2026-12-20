# SendSpan v1.0.2 — Windows x64 test build

This pre-release improves phone/browser download diagnostics and fixes the QR and shared-file listing regression found in the first local 1.0.2 build. Use it for testing; physical Android Chrome and two-laptop verification are still pending.

## What changed

- Restored the desktop QR image by allowing locally generated `data:` images in the desktop content security policy. A fresh phone QR can be created after the previous one is used.
- The desktop confirms that files are actually shared before reporting success. A phone that connects before sharing starts refreshes an initially empty file list.
- Phone/browser multi-file downloads use a direct tap for each file, with a one-byte connection check to help diagnose Chrome downloads that show Paused before any request reaches the laptop.
- Desktop transfer activity records rejected download requests and streams that end early.

## Install and verify

Download `SendSpan_1.0.2_x64_en-US.msi` (8,306,688 bytes; 8.3 MB). SHA-256: `59DD0A03D6E6CB5D1B62E9167E91B524C910DFFCA99302E0A6A737517E972027`.

The MSI is unsigned, requires Microsoft Edge WebView2 Runtime, and does not update automatically. Windows may display an unknown-publisher warning. No macOS build is available.

The optimized release executable passed the automated desktop/phone-browser smoke test, including QR pairing, file listing, download, upload, pause/resume, and revocation. Rust HTTPS integration tests passed previously. These tests do **not** establish that Android Chrome downloads or nearby transfer work on physical devices. Test with a small file first, then multiple files and a larger file. If Chrome shows Paused, note the result of **Check download connection** and the laptop's transfer activity.

Updates and older releases: https://spend-span-web.vercel.app/
