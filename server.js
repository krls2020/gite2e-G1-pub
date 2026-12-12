const http = require('http');
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  if (req.url === '/api/health') { res.writeHead(200, {'content-type':'application/json'}); return res.end('{"ok":true}'); }
  res.writeHead(200, {'content-type':'text/html; charset=utf-8'});
  res.end('<h1 style="color:#00008b">G1 public notes</h1><p>Hello from G1 public notes</p>');
}).listen(port, () => console.log('listening on ' + port));
