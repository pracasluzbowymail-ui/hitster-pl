// Hitster PL – serwer bez zależności: pliki statyczne + proxy iTunes Search API (omija CORS i blokady JSONP).
// Uruchom: node server.js  (domyślnie http://localhost:8080, port zmienisz zmienną PORT)
const http = require('http'), https = require('https'), fs = require('fs'), path = require('path');
const ROOT = __dirname, PORT = +process.env.PORT || 8080;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
const cache = new Map(); // zapytanie -> {at, body}
const TTL = 6 * 3600e3;

function itunes(query){
  return new Promise((resolve, reject) => {
    const req = https.get('https://itunes.apple.com/search?' + query, { timeout: 10000, headers: { 'User-Agent': 'hitster-pl/1.0' } }, res => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => res.statusCode === 200 ? resolve(data) : reject(new Error('iTunes HTTP ' + res.statusCode)));
    });
    req.on('timeout', () => req.destroy(new Error('timeout')));
    req.on('error', reject);
  });
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/api/search'){
    const p = new URLSearchParams();
    p.set('term', (url.searchParams.get('term') || '').slice(0, 200));
    p.set('media', 'music'); p.set('entity', 'song');
    p.set('limit', String(Math.min(50, +url.searchParams.get('limit') || 25)));
    p.set('country', /^[A-Z]{2}$/.test(url.searchParams.get('country') || '') ? url.searchParams.get('country') : 'US');
    const q = p.toString();
    const hit = cache.get(q);
    try {
      const body = hit && Date.now() - hit.at < TTL ? hit.body : await itunes(q);
      cache.set(q, { at: Date.now(), body });
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=3600' });
      res.end(body);
    } catch (e) {
      res.writeHead(502, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
      res.end(JSON.stringify({ error: String(e.message || e), results: [] }));
    }
    return;
  }
  if (url.pathname === '/api/health'){ res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end('{"ok":true}'); }
  let file = path.normalize(path.join(ROOT, decodeURIComponent(url.pathname)));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  if (url.pathname.endsWith('/')) file = path.join(file, 'index.html');
  fs.readFile(file, (err, buf) => {
    if (err){ res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Nie znaleziono'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(buf);
  });
}).listen(PORT, () => console.log(`Hitster PL działa: http://localhost:${PORT}`));
