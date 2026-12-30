/* Registro de capítulos y ayudantes para escribir el contenido */
const CL = { caps: [], glos: [], juegos: [], calcs: [] };

/* Datos vigentes: si cambia una cifra, se corrige aquí y se actualiza en calculadoras y juegos */
CL.D = {
  uma: 117.31, umaMes: 3566.22, umaAnual: 42794.64, sm: 348.12, smf: 462.91,
  isrAnual: [[0.01,0,1.92],[10135.12,194.59,6.4],[86022.12,5051.37,10.88],[151176.20,12140.13,16],[175735.67,16069.64,17.92],[210403.70,22282.14,21.36],[424353.98,67981.92,23.52],[668840.15,125485.07,30],[1276925.99,307910.81,32],[1702567.98,444116.23,34],[5107703.93,1601862.46,35]],
  isrMes: [[0.01,0,1.92],[844.60,16.22,6.4],[7168.52,420.95,10.88],[12598.03,1011.68,16],[14644.65,1339.14,17.92],[17533.65,1856.84,21.36],[35362.84,5665.16,23.52],[55736.69,10457.09,30],[106410.51,25659.23,32],[141880.67,37009.69,34],[425642,133488.54,35]],
  resicoMes: [[25000,1],[50000,1.1],[83333.33,1.5],[208333.33,2],[5000000,2.5]],
  resicoAnual: [[300000,1],[600000,1.1],[1000000,1.5],[2500000,2],[5000000,2.5]],
  jornada: 46, dobles: 9, /* máximo semanal y horas extra al doble en 2027 */
  subsidio: 635.50, subsidioTope: 12699.39, /* enero 2027: 17.82% de la UMA mensual de 2026. Desde febrero: 17.13% de la UMA nueva */
  /* Cesantía y vejez, parte patronal 2027: [tope en veces UMA, %] */
  cyv: [[1.5,3.807],[2,5.276],[2.5,6.157],[3,6.745],[3.5,7.164],[4,7.479],[Infinity,8.603]]
};
CL.tarifa = (base, tabla) => { if (base <= 0) return 0; const r = tabla.filter(x => base >= x[0]).pop(); return r ? r[1] + (base - r[0]) * r[2] / 100 : 0; };
CL.tasa = (ing, tabla) => (tabla.find(x => ing <= x[0]) || [0, null])[1];
CL.cap = (id, t, grupo, intro, fuentes, lecciones) => CL.caps.push({ id, t, grupo, intro, fuentes, lecciones, n: CL.caps.length + 1 });
/* L: id, título, nivel (1-3), en palabras simples, html, ideas, pregunta [texto, opciones, correcta, explicación] */
const L = (id, t, niv, simple, html, ideas, q) => ({ id, t, niv, simple, html, ideas, q });
const $$ = n => (n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('es-MX', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const F = {
  tabla: (h, r) => `<div class="scroll"><table><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(f => `<tr>${f.map(c => `<td${/^[−+]?\$?[\d,.]+ ?%?$/.test(String(c).replace(/<\/?b>/g,'')) ? ' class="num"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
  t: (nombre, debe, haber) => `<div class="cuenta-t"><b>${nombre}</b><div><span>Debe</span>${debe.map(x => `<i>${x}</i>`).join('')}</div><div><span>Haber</span>${haber.map(x => `<i>${x}</i>`).join('')}</div></div>`,
  ts: (...a) => `<div class="cuentas">${a.join('')}</div>`,
  flujo: p => `<ol class="flujo">${p.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ol>`,
  ej: h => `<div class="nota ej"><b>Ejemplo</b>${h}</div>`,
  ojo: h => `<div class="nota ojo"><b>Cuidado</b>${h}</div>`,
  tip: h => `<div class="nota tip"><b>Consejo</b>${h}</div>`,
  nuevo: h => `<div class="nota nuevo"><b>Cambia en 2027</b>${h}</div>`,
  ir: (r, t) => `<p><a class="btn" href="#/${r}">${t}</a></p>`
};
const Store = {
  mem: {},
  get(k, d) { try { const v = localStorage.getItem('contalab-' + k); return v === null ? (k in this.mem ? this.mem[k] : d) : JSON.parse(v); } catch (e) { return k in this.mem ? this.mem[k] : d; } },
  set(k, v) { this.mem[k] = v; try { localStorage.setItem('contalab-' + k, JSON.stringify(v)); } catch (e) { } },
  del(k) { delete this.mem[k]; try { localStorage.removeItem('contalab-' + k); } catch (e) { } },
  CLAVES: ['hechas', 'notas', 'juegos', 'examen', 'falladas', 'libro', 'digito', 'checador', 'cuad', 'simul'],
  todo() { return { app: 'contalab', datos: Object.fromEntries(this.CLAVES.map(k => [k, this.get(k, null)]).filter(x => x[1] !== null)) }; },
  carga(o) {
    const d = o && o.app === 'contalab' && o.datos; if (!d) throw Error('formato');
    const arr = x => Array.isArray(x), txt = x => arr(x) && x.every(s => typeof s === 'string'), obj = (x, t) => x && typeof x === 'object' && !arr(x) && Object.values(x).every(v => typeof v === t);
    const ok = { hechas: txt, falladas: txt, notas: x => obj(x, 'string'), juegos: x => obj(x, 'number'), cuad: x => obj(x, 'number'), simul: x => obj(x, 'number'), examen: Number.isFinite, digito: Number.isFinite, checador: x => arr(x) && x.every(r => r && typeof r.p === 'string' && ['e', 's', 'i'].includes(r.k) && Number.isFinite(r.t) && typeof (r.n ?? '') === 'string'), libro: x => arr(x) && x.every(r => r && ['id', 'f', 't', 'c', 'n'].every(k => typeof r[k] === 'string') && Number.isFinite(r.m)) };
    const ks = this.CLAVES.filter(k => k in d); if (!ks.every(k => ok[k](d[k]))) throw Error('datos'); ks.forEach(k => this.set(k, d[k]));
  },
  limpia() { [...this.CLAVES, ...CL.calcs.map(c => 'calc-' + c.id)].forEach(k => this.del(k)); }
};
