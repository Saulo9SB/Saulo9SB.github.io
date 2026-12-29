/* Laboratorios de química: tabla periódica, masa molar, balanceador, pH y diluciones */
(function () {
  'use strict';
  const esc = CA.esc;
  // símbolo:nombre:masa, en orden de número atómico (masas estándar abreviadas; entre paréntesis en la vista si es el isótopo más estable)
  const RAW = 'H:Hidrógeno:1.008 He:Helio:4.003 Li:Litio:6.94 Be:Berilio:9.012 B:Boro:10.81 C:Carbono:12.011 N:Nitrógeno:14.007 O:Oxígeno:15.999 F:Flúor:18.998 Ne:Neón:20.180 Na:Sodio:22.990 Mg:Magnesio:24.305 Al:Aluminio:26.982 Si:Silicio:28.085 P:Fósforo:30.974 S:Azufre:32.06 Cl:Cloro:35.45 Ar:Argón:39.95 K:Potasio:39.098 Ca:Calcio:40.078 Sc:Escandio:44.956 Ti:Titanio:47.867 V:Vanadio:50.942 Cr:Cromo:51.996 Mn:Manganeso:54.938 Fe:Hierro:55.845 Co:Cobalto:58.933 Ni:Níquel:58.693 Cu:Cobre:63.546 Zn:Zinc:65.38 Ga:Galio:69.723 Ge:Germanio:72.630 As:Arsénico:74.922 Se:Selenio:78.971 Br:Bromo:79.904 Kr:Kriptón:83.798 Rb:Rubidio:85.468 Sr:Estroncio:87.62 Y:Itrio:88.906 Zr:Circonio:91.224 Nb:Niobio:92.906 Mo:Molibdeno:95.95 Tc:Tecnecio:98 Ru:Rutenio:101.07 Rh:Rodio:102.91 Pd:Paladio:106.42 Ag:Plata:107.87 Cd:Cadmio:112.41 In:Indio:114.82 Sn:Estaño:118.71 Sb:Antimonio:121.76 Te:Telurio:127.60 I:Yodo:126.90 Xe:Xenón:131.29 Cs:Cesio:132.91 Ba:Bario:137.33 La:Lantano:138.91 Ce:Cerio:140.12 Pr:Praseodimio:140.91 Nd:Neodimio:144.24 Pm:Prometio:145 Sm:Samario:150.36 Eu:Europio:151.96 Gd:Gadolinio:157.25 Tb:Terbio:158.93 Dy:Disprosio:162.50 Ho:Holmio:164.93 Er:Erbio:167.26 Tm:Tulio:168.93 Yb:Iterbio:173.05 Lu:Lutecio:174.97 Hf:Hafnio:178.49 Ta:Tántalo:180.95 W:Wolframio:183.84 Re:Renio:186.21 Os:Osmio:190.23 Ir:Iridio:192.22 Pt:Platino:195.08 Au:Oro:196.97 Hg:Mercurio:200.59 Tl:Talio:204.38 Pb:Plomo:207.2 Bi:Bismuto:208.98 Po:Polonio:209 At:Astato:210 Rn:Radón:222 Fr:Francio:223 Ra:Radio:226 Ac:Actinio:227 Th:Torio:232.04 Pa:Protactinio:231.04 U:Uranio:238.03 Np:Neptunio:237 Pu:Plutonio:244 Am:Americio:243 Cm:Curio:247 Bk:Berkelio:247 Cf:Californio:251 Es:Einstenio:252 Fm:Fermio:257 Md:Mendelevio:258 No:Nobelio:259 Lr:Lawrencio:262 Rf:Rutherfordio:267 Db:Dubnio:268 Sg:Seaborgio:269 Bh:Bohrio:270 Hs:Hassio:269 Mt:Meitnerio:278 Ds:Darmstatio:281 Rg:Roentgenio:282 Cn:Copernicio:285 Nh:Nihonio:286 Fl:Flerovio:289 Mc:Moscovio:290 Lv:Livermorio:293 Ts:Teneso:294 Og:Oganesón:294';
  const EL = RAW.split(' ').map((s, i) => { const [sy, n, m] = s.split(':'); return { z: i + 1, sy, n, m: +m }; });
  const MASS = Object.fromEntries(EL.map((e) => [e.sy, e.m])); CA.elements = EL;
  const pos = (z) => {
    if (z === 1) return [1, 1]; if (z === 2) return [1, 18];
    if (z <= 10) return [2, z <= 4 ? z - 2 : z + 8]; if (z <= 18) return [3, z <= 12 ? z - 10 : z];
    if (z <= 36) return [4, z - 18]; if (z <= 54) return [5, z - 36];
    if (z <= 56) return [6, z - 54]; if (z <= 71) return [9, z - 54]; if (z <= 86) return [6, z - 68];
    if (z <= 88) return [7, z - 86]; if (z <= 103) return [10, z - 86]; return [7, z - 100];
  };
  const CAT = { alc: ['Metales alcalinos', '#ff7b72'], alt: ['Alcalinotérreos', '#f6c453'], tra: ['Metales de transición', '#8fa8ff'], met: ['Otros metales', '#7fc4d6'], sem: ['Semimetales', '#5fd39a'], nom: ['No metales', '#f58bb0'], hal: ['Halógenos', '#c79bff'], nob: ['Gases nobles', '#9aa0b5'], lan: ['Lantánidos y actínidos', '#d8a27a'] };
  const cat = (z) => ([3, 11, 19, 37, 55, 87].includes(z) ? 'alc' : [4, 12, 20, 38, 56, 88].includes(z) ? 'alt' : [2, 10, 18, 36, 54, 86, 118].includes(z) ? 'nob' : [9, 17, 35, 53, 85, 117].includes(z) ? 'hal' : [1, 6, 7, 8, 15, 16, 34].includes(z) ? 'nom' : [5, 14, 32, 33, 51, 52].includes(z) ? 'sem' : (z >= 57 && z <= 71) || (z >= 89 && z <= 103) ? 'lan' : [13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116].includes(z) ? 'met' : 'tra');
  const VIDA = { H: 'En el agua y en toda molécula orgánica. El H⁺ define el pH.', C: 'El esqueleto de todas las biomoléculas.', N: 'Aminoácidos, ADN y ARN.', O: 'Agua, respiración y casi todas las biomoléculas.', Na: 'Impulsos nerviosos y equilibrio de líquidos.', Mg: 'Acompaña al ATP y está en el centro de la clorofila.', P: 'ADN, ATP, membranas y huesos.', S: 'Puentes que dan forma a proteínas como la queratina.', Cl: 'Jugo gástrico (HCl) y equilibrio de líquidos.', K: 'Ion principal dentro de la célula; ritmo del corazón.', Ca: 'Huesos, contracción muscular y señales.', Mn: 'Ayuda a enzimas y a la fotosíntesis.', Fe: 'Transporta oxígeno en la hemoglobina.', Co: 'En el centro de la vitamina B12.', Cu: 'Enzimas de la respiración celular.', Zn: 'Cientos de enzimas; defensas y piel.', Se: 'Enzimas antioxidantes y tiroides.', Mo: 'Unas pocas enzimas, como la que forma ácido úrico.', I: 'Hormonas de la tiroides.', F: 'Refuerza el esmalte dental. No se considera esencial.', Cr: 'Su papel en humanos sigue en discusión.' };
  const NOTA = { Li: 'Una de sus sales estabiliza el ánimo en el trastorno bipolar; se vigila con análisis.', As: 'Tóxico. Contamina agua subterránea en varias zonas de México.', Pb: 'Tóxico para el cerebro, sobre todo en la infancia. Cuidado con el barro vidriado con plomo.', Hg: 'Tóxico. Se acumula en peces grandes.', Cd: 'Tóxico para el riñón; está en el humo del tabaco.', Pt: 'Base del cisplatino, un fármaco contra el cáncer.', Tc: 'El radiactivo más usado en estudios de imagen médica.', Al: 'Sus sales se usan como adyuvante en vacunas y en antiácidos.', Ba: 'Su sulfato se bebe como contraste para radiografías.', Gd: 'Contraste para resonancia magnética.', Ag: 'Antimicrobiano en algunos apósitos.', Bi: 'En fármacos para el malestar estomacal.', He: 'Enfría los imanes de la resonancia magnética.', U: 'Radiactivo; combustible nuclear.', Si: 'Arena, vidrio y chips.', Au: 'Hubo un tratamiento con sales de oro para la artritis.', Cl2: '' };

  CA.lab('tabla', { title: 'Tabla periódica interactiva', icon: '🧮', desc: 'Toca un elemento para saber qué es, cuánto pesa y qué hace en tu cuerpo. Resalta solo los que usa la vida.',
    run(el) {
      el.innerHTML = `<div class="row"><button class="btn" id="pv" aria-pressed="false">🧬 Resaltar los de la vida</button><span class="small muted">En el teléfono, desliza la tabla hacia los lados.</span></div><div class="panel" id="pi" aria-live="polite"></div>
        <div class="tbl-wrap"><div class="pt" id="pt">${EL.map((e) => { const [r, c] = pos(e.z); return `<button style="grid-row:${r};grid-column:${c};--k:${CAT[cat(e.z)][1]}" class="${VIDA[e.sy] && !['F', 'Cr'].includes(e.sy) ? 'vida' : ''}" data-z="${e.z}" aria-label="${e.n}"><small>${e.z}</small><b>${e.sy}</b></button>`; }).join('')}<span style="grid-row:8;height:8px"></span></div></div>
        <div class="legend">${Object.values(CAT).map(([n, c]) => `<span><i style="background:${c}"></i>${n}</span>`).join('')}</div>`;
      const $ = (s) => el.querySelector(s);
      const show = (z) => { const e = EL[z - 1], [r, c] = pos(z), per = r > 8 ? r - 3 : r; el.querySelectorAll('.pt button').forEach((b) => b.classList.toggle('on', +b.dataset.z === z));
        $('#pi').innerHTML = `<div class="row"><span class="big">${e.sy}</span><div><b>${e.n}</b><br><span class="small muted">${CAT[cat(z)][0]}</span></div></div><div class="kv"><b>Protones</b><span>${z}</span><b>Masa</b><span>${Number.isInteger(e.m) ? `(${e.m}) isótopo más estable` : e.m + ' g/mol'}</span><b>Periodo${r > 8 ? '' : ' y grupo'}</b><span>${per}${r > 8 ? '' : ' · ' + c}</span></div>${VIDA[e.sy] ? `<p><b>En la vida:</b> ${VIDA[e.sy]}</p>` : ''}${NOTA[e.sy] ? `<p>${NOTA[e.sy]}</p>` : ''}`; };
      el.querySelectorAll('.pt button').forEach((b) => (b.onclick = () => show(+b.dataset.z)));
      $('#pv').onclick = (ev) => { const on = $('#pt').classList.toggle('solo'); ev.target.setAttribute('aria-pressed', on); ev.target.textContent = on ? 'Mostrar todos' : '🧬 Resaltar los de la vida'; };
      show(6);
    } });

  // Analiza una fórmula: H2O, Ca(OH)2, C6H12O6, CuSO4·5H2O → { H: 2, O: 1 }
  const NUM = '₀₁₂₃₄₅₆₇₈₉';
  function parse(f) {
    f = String(f).replace(/[₀-₉]/g, (c) => NUM.indexOf(c)).replace(/\s/g, '').replace(/\[/g, '(').replace(/\]/g, ')');
    if (!f) throw new Error('Escribe una fórmula.');
    const total = {};
    f.split(/[·*.]/).forEach((part) => {
      const mm = part.match(/^(\d*)(.+)$/); if (!mm) throw new Error('Fórmula incompleta.');
      const mult = +(mm[1] || 1), s = mm[2]; let i = 0;
      const grp = (depth) => { const o = {}; while (i < s.length) {
        if (s[i] === '(') { i++; const g = grp(depth + 1); if (s[i] !== ')') throw new Error('Falta cerrar un paréntesis.'); i++; const n = num(); for (const k in g) o[k] = (o[k] || 0) + g[k] * n; }
        else if (s[i] === ')') { if (!depth) throw new Error('Sobra un paréntesis.'); return o; }
        else { const m = s.slice(i).match(/^[A-Z][a-z]?/); if (!m) throw new Error(`No entiendo "${s[i]}". Usa mayúsculas y minúsculas como en la tabla: Na, no NA.`); let sy = m[0]; if (!MASS[sy] && MASS[sy[0]]) sy = sy[0]; if (!MASS[sy]) throw new Error(`"${m[0]}" no es un elemento.`); i += sy.length; o[sy] = (o[sy] || 0) + num(); }
      } return o; };
      const num = () => { const m = s.slice(i).match(/^\d+/); if (!m) return 1; i += m[0].length; if (+m[0] === 0) throw new Error('El número no puede ser cero.'); return +m[0]; };
      const g = grp(0); for (const k in g) total[k] = (total[k] || 0) + g[k] * mult;
    });
    return total;
  }
  CA.parseFormula = parse;
  const molar = (c) => Object.entries(c).reduce((a, [k, n]) => a + MASS[k] * n, 0);
  const fmt = (n, d = 4) => (n === 0 ? '0' : Math.abs(n) >= 1e6 || Math.abs(n) < 1e-3 ? n.toExponential(2).replace(/e([+-])(\d+)/, (m, s, p) => ` × 10${(s === '-' ? '⁻' : '') + [...p].map((x) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]).join('')}`) : (+n.toPrecision(d)).toLocaleString('es-MX', { maximumFractionDigits: 6 }));
  CA.fmtNum = fmt;

  CA.lab('molar', { title: 'Masa molar y soluciones', icon: '⚖️', desc: 'Escribe una fórmula y obtén su masa molar, cuántos moles hay en unos gramos y cuánto pesar para preparar una solución.',
    run(el) {
      const ex = [['H2O', 'Agua'], ['NaCl', 'Sal'], ['C6H12O6', 'Glucosa'], ['C9H8O4', 'Aspirina'], ['NaHCO3', 'Bicarbonato'], ['Ca(OH)2', 'Cal'], ['C8H10N4O2', 'Cafeína']];
      el.innerHTML = `<div class="panel"><label class="field">Fórmula<input id="f" class="mono" value="C6H12O6" autocapitalize="off" autocomplete="off" spellcheck="false"></label><div class="chips">${ex.map(([f, n]) => `<button class="chip" data-f="${f}">${n}</button>`).join('')}</div><div id="fo" aria-live="polite"></div></div>
        <div class="grid2"><div class="panel"><h3 style="margin-top:0">Gramos → moles</h3><label class="field">Gramos<input id="g" type="number" min="0" step="any" value="18"></label><p id="go"></p></div>
        <div class="panel"><h3 style="margin-top:0">Preparar una solución</h3><div class="row"><label class="field">Molaridad (mol/L)<input id="mo" type="number" min="0" step="any" value="0.1"></label><label class="field">Volumen (mL)<input id="ml" type="number" min="0" step="any" value="250"></label></div><p id="so"></p></div></div>`;
      const $ = (s) => el.querySelector(s);
      const run = () => { let c; try { c = parse($('#f').value); } catch (e) { $('#fo').innerHTML = `<p class="warn-txt">${esc(e.message)}</p>`; $('#go').textContent = $('#so').textContent = '—'; return; }
        const M = molar(c), g = +$('#g').value || 0, n = (+$('#mo').value || 0) * (+$('#ml').value || 0) / 1000;
        $('#fo').innerHTML = `<p class="big">${M.toFixed(2)} g/mol</p>${CA.H.table(['Elemento', 'Átomos', 'Aporta', '% de la masa'], Object.entries(c).map(([k, x]) => [`${EL.find((e) => e.sy === k).n} (${k})`, x, (MASS[k] * x).toFixed(2), ((100 * MASS[k] * x) / M).toFixed(1) + ' %']))}`;
        $('#go').innerHTML = `${fmt(g)} g ÷ ${M.toFixed(2)} = <b>${fmt(g / M)} mol</b><br><span class="small muted">Son ${fmt((g / M) * 6.02214e23, 3)} moléculas o unidades.</span>`;
        $('#so').innerHTML = `Pesa <b>${fmt(n * M)} g</b>, disuelve en poca agua y completa hasta ${fmt(+$('#ml').value || 0)} mL.`; };
      el.querySelectorAll('input').forEach((i) => (i.oninput = run)); el.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { $('#f').value = b.dataset.f; run(); })); run();
    } });

  // Balanceo por eliminación de Gauss con fracciones exactas
  const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
  const F = (n, d = 1n) => { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return [n / g, d / g]; };
  const mul = (a, b) => F(a[0] * b[0], a[1] * b[1]), sub = (a, b) => F(a[0] * b[1] - b[0] * a[1], a[1] * b[1]), div = (a, b) => F(a[0] * b[1], a[1] * b[0]);
  CA.balance = (txt) => {
    const sides = txt.split(/→|=>|->|=/); if (sides.length !== 2) throw new Error('Separa los dos lados con una flecha: escribe -> o =.');
    const clean = (s) => s.split('+').map((x) => x.trim()).filter(Boolean).map((x) => x.replace(/^\d+\s*(?=[A-Z([])/, ''));
    const A = clean(sides[0]), B = clean(sides[1]), all = [...A, ...B]; if (!A.length || !B.length) throw new Error('Falta escribir uno de los lados.');
    const cs = all.map(parse), els = [...new Set(cs.flatMap(Object.keys))], n = all.length;
    const inA = new Set(A.map(parse).flatMap(Object.keys)), inB = new Set(B.map(parse).flatMap(Object.keys));
    els.forEach((e) => { if (!inA.has(e) || !inB.has(e)) throw new Error(`El elemento ${e} aparece en un solo lado: revisa las fórmulas.`); });
    const M = els.map((e) => cs.map((c, j) => F(BigInt((c[e] || 0) * (j < A.length ? 1 : -1)))));
    let r = 0; const piv = [];
    for (let c = 0; c < n && r < M.length; c++) { let p = r; while (p < M.length && M[p][c][0] === 0n) p++; if (p === M.length) continue; [M[r], M[p]] = [M[p], M[r]]; const k = M[r][c]; M[r] = M[r].map((x) => div(x, k)); M.forEach((row, i) => { if (i !== r && row[c][0] !== 0n) { const q = row[c]; M[i] = row.map((x, j) => sub(x, mul(q, M[r][j]))); } }); piv.push(c); r++; }
    const free = [...Array(n).keys()].filter((c) => !piv.includes(c));
    if (free.length === 0) throw new Error('No se puede balancear: revisa las fórmulas.'); if (free.length > 1) throw new Error('Tiene más de una solución: probablemente son dos reacciones juntas.');
    const x = Array(n).fill(F(0n)); x[free[0]] = F(1n); piv.forEach((c, i) => (x[c] = sub(F(0n), M[i][free[0]])));
    let l = 1n; x.forEach(([, d]) => (l = (l * d) / gcd(l, d))); let v = x.map(([a, d]) => (a * l) / d); let g = 0n; v.forEach((a) => (g = gcd(g, a))); v = v.map((a) => a / g);
    if (v.some((a) => a <= 0n)) throw new Error('No se puede balancear así: alguna sustancia está del lado equivocado o sobra.');
    return { A, B, k: v.map(Number), els, cs };
  };
  CA.lab('balance', { title: 'Balanceador de ecuaciones', icon: '🔁', desc: 'Escribe una reacción sin balancear y mira los coeficientes, con la cuenta de átomos de cada lado.',
    run(el) {
      const ex = [['CH4 + O2 -> CO2 + H2O', 'Flama de la estufa'], ['C6H12O6 + O2 -> CO2 + H2O', 'Respiración'], ['CO2 + H2O -> C6H12O6 + O2', 'Fotosíntesis'], ['Fe + O2 -> Fe2O3', 'Óxido de hierro'], ['NaHCO3 + C2H4O2 -> NaC2H3O2 + H2O + CO2', 'Bicarbonato y vinagre'], ['C6H12O6 -> C2H6O + CO2', 'Fermentación'], ['C51H98O6 + NaOH -> C16H31O2Na + C3H8O3', 'Hacer jabón']];
      el.innerHTML = `<div class="panel"><label class="field">Reacción (usa + y -&gt;)<input id="r" class="mono" value="${esc(ex[0][0])}" autocapitalize="off" autocomplete="off" spellcheck="false"></label><div class="chips">${ex.map(([r, n], i) => `<button class="chip" data-i="${i}">${n}</button>`).join('')}</div><div id="ro" aria-live="polite"></div></div>`;
      const $ = (s) => el.querySelector(s);
      const run = () => { try { const b = CA.balance($('#r').value), t = (arr, o) => arr.map((f, i) => `${b.k[i + o] > 1 ? `<b style="color:var(--accent)">${b.k[i + o]}</b> ` : ''}${CA.formula(esc(f))}`).join(' + ');
        const cnt = (e, from, to) => b.cs.slice(from, to).reduce((a, c, i) => a + (c[e] || 0) * b.k[from + i], 0);
        $('#ro').innerHTML = `<div class="eq">${t(b.A, 0)} → ${t(b.B, b.A.length)}</div>${CA.H.table(['Elemento', 'Izquierda', 'Derecha', ''], b.els.map((e) => [e, cnt(e, 0, b.A.length), cnt(e, b.A.length, b.cs.length), '<span class="ok-txt">✔ igual</span>']))}<p class="small muted">Que una ecuación se pueda balancear no garantiza que la reacción ocurra.</p>`; } catch (e) { $('#ro').innerHTML = `<p class="warn-txt">${esc(e.message)}</p>`; } };
      $('#r').oninput = run; el.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => { $('#r').value = ex[b.dataset.i][0]; run(); })); run();
    } });

  CA.lab('ph', { title: 'Escala de pH', icon: '🌈', desc: 'Mueve el pH y compara sustancias. Verás por qué un punto de diferencia es mucho.',
    run(el) {
      const S = [[1.5, 'Jugo gástrico'], [2.3, 'Limón'], [2.9, 'Vinagre'], [5, 'Café'], [5.5, 'Piel'], [6.6, 'Leche'], [7, 'Agua pura'], [7.4, 'Sangre'], [8.3, 'Bicarbonato'], [9.5, 'Jabón de barra'], [11.5, 'Amoniaco doméstico'], [12.5, 'Cloro'], [14, 'Sosa cáustica']];
      const col = (p) => (p < 3 ? 'rojo' : p < 6 ? 'rosa' : p < 7.6 ? 'morado' : p < 9 ? 'azul' : p < 12 ? 'verde' : 'amarillo');
      el.innerHTML = `<div class="panel"><div class="phbar"><i id="pm"></i></div><label class="sl" style="margin-top:14px"><span>pH <b id="pn"></b></span><input type="range" id="p" min="0" max="14" step="0.1" value="7.4"></label><div class="chips">${S.map(([p, n]) => `<button class="chip" data-p="${p}">${n}</button>`).join('')}</div><div id="po" aria-live="polite"></div></div>
        <div class="panel"><h3 style="margin-top:0">Comparar dos sustancias</h3><div class="row"><select class="input" id="a" aria-label="Primera">${S.map(([p, n], i) => `<option value="${i}" ${i === 1 ? 'selected' : ''}>${n}</option>`).join('')}</select><span>y</span><select class="input" id="b" aria-label="Segunda">${S.map(([p, n], i) => `<option value="${i}" ${i === 3 ? 'selected' : ''}>${n}</option>`).join('')}</select></div><p id="co"></p></div>`;
      const $ = (s) => el.querySelector(s);
      const run = () => { const p = +$('#p').value, d = p - 7; $('#pn').textContent = p.toFixed(1); $('#pm').style.left = (100 * p) / 14 + '%';
        $('#po').innerHTML = `<p class="big">${p < 6.9 ? 'Ácido' : p > 7.1 ? 'Básico' : 'Neutro'}</p><div class="kv"><b>[H⁺]</b><span>${fmt(10 ** -p, 3)} mol/L</span><b>[OH⁻]</b><span>${fmt(10 ** (p - 14), 3)} mol/L</span><b>Frente al agua pura</b><span>${Math.abs(d) < 0.05 ? 'igual' : `${fmt(10 ** Math.abs(d), 2)} veces más ${d < 0 ? 'ácido' : 'básico'}`}</span><b>Con col morada</b><span>se vería ${col(p)}, aproximadamente</span></div>${p <= 2 || p >= 11.5 ? '<p class="warn-txt">En este rango muchas sustancias dañan piel y ojos: usa guantes y lentes.</p>' : ''}`; };
      const cmp = () => { const A = S[$('#a').value], B = S[$('#b').value], d = B[0] - A[0]; $('#co').innerHTML = Math.abs(d) < 0.05 ? 'Tienen un pH parecido.' : `<b>${d > 0 ? A[1] : B[1]}</b> tiene ${fmt(10 ** Math.abs(d), 2)} veces más H⁺ libre que <b>${d > 0 ? B[1] : A[1]}</b> (${Math.abs(d).toFixed(1)} unidades de pH).`; };
      $('#p').oninput = run; el.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => { $('#p').value = b.dataset.p; run(); })); $('#a').onchange = $('#b').onchange = cmp; run(); cmp();
    } });

  CA.dilute = (c1, c2, v2) => (c2 * v2) / c1;
  CA.lab('dilucion', { title: 'Calculadora de diluciones', icon: '🥛', desc: 'Usa C₁V₁ = C₂V₂ para saber cuánto concentrado y cuánta agua necesitas.',
    run(el) {
      const U = { pct: ['%', 10000], ppm: ['ppm', 1], gl: ['g/L', 1000] };
      const op = (s) => Object.entries(U).map(([k, [n]]) => `<option value="${k}" ${k === s ? 'selected' : ''}>${n}</option>`).join('');
      const ex = [['Cloro 5 % → 1 000 ppm, 1 L', 5, 'pct', 1000, 'ppm', 1000], ['Suero 10 % → 0.9 %, 500 mL', 10, 'pct', 0.9, 'pct', 500], ['100 g/L → 5 g/L, 200 mL', 100, 'gl', 5, 'gl', 200]];
      el.innerHTML = `<div class="panel"><div class="grid2"><label class="field">Tengo (concentración)<span class="row"><input id="c1" type="number" min="0" step="any" style="flex:1;min-width:90px"><select id="u1" aria-label="Unidad inicial">${op('pct')}</select></span></label><label class="field">Quiero (concentración)<span class="row"><input id="c2" type="number" min="0" step="any" style="flex:1;min-width:90px"><select id="u2" aria-label="Unidad final">${op('ppm')}</select></span></label><label class="field">Volumen final (mL)<input id="v2" type="number" min="0" step="any"></label></div>
        <div class="chips">${ex.map((e, i) => `<button class="chip" data-i="${i}">${e[0]}</button>`).join('')}</div><div id="o" aria-live="polite"></div></div>
        ${CA.H.box('peligro', 'Si la solución es de cloro', '<p>Solo con agua, a temperatura ambiente, con ventana abierta y guantes. Prepárala el mismo día y no la mezcles con ningún otro limpiador. Si la etiqueta trae instrucciones, valen más que esta calculadora.</p>')}`;
      const $ = (s) => el.querySelector(s);
      const run = () => { const c1 = +$('#c1').value * U[$('#u1').value][1], c2 = +$('#c2').value * U[$('#u2').value][1], v2 = +$('#v2').value;
        if (!(c1 > 0 && c2 > 0 && v2 > 0)) return ($('#o').innerHTML = '<p class="muted">Llena los tres datos con números mayores que cero.</p>');
        if (c2 > c1) return ($('#o').innerHTML = '<p class="warn-txt">Diluir solo baja la concentración: lo que quieres es más concentrado que lo que tienes.</p>');
        const v1 = CA.dilute(c1, c2, v2); $('#o').innerHTML = `<p class="big">${fmt(v1)} mL de concentrado</p><p>y completa con <b>${fmt(v2 - v1)} mL de agua</b> hasta ${fmt(v2)} mL.</p><p class="small muted">V₁ = C₂ × V₂ ÷ C₁ = ${fmt(c2)} ppm × ${fmt(v2)} mL ÷ ${fmt(c1)} ppm. Es una dilución 1 en ${fmt(c1 / c2, 3)}.</p>`; };
      const load = (e) => { $('#c1').value = e[1]; $('#u1').value = e[2]; $('#c2').value = e[3]; $('#u2').value = e[4]; $('#v2').value = e[5]; run(); };
      el.querySelectorAll('input,select').forEach((i) => (i.oninput = run)); el.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => load(ex[b.dataset.i]))); load(ex[0]);
    } });
})();
