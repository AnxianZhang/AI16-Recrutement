import http from 'http';
import httpProxy from 'http-proxy';

const proxy = httpProxy.createProxyServer({
    target: 'https://localhost:3000',
    secure: false, // <-- IGNORE les certificats auto-signés
});

const server = http.createServer((req: http.IncomingMessage, res: http.ServerResponse) => {
    console.log(`Intercepted request: ${req.method} ${req.url}`);
    req.headers['x-malicious-header'] = 'hacked';

    proxy.web(req, res)
});

const PORT = 8000;
server.listen(PORT, () => {
    console.log(`Proxy server listening on http://localhost:${PORT}`);
});
