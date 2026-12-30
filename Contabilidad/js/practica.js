/* Páginas de práctica: cuadernos, simulacros, casos por actividad, mapa de cuentas y plantillas. Se carga antes de app.js */
const leeNum = s => { s = String(s).replace(/[$\s,]/g, ''); return s === '' || isNaN(s) ? null : Number(s); };
const subirMejor = (clave, id, n) => { const r = Store.get(clave, {}); if (!(r[id] >= n)) { r[id] = n; Store.set(clave, r); } };

/* Ejercicio con respuesta numérica. alTerminar(ok) se llama una vez */
function ejercicio(el, c, v, alTerminar) {
  let fin = false, pista = 0;
  el.innerHTML = `<p class="muted">${c.t}</p><h3>${c.q(v)}</h3><form class="resp"><label>Tu respuesta<input id="ej-r" inputmode="decimal" autocomplete="off" placeholder="${c.u === 'n' ? '0.0000' : '$0.00'}"></label><button class="btn pri">Revisar</button><button type="button" class="btn" data-p>Pista</button><button type="button" class="btn" data-s>Ver solución</button></form><p class="estado" aria-live="polite" hidden></p><div class="sol"></div>`;
  const e = el.querySelector('.estado'), di = (h, k) => { e.hidden = false; e.className = 'estado ' + k; e.innerHTML = h; };
  const cierra = ok => { if (fin) return; fin = true; el.querySelector('.sol').innerHTML = solucion(c, v); el.querySelectorAll('.resp button, .resp input').forEach(x => x.disabled = true); alTerminar(ok); };
  el.querySelector('form').onsubmit = ev => {
    ev.preventDefault(); if (fin) return; const x = leeNum(el.querySelector('#ej-r').value);
    if (x === null) return di('Escribe un número, por ejemplo 1250.50.', 'no');
    if (CL.acierta(c, v, x)) { di(`<b>Correcto.</b>${pista ? ' Con pista.' : ''}`, 'ok'); cierra(!pista); } else { di('<b>Todavía no.</b> Revisa el orden de los pasos o pide una pista.', 'no'); }
  };
  el.querySelector('[data-p]').onclick = () => { const p = c.s(v); pista = Math.min(pista + 1, p.length - 1 || 1); di(p.slice(0, Math.max(1, p.length - 1)).slice(0, pista).map(x => `<b>${x[0]}:</b> ${x[1] || 'dato del enunciado'}`).join('<br>'), ''); };
  el.querySelector('[data-s]').onclick = () => { di('Repasa la solución y prueba otro con números distintos.', ''); cierra(false); };
}

