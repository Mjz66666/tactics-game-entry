import { createReadStream, existsSync, statSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const scriptDir = fileURLToPath(new URL('.', import.meta.url));
const gameRoot = resolve(scriptDir, '../game');
const screenshotDir = resolve(scriptDir, '../screenshots');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
};

const server = createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end('bad request');
    return;
  }
  if (pathname === '/') pathname = '/index.html';
  const file = resolve(gameRoot, `.${pathname}`);
  if (file !== gameRoot && !file.startsWith(gameRoot + sep)) {
    response.writeHead(403).end('forbidden');
    return;
  }
  if (!existsSync(file) || !statSync(file).isFile()) {
    response.writeHead(404).end('not found');
    return;
  }
  response.writeHead(200, {
    'content-type': mime[extname(file).toLowerCase()] ?? 'application/octet-stream',
    'cache-control': 'no-store',
  });
  createReadStream(file).pipe(response);
});

const listen = () => new Promise((resolveListen, reject) => {
  server.once('error', reject);
  server.listen(0, '127.0.0.1', () => {
    server.removeListener('error', reject);
    resolveListen(server.address().port);
  });
});
const closeServer = () => new Promise((resolveClose, reject) => {
  server.close(error => error ? reject(error) : resolveClose());
});

const captures = [];
let browser;
try {
  const port = await listen();
  await mkdir(screenshotDir, { recursive: true });
  browser = await chromium.launch({ headless: true });

  for (const [name, shot] of [
    ['1-cover.jpg', 'cover'],
    ['2-play.jpg', 'play'],
    ['3-enemy.jpg', 'enemy'],
    ['4-end.jpg', 'end'],
  ]) {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 800 },
      deviceScaleFactor: 1,
    });
    const errors = [];
    page.on('pageerror', error => errors.push({ type: 'pageerror', message: error.message }));
    page.on('console', message => {
      if (message.type() === 'error') errors.push({ type: 'console', message: message.text() });
    });
    const response = await page.goto(`http://127.0.0.1:${port}/?shot=${shot}&seed=1`, {
      waitUntil: 'networkidle',
    });
    if (!response?.ok()) errors.push({ type: 'http', message: `page returned ${response?.status() ?? 'no response'}` });
    await page.screenshot({
      path: resolve(screenshotDir, name),
      type: 'jpeg',
      quality: 84,
    });
    captures.push({ file: name, shot, status: response?.status() ?? null, errors });
    await page.close();
  }
} finally {
  if (browser) await browser.close();
  if (server.listening) await closeServer();
}

console.log(JSON.stringify({ screenshots: screenshotDir, captures }, null, 2));
