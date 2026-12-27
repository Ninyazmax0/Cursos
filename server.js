const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { juntarSiCambio } = require('./scripts/juntar-piezas.cjs');

const PORT = Number(process.env.PORT) || 8080;
const BASE = __dirname;

const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.mjs': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json',
    '.wasm': 'application/wasm',
    '.zip': 'application/zip',
    '.py': 'text/plain; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.glb': 'model/gltf-binary',
    '.ico': 'image/x-icon',
    '.md': 'text/markdown; charset=utf-8',
};

const COMPRIMIR = new Set(['.html', '.js', '.mjs', '.css', '.json', '.svg', '.txt', '.md', '.py']);

const SECURITY_HEADERS = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()'
};

http.createServer((req, res) => {
    // Solo métodos de lectura
    if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.writeHead(405, { 'Content-Type': 'text/plain', Allow: 'GET, HEAD' });
        res.end('405 Method Not Allowed');
        return;
    }

    let url = req.url.split('?')[0];

    // Normalizar y decodificar la URL
    try {
        url = decodeURIComponent(url);
    } catch (e) {
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        res.end('400 Bad Request');
        return;
    }

    if (url === '/') url = '/index.html';
    if (url.includes('\0')) {
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        res.end('400 Bad Request');
        return;
    }

    // Resolver y validar que la ruta quede dentro del proyecto (anti path traversal)
    const basePath = path.resolve(BASE);
    const filePath = path.resolve(basePath, '.' + url);
    if (filePath !== basePath && !filePath.startsWith(basePath + path.sep)) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        res.end('403 Forbidden');
        return;
    }

    // Al editar un dibujo de assets/app/piezas basta con recargar la pagina.
    if (url.endsWith('/js/arte/piezas.js')) {
        try { juntarSiCambio(); } catch (e) { console.error('No se pudieron juntar las piezas:', e.message); }
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            const body = '404 Not Found: ' + url;
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end(req.method === 'HEAD' ? undefined : body);
            return;
        }
        const ext = path.extname(filePath);
        const cabeceras = { 'Content-Type': MIME[ext] || 'application/octet-stream', ...SECURITY_HEADERS };
        if (COMPRIMIR.has(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
            cabeceras['Content-Encoding'] = 'gzip';
            cabeceras.Vary = 'Accept-Encoding';
            data = zlib.gzipSync(data);
        }
        res.writeHead(200, cabeceras);
        res.end(req.method === 'HEAD' ? undefined : data);
    });
}).listen(PORT, () => {
    console.log('Servidor en http://localhost:' + PORT);
});
