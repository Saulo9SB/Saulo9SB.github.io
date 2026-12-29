/* Juegos. Arrastrar funciona con ratón, dedo o teclado (elige una ficha y luego su destino). */
const baraja = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ganar = (id, pts) => { if (id === '_') return; const r = Store.get('juegos', {}); if (!(r[id] >= pts)) { r[id] = pts; Store.set('juegos', r); } };

/* Motor: fichas = [{t, d (destino), x (explicación)}], cajas = [{id, t, s}] */
function arrastrar(el, { id, fichas, cajas, porRonda = 8 }) {
  let ronda, sel = null, bien = 0, intentos = 0, falladas;
  function nueva() {
    ronda = baraja(fichas).slice(0, porRonda); bien = intentos = 0; falladas = new Set(); sel = null;
    el.innerHTML = `<p class="estado" aria-live="polite">Arrastra cada ficha a su lugar, o toca la ficha y luego el destino.</p>
      <div class="fichas">${ronda.map((f, i) => `<button class="ficha" data-i="${i}">${f.t}</button>`).join('')}</div>
      <div class="cajas">${cajas.map(c => `<div class="caja" role="button" tabindex="0" data-c="${c.id}"><b>${c.t}</b>${c.s ? `<small>${c.s}</small>` : ''}<div class="dentro"></div></div>`).join('')}</div>
      <div class="fila"><button class="btn" data-otra>Otra ronda</button></div>`;
  }
  const estado = (m, c) => { const e = el.querySelector('.estado'); e.innerHTML = m; e.className = 'estado ' + (c || ''); };
  const elegir = b => { el.querySelectorAll('.ficha.sel').forEach(x => x.classList.remove('sel')); sel = b; if (b) b.classList.add('sel'); };
  function soltar(b, caja) {
    const i = +b.dataset.i, f = ronda[i]; intentos++;
    if (f.d === caja.dataset.c) {
      b.remove(); elegir(null); bien++;
      caja.querySelector('.dentro').insertAdjacentHTML('beforeend', `<span>${f.t}</span>`);
      estado(`<b>Correcto.</b> ${f.x || ''}`, 'ok');
      if (bien === ronda.length) { const p = Math.round((ronda.length - falladas.size) / ronda.length * 100); ganar(id, p); estado(`<b>Ronda completa: ${p}% a la primera.</b> ${f.x || ''}`, 'ok'); }
    } else { falladas.add(i); b.classList.remove('mal'); void b.offsetWidth; b.classList.add('mal'); estado(`<b>Ahí no va.</b> ${f.x || 'Piénsalo otra vez.'}`, 'no'); }
  }
  el.addEventListener('click', e => {
    if (e.target.closest('[data-otra]')) return nueva();
    const c = e.target.closest('.caja'); if (c && sel) soltar(sel, c);
  });
  el.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const f = e.target.closest('.ficha'), c = e.target.closest('.caja');
    if (f) { e.preventDefault(); elegir(f); } else if (c && sel) { e.preventDefault(); soltar(sel, c); }
  });
  el.addEventListener('pointerdown', e => {
    const b = e.target.closest('.ficha'); if (!b || e.button) return;
    e.preventDefault(); elegir(b); b.focus({ preventScroll: true });
    const x0 = e.clientX, y0 = e.clientY; let caja = null, movio = false;
    b.setPointerCapture(e.pointerId);
    const mover = v => {
      const dx = v.clientX - x0, dy = v.clientY - y0; if (!movio && Math.hypot(dx, dy) < 6) return;
      movio = true; b.classList.add('vuela'); b.style.transform = `translate(${dx}px,${dy}px)`;
      const bajo = document.elementsFromPoint(v.clientX, v.clientY).find(n => n.classList && n.classList.contains('caja')) || null;
      if (bajo !== caja) { if (caja) caja.classList.remove('sobre'); caja = bajo; if (caja) caja.classList.add('sobre'); }
      if (v.clientY > innerHeight - 60) scrollBy(0, 10); else if (v.clientY < 110) scrollBy(0, -10);
    };
    const fin = v => {
      b.removeEventListener('pointermove', mover); b.removeEventListener('pointerup', fin); b.removeEventListener('pointercancel', fin);
      b.classList.remove('vuela'); b.style.transform = ''; if (caja) { caja.classList.remove('sobre'); if (v.type === 'pointerup') soltar(b, caja); }
    };
    b.addEventListener('pointermove', mover); b.addEventListener('pointerup', fin); b.addEventListener('pointercancel', fin);
  });
  nueva();
}
const fx = (d, x, ...t) => t.map(s => ({ t: s, d, x }));

