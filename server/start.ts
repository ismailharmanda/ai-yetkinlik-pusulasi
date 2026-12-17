import { readFileSync, readdirSync } from 'node:fs';
import { EXPERTS } from '../src/data/experts.ts';
import { createApp } from './app.ts';
import { devAuth, fakeLlm, fileStore } from './dev.ts';

// Örnek sunucu: npm run build && npm run server
// Arayüzün aynı derlemesini sunar, yalnızca API adresini doldurur.

if (process.env.NODE_ENV === 'production') {
  console.error('Bu sunucu geliştirme içindir: parolasız giriş kullanır. Ürün için docs/MIMARI.md dosyasına bak.');
  process.exit(1);
}

const DIST = new URL('../dist/', import.meta.url);
const TYPES: Record<string, string> = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', webmanifest: 'application/manifest+json' };
const files = new Map(readdirSync(DIST, { withFileTypes: true }).filter((f) => f.isFile()).map((f) => [`/${f.name}`, readFileSync(new URL(f.name, DIST))]));
files.set('/index.html', Buffer.from(files.get('/index.html')!.toString('utf8').replace('<meta name="pusula-api" content=""', '<meta name="pusula-api" content="/api"')));

const port = Number(process.env.PORT ?? 4180);
createApp({ auth: devAuth, store: fileStore('server/veri/atolye.json'), llm: process.env.LLM === 'yok' ? null : fakeLlm, experts: async () => EXPERTS }, (path, res) => {
  const name = path === '/' ? '/index.html' : path;
  const file = files.get(name);
  res.writeHead(file ? 200 : 404, { 'content-type': TYPES[name.split('.').pop()!] ?? 'application/octet-stream', 'cache-control': 'no-cache' });
  res.end(file);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}  giriş: http://localhost:${port}/giris`));
