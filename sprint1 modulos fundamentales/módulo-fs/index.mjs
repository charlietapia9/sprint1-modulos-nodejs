import fs from 'fs';

console.log('=== MÓDULO 3: FS ===');
const dataDir = './data';
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
    console.log('Directorio data creado');
}

const exampleContent = 'Este es el contenido del archivo de ejemplo.\nSegunda línea de texto.';
fs.writeFileSync('./data/example.txt', exampleContent);
console.log('Archivo example.txt creado');

fs.readFile('./data/example.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Error al leer el archivo:', err);
        return;
    }
    console.log('Contenido del archivo:', data);
});
fs.writeFile('./data/newfile.txt', 'Contenido nuevo', (err) => {
    if (err) {
        console.error('Error al escribir el archivo:', err);
        return;
    }
    console.log('Archivo newfile.txt creado y escrito');
    
    setTimeout(() => {
        fs.rename('./data/newfile.txt', './data/renamedfile.txt', (err) => {
            if (err) {
                console.error('Error al renombrar el archivo:', err);
                return;
            }
            console.log('Archivo renombrado a renamedfile.txt');
        });
    }, 100);
});