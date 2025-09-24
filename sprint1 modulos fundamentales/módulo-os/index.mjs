import os from 'os';

console.log('=== MÓDULO 2: OS ===');
console.log('Arquitectura:', os.arch());

console.log('Plataforma:', os.platform());

console.log('Memoria total:', `${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`);

console.log('Memoria libre:', `${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`);

const cpus = os.cpus();
console.log('Número de CPUs:', cpus.length);
console.log('Modelo de CPU:', cpus[0].model);

console.log('\n--- Información adicional ---');
console.log('Directorio home:', os.homedir());
console.log('Directorio temporal:', os.tmpdir());
console.log('Hostname:', os.hostname());
console.log('Uptime del sistema:', `${Math.floor(os.uptime() / 3600)} horas`);