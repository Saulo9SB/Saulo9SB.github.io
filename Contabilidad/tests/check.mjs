// node tests/check.mjs — valida contenido, enlaces y las cifras de las calculadoras
import fs from 'node:fs'; import vm from 'node:vm';
const src = ['js/core.js', 'js/content/c1.js', 'js/content/c2.js', 'js/content/c3.js', 'js/content/c4.js', 'js/content/glosario.js', 'js/juegos.js', 'js/calculadoras.js'].map(f => fs.readFileSync(f, 'utf8')).join('\n');
const ctx = {}; vm.runInNewContext(src + '\nthis.CL=CL;', ctx); const { CL } = ctx, err = [];
const rutas = new Set(CL.caps.flatMap(c => c.lecciones.map(l => `l/${c.id}/${l.id}`)));
CL.juegos.forEach(j => rutas.add('juego/' + j.id)); CL.calcs.forEach(c => rutas.add('calc/' + c.id)); ['', 'indice', 'juegos', 'calc', 'libro', 'checador', 'tarjetas', 'examen', 'novedades', 'calendario', 'glosario', 'fuentes', 'notas', 'ayuda'].forEach(r => rutas.add(r)); CL.caps.forEach(c => rutas.add('c/' + c.id));
for (const c of CL.caps) for (const l of c.lecciones) { if (!(l.q[1][l.q[2]] && l.q[3])) err.push('pregunta ' + l.id); for (const m of l.html.matchAll(/href="#\/([^"]*)"/g)) if (!rutas.has(m[1])) err.push(`${l.id}: enlace ${m[1]}`); }
for (const g of CL.glos) if (g.r && !rutas.has('l/' + g.r)) err.push('glosario ' + g.t);
for (const m of fs.readFileSync('js/app.js', 'utf8').matchAll(/'((?:l|calc|juego)\/[a-z0-9/-]+)'/g)) if (!rutas.has(m[1])) err.push('app: ' + m[1]);
const casi = (n, a, b) => { if (Math.abs(a - b) > .011) err.push(`${n}: ${a} ≠ ${b}`); }, R = (id, v) => CL.calcs.find(c => c.id === id).r(v);
casi('sueldo', R('sueldo', { s: 15000 }).n, 1402.82); casi('sueldo 11000', R('sueldo', { s: 11000 }).n, 302.17);
casi('régimen', R('regimen', { i: 1080000, g: 864000, p: 0 }).n, 23477.51 - 21600); casi('iva', R('iva', { v: 90000, g: 14000, r: 0 }).n, 12160);
casi('personales', R('personales', { i: 300000, r: 42000, d: 30000, o: 0 }).n, 6988.09); casi('honorarios', R('retencion', { h: 20000, g: 1.25 }).n, 20816.67); casi('equilibrio', R('equilibrio', { f: 9000, p: 20, c: 8, d: 26 }).n, 750);
casi('límite', R('limite', { i: 1e8, g: 98e6 }).n, 999000); casi('límite 99%', R('limite', { i: 1e8, g: 9e7 }).n, 3270000); casi('sin límite', R('limite', { i: 8e6, g: 7e6 }).n, 300000);
casi('extra', R('horas', { s: 400, j: 8, h: 48 }).n, 200); casi('extra triple', R('horas', { s: 400, j: 8, h: 57 }).n, 9 * 100 + 2 * 150);
/* La tarifa debe ser continua: el impuesto al inicio de cada renglón ≈ su cuota fija */
for (const t of [CL.D.isrMes, CL.D.isrAnual]) for (let i = 1; i < t.length; i++) { const x = t[i - 1][1] + (t[i][0] - .01 - t[i - 1][0]) * t[i - 1][2] / 100; if (Math.abs(x - t[i][1]) > .6) err.push(`tarifa ${t[i][0]}: ${x.toFixed(2)} vs ${t[i][1]}`); }
console.log(CL.caps.length, 'capítulos,', CL.caps.flatMap(c => c.lecciones).length, 'lecciones,', CL.glos.length, 'términos,', CL.juegos.length, 'juegos,', CL.calcs.length, 'calculadoras');
if (err.length) { console.error(err.join('\n')); process.exit(1); } console.log('Todo bien');
