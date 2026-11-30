'use strict';

// Minimal service for the base image demo. It only needs to exist so the image
// has application layers on top of the base image.
const http = require('http');

http
  .createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('ok\n');
  })
  .listen(process.env.PORT || 3000);
