const http = require('http');
const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type':'text/plain'});
  res.end('Testing for the CI/CD Updated at ' + new Date().toLocaleTimeString() + '\n');
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
