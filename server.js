
const http = require('http');

const port = 5000;
const hostname = 'localhost';

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('Hello, Universe\n');
});
 
server.listen(port, hostname, () => {
  console.log(`Server running on ${hostname}:${port}/`);
});
