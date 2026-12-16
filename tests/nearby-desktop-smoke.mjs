import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir, mkdtemp } from 'node:fs/promises';
import net from 'node:net';
import path from 'node:path';
import { chromium } from 'playwright';

const results = path.resolve('test-results');
await mkdir(results, { recursive: true });
const profile = await mkdtemp(path.join(results, 'nearby-'));
const port = await new Promise(resolve => {
  const listener = net.createServer();
  listener.listen(0, '127.0.0.1', () => {
    const value = listener.address().port;
    listener.close(() => resolve(value));
  });
});
const exe = path.resolve(process.env.LANSHARE_EXE || 'target/release/lanshare-desktop.exe');
const child = spawn(exe, [], {
  windowsHide: true,
  env: {
    ...process.env,
    WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: `--remote-debugging-port=${port} --remote-debugging-address=127.0.0.1`,
    WEBVIEW2_USER_DATA_FOLDER: profile,
  },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let browser;
let stderr = '';
let connectionError = '';
child.stderr.on('data', data => { stderr += data.toString(); });
try {
  for (let attempt = 0; attempt < 120; attempt++) {
    if (child.exitCode !== null) throw new Error(`Desktop exited: ${child.exitCode}\n${stderr}`);
    try { browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`); break; }
    catch (error) { connectionError = String(error); await new Promise(resolve => setTimeout(resolve, 500)); }
  }
  assert(browser, `Could not connect to the desktop WebView at port ${port}. Last error: ${connectionError}. App stderr: ${stderr}`);
  const context = browser.contexts()[0];
  let page;
  for (let attempt = 0; attempt < 40; attempt++) {
    page = context.pages().find(item => !item.url().startsWith('devtools:'));
    if (page) break;
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  assert(page, 'Desktop page did not open');
  page.setDefaultTimeout(20000);
  await page.waitForFunction(() => document.querySelector('#app-shell')?.classList.contains('intro-complete'));
  await page.waitForFunction(() => document.querySelector('#badge')?.textContent === 'Available nearby');
  await page.getByRole('tab', { name: 'Nearby laptops' }).click();
  await page.locator('#refresh-nearby').click();
  await page.waitForFunction(() => document.querySelector('#nearby-diagnostics')?.textContent.includes('announcements:'));
  const snapshot = await page.evaluate(() => window.__TAURI__.core.invoke('nearby'));
  assert(Array.isArray(snapshot.devices));
  assert.equal(typeof snapshot.found, 'number');
  assert.equal(typeof snapshot.resolved, 'number');
  assert(Array.isArray(snapshot.available_addresses));
  assert.match(await page.locator('#nearby-diagnostics').textContent(), /This laptop: .*announcements:/);
  console.log(`Nearby desktop smoke passed: ${await page.locator('#nearby-status').textContent()}`);
} finally {
  child.kill();
  await browser?.close().catch(() => {});
}