CL.juegos.push(
{ id: 'clasifica', t: 'Clasifica la cuenta', tipo: 'Arrastrar', d: 'Activo, pasivo, capital, ingreso o gasto: manda cada cosa a su cajón.', m: el => arrastrar(el, { id: 'clasifica', porRonda: 9,
  cajas: [{ id: 'a', t: 'Activo', s: 'Lo que tienes' }, { id: 'p', t: 'Pasivo', s: 'Lo que debes' }, { id: 'c', t: 'Capital', s: 'De los dueños' }, { id: 'i', t: 'Ingreso', s: 'Lo que ganas al vender' }, { id: 'g', t: 'Costo o gasto', s: 'Lo que se consume' }],
  fichas: [...fx('a', 'Es algo que el negocio tiene o le deben.', 'Dinero en el banco', 'Plancha para tacos', 'Ropa sin vender', 'Un cliente te debe $2,000', 'Depósito en garantía del local', 'Laptop del negocio'), ...fx('p', 'Es algo que tendrás que pagar.', 'Debes la carne al proveedor', 'Préstamo del banco', 'IVA por pagar al SAT', 'Cuotas del IMSS pendientes', 'Anticipo que te dio un cliente'), ...fx('c', 'Viene de los dueños o de ganancias guardadas.', 'Aportación inicial del dueño', 'Ganancias de años anteriores', 'Un socio nuevo pone $50,000'), ...fx('i', 'Aumenta la ganancia por vender o por rendimientos.', 'Venta de 200 tacos', 'Cobro por diseñar una página', 'Intereses que te pagó el banco'), ...fx('g', 'Se consume para vender o para mantener abierto.', 'Recibo de luz', 'Renta del mes', 'Tortillas ya usadas', 'Sueldo del ayudante', 'Anuncio en redes', 'Comisión de la terminal')] }) },
{ id: 'asientos', t: 'Arma el asiento', tipo: 'Arrastrar', d: 'Lee la operación y manda cada cuenta al Debe o al Haber.', m: asientos },
{ id: 'deducible', t: '¿Se deduce o no?', tipo: 'Arrastrar', d: 'Eres un negocio en régimen general. Decide qué gastos pasan.', m: el => arrastrar(el, { id: 'deducible',
  cajas: [{ id: 's', t: 'Sí se deduce' }, { id: 'l', t: 'Solo una parte', s: 'Tiene tope o porcentaje' }, { id: 'n', t: 'No se deduce' }],
  fichas: [
    { t: 'Renta del local con factura, por transferencia', d: 's', x: 'Necesaria, con factura y bien pagada.' }, { t: 'Gasolina de $300 en efectivo', d: 'n', x: 'El combustible exige pago electrónico, sin importar el monto.' },
    { t: 'Papelería de $600 en efectivo, con factura', d: 's', x: 'Hasta $2,000 se permite efectivo, salvo combustible.' }, { t: 'Refrigerador de $15,000 pagado en efectivo', d: 'n', x: 'Más de $2,000 debe pagarse por medio electrónico o cheque.' },
    { t: 'Auto de $320,000 para repartir', d: 'l', x: 'Solo hasta $175,000 de su costo, si no es eléctrico o híbrido.' }, { t: 'Comida en restaurante con cliente, con tarjeta', d: 'l', x: 'El consumo en restaurantes se deduce al 8.5%.' },
    { t: 'Multa de tránsito', d: 'n', x: 'Las multas no son deducibles.' }, { t: 'Tu ropa de diario', d: 'n', x: 'Es un gasto personal.' },
    { t: 'Internet de tu casa, donde también trabajas', d: 'l', x: 'Solo la parte que usas para el negocio.' }, { t: 'Compra de mercancía con ticket, sin factura', d: 'n', x: 'Sin CFDI no hay deducción.' },
    { t: 'Sueldo con recibo timbrado e IMSS pagado', d: 's', x: 'Cumple los requisitos de nómina.' }, { t: 'Contador, con factura y transferencia', d: 's', x: 'Es un servicio necesario para cumplir.' },
    { t: 'Factura comprada a una empresa fantasma', d: 'n', x: 'Además de no deducirse, es delito.' }, { t: 'Comisión de la terminal, con factura del banco', d: 's', x: 'Es un gasto normal de cobrar.' }] }) },
{ id: 'iva', t: '¿Qué IVA lleva?', tipo: 'Arrastrar', d: '16%, 0% o exento: clasifica productos y servicios.', m: el => arrastrar(el, { id: 'iva',
  cajas: [{ id: '16', t: '16%' }, { id: '0', t: '0%', s: 'Puedes recuperar IVA' }, { id: 'e', t: 'Exento', s: 'No puedes recuperarlo' }],
  fichas: [...fx('16', 'Tasa general.', 'Playera', 'Refresco', 'Servicio de diseño web', 'Renta de local comercial', 'Alimento para tu perro'), { t: 'Orden de tacos para llevar', d: '16', x: 'La comida preparada lleva 16%, aunque sea para llevar.' }, ...fx('0', 'Tasa 0%: alimentos básicos, medicinas, libros y exportaciones.', 'Kilo de tortillas', 'Carne cruda', 'Medicinas de patente', 'Exportar cinturones a Texas', 'Kilo de jitomate', 'Toallas sanitarias'), ...fx('e', 'La ley lo exenta.', 'Renta de casa habitación', 'Boleto de camión urbano', 'Colegiatura de escuela con validez oficial', 'Venta de casa habitación')] }) },
{ id: 'portal', t: '¿A qué puerta voy?', tipo: 'Arrastrar', d: 'Practica dónde se hace cada trámite del SAT, del IMSS y de la aduana.', m: el => arrastrar(el, { id: 'portal',
  cajas: [{ id: 'd', t: 'Declaraciones' }, { id: 'f', t: 'Factura electrónica' }, { id: 'r', t: 'Trámites del RFC' }, { id: 'b', t: 'Buzón Tributario' }, { id: 'c', t: 'Cita en oficina' }, { id: 'i', t: 'IMSS', s: 'IDSE, SUA o SIPARE' }],
  fichas: [...fx('d', 'Se presenta en Declaraciones.', 'Pagar el ISR del mes', 'Presentar la declaración anual', 'Declarar en ceros'), ...fx('f', 'Va en Factura electrónica.', 'Cancelar una factura', 'Bajar el XML de un proveedor', 'Hacer la factura global'), ...fx('r', 'Es un aviso o consulta del RFC.', 'Descargar mi constancia', 'Avisar que cambié de domicilio', 'Suspender actividades'), ...fx('b', 'Es comunicación oficial.', 'Leer un requerimiento', 'Registrar mi correo y celular para avisos'), ...fx('c', 'Requiere tomar tus datos biométricos o acudir en persona.', 'Sacar mi e.firma por primera vez', 'e.firma vencida hace 3 años'), ...fx('i', 'Es de seguridad social, no del SAT.', 'Dar de alta a un empleado', 'Calcular cuotas obrero-patronales', 'Línea de captura del seguro social')] }) },
{ id: 'jornada', t: '¿Desde cuándo le toca?', tipo: 'Arrastrar', d: 'Manda cada negocio a la fecha en que debe usar checador electrónico.', m: el => arrastrar(el, { id: 'jornada',
  cajas: [{ id: '27', t: 'Mayo de 2027', s: '251 o más' }, { id: '29', t: 'Enero de 2029', s: '51 a 250' }, { id: '30', t: 'Enero de 2030', s: '11 a 50' }, { id: 'x', t: 'Exento' }],
  fichas: [...fx('27', 'Con 251 o más trabajadores es empresa grande: 1 de mayo de 2027.', 'Fábrica de calzado, 600 personas', 'Cadena de tiendas, 1,200 personas', 'Armadora, 300 personas'), ...fx('29', 'De 51 a 250 es mediana: 1 de enero de 2029.', 'Curtiduría, 80 personas', 'Transportista con 200 personas de oficina y almacén', 'Hotel, 120 personas'), ...fx('30', 'De 11 a 50 es pequeña: 1 de enero de 2030.', 'Restaurante, 25 personas', 'Taller mecánico, 12 personas', 'Despacho contable, 40 personas'), ...fx('x', 'Hasta 10 trabajadores, o un trabajo exceptuado por la STPS.', 'Taquería, 4 personas', 'Tienda de ropa, 2 personas', 'Persona trabajadora del hogar', 'Agente de seguros que vende en la calle')] }) },
{ id: 'ordena', t: 'Ordena los pasos', tipo: 'Ordenar', d: 'Importar, ciclo contable, contratar, declarar: pon cada proceso en orden.', m: ordena },
{ id: 'memorama', t: 'Memorama fiscal', tipo: 'Pares', d: 'Encuentra cada sigla y su significado.', m: memorama },
{ id: 'factura', t: 'Encuentra el error', tipo: 'Detective', d: 'Revisa facturas ficticias y toca el dato que está mal.', m: detective },
{ id: 'taqueria', t: 'Administra una taquería', tipo: 'Simulador', d: 'Toma decisiones durante 30 días y mira tu ganancia, tu efectivo y tus impuestos.', m: taqueria });

