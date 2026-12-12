const http = require('http');
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  if (req.url === '/api/health') { res.writeHead(200, {'content-type':'application/json'}); return res.end('{"ok":true}'); }
  if (req.url === '/about') { res.writeHead(200, {'content-type':'text/html; charset=utf-8'}); return res.end('<h1>About G1, version 2</h1>'); }
  res.writeHead(200, {'content-type':'text/html; charset=utf-8'});
  res.end('<h1>G1 public notes</h1><p>Hello from G1 public notes</p><p>Worker: G1 worker</p>');
}).listen(port, () => console.log('listening on ' + port));
