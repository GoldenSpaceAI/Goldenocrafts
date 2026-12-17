'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const page = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

const server = http.createServer((request, response) => {
  const pathname = request.url.split('?')[0];
  if (pathname !== '/' && pathname !== '/health') {
    response.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
    return response.end('Not found');
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, {Allow: 'GET, HEAD'});
    return response.end();
  }
  const isHealth = pathname === '/health';
  response.writeHead(200, {
    'Content-Type': isHealth ? 'text/plain; charset=utf-8' : 'text/html; charset=utf-8',
    'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'",
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-cache'
  });
  response.end(request.method === 'HEAD' ? undefined : isHealth ? 'ok' : page);
});

const port = Number(process.env.PORT || 3000);
server.listen(port, '0.0.0.0', () => {
  console.log('Goldenocrafts is listening on port ' + server.address().port);
});