function asientos(el) {
  const ops = [
    ['Aportas $10,000 al banco del negocio', ['Bancos', 'd'], ['Capital', 'h'], 'Llega dinero al banco; el origen es el dueño.'],
    ['Compras un refrigerador de $6,000 con transferencia', ['Equipo', 'd'], ['Bancos', 'h'], 'Cambias un activo por otro.'],
    ['Te fían $2,000 de carne', ['Inventario', 'd'], ['Proveedores', 'h'], 'Llega mercancía; nace una deuda.'],
    ['Vendes $1,500 de contado', ['Caja', 'd'], ['Ventas', 'h'], 'Llega efectivo; el origen es la venta.'],
    ['Pagas $900 de luz en efectivo', ['Gastos: luz', 'd'], ['Caja', 'h'], 'Aumenta un gasto; baja la caja.'],
    ['Pagas los $2,000 al proveedor por transferencia', ['Proveedores', 'd'], ['Bancos', 'h'], 'Baja la deuda (cargo) y baja el banco (abono).'],
    ['Un cliente te paga $800 que debía, en efectivo', ['Caja', 'd'], ['Clientes', 'h'], 'No es venta nueva: la deuda se vuelve efectivo.'],
    ['Registras $450 de depreciación de la laptop', ['Gasto por depreciación', 'd'], ['Depreciación acumulada', 'h'], 'No se mueve dinero, pero sí hay gasto.'],
    ['Retiras $1,000 de la caja para tu casa', ['Retiros del dueño', 'd'], ['Caja', 'h'], 'Baja el capital, no la utilidad.'],
    ['Reconoces el costo de $600 de carne vendida', ['Costo de ventas', 'd'], ['Inventario', 'h'], 'La mercancía sale de la bodega y se vuelve costo.']];
  const orden = baraja(ops); let n = 0, ok = 0;
  const pinta = () => {
    if (n === orden.length) { const p = Math.round(ok / n * 100); ganar('asientos', p); el.innerHTML = `<p class="estado ok"><b>Terminaste: ${ok} de ${n} a la primera.</b></p><button class="btn" id="otra">Jugar otra vez</button>`; el.querySelector('#otra').onclick = () => asientos(el); return; }
    const [txt, a, b, x] = orden[n]; let falla = false, puestas = 0, sel = null;
    el.innerHTML = `<p class="muted">Operación ${n + 1} de ${orden.length}</p><h3>${txt}</h3><p class="estado" aria-live="polite">¿Qué llegó? Va al Debe. ¿De dónde salió? Va al Haber.</p><div class="zona"></div><div class="fila"></div>`;
    const z = el.querySelector('.zona');
    arrastrar(z, { id: '_', fichas: [{ t: a[0], d: a[1], x }, { t: b[0], d: b[1], x }], cajas: [{ id: 'd', t: 'Debe', s: 'Cargo' }, { id: 'h', t: 'Haber', s: 'Abono' }] });
    z.querySelector('[data-otra]').parentNode.remove(); el.querySelector(':scope > .estado').remove();
    const ob = new MutationObserver(() => {
      if (z.querySelector('.estado.no')) falla = true;
      if (!z.querySelector('.ficha')) { ob.disconnect(); if (!falla) ok++; el.querySelector('.fila').innerHTML = '<button class="btn pri">Siguiente operación</button>'; el.querySelector('.fila button').onclick = () => { n++; pinta(); }; }
    });
    ob.observe(z, { childList: true, subtree: true, attributes: true });
  };
  pinta();
}

