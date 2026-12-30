/* Almacenamiento, rutas, tooltips, búsqueda y páginas */
const $ = (s, r = document) => r.querySelector(s), $a = (s, r = document) => [...r.querySelectorAll(s)];
const LEC = CL.caps.flatMap(c => c.lecciones.map((l, i) => ({ ...l, cap: c, num: `${c.n}.${i + 1}`, ruta: `${c.id}/${l.id}` })));
const NIV = ['', 'Básico', 'Intermedio', 'Avanzado'], view = $('#view');
const hechas = () => Store.get('hechas', []), plano = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const sinTags = h => h.replace(/<[^>]+>/g, ' ');

/* Los términos del glosario se vuelven botones con explicación (una vez por lección) */
const TERM = [...CL.glos].sort((a, b) => b.t.length - a.t.length);
const RX = new RegExp('(?<![\\p{L}\\d.])(' + TERM.map(g => g.t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\p{L}\\d])', 'giu');
const SIGLA = t => t === t.toUpperCase() && t.length <= 8;
function terminos(raiz) {
  const vistos = new Set(), w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('a,button,h1,h2,h3,code,th,.formula,.cuenta-t') ? 2 : 1 }), nodos = [];
  while (w.nextNode()) nodos.push(w.currentNode);
  nodos.forEach(n => {
    const s = n.nodeValue; let u = 0, f = null, m; RX.lastIndex = 0;
    while ((m = RX.exec(s))) {
      const g = TERM.find(x => x.t.toLowerCase() === m[0].toLowerCase()); if (!g || vistos.has(g.t) || (SIGLA(g.t) && m[0] !== g.t)) continue;
      vistos.add(g.t); f = f || document.createDocumentFragment(); f.append(s.slice(u, m.index));
      const b = document.createElement('button'); b.type = 'button'; b.className = 'term'; b.dataset.t = g.t; b.textContent = m[0]; b.setAttribute('aria-describedby', 'tip'); f.append(b); u = m.index + m[0].length;
    }
    if (f) { f.append(s.slice(u)); n.replaceWith(f); }
  });
}
const tip = $('#tip'); let tipDe = null;
function abreTip(b) {
  const g = CL.glos.find(x => x.t === b.dataset.t); if (!g) return; tipDe = b;
  tip.innerHTML = `<b>${g.t}</b>${g.d}`; tip.hidden = false;
  const r = b.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
  tip.style.left = Math.max(10, Math.min(r.left + r.width / 2 - w / 2, document.documentElement.clientWidth - w - 10)) + 'px'; tip.style.top = (r.top - h - 10 > 64 ? r.top - h - 10 : r.bottom + 10) + 'px';
}
const cierraTip = () => { tip.hidden = true; tipDe = null; };
document.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const b = e.target.closest('.term'); if (b) abreTip(b); else if (tipDe) cierraTip(); });
document.addEventListener('focusin', e => { const b = e.target.closest('.term'); if (b) abreTip(b); else cierraTip(); });
document.addEventListener('click', e => { const b = e.target.closest('.term'); if (b) abreTip(b); else cierraTip(); });
addEventListener('scroll', cierraTip, { passive: true });

/* Navegación */
const EXTRA = [['Practicar', [['cuadernos', 'Cuadernos y casos resueltos'], ['simulacros', 'Simulacros de examen'], ['actividades', 'Casos por actividad'], ['juegos', 'Juegos'], ['calc', 'Calculadoras'], ['plantillas', 'Plantillas de Excel'], ['libro', 'Mi libro de cuentas'], ['checador', 'Checador de práctica'], ['tarjetas', 'Tarjetas de memoria'], ['examen', 'Examen general']]], ['Consultar', [['novedades', 'Qué cambia en 2027'], ['calendario', 'Calendario fiscal'], ['mapa', 'Mapa de cuentas'], ['glosario', 'Glosario'], ['fuentes', 'Leyes y fuentes'], ['notas', 'Mis notas'], ['ayuda', 'Ayuda']]]];
function navega(ruta) {
  const h = hechas(), act = r => ruta === r || ruta.startsWith(r + '/') ? ' aria-current="page"' : '';
  let s = `<a href="#/"${ruta === '' ? ' aria-current="page"' : ''}>Inicio</a><a href="#/indice"${act('indice')}>Índice del curso</a>`, g = '';
  CL.caps.forEach(c => { if (c.grupo !== g) s += `<h2>${g = c.grupo}</h2>`; const n = c.lecciones.filter(l => h.includes(`${c.id}/${l.id}`)).length; s += `<a href="#/c/${c.id}"${act('c/' + c.id) || act('l/' + c.id)}><i>${c.n}</i><span>${c.t}</span><small>${n}/${c.lecciones.length}</small></a>`; });
  EXTRA.forEach(([t, l]) => s += `<h2>${t}</h2>` + l.map(x => `<a href="#/${x[0]}"${act(x[0]) || (x[0] === 'juegos' && act('juego')) || ''}>${x[1]}</a>`).join(''));
  $('#nav').innerHTML = s; const p = Math.round(h.length / LEC.length * 100); $('#pct').textContent = p + '%'; $('#pbar').style.width = p + '%';
}
const menu = a => { document.body.classList.toggle('abierto', a); $('#back').hidden = !a; $('#menu').setAttribute('aria-expanded', a); };
$('#menu').onclick = () => menu(!document.body.classList.contains('abierto')); $('#back').onclick = () => menu(false);
$('#tema').onclick = () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; try { localStorage.setItem('contalab-tema', t); } catch (e) { } };