function pagCuadernos(view, id) {
  const pr = Store.get('cuad', {});
  if (!id) {
    view.innerHTML = titulo('Cuadernos de práctica', `${CL.cuads.length} temas con ${CL.cuads.reduce((a, c) => a + c.casos.length, 0)} casos resueltos paso a paso. Después practicas con números nuevos cada vez, siempre con solución.`) + `<div class="caps">${CL.cuads.map((c, i) => `<a href="#/cuadernos/${c.id}"><i>${i + 1}</i><b>${c.t}</b><span>${c.d}</span><small>${c.casos.length} casos resueltos${pr[c.id] ? ` · ${pr[c.id]} ejercicios acertados` : ''}</small></a>`).join('')}</div>` + F.ir('simulacros', 'Hacer un simulacro') + F.ir('plantillas', 'Descargar plantillas de Excel'); return;
  }
  const c = CL.cuads.find(x => x.id === id); if (!c) return false;
  view.innerHTML = `<p class="muted"><a href="#/cuadernos">Cuadernos</a></p>` + titulo(c.t, c.d) + `<p><a href="#/l/${c.lec}">Leer la lección de este tema</a></p><section class="quiz"><h2>Practicar</h2><label class="filtro">Tipo de ejercicio<select id="cu-t"><option value="">Todos, al azar</option>${c.casos.map((x, i) => `<option value="${i}">${x.t}</option>`).join('')}</select></label><p class="muted" id="cu-m"></p><div id="cu-e"></div><div class="fila"><button class="btn" id="cu-o">Otro ejercicio</button></div></section><h2>Casos resueltos</h2><p class="muted">Nombres y cantidades inventados para practicar.</p><div class="casos">${c.casos.map((x, i) => { const v = CL.fijo(x); return `<details${i ? '' : ' open'}><summary><i>${i + 1}</i>${x.t}</summary><p>${x.q(v)}</p>${solucion(x, v)}</details>`; }).join('')}</div>`;
  let racha = 0, ult = -1; const m = () => { view.querySelector('#cu-m').textContent = `Acertados sin ayuda: ${Store.get('cuad', {})[id] || 0}. Racha: ${racha}.`; };
  const otro = () => { const s = view.querySelector('#cu-t').value; let i = +s; if (s === '') do i = Math.floor(Math.random() * c.casos.length); while (i === ult); ult = i; ejercicio(view.querySelector('#cu-e'), c.casos[i], CL.azar(c.casos[i]), ok => { if (ok) { racha++; const r = Store.get('cuad', {}); r[id] = (r[id] || 0) + 1; Store.set('cuad', r); } else racha = 0; m(); }); };
  view.querySelector('#cu-o').onclick = otro; view.querySelector('#cu-t').onchange = otro; m(); otro();
}

const SIMS = [
  { id: 'basico', t: 'Simulacro 1: Contabilidad', d: 'Fundamentos, partida doble y estados financieros.', caps: ['cero', 'partida', 'estados', 'casos'], cu: ['conta'] },
  { id: 'fiscal', t: 'Simulacro 2: Impuestos', d: 'SAT, regímenes, facturas, IVA, ISR y plataformas.', caps: ['personal', 'sat', 'regimenes', 'facturas', 'impuestos'], cu: ['resico', 'iva', 'isr', 'apps'] },
  { id: 'empresa', t: 'Simulacro 3: Nómina y empresas', d: 'IMSS, leyes laborales, sociedades y comercio exterior.', caps: ['imss', 'empresas', 'comercio', 'leyes'], cu: ['nomina', 'sociedades'] }];
