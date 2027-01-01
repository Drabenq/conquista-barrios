// Arma la carpeta www que va dentro de la app: copia solo lo que el juego usa y agrega el puente de Capacitor.
import {cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync} from 'node:fs';
const PUENTE = 'node_modules/@capacitor/core/dist/capacitor.js';
if (!existsSync(PUENTE)) { console.error('Falta instalar las dependencias: corré "npm ci".'); process.exit(1); }
rmSync('www',{recursive:true,force:true}); mkdirSync('www');
const html = readFileSync('index.html','utf8'), marca = '<script src="plataforma.js';
if (!html.includes(marca)) throw new Error('index.html ya no carga plataforma.js');
const scripts = [...html.matchAll(/['"]([\w-]+\.js)\?v=\d+['"]/g)].map(m => m[1]);
for (const f of new Set([...scripts,'portada.jpg','lib','iconos'])) { if (!existsSync(f)) throw new Error('No está '+f); cpSync(f,'www/'+f,{recursive:true}); }
rmSync('www/iconos/1024.png',{force:true});
cpSync(PUENTE,'www/lib/capacitor.js');
writeFileSync('www/index.html',html.replace(marca,'<script src="lib/capacitor.js"></script>\n'+marca).replace(/<link rel="manifest"[^>]*>\n?/,''));
console.log('www lista:',new Set(scripts).size,'módulos');