/* Búsqueda */
const IDX = [...LEC.map(l => ({ t: l.t, s: `Lección ${l.num}`, h: '#/l/' + l.ruta, x: plano(l.t + ' ' + l.simple + ' ' + sinTags(l.html)) })), ...CL.glos.map(g => ({ t: g.t, s: g.d, h: g.r ? '#/l/' + g.r : '#/glosario', x: plano(g.t + ' ' + g.d) })), ...CL.juegos.map(j => ({ t: j.t, s: 'Juego', h: '#/juego/' + j.id, x: plano(j.t + ' ' + j.d) })), ...CL.calcs.map(c => ({ t: c.t, s: 'Calculadora', h: '#/calc/' + c.id, x: plano(c.t + ' ' + c.d) })), ...CL.cuads.flatMap(c => c.casos.map(k => ({ t: k.t, s: `Caso resuelto, ${c.t}`, h: '#/cuadernos/' + c.id, x: plano(k.t + ' ' + c.t) }))), ...CL.actos.map(a => ({ t: a.t, s: 'Caso por actividad', h: '#/actividades/' + a.id, x: plano(a.t + ' ' + a.cuentas) })), ...EXTRA.flatMap(e => e[1]).map(p => ({ t: p[1], s: 'Página', h: '#/' + p[0], x: plano(p[1]) }))];
const q = $('#q'), res = $('#res');
q.oninput = () => {
  const w = plano(q.value).split(/\s+/).filter(Boolean); if (!w.length) { res.hidden = true; return; }
  const r = IDX.filter(i => w.every(p => i.x.includes(p))).map(i => [i, w.every(p => plano(i.t).includes(p)) ? 0 : 1]).sort((a, b) => a[1] - b[1]).slice(0, 9);
  res.innerHTML = r.length ? r.map(([i]) => `<a href="${i.h}"><b>${i.t}</b><small>${i.s}</small></a>`).join('') : '<p>Nada con esas palabras. Prueba con una sola, como «factura».</p>'; res.hidden = false;
};
q.onkeydown = e => { if (e.key === 'Escape') { res.hidden = true; q.blur(); } if (e.key === 'Enter' || e.key === 'ArrowDown') { const a = $('a', res); if (a && !res.hidden) { e.preventDefault(); e.key === 'Enter' ? a.click() : a.focus(); } } };
document.addEventListener('click', e => { if (!e.target.closest('.search') || e.target.closest('#res a')) res.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); } if (e.key === 'Escape') { menu(false); cierraTip(); } });