function ordena(el) {
  const sets = {
    'Importar mercancía': ['Clasificar el producto y revisar requisitos', 'Inscribirte en los padrones', 'Cotizar el costo total', 'Comprar y pagar al proveedor', 'Tramitar el pedimento y pagar impuestos', 'Pasar el semáforo fiscal', 'Archivar el expediente'],
    'Ciclo contable': ['Reunir documentos', 'Registrar pólizas', 'Pasar al mayor', 'Hacer la balanza', 'Registrar ajustes', 'Preparar estados financieros', 'Cierre del año'],
    'Contratar a tu primer empleado': ['Obtener tu e.firma', 'Tramitar el registro patronal', 'Pedir documentos y firmar contrato', 'Darlo de alta en IDSE', 'Pagar y timbrar su nómina', 'Pagar las cuotas al IMSS'],
    'Abrir un negocio ante el SAT': ['Inscribirte en el RFC', 'Sacar tu e.firma', 'Activar el Buzón Tributario', 'Generar tu sello digital', 'Emitir tu primera factura', 'Presentar tu primera declaración mensual'],
    'Declaración del mes': ['Conciliar el banco', 'Juntar facturas y hacer la global', 'Calcular ISR e IVA', 'Presentar la declaración', 'Pagar la línea de captura', 'Guardar acuse y comprobante']
  };
  let clave = Object.keys(sets)[0], act;
  const pinta = () => {
    el.innerHTML = `<label>Proceso <select id="proc">${Object.keys(sets).map(k => `<option${k === clave ? ' selected' : ''}>${k}</option>`).join('')}</select></label><p class="estado" aria-live="polite">Arrastra desde el asa o usa las flechas. Después, revisa.</p>
    <ol class="orden">${act.map((s, i) => `<li data-i="${i}"><span class="asa" aria-hidden="true">⠿</span><span class="tx">${s}</span><button aria-label="Subir: ${s}" data-m="-1"${i ? '' : ' disabled'}>↑</button><button aria-label="Bajar: ${s}" data-m="1"${i < act.length - 1 ? '' : ' disabled'}>↓</button></li>`).join('')}</ol><div class="fila"><button class="btn pri" id="rev">Revisar</button><button class="btn" id="mez">Mezclar</button></div>`;
    el.querySelector('#proc').onchange = e => { clave = e.target.value; mezcla(); };
    el.querySelector('#mez').onclick = mezcla;
    el.querySelector('#rev').onclick = () => { let b = 0; el.querySelectorAll('.orden li').forEach((li, i) => { const k = act[i] === sets[clave][i]; li.className = k ? 'ok' : 'no'; b += k; }); const e = el.querySelector('.estado'), t = b === act.length; e.className = 'estado ' + (t ? 'ok' : 'no'); e.innerHTML = t ? '<b>Orden correcto.</b> Prueba otro proceso.' : `<b>${b} de ${act.length} en su lugar.</b> Mueve los marcados en rojo.`; if (t) ganar('ordena', 100); };
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const i = +b.closest('li').dataset.i, j = i + +b.dataset.m, m = b.dataset.m; [act[i], act[j]] = [act[j], act[i]]; pinta(); const n = el.querySelector(`li[data-i="${j}"] [data-m="${m}"]`); if (n && !n.disabled) n.focus(); });
    el.querySelectorAll('.asa').forEach(a => a.onpointerdown = e => {
      e.preventDefault(); const li = a.closest('li'), ol = li.parentNode; li.classList.add('mueve');
      const mv = v => { const o = [...ol.children].find(x => { const r = x.getBoundingClientRect(); return x !== li && v.clientY > r.top && v.clientY < r.bottom; }); if (o) { const r = o.getBoundingClientRect(); ol.insertBefore(li, v.clientY > r.top + r.height / 2 ? o.nextSibling : o); } };
      const fin = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', fin); removeEventListener('pointercancel', fin); if (!ol.isConnected) return; act = [...ol.children].map(x => x.querySelector('.tx').textContent); pinta(); };
      /* En window: mover el renglón en el DOM soltaría la captura del puntero */
      addEventListener('pointermove', mv); addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
    });
  };
  const mezcla = () => { do act = baraja(sets[clave]); while (act.join() === sets[clave].join()); pinta(); };
  mezcla();
}