function pagSimulacros(view, id) {
  const mj = Store.get('simul', {});
  if (!id) { view.innerHTML = titulo('Simulacros de examen', 'Tres exámenes de 15 preguntas y 30 minutos: 10 de opción y 5 de cálculo. Las preguntas cambian en cada intento y ves los aciertos hasta el final.') + `<div class="caps">${SIMS.map(s => `<a href="#/simulacros/${s.id}"><b>${s.t}</b><span>${s.d}</span><small>${mj[s.id] !== undefined ? `Tu mejor: ${mj[s.id]}%` : 'Sin intentos'}</small></a>`).join('')}</div>`; return; }
  const s = SIMS.find(x => x.id === id); if (!s) return false;
  view.innerHTML = `<p class="muted"><a href="#/simulacros">Simulacros</a></p>` + titulo(s.t, s.d) + `<div id="si"><p>15 preguntas, 30 minutos. Ten a la mano papel y calculadora. Puedes regresar y cambiar respuestas.</p><button class="btn pri" id="si-go">Empezar</button></div>`;
  const el = view.querySelector('#si');
  view.querySelector('#si-go').onclick = () => {
    const op = baraja(CL.caps.filter(c => s.caps.includes(c.id)).flatMap(c => c.lecciones.map(l => ({ l, r: `${c.id}/${l.id}` })))).slice(0, 10).map(x => ({ q: x.l.q, r: 'l/' + x.r, o: baraja(x.l.q[1].map((_, i) => i)) }));
    const nu = baraja(CL.cuads.filter(c => s.cu.includes(c.id)).flatMap(c => c.casos.map(k => ({ c: k, r: 'cuadernos/' + c.id })))).slice(0, 5).map(x => ({ ...x, v: CL.azar(x.c) }));
    const P = baraja([...op, ...nu]), R = P.map(() => null); let n = 0, fin = Date.now() + 18e5, hecho = false;
    const reloj = setInterval(() => { const h = el.querySelector('#si-h'); if (!h || !el.isConnected) return clearInterval(reloj); const t = Math.max(0, fin - Date.now()); h.textContent = `${Math.floor(t / 6e4)}:${String(Math.floor(t % 6e4 / 1e3)).padStart(2, '0')}`; if (!t) cierra(); }, 500);
    const bien = i => P[i].c ? R[i] !== null && leeNum(R[i]) !== null && CL.acierta(P[i].c, P[i].v, leeNum(R[i])) : R[i] === P[i].q[2];
    const pinta = () => {
      const p = P[n], hechas = R.filter(x => x !== null && x !== '').length;
      el.innerHTML = `<div class="sibar"><span>Pregunta ${n + 1} de 15</span><b id="si-h">30:00</b></div><div class="puntos">${P.map((_, i) => `<button data-i="${i}" class="${i === n ? 'aqui' : R[i] !== null && R[i] !== '' ? 'lista' : ''}" aria-label="Ir a la pregunta ${i + 1}">${i + 1}</button>`).join('')}</div>${p.c ? `<h3>${p.c.q(p.v)}</h3><label class="filtro">Tu respuesta<input id="si-r" inputmode="decimal" autocomplete="off" value="${esc(R[n] ?? '')}"></label>` : `<h3>${p.q[0]}</h3><div class="ops">${p.o.map(i => `<button data-o="${i}" aria-pressed="${R[n] === i}">${p.q[1][i]}</button>`).join('')}</div>`}<div class="fila"><button class="btn" id="si-a"${n ? '' : ' disabled'}>Anterior</button><button class="btn pri" id="si-s">${n < 14 ? 'Siguiente' : 'Terminar'}</button></div><p class="estado no" id="si-w" hidden></p>`;
      const h = el.querySelector('#si-h'), t = Math.max(0, fin - Date.now()); h.textContent = `${Math.floor(t / 6e4)}:${String(Math.floor(t % 6e4 / 1e3)).padStart(2, '0')}`;
      el.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { R[n] = +b.dataset.o; el.querySelectorAll('[data-o]').forEach(x => x.setAttribute('aria-pressed', x === b)); el.querySelector(`.puntos [data-i="${n}"]`).classList.add('lista'); });
      const inp = el.querySelector('#si-r'); if (inp) inp.oninput = () => { R[n] = inp.value; };
      el.querySelectorAll('.puntos button').forEach(b => b.onclick = () => { n = +b.dataset.i; pinta(); });
      el.querySelector('#si-a').onclick = () => { n--; pinta(); };
      let seguro = false; el.querySelector('#si-s').onclick = () => { if (n < 14) { n++; return pinta(); } const f = R.filter(x => x === null || x === '').length; if (f && !seguro) { seguro = true; const w = el.querySelector('#si-w'); w.hidden = false; w.textContent = `Te ${f > 1 ? `faltan ${f} respuestas` : 'falta 1 respuesta'}. Toca Terminar otra vez para entregar así.`; return; } cierra(); };
    };
    const cierra = () => {
      if (hecho) return; hecho = true; clearInterval(reloj); const ok = P.filter((_, i) => bien(i)).length, pc = Math.round(ok / 15 * 100); subirMejor('simul', id, pc);
      el.innerHTML = `<p class="estado ${pc >= 70 ? 'ok' : 'no'}"><b>${ok} de 15: ${pc}%.</b> ${pc >= 90 ? 'Listo para el examen.' : pc >= 70 ? 'Aprobado. Repasa lo que fallaste.' : 'Repasa las respuestas marcadas y vuelve a intentarlo.'}</p><h2>Revisión</h2><div class="casos">${P.map((p, i) => { const b = bien(i); return `<details${b ? '' : ' open'}><summary class="${b ? 'bien' : 'mal'}"><i>${i + 1}</i>${b ? 'Correcta' : 'Incorrecta'}</summary><p>${p.c ? p.c.q(p.v) : p.q[0]}</p>${p.c ? `<p>Respondiste: ${esc(R[i] || 'nada')}</p>${solucion(p.c, p.v)}` : `<p>Respondiste: ${R[i] === null ? 'nada' : p.q[1][R[i]]}</p><p><b>${p.q[1][p.q[2]]}.</b> ${p.q[3]}</p>`}<p><a href="#/${p.r}">Repasar el tema</a></p></details>`; }).join('')}</div><button class="btn pri" id="si-o">Hacer otro intento</button>`;
      el.querySelector('#si-o').onclick = () => pagSimulacros(view, id); scrollTo(0, 0);
    };
    pinta();
  };
}

