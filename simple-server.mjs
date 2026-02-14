import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const server = http.createServer((req, res) => {
  // Remove leading slash and handle root
  let urlPath = req.url === '/' ? 'index.html' : req.url.substring(1);
  let filePath = path.join(__dirname, urlPath);

  // Security: prevent directory traversal
  const realPath = path.resolve(filePath);
  const basePath = path.resolve(__dirname);
  if (!realPath.startsWith(basePath)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const mimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.woff2': 'font/woff2',
    '.woff': 'font/woff'
  };

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain');
      res.end('404 Not Found');
      return;
    }
    res.statusCode = 200;
    res.setHeader('Content-Type', mimeTypes[ext] || 'text/plain');
    res.setHeader('Content-Length', data.length);
    res.end(data);
  });
});

server.listen(5000, '0.0.0.0', () => {
  console.log('✅ Quiz App running on http://localhost:5000');
});
