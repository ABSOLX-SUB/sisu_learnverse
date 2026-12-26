const { createServer } = require('node:http');
const { createAuth } = require('./auth.cjs');
const fs = require('node:fs'),
  path = require('node:path');
const publicDir = path.resolve(__dirname, 'public');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.glb': 'model/gltf-binary',
  '.wasm': 'application/wasm',
};
const port = Number(process.env.SISU_PORT || 4217);
const auth = createAuth();
createServer(async (req, res) => {
  let name;
  try {
    name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400);
    return res.end();
  }
  if (name.startsWith('/api/') && (await auth(req, res, name))) return;
  if (['/api/teach', '/api/outline', '/api/picture', '/api/say', '/api/captions', '/api/pdf'].includes(name)) {
    return import('./tutor.mjs')
      .then(({ teach }) => teach(req, res, name))
      .catch((error) => {
        console.error(error.message);
        if (!res.headersSent) res.writeHead(500);
        res.end();
      });
  }
  const file = path.resolve(publicDir, '.' + (name === '/' ? '/index.html' : name));
  if (name === '/.local/preview.json' && !fs.existsSync(file)) {
    res.writeHead(204, { 'Cache-Control': 'no-store' });
    return res.end();
  }
  if (
    !file.startsWith(publicDir + path.sep) ||
    !fs.existsSync(file) ||
    !fs.statSync(file).isFile()
  ) {
    res.writeHead(404);
    return res.end('Not found');
  }
  res.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
  if (path.extname(file) === '.html') {
    res.setHeader('Referrer-Policy', 'no-referrer-when-downgrade');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  }
  res.setHeader('Cache-Control', 'no-cache');
  fs.createReadStream(file).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`Sisu Learnverse · http://127.0.0.1:${port}/`));
