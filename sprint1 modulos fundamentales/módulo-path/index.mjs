import path from 'path';

console.log('=== MÓDULO 1: PATH ===');
const filePath = './data/example.txt';

const dirName = path.dirname(filePath);
console.log('Directorio base:', dirName);

const baseName = path.basename(filePath, '.txt');
console.log('Nombre del archivo:', baseName);

const extName = path.extname(filePath);
console.log('Extensión del archivo:', extName);

const newPath = path.join('/user', 'docs', 'newfile.txt');
console.log('Nueva ruta:', newPath);

console.log('\n--- Ejemplos adicionales ---');
console.log('Ruta absoluta:', path.resolve(filePath));
console.log('Separador del sistema:', path.sep);
console.log('Delimitador de rutas:', path.delimiter);