function memorama(el) {
  const pares = baraja([['CFDI', 'Factura electrónica'], ['RFC', 'Tu clave ante el SAT'], ['ISR', 'Impuesto a lo que ganas'], ['IVA', 'Impuesto al consumo'], ['PTU', 'Reparto de utilidades'], ['SUA', 'Calcula cuotas del IMSS'], ['UMA', 'Medida para topes y multas'], ['CSD', 'Sello para facturar'], ['DTA', 'Derecho de trámite aduanero'], ['PEPS', 'Sale primero lo más viejo'], ['SBC', 'Salario que cotiza al IMSS'], ['PPD', 'Factura que pagan después'], ['DOF', 'Donde se publican las leyes']]).slice(0, 6);
  const c = baraja(pares.flatMap((p, i) => [{ i, t: p[0], s: 1 }, { i, t: p[1] }])); let a = null, mov = 0, hechos = 0, bloq = false;
  el.innerHTML = `<p class="estado" aria-live="polite">Voltea dos tarjetas y busca el par.</p><div class="memo">${c.map((x, k) => `<button data-k="${k}" aria-label="Tarjeta ${k + 1}, boca abajo"><span></span></button>`).join('')}</div><div class="fila"><button class="btn" id="otra">Repartir de nuevo</button></div>`;
  el.querySelector('#otra').onclick = () => memorama(el);
  el.querySelectorAll('.memo button').forEach(b => b.onclick = () => {
    if (bloq || b.classList.contains('abre')) return; const x = c[b.dataset.k];
    b.classList.add('abre'); if (x.s) b.classList.add('sigla'); b.firstChild.textContent = x.t; b.setAttribute('aria-label', x.t);
    if (!a) { a = b; return; }
    mov++; const y = c[a.dataset.k], z = a; a = null; const e = el.querySelector('.estado');
    if (x.i === y.i) { [b, z].forEach(n => n.classList.add('par')); hechos++; e.innerHTML = hechos === 6 ? `<b>Completo en ${mov} intentos.</b>` : `<b>¡Par!</b> ${hechos} de 6.`; e.className = 'estado ok'; if (hechos === 6) ganar('memorama', Math.max(10, Math.round(600 / mov))); }
    else { bloq = true; setTimeout(() => { [b, z].forEach(n => { n.classList.remove('abre', 'sigla'); n.firstChild.textContent = ''; n.setAttribute('aria-label', 'Tarjeta boca abajo'); }); bloq = false; }, 1100); }
  });
}