/* Pregunta reutilizable */
function pregunta(el, p, alResponder) {
  const orden = baraja(p[1].map((_, i) => i));
  el.innerHTML = `<h3>${p[0]}</h3><div class="ops">${orden.map(i => `<button data-i="${i}">${p[1][i]}</button>`).join('')}</div><p class="estado" aria-live="polite" hidden></p>`;
  $a('.ops button', el).forEach(b => b.onclick = () => {
    const ok = +b.dataset.i === p[2], e = $('.estado', el); $a('.ops button', el).forEach(x => { x.disabled = true; if (+x.dataset.i === p[2]) x.classList.add('ok'); }); if (!ok) b.classList.add('no');
    e.hidden = false; e.className = 'estado ' + (ok ? 'ok' : 'no'); e.innerHTML = `<b>${ok ? 'Correcto.' : 'Todavía no.'}</b> ${p[3]}`; alResponder && alResponder(ok);
  });
}
const marcar = (r, si) => { let h = hechas().filter(x => x !== r); if (si) h.push(r); Store.set('hechas', h); navega(location.hash.replace(/^#\/?/, '')); };
const lista = c => `<ul class="lecs">${c.lecciones.map((l, i) => `<li${hechas().includes(`${c.id}/${l.id}`) ? ' class="hecha"' : ''}><a href="#/l/${c.id}/${l.id}"><i>${c.n}.${i + 1}</i><span>${l.t}</span><small>${NIV[l.niv]}</small></a></li>`).join('')}</ul>`;
const titulo = (t, d) => `<h1>${t}</h1>${d ? `<p class="lead">${d}</p>` : ''}`;

const P = {
  '': () => {
    const sig = LEC.find(l => !hechas().includes(l.ruta)) || LEC[0], ini = !hechas().length;
    view.innerHTML = `<section class="hero"><div><h1>Aprende contabilidad mexicana desde cero, con números de verdad</h1><p class="lead">${CL.caps.length} capítulos y ${LEC.length} lecciones cortas, desde «qué es un gasto» hasta importar, defenderte ante el SAT y leer estados financieros.</p><div class="fila"><a class="btn pri" href="#/l/${sig.ruta}">${ini ? 'Empezar la lección 1.1' : `Seguir con la ${sig.num}`}</a><a class="btn" href="#/juegos">Ir a los juegos</a></div></div><div class="hoja" id="mesa"></div></section>
    <a class="aviso" href="#/l/leyes/rmf-2027"><b>Ya salió la Miscelánea Fiscal 2027</b><span>La multa del Buzón Tributario se aplazó al 1 de enero de 2028 y RESICO puede declarar ISR por trimestre. Ver qué cambia.</span></a>
    <h2>¿Qué necesitas resolver?</h2><div class="metas">${[['Entender mi recibo y que el SAT me devuelva', 'l/personal/nomina'], ['Sacar mi e.firma', 'l/sat/efirma'], ['Abrir una taquería o puesto', 'l/casos/taquero'], ['Vender ropa', 'l/casos/ropa'], ['Contratar a alguien', 'l/imss/patron'], ['Poner checador', 'l/empresas/checador'], ['Tener mi empresa en regla', 'l/empresas/constituir'], ['Importar mercancía', 'l/comercio/importar'], ['Elegir mi régimen', 'calc/regimen'], ['Llevar mis cuentas hoy', 'libro']].map(m => `<a href="#/${m[1]}">${m[0]}</a>`).join('')}</div>
    <h2>Practica con casos</h2><div class="caps">${[['cuadernos', 'Cuadernos y casos resueltos', `${CL.cuads.length} temas, ${CL.cuads.reduce((a, c) => a + c.casos.length, 0)} casos paso a paso y ejercicios nuevos cada vez.`], ['simulacros', '3 simulacros de examen', '15 preguntas en 30 minutos, con revisión.'], ['actividades', 'Casos por actividad', `${CL.actos.length} negocios con tus números.`], ['plantillas', '5 plantillas de Excel', 'RESICO, nómina, finiquito, balanza y CFDI.'], ['calendario', 'Calendario fiscal 2027', 'Tus fechas según tu RFC.'], ['mapa', 'Mapa de cuentas', 'Qué guarda cada cuenta y con qué crece.']].map(x => `<a href="#/${x[0]}"><b>${x[1]}</b><span>${x[2]}</span></a>`).join('')}</div>
    <h2>El curso completo</h2><div class="caps">${CL.caps.map(c => `<a href="#/c/${c.id}"><i>${c.n}</i><b>${c.t}</b><span>${c.intro}</span></a>`).join('')}</div>`;
    mesa($('#mesa'));
  },
  indice: () => { view.innerHTML = titulo('Índice del curso', `Llevas ${hechas().length} de ${LEC.length} lecciones.`) + CL.caps.map(c => `<h2>${c.n}. ${c.t}</h2>${lista(c)}`).join(''); },
  c: id => { const c = CL.caps.find(x => x.id === id); if (!c) return P.nada(); view.innerHTML = `<p class="muted">Capítulo ${c.n} · ${c.grupo}</p>` + titulo(c.t, c.intro) + lista(c) + `<h2>Fuentes de este capítulo</h2><ul>${c.fuentes.map(f => `<li><a href="${f[1]}" target="_blank" rel="noopener">${f[0]}</a></li>`).join('')}</ul><section class="quiz" id="ex"><h2>Repaso del capítulo</h2><button class="btn pri">Responder ${c.lecciones.length} preguntas</button></section>`; $('#ex button').onclick = () => examen($('#ex'), c.lecciones.map(l => ({ ...l, ruta: `${c.id}/${l.id}` }))); },
  l: (a, b) => {
    const i = LEC.findIndex(l => l.ruta === `${a}/${b}`), l = LEC[i]; if (!l) return P.nada(); const an = LEC[i - 1], si = LEC[i + 1], notas = Store.get('notas', {});
    view.innerHTML = `<article><p class="muted"><a href="#/c/${l.cap.id}">Capítulo ${l.cap.n}: ${l.cap.t}</a> · Lección ${l.num} · ${NIV[l.niv]}</p><h1>${l.t}</h1><p class="simple"><b>En palabras simples</b>${l.simple}</p><div id="cuerpo">${l.html}</div><h2>Ideas clave</h2><ul class="ideas">${l.ideas.map(x => `<li>${x}</li>`).join('')}</ul><section class="quiz" id="quiz"></section>
    <label class="nota-mia">Mis notas de esta lección<textarea id="nota" rows="3" placeholder="Escribe con tus palabras. Se guarda solo en este navegador.">${esc(notas[l.ruta] || '')}</textarea></label>
    <div class="fila"><button class="btn" id="hecha"></button></div><nav class="pn" aria-label="Lecciones">${an ? `<a href="#/l/${an.ruta}"><small>Anterior</small>${an.t}</a>` : '<span></span>'}${si ? `<a href="#/l/${si.ruta}"><small>Siguiente</small>${si.t}</a>` : '<a href="#/examen"><small>Terminaste</small>Examen general</a>'}</nav></article>`;
    terminos($('#cuerpo'));
    const bt = () => { const h = hechas().includes(l.ruta); $('#hecha').textContent = h ? 'Lección completada. Desmarcar' : 'Marcar como completada'; $('#hecha').onclick = () => { marcar(l.ruta, !h); bt(); }; }; bt();
    pregunta($('#quiz'), l.q, ok => { if (ok) { marcar(l.ruta, true); bt(); } });
    $('#nota').oninput = e => { const n = Store.get('notas', {}); if (e.target.value.trim()) n[l.ruta] = e.target.value; else delete n[l.ruta]; Store.set('notas', n); };
  },
  juegos: () => { const r = Store.get('juegos', {}); view.innerHTML = titulo('Juegos y actividades', 'Arrastra con el dedo o el ratón. También puedes tocar una ficha y luego su destino.') + `<div class="caps">${CL.juegos.map(j => `<a href="#/juego/${j.id}"><small>${j.tipo}${r[j.id] ? ` · mejor: ${r[j.id]}${j.id === 'memorama' ? ' pts' : '%'}` : ''}</small><b>${j.t}</b><span>${j.d}</span></a>`).join('')}</div>`; },
  juego: id => { const j = CL.juegos.find(x => x.id === id); if (!j) return P.nada(); view.innerHTML = `<p class="muted"><a href="#/juegos">Juegos</a> · ${j.tipo}</p>` + titulo(j.t, j.d) + '<div class="juego" id="jg"></div>'; j.m($('#jg')); },
  calc: id => {
    if (!id) { view.innerHTML = titulo('Calculadoras', 'Estimaciones para aprender y planear. Tus números se quedan en este navegador.') + `<div class="caps">${CL.calcs.map(c => `<a href="#/calc/${c.id}"><b>${c.t}</b><span>${c.d}</span></a>`).join('')}</div>`; return; }
    const c = CL.calcs.find(x => x.id === id); if (!c) return P.nada(); view.innerHTML = `<p class="muted"><a href="#/calc">Calculadoras</a></p>` + titulo(c.t, c.d) + '<div id="ca"></div>'; montaCalc($('#ca'), c);
  },
  cuadernos: id => pagCuadernos(view, id) === false && P.nada(),
  simulacros: id => pagSimulacros(view, id) === false && P.nada(),
  actividades: id => pagActividades(view, id) === false && P.nada(),
  mapa: () => pagMapa(view),
  plantillas: () => pagPlantillas(view),
  libro: () => libro(),
  checador: () => checador(),
  tarjetas: () => {
    let m = baraja(CL.glos), n = 0, sab = 0;
    const pinta = () => { const g = m[n]; if (!g) { view.innerHTML = titulo('Tarjetas de memoria') + `<p class="estado ok"><b>Repasaste ${m.length} términos y te sabías ${sab}.</b></p><button class="btn pri" id="o">Repasar otra vez</button>`; $('#o').onclick = P.tarjetas; return; }
      view.innerHTML = titulo('Tarjetas de memoria', `Término ${n + 1} de ${m.length}. Di la respuesta en voz alta antes de voltear.`) + `<button class="tarjeta" id="t"><b>${g.t}</b><span>Toca para ver qué significa</span></button><div class="fila" id="f" hidden><button class="btn pri" data-s="1">Me la sabía</button><button class="btn" data-s="0">Repetir después</button></div>`;
      $('#t').onclick = () => { $('#t span').textContent = g.d; $('#t').classList.add('vista'); $('#f').hidden = false; };
      $a('#f button').forEach(b => b.onclick = () => { if (+b.dataset.s) sab++; else if (!g.rep) m.push({ ...g, rep: 1 }); n++; pinta(); }); };
    pinta();
  },
  examen: () => { const mj = Store.get('examen', 0), fa = Store.get('falladas', []); view.innerHTML = titulo('Examen general', `20 preguntas al azar de todo el curso.${mj ? ` Tu mejor resultado: ${mj}%.` : ''}`) + `<section class="quiz" id="ex"><div class="fila"><button class="btn pri" id="e1">Empezar</button>${fa.length ? `<button class="btn" id="e2">Repasar mis ${fa.length} falladas</button>` : ''}</div></section>`; $('#e1').onclick = () => examen($('#ex'), baraja(LEC).slice(0, 20), true); if (fa.length) $('#e2').onclick = () => examen($('#ex'), LEC.filter(l => fa.includes(l.ruta))); },
  novedades: () => {
    const N = [
      ['RESICO', [['Tope de $5 millones', 'Para personas físicas; era de $3.5 millones. Las tasas siguen de 1% a 2.5%.', 'l/regimenes/resico-2027'], ['Puedes volver', 'Si saliste por incumplir, regresas con ingresos dentro del tope y estando al corriente.', 'l/regimenes/resico-2027'], ['IVA de 7% opcional', 'Sobre lo cobrado, sin acreditar compras. Para personas físicas y empresas en RESICO.', 'l/regimenes/resico-2027'], ['Empresas: $50 millones y opcional', 'Además deducen el doble de rápido sus inversiones nuevas.', 'l/regimenes/resico-empresas']]],
      ['Empresas', [['Límite a deducciones', 'Con más de $50 millones de ingresos: 99% de lo deducible o 96.67% del ingreso.', 'l/empresas/limites-2027'], ['Pérdidas al 50%', 'Las mismas empresas solo restan pérdidas hasta la mitad de su utilidad, por 20 años.', 'l/empresas/limites-2027'], ['Ley de Ingresos 2027', 'Recargos, plataformas, libros, intereses y perdón de multas.', 'l/leyes/ley-2027'], ['Ley Aduanera', 'Revisión de oficio y nuevas reglas de embargo cuando el valor declarado es bajo.', 'l/comercio/ley-aduanera']]],
      ['Trabajadores', [['Checador electrónico', 'Desde el 1 de mayo para empresas de 251 o más. Medianas en 2029, pequeñas en 2030, micro exentas.', 'l/empresas/checador'], ['Semana de 46 horas', 'Sin bajar sueldos. Hasta 9 horas extra al doble y 4 al triple.', 'l/empresas/jornada-2027'], ['Salario mínimo de $348.12', 'Aumenta 10.5%. En la frontera norte queda en $462.91.', 'l/imss/sbc'], ['Cesantía y vejez', 'La parte del patrón llega a 8.603% en el nivel más alto.', 'l/imss/cuotas']]],
      ['Miscelánea Fiscal y decretos', [['Buzón: multa hasta 2028', 'Se aplaza al 1 de enero de 2028. Será de $4,340 a $13,010.', 'l/sat/buzon'], ['RESICO por trimestre', 'Puedes declarar ISR cuatro veces al año. e.firma y buzón se exigen hasta 2028.', 'l/leyes/rmf-2027'], ['Subsidio para el empleo', 'Hasta $635.50 en enero, para ingresos de hasta $12,699.39 al mes.', 'l/personal/nomina'], ['Perdón de multas y recargos', 'Estímulo de hasta 100% para adeudos de 2025 y anteriores.', 'l/leyes/rmf-2027'], ['Tarifas de ISR', 'Son las mismas de 2026.', 'calc/sueldo']]],
      ['Falta por publicarse', [['UMA 2027', 'El INEGI la publica en enero y rige desde el 1 de febrero.', 'l/imss/sbc']]]];
    view.innerHTML = titulo('Qué cambia en 2027', 'Revisado el 30 de diciembre de 2026, con la Miscelánea Fiscal publicada el 29.') + N.map(([t, l]) => `<h2>${t}</h2><div class="caps">${l.map(x => `<a href="#/${x[2]}"><b>${x[0]}</b><span>${x[1]}</span></a>`).join('')}</div>`).join('');
  },
  calendario: () => calendario(),
  glosario: () => { view.innerHTML = titulo('Glosario', `${CL.glos.length} términos en palabras simples.`) + `<label class="filtro">Filtrar<input id="fg" type="search" placeholder="Escribe una palabra"></label><dl class="glos">${[...CL.glos].sort((a, b) => a.t.localeCompare(b.t, 'es')).map(g => `<div data-x="${esc(plano(g.t + ' ' + g.d))}"><dt>${g.t}</dt><dd>${g.d}${g.r ? ` <a href="#/l/${g.r}">Ver lección</a>` : ''}</dd></div>`).join('')}</dl>`; $('#fg').oninput = e => $a('.glos>div').forEach(d => d.hidden = !d.dataset.x.includes(plano(e.target.value))); },
  fuentes: () => { view.innerHTML = titulo('Leyes y fuentes', 'Primero la ley y las páginas oficiales. Las demás ayudan a entender, pero no sustituyen el texto vigente.') + CL.caps.map(c => `<h2>${c.n}. ${c.t}</h2><ul>${c.fuentes.map(f => `<li><a href="${f[1]}" target="_blank" rel="noopener">${f[0]}</a></li>`).join('')}</ul>`).join('') + `<h2>Cifras de 2026 y 2027</h2><ul>${[['Salario mínimo y UMA (Siempre Contable)', 'https://www.siemprecontable.net/recursos/salario-minimo-uma'], ['Tablas de ISR (Rodrigo Miranda Contabilidad)', 'https://rodrigomirandacontabilidad.com/tablas-isr'], ['Buzón Tributario 2027 (Siempre Contable)', 'https://www.siemprecontable.net/blog/buzon-tributario-obligatorio-2027'], ['Cuotas del IMSS por ramo (Praxium)', 'https://praxiumconsultores.com/blog/cuotas-imss-obrero-patronales-2026'], ['Miscelánea Fiscal 2027 (El Contribuyente)', 'https://www.elcontribuyente.mx/2026/12/miscelanea-fiscal-2027-buzon-resico-anticipos-y-mas-cambios/'], ['Retenciones de plataformas (Fenicia)', 'https://fenicia.io/blog/retenciones-isr-iva-plataformas-digitales-cfdi'], ['Subsidio para el empleo 2027 (IDC)', 'https://idconline.mx/fiscal-contable/2026/12/29/aumenta-subsidio-para-el-empleo-2027-claves-en-nomina'], ['Cesantía y vejez 2027 (SenHub)', 'https://senhub.mx/blog/cuotas-imss-2027-cesantia-vejez'], ['Reforma aduanera 2027 (Facturando)', 'https://www.facturando.mx/blog/2026/10/29/reforma-aduanera-2026/']].map(f => `<li><a href="${f[1]}" target="_blank" rel="noopener">${f[0]}</a></li>`).join('')}</ul>`; },
  notas: () => { const n = Store.get('notas', {}), k = LEC.filter(l => n[l.ruta]); view.innerHTML = titulo('Mis notas', 'Todo lo que escribiste en las lecciones. Vive solo en este navegador.') + (k.length ? k.map(l => `<section class="mia"><h3><a href="#/l/${l.ruta}">${l.num} ${l.t}</a></h3><p>${esc(n[l.ruta])}</p></section>`).join('') + '<button class="btn" id="bn">Descargar notas</button>' : `<p>Aún no tienes notas. Al final de cada lección hay un espacio para escribir.</p><a class="btn pri" href="#/l/${LEC[0].ruta}">Abrir la primera lección</a>`); if (k.length) $('#bn').onclick = () => baja('notas-contalab.txt', k.map(l => `${l.num} ${l.t}\n${n[l.ruta]}\n`).join('\n')); },
  ayuda: () => {
    view.innerHTML = titulo('Ayuda', 'Cómo sacarle provecho al curso.') + `<h2>Cómo estudiar</h2><ol><li>Lee «En palabras simples». Si ya lo entendiste, vas bien.</li><li>Sigue el ejemplo con papel o calculadora.</li><li>Toca las palabras <button class="term" data-t="Activo">subrayadas</button> para ver qué significan.</li><li>Responde la pregunta. Al acertar, la lección se marca como completada.</li></ol>
    <h2>Preguntas frecuentes</h2>${[['¿Se guarda mi avance?', 'Sí, en este navegador. Si borras los datos del navegador o cambias de equipo, no aparece. Puedes hacer un respaldo aquí abajo.'], ['¿Alguien ve lo que anoto en Mi libro?', 'No. El sitio no tiene servidor ni cuentas: los datos no salen de tu dispositivo.'], ['¿Puedo declarar con estos números?', 'No directamente. Las calculadoras simplifican. Úsalas para entender y revisa el resultado en el portal del SAT o con un contador.'], ['Soy empleado, ¿por dónde empiezo?', 'Capítulo 1, luego el 4 y el 5.'], ['Quiero abrir un negocio', 'Capítulos 1, 3, 6, 7, 8 y 10. Si vas a contratar, el 9 y el 12.'], ['Tengo examen de contabilidad', 'Capítulos 1 a 3, el cuaderno de Contabilidad y el simulacro 1.'], ['No puedo arrastrar', 'Toca la ficha y después su destino. Con teclado: Tab, Enter en la ficha y Enter en la caja.']].map(x => `<details><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}
    <h2>Teléfonos de ayuda</h2><ul><li>MarcaSAT: 55 627 22 728</li><li>PRODECON: 800 611 0190</li><li>IMSS: 800 623 2323</li></ul>
    <h2>Respaldo</h2><p>Incluye avance, notas y tu libro de cuentas.</p><div class="fila"><button class="btn" id="exp">Descargar respaldo</button><label class="btn">Restaurar respaldo<input type="file" id="imp" accept=".json" hidden></label><button class="btn" id="bor">Borrar todo</button></div><p class="estado" id="er" aria-live="polite" hidden></p>`;
    const di = (t, c) => { const e = $('#er'); e.hidden = false; e.className = 'estado ' + c; e.textContent = t; };
    $('#exp').onclick = () => baja('respaldo-contalab.json', JSON.stringify(Store.todo()));
    $('#imp').onchange = async e => { try { const d = JSON.parse(await e.target.files[0].text()); Store.carga(d); navega('ayuda'); di('Respaldo restaurado.', 'ok'); } catch (x) { di('Ese archivo no es un respaldo de ContaLab. Elige el .json que descargaste aquí.', 'no'); } };
    let seguro = false; $('#bor').onclick = e => { if (!seguro) { seguro = true; e.target.textContent = 'Toca otra vez para borrar avance, notas y libro'; return; } Store.limpia(); navega('ayuda'); di('Se borró todo de este navegador.', 'ok'); e.target.textContent = 'Borrar todo'; seguro = false; };
  },
  nada: () => { view.innerHTML = titulo('No encontramos esa página', 'Quizá la dirección cambió.') + '<a class="btn pri" href="#/indice">Ver el índice</a>'; }
};

function baja(nombre, txt) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + txt], { type: 'text/plain;charset=utf-8' })); if (nombre.endsWith('.json')) a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }

function examen(el, ls, general) {
  let n = 0, ok = 0; ls = baraja(ls);
  const pinta = () => {
    if (n === ls.length) { const p = Math.round(ok / n * 100); if (general && p > Store.get('examen', 0)) Store.set('examen', p); el.innerHTML = `<p class="estado ${p >= 70 ? 'ok' : 'no'}"><b>${ok} de ${n}: ${p}%.</b> ${p >= 90 ? 'Dominas estos temas.' : p >= 70 ? 'Vas bien. Repasa las que fallaste.' : 'Vuelve a leer las lecciones que fallaste e inténtalo otra vez.'}</p><a class="btn" href="#/indice">Ver lecciones</a>`; return; }
    el.innerHTML = `<p class="muted">Pregunta ${n + 1} de ${ls.length}</p><div class="pz"></div><div class="fila"></div>`;
    pregunta($('.pz', el), ls[n].q, si => { let f = Store.get('falladas', []).filter(x => x !== ls[n].ruta); if (si) ok++; else f.push(ls[n].ruta); Store.set('falladas', f); $('.fila', el).innerHTML = `<button class="btn pri">${n + 1 < ls.length ? 'Siguiente' : 'Ver resultado'}</button>${si ? '' : `<a class="btn" href="#/l/${ls[n].ruta}">Leer la lección</a>`}`; $('.fila button', el).onclick = () => { n++; pinta(); }; });
  }; pinta();
}

/* Hoja de la portada: la ecuación contable con operaciones reales */
function mesa(el) {
  const OPS = [['Pones $10,000 tuyos', { Bancos: 1e4 }, {}, { Aportación: 1e4 }], ['Compras una plancha de $4,000', { Bancos: -4e3, Plancha: 4e3 }, {}, {}], ['Te fían $1,500 de carne', { Carne: 1500 }, { Proveedor: 1500 }, {}], ['Vendes tacos por $2,600', { Bancos: 2600 }, {}, { Ventas: 2600 }], ['Usas $1,000 de esa carne', { Carne: -1e3 }, {}, { Costo: -1e3 }], ['Pagas $1,500 al proveedor', { Bancos: -1500 }, { Proveedor: -1500 }, {}]];
  let n = 3;
  const pinta = () => {
    const S = [{}, {}, {}]; OPS.slice(0, n).forEach(o => [1, 2, 3].forEach(k => Object.entries(o[k]).forEach(([c, v]) => S[k - 1][c] = (S[k - 1][c] || 0) + v)));
    const T = S.map(s => Object.values(s).reduce((a, b) => a + b, 0)), col = s => Object.entries(s).filter(x => x[1]).map(([c, v]) => `<li><span>${c}</span><b${v < 0 ? ' class="neg"' : ''}>${$$(v)}</b></li>`).join('') || '<li><span>Nada todavía</span></li>';
    el.innerHTML = `<span>Una taquería, operación por operación</span><p class="op">${n ? OPS[n - 1][0] : 'Todavía no pasa nada'}</p><div class="mitades"><div><h2>Lo que tienes</h2><ul>${col(S[0])}</ul></div><div><h2>Lo que debes</h2><ul>${col(S[1])}</ul><h2>Lo que es tuyo</h2><ul>${col(S[2])}</ul></div></div><div class="sumas"><b>${$$(T[0])}</b><i>=</i><b>${$$(T[1] + T[2])}</b></div><div class="pesas" aria-hidden="true"><u style="width:${T[0] / 126}%"></u><u><s style="width:${T[1] / 126}%"></s><s style="width:${T[2] / 126}%"></s></u></div><div class="fila"><button data-d="-1"${n ? '' : ' disabled'}>Regresar</button><button data-d="1">${n < OPS.length ? 'Siguiente operación' : 'Empezar de nuevo'}</button></div>`;
    $a('button', el).forEach(b => b.onclick = () => { const d = +b.dataset.d; n = d > 0 && n === OPS.length ? 0 : n + d; pinta(); $(`button[data-d="${d}"]:not(:disabled)`, el)?.focus({ preventScroll: true }); });
  }; pinta();
}

/* Mi libro: ingresos y gastos guardados en el navegador */
function libro() {
  const CATS = { ingreso: ['Ventas', 'Servicios', 'Sueldo', 'Otro ingreso'], costo: ['Mercancía', 'Ingredientes'], gasto: ['Renta', 'Luz, agua, internet', 'Sueldos', 'Publicidad', 'Transporte', 'Comisiones', 'Casa y comida', 'Salud', 'Deudas', 'Otro gasto'], aportación: ['Dinero del dueño', 'Préstamo recibido'], retiro: ['Retiro del dueño', 'Pago de capital de un préstamo'] };
  const hoy = new Date(), loc = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; let mes = loc(hoy).slice(0, 7);
  const demo = [['01', 'aportación', 'Dinero del dueño', 'Fondo inicial', 5000, 0], ['02', 'costo', 'Ingredientes', 'Carne y tortillas', 1800, 0], ['03', 'ingreso', 'Ventas', 'Ventas del día', 3800, 1], ['03', 'gasto', 'Renta', 'Renta semanal', 1160, 1]].map((d, i) => ({ id: 'd' + i, f: `${mes}-${d[0]}`, t: d[1], c: d[2], n: d[3], m: d[4], iva: !!d[5] }));
  view.innerHTML = titulo('Mi libro de cuentas', 'Anota lo que entra y lo que sale. Se guarda solo en este navegador; descarga una copia cada mes.') + `<form id="lf" class="campos libro"><label>Fecha<input type="date" id="lf-f" required></label><label>Tipo<select id="lf-t">${Object.keys(CATS).map(k => `<option value="${k}">${k[0].toUpperCase() + k.slice(1)}</option>`).join('')}</select></label><label>Categoría<select id="lf-c"></select></label><label>Concepto<input id="lf-n" maxlength="80" placeholder="Ventas del día"></label><label>Importe total<input type="number" id="lf-m" inputmode="decimal" min="0.01" step="0.01" required></label><label class="chk"><input type="checkbox" id="lf-iva"> Incluye IVA de 16%</label><button class="btn pri">Anotar</button></form><div id="lr"></div>`;
  const cats = () => $('#lf-c').innerHTML = CATS[$('#lf-t').value].map(c => `<option>${c}</option>`).join(''); $('#lf-t').onchange = cats; cats(); $('#lf-f').value = loc(hoy);
  let ultimo = null;
  const pinta = () => {
    const real = Store.get('libro', null), L = real || demo, D = L.filter(x => x.f.startsWith(mes)).sort((a, b) => a.f.localeCompare(b.f)), s = (t, fn = x => x.iva ? x.m / 1.16 : x.m) => D.filter(x => x.t === t).reduce((a, x) => a + fn(x), 0), tot = x => x.m, iv = x => x.iva ? x.m - x.m / 1.16 : 0;
    const ing = s('ingreso'), cos = s('costo'), gas = s('gasto'), ef = s('ingreso', tot) + s('aportación', tot) - s('costo', tot) - s('gasto', tot) - s('retiro', tot), iva = s('ingreso', iv) - s('costo', iv) - s('gasto', iv);
    $('#lr').innerHTML = `${real ? '' : '<p class="estado">Estos cuatro renglones son un ejemplo. Al anotar tu primer movimiento desaparecen.</p>'}<label class="filtro">Mes<input type="month" id="lm" value="${mes}"></label><div class="hoja"><span>Ganancia del mes, sin IVA</span><strong${ing - cos - gas < 0 ? ' class="neg"' : ''}>${$$(red(ing - cos - gas))}</strong><dl>${[['Ingresos', ing], ['Costos', -cos], ['Gastos', -gas], ['Cambio en tu efectivo', ef], ['IVA cobrado menos IVA pagado', iva]].map(r => `<div><dt>${r[0]}</dt><dd>${$$(red(r[1]))}</dd></div>`).join('')}</dl></div>
    ${D.length ? `<div class="scroll"><table><thead><tr><th>Día</th><th>Concepto</th><th>Tipo</th><th class="num">Importe</th><th></th></tr></thead><tbody>${D.map(x => `<tr><td>${esc(x.f.slice(8))}</td><td>${esc(x.n || x.c)}<small>${esc(x.c)}${x.iva ? ', con IVA' : ''}</small></td><td>${esc(x.t)}</td><td class="num">${/ingreso|aport/.test(x.t) ? '' : '−'}${$$(x.m)}</td><td>${real ? `<button class="btn" data-x="${esc(x.id)}" aria-label="Borrar ${esc(x.n || x.c)}">Borrar</button>` : ''}</td></tr>`).join('')}</tbody></table></div>` : '<p>No hay movimientos en este mes.</p>'}<div class="fila">${ultimo ? '<button class="btn" id="und">Deshacer borrado</button>' : ''}<button class="btn" id="csv">Descargar para Excel</button></div>`;
    $('#lm').onchange = e => { if (e.target.value) { mes = e.target.value; pinta(); } };
    $a('[data-x]').forEach(b => b.onclick = () => { ultimo = L.find(x => x.id === b.dataset.x); Store.set('libro', L.filter(x => x !== ultimo)); pinta(); });
    if (ultimo) $('#und').onclick = () => { Store.set('libro', [...L, ultimo]); ultimo = null; pinta(); };
    /* Un texto que empieza con =, +, - o @ se neutraliza para que Excel no lo ejecute */
    const cel = v => { v = String(v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return `"${v.replace(/"/g, '""')}"`; };
    $('#csv').onclick = () => baja(`libro-${mes}.csv`, ['Fecha,Tipo,Categoría,Concepto,Importe,IVA incluido', ...D.map(x => [cel(x.f), cel(x.t), cel(x.c), cel(x.n), x.m, x.iva ? red(iv(x)) : 0].join(','))].join('\r\n'));
  };
  $('#lf').onsubmit = e => { e.preventDefault(); const m = parseFloat($('#lf-m').value); if (!(m > 0)) return; const L = Store.get('libro', null) || []; L.push({ id: Date.now().toString(36), f: $('#lf-f').value, t: $('#lf-t').value, c: $('#lf-c').value, n: $('#lf-n').value.trim(), m, iva: $('#lf-iva').checked }); Store.set('libro', L); mes = $('#lf-f').value.slice(0, 7); $('#lf-n').value = $('#lf-m').value = ''; pinta(); $('#lf-m').focus(); };
  pinta();
}

