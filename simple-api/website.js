const http = require('http');
const fs = require('fs');

const port = 3000;

const server = http.createServer((req, res) => {
  console.log(req.url);

  if (req.url === '/') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello World!\n');

  } else if (req.url === '/about') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('This is about us page\n');

  } else if (req.url === '/hello') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');
    fs.readFile("index.html", "utf-8", (err, data) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error loading file");
      } else {
        res.end(data);
      }
    });

  } else if (req.url === '/contact') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('This is contact us page\n');

  } else {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Page not found\n');
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});