function detective(el) {
  const casos = [
    { h: 'Pagaste $5,800 con transferencia y la factura dice esto:', f: [['Emisor', 'Muebles Ejemplo'], ['Receptor', 'Tu nombre y RFC correctos'], ['Subtotal', '$5,000.00'], ['IVA 16%', '$800.00'], ['Forma de pago', '01 Efectivo'], ['Total', '$5,800.00']], e: 4, x: 'Pagaste por transferencia (03). Con efectivo y más de $2,000, no se deduce.' },
    { h: 'Vendiste a crédito a 60 días. Tu factura:', f: [['Tipo', 'Ingreso'], ['Método de pago', 'PUE, una sola exhibición'], ['Forma de pago', '99 Por definir'], ['Subtotal', '$10,000.00'], ['IVA 16%', '$1,600.00'], ['Total', '$11,600.00']], e: 1, x: 'Si te pagan después, el método es PPD y luego emites el complemento.' },
    { h: 'Una taquería te factura una orden:', f: [['Concepto', 'Consumo de alimentos'], ['Subtotal', '$200.00'], ['IVA 0%', '$0.00'], ['Total', '$200.00'], ['Uso', 'Gastos en general']], e: 2, x: 'La comida preparada lleva 16% de IVA.' },
    { h: 'Factura de tu dentista, para tu declaración anual:', f: [['Concepto', 'Limpieza dental'], ['Receptor', 'Tu nombre y RFC correctos'], ['Uso del CFDI', 'G03 Gastos en general'], ['Forma de pago', '04 Tarjeta de crédito'], ['Total', '$1,200.00']], e: 2, x: 'Para deducción personal, el uso correcto es D01, honorarios médicos y dentales.' },
    { h: 'Factura de un proveedor de telas:', f: [['Emisor', 'Telas Ejemplo'], ['Subtotal', '$3,000.00'], ['IVA 16%', '$450.00'], ['Forma de pago', '03 Transferencia'], ['Total', '$3,450.00']], e: 2, x: '16% de 3,000 son $480, no $450. Siempre verifica la suma.' }];
  const o = baraja(casos); let n = 0, ok = 0;
  const pinta = () => {
    if (n === o.length) { ganar('factura', Math.round(ok / n * 100)); el.innerHTML = `<p class="estado ok"><b>Caso cerrado: ${ok} de ${n} a la primera.</b></p><button class="btn">Jugar otra vez</button>`; el.querySelector('button').onclick = () => detective(el); return; }
    const c = o[n]; let falla = false;
    el.innerHTML = `<p class="muted">Factura ${n + 1} de ${o.length}, ficticia</p><h3>${c.h}</h3><div class="recibo">${c.f.map((r, i) => `<button data-i="${i}"><span>${r[0]}</span><b>${r[1]}</b></button>`).join('')}</div><p class="estado" aria-live="polite">Toca el renglón equivocado.</p><div class="fila"></div>`;
    el.querySelectorAll('.recibo button').forEach(b => b.onclick = () => {
      const e = el.querySelector('.estado');
      if (+b.dataset.i === c.e) { b.className = 'hallado'; if (!falla) ok++; e.className = 'estado ok'; e.innerHTML = `<b>Lo encontraste.</b> ${c.x}`; el.querySelectorAll('.recibo button').forEach(x => x.disabled = true); el.querySelector('.fila').innerHTML = '<button class="btn pri">Siguiente</button>'; el.querySelector('.fila button').onclick = () => { n++; pinta(); }; }
      else { falla = true; e.className = 'estado no'; e.innerHTML = '<b>Ese dato está bien.</b> Busca otro.'; }
    });
  };
  pinta();
}

