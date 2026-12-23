import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('./index.html', import.meta.url));
const server = createServer((request, response) => {
  if (request.url !== '/') {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
  response.end(page);
});
server.listen(4173, '127.0.0.1', () => console.log('Open http://127.0.0.1:4173/ in Chrome. Press Ctrl+C to stop.'));