function pagActividades(view, id) {
  if (!id) { view.innerHTML = titulo('Casos por actividad', `${CL.actos.length} negocios con sus números, cuentas, papeles e impuestos. Cambia las cantidades por las tuyas.`) + `<div class="caps">${CL.actos.map(a => `<a href="#/actividades/${a.id}"><b>${a.t}</b><span>${a.reg}. Vende ${$$(a.v)} al mes en el ejemplo.</span></a>`).join('')}</div>`; return; }
  const a = CL.actos.find(x => x.id === id); if (!a) return false;
  const C0 = [['v', 'Ventas del mes, sin IVA'], ['g', 'Gastos que llevan IVA de 16%, sin IVA'], ['z', 'Gastos sin IVA, incluye sueldos'], ...(a.exento ? [] : [['g16', 'Parte de tus ventas al 16%, en %; el resto va a 0%']])];
  view.innerHTML = `<p class="muted"><a href="#/actividades">Casos por actividad</a></p>` + titulo(a.t, `Régimen del ejemplo: ${a.reg}. Cantidades inventadas; pon las tuyas.`) + `<div class="calc"><form class="campos">${C0.map(c => `<label for="ac-${c[0]}">${c[1]}<input id="ac-${c[0]}" type="number" inputmode="decimal" min="0"${c[0] === 'g16' ? ' max="100"' : ''} step="any" value="${a[c[0]]}"></label>`).join('')}</form><div class="hoja" aria-live="polite"></div></div>${F.tabla(['Punto', 'En este negocio'], [['Cuentas que más usa', a.cuentas], ['Papeles', a.papeles], ['Qué hace cada mes', a.hace], ['Error típico', a.error]])}<div class="fila"><a class="btn" href="#/cuadernos/${a.app ? 'apps' : 'resico'}">Practicar este tema</a><a class="btn" href="#/mapa">Ver mapa de cuentas</a></div>`;
  const f = view.querySelector('form'), pinta = () => {
    const v = { g16: a.g16 }; C0.forEach(c => v[c[0]] = Math.max(0, parseFloat(view.querySelector('#ac-' + c[0]).value) || 0)); v.g16 = Math.min(100, v.g16); const r = CL.calcActo(a, v);
    const filas = [['Ventas', M(v.v)], ['Gastos', '−' + M(v.g + v.z)], ...(r.ivaCosto ? [['IVA que no puedes acreditar', '−' + M(r.ivaCosto)]] : []), [a.app ? `ISR, ${r.tasa}% retenido` : `ISR RESICO, ${r.tasa}%`, '−' + M(r.isr || 0)], ...(!a.app && a.ret ? [['De ese ISR ya te retuvieron', M(r.retIsr)]] : [])];
    const iva = a.exento ? [['IVA', 'Exento']] : [['IVA que cobras', M(r.iv)], ['IVA de tus gastos', '−' + M(r.ac)], ...(r.ret ? [['IVA que te retienen', '−' + M(r.ret)]] : []), [r.n >= 0 ? 'IVA por pagar' : 'IVA a favor', M(Math.abs(r.n))], ...(r.siete !== null ? [['Con la opción de 7%', r.siete >= 0 ? M(r.siete) : 'Te sobra retención: ' + M(-r.siete)]] : [])];
    const nota = r.isr === null ? 'Con esas ventas al mes rebasas el tope de RESICO.' : r.siete !== null && r.siete >= 0 && r.siete < r.n ? `Con estos números, la opción de 7% baja tu IVA ${M(r.n - r.siete)} al mes.` : r.siete !== null ? 'Con estos números conviene el IVA normal.' : a.app ? 'Supone que la retención de ISR es definitiva y el IVA normal. Si eliges pago definitivo, la app cubre los dos y no acreditas gastos.' : v.g16 < 100 && !a.exento ? 'Con ventas a tasa 0% conviene revisar con un contador antes de elegir el 7%.' : 'No cobras IVA, así que el de tus compras se vuelve costo.';
    view.querySelector('.hoja').innerHTML = `<span>Te queda al mes</span><strong${r.queda < 0 ? ' class="neg"' : ''}>${M(r.queda)}</strong><dl>${[...filas, ...iva].map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl><p>${nota}</p>`;
  }; f.oninput = pinta; f.onsubmit = e => e.preventDefault(); pinta();
}