function taqueria(el) {
  const ev = [['Llovió tres días: menos clientes.', .88], ['Partido de la selección: noche llena.', 1.15], ['Subió la carne esta semana.', 1, 1.1], ['Se descompuso el refrigerador: $2,500.', 1, 1, 2500], ['Un video tuyo se hizo viral.', 1.22], ['Semana tranquila.', 1]];
  el.innerHTML = `<p>Decide tus números y corre el mes. La demanda baja si subes el precio y crece con publicidad. Es un modelo sencillo para aprender, no un pronóstico.</p>
  <div class="campos"><label>Precio del taco, con IVA <output></output><input type="range" id="tq-p" min="14" max="40" value="22"></label><label>Costo de ingredientes por taco <output></output><input type="range" id="tq-c" min="5" max="14" step=".5" value="8"></label><label>Publicidad al mes <output></output><input type="range" id="tq-m" min="0" max="8000" step="500" value="1000"></label><label>Renta al mes <output></output><input type="range" id="tq-r" min="3000" max="20000" step="500" value="8000"></label><label>Ayudantes <output></output><input type="range" id="tq-a" min="0" max="3" value="1"></label></div>
  <div class="fila"><button class="btn pri" id="tq-go">Correr 30 días</button></div><div id="tq-res" aria-live="polite"></div>`;
  const v = k => +el.querySelector('#tq-' + k).value;
  const lab = () => ['p', 'c', 'm', 'r', 'a'].forEach(k => { const i = el.querySelector('#tq-' + k); i.parentNode.querySelector('output').textContent = k === 'a' ? i.value : $$(+i.value); });
  el.oninput = lab; lab();
  el.querySelector('#tq-go').onclick = () => {
    const calidad = .55 + .45 * Math.min(1, v('c') / 9), base = 5200 * Math.pow(22 / v('p'), 1.5) * calidad * (1 + v('m') / 12000) * (v('r') / 8000) ** .25;
    const cap = [2600, 5600, 8600, 11600][v('a')], sem = baraja(ev).slice(0, 4); let tacos = 0, ing = 0, extra = 0;
    const filas = sem.map((s, i) => { const t = Math.round(Math.min(cap / 4, base / 4 * s[1])); tacos += t; ing += t * v('c') * (s[2] || 1); extra += s[3] || 0; return `<li><b>Semana ${i + 1}: ${t.toLocaleString('es-MX')} tacos</b><span>${s[0]}</span></li>`; });
    const venta = tacos * v('p') / 1.16, sueldo = v('a') * 13500, fijos = v('r') + v('m') + sueldo + extra + 3500, tasa = CL.tasa(venta, CL.D.resicoMes) || 2.5, isr = venta * tasa / 100, util = venta - ing - fijos - isr;
    const uni = v('p') / 1.16 - v('c'), eq = uni > 0 ? Math.ceil(fijos / uni) : null;
    const con = uni <= 0 ? 'Cada taco se vende por debajo de su costo. Sube el precio o baja el costo.' : tacos >= cap * .97 ? 'Llegaste al límite de tu cocina: otro ayudante podría dejarte vender más.' : util < 0 ? `Necesitabas ${eq.toLocaleString('es-MX')} tacos para no perder. Revisa renta, ayudantes o precio.` : util / venta > .2 ? 'Buen margen. Aparta para aguinaldo, reparaciones y meses malos.' : 'Ganas, pero con poco margen. Un imprevisto te deja en rojo.';
    el.querySelector('#tq-res').innerHTML = `<ol class="flujo">${filas.join('')}</ol>` + F.tabla(['Resultado del mes', 'Importe'], [['Ventas sin IVA', $$(Math.round(venta))], ['Ingredientes', '−' + $$(Math.round(ing))], ['Renta, publicidad, gas y luz', '−' + $$(v('r') + v('m') + 3500)], ['Ayudantes, con IMSS (estimado)', '−' + $$(sueldo)], ['Imprevistos', '−' + $$(extra)], [`ISR RESICO, ${tasa}%`, '−' + $$(Math.round(isr))], ['<b>Te queda</b>', `<b>${$$(Math.round(util))}</b>`]]) + `<p class="estado ${util > 0 ? 'ok' : 'no'}">${con}</p>`;
    ganar('taqueria', util > 0 ? 100 : 40);
  };
}
