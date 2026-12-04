// Lokální náhled dist/ + simulace odeslání poptávky (POST /api/poptavka.php → tools/poptavky.jsonl)
import http from 'node:http';
import { readFile, stat, appendFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const PORT = Number(process.env.PORT || 5410);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.xml': 'application/xml',
  '.txt': 'text/plain', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (req.method === 'POST' && url.pathname.endsWith('/api/poptavka.php')) {
    let size = 0; const chunks = [];
    for await (const c of req) { size += c.length; chunks.push(c); }
    await appendFile(join(root, 'tools/poptavky.jsonl'), JSON.stringify({ at: new Date().toISOString(), bytes: size,
      type: req.headers['content-type']?.split(';')[0] }) + '\n');
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ ok: true, id: 'DEV-' + Date.now().toString(36).toUpperCase() }));
  }
  let p = decodeURIComponent(url.pathname);
  let file = join(dist, p);
  try { if ((await stat(file)).isDirectory()) file = join(file, 'index.html'); }
  catch { if (!extname(file)) file += '.html'; }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    res.end(await readFile(join(dist, '404.html')).catch(() => 'Not found'));
  }
}).listen(PORT, () => console.log(`Málek Elektro náhled: http://localhost:${PORT}`));