/* Checador de práctica: las marcas no se editan ni se borran una por una; las correcciones se agregan como incidencia */
function checador() {
  const D = CL.D, dos = n => String(n).padStart(2, '0'), hm = t => { const d = new Date(t); return `${dos(d.getHours())}:${dos(d.getMinutes())}`; }, dia = t => { const d = new Date(t); return `${dos(d.getDate())}/${dos(d.getMonth() + 1)}`; }, hh = ms => `${Math.floor(ms / 36e5)} h ${dos(Math.floor(ms % 36e5 / 6e4))} min`;
  const lunes = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d; }, L0 = lunes().getTime(), h = (d, H, M) => { const x = new Date(L0 - 7 * 864e5); x.setDate(x.getDate() + d); x.setHours(H, M); return x.getTime(); };
  const demo = [0, 1, 2, 3, 4, 5].flatMap(d => [{ p: 'Ana (ejemplo)', k: 'e', t: h(d, 9, d * 2) }, { p: 'Ana (ejemplo)', k: 's', t: h(d, d === 5 ? 15 : 17, 30) }]);
  view.innerHTML = titulo('Checador de práctica', 'Marca entradas y salidas y mira cómo se suman las 46 horas. Todo se queda en este navegador.') + `<div class="calc"><div class="campos"><label>Quién checa<input id="ck-p" list="ck-l" maxlength="60" placeholder="Nombre" autocomplete="off"><datalist id="ck-l"></datalist></label><div class="hoja reloj"><span id="ck-f"></span><strong id="ck-h"></strong></div><div class="fila"><button class="btn pri" data-k="e">Entrada</button><button class="btn" data-k="s">Salida</button></div><label>Incidencia<input id="ck-n" maxlength="120" placeholder="Olvidé marcar salida, 18:00"></label><button class="btn" data-k="i">Agregar incidencia</button><p class="estado" id="ck-e" aria-live="polite">Escribe un nombre y toca Entrada.</p></div><div id="ck-r"></div></div><div class="nota ojo"><b>Cuidado</b><p>Es para aprender. No cumple los requisitos de la STPS: la hora sale de tu dispositivo, no identifica a la persona y los datos se pueden borrar del navegador. <a href="#/l/empresas/checador">Ver qué debe tener uno formal</a>.</p></div>`;
  const reloj = () => { if (!$('#ck-h')) return clearInterval(iv); const d = new Date(); $('#ck-h').textContent = `${hm(d)}:${dos(d.getSeconds())}`; $('#ck-f').textContent = d.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' }); }, iv = setInterval(reloj, 1000); reloj();
  const di = (t, c) => { const e = $('#ck-e'); e.className = 'estado ' + c; e.textContent = t; };
  let borra = false;
  const pinta = () => {
    const real = Store.get('checador', []), R = real.length ? real : demo, desde = real.length ? L0 : L0 - 7 * 864e5, hasta = desde + 7 * 864e5 + 72e5, gente = [...new Set(R.map(x => x.p))];
    $('#ck-l').innerHTML = [...new Set(real.map(x => x.p))].map(p => `<option value="${esc(p)}">`).join('');
    const suma = p => { let a = null, s = 0; R.filter(x => x.p === p && x.k !== 'i').sort((x, y) => x.t - y.t).forEach(x => { if (x.k === 'e') a = x.t; else if (a) { if (a >= desde && a < hasta) s += x.t - a; a = null; } }); return { s, dentro: a }; };
    $('#ck-r').innerHTML = `${real.length ? '' : '<p class="estado">Semana de ejemplo. Desaparece con tu primera marca.</p>'}<h2>${real.length ? 'Esta semana' : 'Resumen'}</h2><div class="scroll"><table><thead><tr><th>Persona</th><th>Trabajó</th><th>Extra</th></tr></thead><tbody>${gente.map(p => { const x = suma(p), ex = Math.max(0, x.s - D.jornada * 36e5); return `<tr><td>${esc(p)}${x.dentro ? '<small>Dentro desde las ' + hm(x.dentro) + '</small>' : ''}</td><td>${hh(x.s)}</td><td>${ex ? hh(ex) : 'Nada'}</td></tr>`; }).join('')}</tbody></table></div><h2>Marcas</h2><div class="scroll"><table><thead><tr><th>Día</th><th>Hora</th><th>Marca</th></tr></thead><tbody>${[...R].sort((a, b) => b.t - a.t).slice(0, 40).map(x => `<tr><td class="num">${dia(x.t)}</td><td class="num">${hm(x.t)}</td><td>${{ e: 'Entrada', s: 'Salida', i: 'Incidencia' }[x.k]}<small>${esc(x.p)}${x.n ? ': ' + esc(x.n) : ''}</small></td></tr>`).join('')}</tbody></table></div><div class="fila"><button class="btn" id="ck-c">Descargar para Excel</button>${real.length ? '<button class="btn" id="ck-b">Empezar de nuevo</button>' : ''}</div>`;
    const cel = v => { v = String(v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return `"${v.replace(/"/g, '""')}"`; };
    $('#ck-c').onclick = () => baja('checador.csv', ['Persona,Fecha,Hora,Marca,Nota', ...R.map(x => { const d = new Date(x.t); return [cel(x.p), `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`, hm(x.t), { e: 'Entrada', s: 'Salida', i: 'Incidencia' }[x.k], cel(x.n || '')].join(','); })].join('\r\n'));
    if (real.length) $('#ck-b').onclick = e => { if (!borra) { borra = true; e.target.textContent = 'Toca otra vez para borrar todas las marcas'; return; } borra = false; Store.del('checador'); pinta(); di('Se borraron las marcas.', 'ok'); };
  };
  $a('[data-k]', view).forEach(b => b.onclick = () => {
    const p = $('#ck-p').value.trim(), k = b.dataset.k, n = $('#ck-n').value.trim(); if (!p) { di('Primero escribe el nombre de quien checa.', 'no'); $('#ck-p').focus(); return; }
    const R = Store.get('checador', []), u = R.filter(x => x.p === p && x.k !== 'i').pop(), dentro = u && u.k === 'e';
    if (k === 'e' && dentro) return di(`${p} ya marcó entrada a las ${hm(u.t)}. Falta su salida.`, 'no');
    if (k === 's' && !dentro) return di(`${p} no tiene una entrada abierta. Marca Entrada primero.`, 'no');
    if (k === 'i' && !n) { di('Describe la incidencia antes de agregarla.', 'no'); $('#ck-n').focus(); return; }
    R.push({ p, k, t: Date.now(), ...(k === 'i' ? { n } : {}) }); Store.set('checador', R); if (k === 'i') $('#ck-n').value = ''; borra = false; pinta(); di(`${{ e: 'Entrada', s: 'Salida', i: 'Incidencia' }[k]} de ${p} registrada a las ${hm(Date.now())}.`, 'ok');
  });
  pinta();
}

function calendario() {
  const FER = ['2027-01-01', '2027-02-01', '2027-03-15', '2027-09-16', '2027-11-15'], M = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const K = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, habil = d => d.getDay() % 6 && !FER.includes(K(d));
  const X = { 0: ['1 ene: nuevo salario mínimo, 46 horas, Ley de Ingresos y Miscelánea', 'RESICO: avisa si eliges IVA de 7%, dentro de los 30 días de tu primer cobro', '31 ene: aviso de empresas que dejan RESICO por rebasar el tope', '1 al 17: ICSOE y SISUB, si tienes REPSE'], 1: ['1 feb: nueva UMA', '28 feb: último día para corregir recibos de nómina de 2026', 'Febrero: declaración de la prima de riesgo ante el IMSS'], 2: ['31 mar: anual de personas morales'], 3: ['17 abr: primer trimestre de ISR, si elegiste RESICO trimestral', 'Abril: anual de personas físicas, hasta el 30', 'Antes del 30: asamblea anual de la sociedad'], 4: ['1 may: checador electrónico en empresas de 251 o más', '1 al 17: ICSOE y SISUB', '30 may: reparto de utilidades si el patrón es empresa'], 5: ['29 jun: reparto de utilidades si el patrón es persona física'], 6: ['17 jul: segundo trimestre de ISR RESICO', '1 jul: nueva regla de IEPS para revendedores de gasolina', 'Mitad de año: revisa precios y flujo'], 7: ['Actualiza tu constancia y revisa el buzón'], 8: ['1 al 17: ICSOE y SISUB', 'Proyecta tu cierre de año'], 9: ['17 oct: tercer trimestre de ISR RESICO', '31 oct: solicitar el estímulo de multas y recargos para créditos firmes'], 10: ['Cierre fiscal: facturas faltantes y deducciones por pagar'], 11: ['Antes del 20 dic: aguinaldo', '31 dic: último día para pagar deducciones del año'] };
  view.innerHTML = titulo('Calendario fiscal 2027', 'La regla de oro: el 17 de cada mes declaras el mes anterior y pagas el IMSS.') + `<label class="filtro">Sexto dígito numérico de tu RFC<select id="dg"><option value="0">Sin días extra: el 17</option>${[['1 o 2', 1], ['3 o 4', 2], ['5 o 6', 3], ['7 u 8', 4], ['9 o 0', 5]].map(x => `<option value="${x[1]}">${x[0]}: ${x[1]} ${x[1] > 1 ? 'días hábiles' : 'día hábil'} más</option>`).join('')}</select></label><p class="muted">En un RFC como XAXX010101000, los seis números después de las letras son la fecha; el sexto es el último de ellos. La facilidad es para pagos mensuales de impuestos, no para el IMSS, y tiene excepciones.</p><div class="meses" id="ms"></div>`;
  const pinta = () => { let e = +$('#dg').value; Store.set('digito', e); $('#ms').innerHTML = M.map((m, i) => { const d = new Date(2027, i, 17); let n = e; if (!n) while (!habil(d)) d.setDate(d.getDate() + 1); while (n) { d.setDate(d.getDate() + 1); if (habil(d)) n--; } return `<section><h2>${m}</h2><strong>${d.getDate()}</strong><p>Declaras ${M[(i + 11) % 12]}</p><ul>${X[i].map(x => `<li>${x}</li>`).join('')}</ul></section>`; }).join(''); };
  $('#dg').value = Store.get('digito', 0); $('#dg').onchange = pinta; pinta();
}

function ruta() {
  const r = decodeURIComponent(location.hash.replace(/^#\/?/, '')), p = r.split('/'); if (location.hash && !location.hash.startsWith('#/') ) { if (location.hash === '#view') view.focus(); return; }
  cierraTip(); menu(false); navega(r); (Object.hasOwn(P, p[0]) ? P[p[0]] : P.nada)(p[1], p[2]);
  const h = $('h1', view); document.title = (p[0] && h ? h.textContent + ' · ' : '') + 'ContaLab MX'; scrollTo(0, 0);
}
let primera = true; addEventListener('hashchange', () => { ruta(); if (!primera) view.focus({ preventScroll: true }); primera = false; });
ruta();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
