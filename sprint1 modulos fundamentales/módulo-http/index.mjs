import http from 'http';
import url from 'url';

console.log('=== MÓDULO 5: HTTP ===');

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;
    const query = parsedUrl.query;
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    
    if (path === '/') {
        res.statusCode = 200;
        res.end(`
            <h1>¡Servidor Node.js funcionando!</h1>
            <p>Rutas disponibles:</p>
            <ul>
                <li><a href="/">/</a> - Página principal</li>
                <li><a href="/saludo">/saludo</a> - Página de saludo</li>
                <li><a href="/saludo?nombre=TuNombre">/saludo?nombre=TuNombre</a> - Saludo personalizado</li>
            </ul>
        `);
    } 
    else if (path === '/saludo') {
        res.statusCode = 200;
        const nombre = query.nombre || 'Visitante';
        res.end(`
            <h1>¡Hola, ${nombre}!</h1>
            <p>Bienvenido a nuestro servidor Node.js</p>
            <a href="/">← Volver al inicio</a>
        `);
    }
    else {
        res.statusCode = 404;
        res.end(`
            <h1>404 - Página no encontrada</h1>
            <p>La ruta ${path} no existe</p>
            <a href="/">← Volver al inicio</a>
        `);
    }
});
const PORT = 3000;
const HOST = '127.0.0.1';

server.listen(PORT, HOST, () => {
    console.log(`Servidor corriendo en http://${HOST}:${PORT}/`);
    console.log('Abre tu navegador y visita: http://127.0.0.1:3000/');
    console.log('Presiona Ctrl+C para detener el servidor');
});