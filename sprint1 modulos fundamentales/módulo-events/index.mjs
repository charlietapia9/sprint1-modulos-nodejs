import { EventEmitter } from 'events';

console.log('=== MÓDULO 4: EVENTS ===');

const emisor = new EventEmitter();

emisor.on('saludo', (nombre) => {
    console.log(`¡Hola, ${nombre}!`);
});
emisor.emit('saludo', 'Mundo');

console.log('\n--- Ejemplos adicionales ---');

emisor.on('usuario_conectado', (nombre, hora) => {
    console.log(`Usuario ${nombre} se conectó a las ${hora}`);
});

emisor.once('inicio', () => {
    console.log('Aplicación iniciada (este mensaje aparece solo una vez)');
});

emisor.emit('usuario_conectado', 'Juan', new Date().toLocaleTimeString());
emisor.emit('inicio');
emisor.emit('inicio'); 
emisor.on('datos', (datos) => {
    console.log('Listener 1 - Datos recibidos:', datos);
});

emisor.on('datos', (datos) => {
    console.log('Listener 2 - Procesando:', datos);
});

emisor.emit('datos', { id: 1, mensaje: 'Información importante' });