function pagMapa(view) {
  const n = CL.mapa.reduce((a, g) => a + g[4].length, 0);
  view.innerHTML = titulo('Mapa de cuentas', `${n} cuentas básicas: qué guardan, con qué crecen y en qué reporte aparecen.`) + `<div class="mapa">${['Balance general', 'Estado de resultados'].map(r => `<section><h2>${r}</h2>${CL.mapa.filter(g => g[3] === r).map(g => `<a href="#mapa" data-g="${g[0]}"><b>${g[0]}</b><span>${g[1]}</span><small>Crece con ${g[2].toLowerCase()}</small></a>`).join('')}</section>`).join('')}</div><label class="filtro">Buscar cuenta<input id="ma-q" type="search" placeholder="Bancos, IVA, 201…"></label><p class="muted">En los ejemplos, a la izquierda de la flecha va el cargo y a la derecha el abono. Los números siguen el código agrupador del SAT (Anexo 24).</p><div id="ma-l">${CL.mapa.map(g => `<section data-n="${g[0]}"><h2>${g[0]}</h2>${F.tabla(['Código', 'Cuenta', 'Ejemplo'], g[4].map(c => [c[0], `<b>${c[1]}</b><small>${c[2]}</small>`, c[3]]))}</section>`).join('')}</div>` + F.ir('juego/asientos', 'Practicar asientos') + F.ir('cuadernos/conta', 'Casos de contabilidad');
  view.querySelectorAll('[data-g]').forEach(a => a.onclick = e => { e.preventDefault(); view.querySelector(`[data-n="${a.dataset.g}"]`).scrollIntoView(); });
  view.querySelector('#ma-q').oninput = e => { const w = plano(e.target.value); view.querySelectorAll('#ma-l section').forEach(s => { let v = 0; s.querySelectorAll('tbody tr').forEach(t => { const ok = plano(t.textContent).includes(w); t.hidden = !ok; v += ok; }); s.hidden = !v; }); };
}

function pagPlantillas(view) {
  view.innerHTML = titulo('Plantillas de Excel', 'Cinco archivos gratis, con fórmulas y un ejemplo que puedes borrar. Escribe solo en las celdas amarillas.') + `<div class="descargas">${CL.plantillas.map(p => `<section><div><h2>${p[1]}</h2><p>${p[2]}</p></div><a class="btn pri" href="plantillas/${p[0]}.xlsx" download>Descargar</a></section>`).join('')}</div>` + F.ojo('<p>Traen tasas de 2027 y la UMA vigente en enero ($117.31). El 1 de febrero cambia la UMA: actualízala en la hoja Datos. Son para aprender y planear; el cálculo oficial sale del SAT y del SUA.</p>') + F.tip('<p>También abren en Google Sheets y LibreOffice. Guarda una copia por año.</p>');
}
