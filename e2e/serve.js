// Liefert den Build wie GitHub Pages aus: unter einem Unterpfad und mit 404.html als Fallback.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const [root, base, port] = process.argv.slice(2);
const types = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
};

createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  if (!path.startsWith(base)) {
    response.writeHead(404).end();
    return;
  }
  let file = join(root, normalize('/' + path.slice(base.length)));
  if (file.endsWith('/')) {
    file += 'index.html';
  }
  const found = existsSync(file) && statSync(file).isFile();
  // ngh legt beim Veröffentlichen eine Kopie der index.html als 404.html an.
  const target = found ? file : join(root, 'index.html');
  response.writeHead(found ? 200 : 404, { 'Content-Type': types[extname(target)] ?? 'text/plain' });
  createReadStream(target).pipe(response);
}).listen(Number(port), 'localhost');
