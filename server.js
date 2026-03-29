const http = require('http');
const fs = require('fs');
const path = require('path');

const { Server } = require('socket.io');

const pathToIndex = path.join(__dirname, 'static', 'index.html');
const indexHTMLFile = fs.readFileSync(pathToIndex, 'utf-8');

const scriptPath = path.join(__dirname, 'static', 'script.js');
const scriptFile = fs.readFileSync(scriptPath);

const stylePath = path.join(__dirname, 'static', 'style.css');
const styleFile = fs.readFileSync(stylePath);

const server = http.createServer((req, res) => {
    if(req.url === '/'){
         res.writeHead(200, { 'Content-Type': 'text/html' });
         res.end(indexHTMLFile);
    } else if (req.url === '/script.js'){
        res.writeHead(200, { 'Content-Type': 'application/javascript' });
        res.end(scriptFile);
    } else if (req.url === '/style.css'){
        res.writeHead(200, { 'Content-Type': 'text/css' });
        res.end(styleFile);
    } else{
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
     
});

server.listen(3000, () => {
    console.log('Server is listening on port 3000');
});