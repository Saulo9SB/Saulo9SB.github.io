/* Laboratorios de biología: enzimas, ADN, farmacocinética y resistencia */
(function () {
  'use strict';
  const esc = CA.esc;
  // Gráfica de líneas sencilla: series = [{ p: [[x, y]], c: color, n: nombre, dash }]
  const plot = (series, o) => { const sm = window.innerWidth < 640, W = sm ? 380 : 640, H = sm ? 290 : 330, L = 52, B = 42, T = 14, R = 14, X = (x) => L + ((W - L - R) * x) / o.xm, Y = (y) => H - B - ((H - B - T) * y) / o.ym;
    const tick = (m) => { const s = m / 5, p = 10 ** Math.floor(Math.log10(s)), k = [1, 2, 5, 10].find((q) => q * p >= s) * p, a = []; for (let v = 0; v <= m * 1.0001; v += k) a.push(+v.toFixed(6)); return a; };
    return `<svg class="plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.t)}">${o.band ? `<rect class="band" x="${L}" y="${Y(Math.min(o.band[1], o.ym))}" width="${W - L - R}" height="${Y(o.band[0]) - Y(Math.min(o.band[1], o.ym))}"/>` : ''}${tick(o.ym).map((v) => `<line class="gr" x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 7}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}${tick(o.xm).map((v) => `<text x="${X(v)}" y="${H - B + 17}" text-anchor="middle">${v}</text>`).join('')}<line class="ax" x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}"/>${series.map((s) => `<path d="M${s.p.map(([x, y]) => `${X(x).toFixed(1)} ${Y(Math.min(y, o.ym)).toFixed(1)}`).join('L')}" style="stroke:${s.c}" ${s.dash ? 'stroke-dasharray="7 5"' : ''}/>`).join('')}${o.extra ? o.extra(X, Y) : ''}<text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">${o.x}</text><text x="13" y="${(H - B) / 2}" text-anchor="middle" transform="rotate(-90 13 ${(H - B) / 2})">${o.y}</text></svg><div class="legend">${series.map((s) => `<span><i style="background:${s.c}"></i>${s.n}</span>`).join('')}</div>`; };
  const sl = (id, t, min, max, step, v) => `<label class="sl"><span>${t} <b id="${id}v"></b></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;

  CA.rate = (s, vm, km, i, ki, t) => { const a = 1 + i / ki; return t === 'comp' ? (vm * s) / (km * a + s) : t === 'nocomp' ? (vm * s) / ((km + s) * a) : t === 'acomp' ? (vm * s) / (km + s * a) : (vm * s) / (km + s); };
  CA.lab('cinetica', { title: 'Velocidad de una enzima', icon: '📈', desc: 'Mueve Vmax y Km, agrega un inhibidor y descubre de qué tipo es por la forma de la curva.',
    run(el) {
      el.innerHTML = `<div class="split"><div class="panel" id="g"></div><div class="panel">${sl('vm', 'Vmax', 20, 150, 1, 100)}${sl('km', 'Km', 0.5, 20, 0.5, 5)}<label class="field">Inhibidor<select id="t"><option value="no">Ninguno</option><option value="comp">Competitivo</option><option value="nocomp">No competitivo</option><option value="acomp">Acompetitivo</option></select></label>${sl('i', 'Cantidad de inhibidor ([I] ÷ Ki)', 0, 5, 0.1, 2)}</div></div><div class="panel" id="x" aria-live="polite"></div>`;
      const $ = (s) => el.querySelector(s), TX = { no: 'Sin inhibidor. Fíjate: al duplicar Km, la curva sube más despacio, pero llega al mismo techo.', comp: 'Compite por el sitio activo. El techo (Vmax) es el mismo, pero hace falta más sustrato para alcanzarlo: Km aparente sube.', nocomp: 'Se pega en otro lugar. Por más sustrato que agregues, el techo baja. Km no cambia.', acomp: 'Solo se une cuando el sustrato ya está dentro. Bajan Vmax y Km en la misma proporción.' };
      const run = () => { const vm = +$('#vm').value, km = +$('#km').value, i = +$('#i').value, t = $('#t').value; $('#vmv').textContent = vm; $('#kmv').textContent = km; $('#iv').textContent = i;
        const pts = (tt) => Array.from({ length: 101 }, (_, k) => [k * 0.5, CA.rate(k * 0.5, vm, km, i, 1, tt)]), S = [{ p: pts('no'), c: 'var(--accent-2)', n: 'Enzima sola' }]; if (t !== 'no') S.push({ p: pts(t), c: 'var(--accent)', n: 'Con inhibidor' });
        const a = 1 + i, va = t === 'nocomp' || t === 'acomp' ? vm / a : vm, ka = t === 'comp' ? km * a : t === 'acomp' ? km / a : km;
        $('#g').innerHTML = plot(S, { xm: 50, ym: 160, x: 'sustrato [S]', y: 'velocidad', t: 'Velocidad contra sustrato', extra: (X, Y) => `<line x1="${X(ka)}" x2="${X(ka)}" y1="${Y(0)}" y2="${Y(va / 2)}" class="ax" stroke-dasharray="4 4"/><circle cx="${X(ka)}" cy="${Y(va / 2)}" r="5" style="fill:var(--amber)"/>` });
        $('#x').innerHTML = `<p>${TX[t]}</p><div class="kv"><b>Vmax aparente</b><span>${va.toFixed(1)}</span><b>Km aparente</b><span>${ka.toFixed(1)}</span></div><p class="small muted">El punto amarillo marca la mitad de la velocidad máxima: su posición horizontal es Km.</p>`; };
      el.querySelectorAll('input,select').forEach((n) => (n.oninput = run)); run();
    } });

  const AA = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', N3 = { A: 'Ala', R: 'Arg', N: 'Asn', D: 'Asp', C: 'Cys', E: 'Glu', Q: 'Gln', G: 'Gly', H: 'His', I: 'Ile', L: 'Leu', K: 'Lys', M: 'Met', F: 'Phe', P: 'Pro', S: 'Ser', T: 'Thr', W: 'Trp', Y: 'Tyr', V: 'Val', '*': 'ALTO' };
  CA.codon = (c) => AA['TCAG'.indexOf(c[0]) * 16 + 'TCAG'.indexOf(c[1]) * 4 + 'TCAG'.indexOf(c[2])];
  const cods = (s) => (s.match(/.{1,3}/g) || []);
  CA.translate = (s) => { let out = ''; for (const c of cods(s)) { if (c.length < 3) break; const a = CA.codon(c); out += a; if (a === '*') break; } return out; };
  CA.lab('adn', { title: 'Del ADN a la proteína', icon: '🧬', desc: 'Traduce una secuencia y provoca mutaciones. Incluye el caso real de la anemia falciforme.',
    run(el) {
      const EX = { hbb: ['Hemoglobina (inicio)', 'ATGGTGCATCTGACTCCTGAGGAGAAGTCT'], ins: ['Insulina, cadena A', 'GGCATTGTGGAACAATGCTGTACCAGCATCTGCTCCCTCTACCAGCTGGAGAACTACTGCAACTAG'], corta: ['Gen de práctica', 'ATGGCTTGGAAATGCTAA'] };
      let base = EX.hbb[1], cur = base;
      el.innerHTML = `<div class="panel"><div class="chips">${Object.entries(EX).map(([k, [n]]) => `<button class="chip" data-e="${k}">${n}</button>`).join('')}</div><label class="field">ADN (cadena codificante)<textarea class="input" id="s" style="min-height:70px" autocapitalize="characters" spellcheck="false"></textarea></label>
        <div class="row" style="margin-top:10px"><button class="btn" id="sic">Mutación de anemia falciforme</button><button class="btn" id="sub">Cambiar una letra al azar</button><button class="btn" id="del">Borrar una letra al azar</button><button class="btn" id="res">Restaurar</button></div></div>
        <div class="panel"><h3 style="margin-top:0">Original</h3><div class="codons" id="a"></div><h3>Actual <span class="small muted">(toca una letra para cambiarla)</span></h3><div class="codons" id="b"></div></div><div class="panel" id="o" aria-live="polite"></div>`;
      const $ = (s) => el.querySelector(s);
      const view = (s, ref, edit) => { let stop = false; return cods(s).map((c, i) => { const a = c.length === 3 ? CA.codon(c) : null, off = stop; if (a === '*') stop = true; const letters = [...c].map((ch, j) => { const t = ch === 'T' ? 'U' : ch; return edit ? `<span role="button" tabindex="0" data-i="${i * 3 + j}" style="cursor:pointer">${t}</span>` : t; }).join('');
        return `<span class="codon ${ref && cods(ref)[i] !== c ? 'chg' : ''} ${a === '*' ? 'stop' : ''}" style="${off ? 'opacity:.35' : ''}"><span>${letters}</span><b>${a ? N3[a] : '—'}</b></span>`; }).join(''); };
      const run = () => { $('#a').innerHTML = view(base); $('#b').innerHTML = view(cur, base, true);
        const p0 = CA.translate(base), p1 = CA.translate(cur); let msg;
        if (cur === base) msg = 'Sin cambios. Prueba una mutación.';
        else if (cur.length % 3 !== base.length % 3) msg = '<b>Corrimiento del marco.</b> Faltan o sobran letras y se lee distinto todo lo que sigue.';
        else if (p1 === p0) msg = '<b>Mutación silenciosa.</b> Cambió el ADN, pero la proteína es la misma.';
        else if (p1.endsWith('*') && p1.length < p0.length) msg = '<b>Mutación sin sentido.</b> Apareció un alto antes de tiempo y la proteína queda corta.';
        else { const d = [...p1].map((x, i) => (x !== p0[i] ? `${N3[p0[i]] || '—'} → ${N3[x]} en la posición ${i + 1}` : '')).filter(Boolean); msg = `<b>Cambia la proteína:</b> ${d.slice(0, 4).join('; ')}${d.length > 4 ? '…' : ''}.`; }
        if (base === EX.hbb[1] && cur === EX.hbb[1].slice(0, 19) + 'T' + EX.hbb[1].slice(20)) msg += ' Es el cambio que causa la <b>anemia falciforme</b>: glutamato, que ama el agua, por valina, que la evita. Las hemoglobinas se pegan entre sí. (En los libros se llama posición 6, porque no cuentan la primera metionina.)';
        $('#o').innerHTML = `<p>${msg}</p><div class="kv"><b>ARN mensajero</b><span class="mono" style="overflow-wrap:anywhere">${cur.replace(/T/g, 'U')}</span><b>Aminoácidos</b><span>${p1.replace('*', '').length}</span></div>`;
        el.querySelectorAll('#b [data-i]').forEach((x) => { const f = () => { const i = +x.dataset.i, nx = 'ATGC'['ATGC'.indexOf(cur[i]) + 1] || 'A'; set(cur.slice(0, i) + nx + cur.slice(i + 1)); }; x.onclick = f; x.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; }); };
      const set = (s) => { cur = s; $('#s').value = s; run(); };
      const load = (s) => { base = s; set(s); };
      $('#s').oninput = (e) => { const s = e.target.value.toUpperCase().replace(/U/g, 'T').replace(/[^ATGC]/g, ''); base = cur = s; run(); };
      $('#sic').onclick = () => { base = EX.hbb[1]; set(base.slice(0, 19) + 'T' + base.slice(20)); };
      const rnd = () => Math.floor(Math.random() * cur.length);
      $('#sub').onclick = () => { if (!cur) return; const i = rnd(), o = 'ATGC'.replace(cur[i], ''); set(cur.slice(0, i) + o[Math.floor(Math.random() * 3)] + cur.slice(i + 1)); };
      $('#del').onclick = () => { if (cur.length < 4) return; const i = rnd(); set(cur.slice(0, i) + cur.slice(i + 1)); };
      $('#res').onclick = () => set(base); el.querySelectorAll('[data-e]').forEach((b) => (b.onclick = () => load(EX[b.dataset.e][1]))); load(base);
    } });

  CA.conc = (t, dose, tau, n, half, miss) => { const ke = Math.LN2 / half, ka = Math.LN2 / 0.6; let c = 0; for (let k = 0; k < n; k++) { if (k === miss) continue; const d = t - k * tau; if (d >= 0) c += (dose * ka) / (ka - ke) * (Math.exp(-ke * d) - Math.exp(-ka * d)); } return c; };
  CA.lab('farmaco', { title: 'Un medicamento en la sangre', icon: '💊', desc: 'Cambia la dosis, el horario y la vida media de un fármaco inventado, y trata de quedarte en la zona verde.',
    run(el) {
      el.innerHTML = `${CA.H.box('info', 'Fármaco imaginario', '<p>Las unidades son inventadas y sirven para entender la idea. No uses este simulador para decidir dosis de un medicamento real.</p>')}<div class="split"><div class="panel" id="g"></div><div class="panel">${sl('d', 'Dosis (unidades)', 2, 40, 1, 10)}${sl('t', 'Una toma cada (h)', 4, 24, 1, 8)}${sl('h', 'Vida media (h)', 2, 24, 1, 6)}<label class="small"><input type="checkbox" id="m"> Olvidar la cuarta toma</label></div></div><div class="panel" id="x" aria-live="polite"></div>`;
      const $ = (s) => el.querySelector(s), LO = 8, HI = 20;
      const run = () => { const d = +$('#d').value, t = +$('#t').value, h = +$('#h').value, end = 96, n = Math.ceil(end / t), ms = $('#m').checked ? 3 : -1; $('#dv').textContent = d; $('#tv').textContent = t; $('#hv').textContent = h;
        const p = Array.from({ length: 385 }, (_, k) => [k / 4, CA.conc(k / 4, d, t, n, h, ms)]), late = p.filter(([x]) => x >= 72).map((q) => q[1]), mx = Math.max(...late), mn = Math.min(...late), any = Math.max(...p.map((q) => q[1]));
        $('#g').innerHTML = plot([{ p, c: 'var(--accent)', n: 'Cantidad en sangre' }], { xm: end, ym: Math.max(28, Math.ceil(any * 1.1)), x: 'horas', y: 'concentración', t: 'Concentración en el tiempo', band: [LO, HI] });
        const v = any > HI ? ['bad-txt', 'Rebasa la zona segura. Baja la dosis o espacia las tomas.'] : mx < LO ? ['warn-txt', 'Nunca llega a la zona útil. No haría efecto.'] : mn < LO ? ['warn-txt', 'Entra y sale de la zona útil. Prueba tomas más seguidas y más pequeñas.'] : ['ok-txt', '¡Bien! Se mantiene en la zona verde.'];
        $('#x').innerHTML = `<p class="${v[0]}"><b>${v[1]}</b></p><div class="kv"><b>Al cuarto día</b><span>entre ${mn.toFixed(1)} y ${mx.toFixed(1)}</span><b>Zona útil</b><span>${LO} a ${HI}</span><b>Se estabiliza en</b><span>unas ${5 * h} h (5 vidas medias)</span><b>Al suspenderlo</b><span>queda ~3 % tras ${5 * h} h</span></div>`; };
      el.querySelectorAll('input').forEach((i) => (i.oninput = run)); run();
    } });

  CA.lab('resistencia', { title: 'Cómo surge la resistencia', icon: '🦠', desc: 'Aplica un tratamiento a 200 microbios o insectos y mira quién sobrevive. Compara usar siempre el mismo con rotar.',
    run(el) {
      const N = 200; let pop, gen, hist;
      const reset = () => { pop = Array.from({ length: N }, (_, i) => (i < 4 ? 1 : i < 8 ? 2 : 0)).sort(() => Math.random() - 0.5); gen = 0; hist = [[0, 2, 2]]; };
      el.innerHTML = `<div class="panel"><div class="row"><button class="btn primary" data-a="1">Aplicar producto A</button><button class="btn primary" data-a="2">Aplicar producto B</button><button class="btn" data-a="0">Generación sin producto</button><button class="btn" id="r">Reiniciar</button></div><p id="m" aria-live="polite"></p><div class="cells" id="c" role="img" aria-label="Población"></div><div class="legend" style="margin-top:10px"><span><i style="background:var(--accent-2)"></i>Sensible</span><span><i style="background:var(--red)"></i>Resiste A</span><span><i style="background:var(--amber)"></i>Resiste B</span><span><i style="background:var(--violet)"></i>Resiste ambos</span></div></div><div class="panel" id="g"></div>
        ${CA.H.box('tip', 'Qué probar', '<p>1) Aplica A seis veces seguidas. 2) Reinicia y alterna A y B. 3) Reinicia, aplica A tres veces y luego deja pasar varias generaciones sin producto: la resistencia tiene un costo y puede bajar, aunque no siempre desaparece.</p>')}`;
      const $ = (s) => el.querySelector(s), C = ['var(--accent-2)', 'var(--red)', 'var(--amber)', 'var(--violet)'];
      const pc = (b) => Math.round((100 * pop.filter((x) => x & b).length) / N);
      const draw = (msg) => { $('#c').innerHTML = pop.map((x) => `<i style="background:${C[x]}"></i>`).join(''); $('#m').innerHTML = msg; $('#g').innerHTML = plot([{ p: hist.map((h) => [h[0], h[1]]), c: 'var(--red)', n: 'Resisten A (%)' }, { p: hist.map((h) => [h[0], h[2]]), c: 'var(--amber)', n: 'Resisten B (%)' }], { xm: Math.max(10, gen), ym: 100, x: 'generación', y: '% de la población', t: 'Resistencia por generación' }); };
      const step = (a) => {
        let sv = pop.filter((x) => Math.random() < (a === 0 ? 0.6 : x & a ? 0.9 : 0.08)); if (!sv.length) sv = [pop[0]];
        const w = sv.map((x) => 1 - 0.12 * ((x & 1) + ((x >> 1) & 1))), tot = w.reduce((p, q) => p + q, 0);
        const pick = () => { let r = Math.random() * tot; for (let i = 0; i < sv.length; i++) if ((r -= w[i]) <= 0) return sv[i]; return sv[sv.length - 1]; };
        pop = Array.from({ length: N }, () => { let x = pick(); if (Math.random() < 0.004) x |= 1; if (Math.random() < 0.004) x |= 2; return x; }); gen++; hist.push([gen, pc(1), pc(2)]);
        draw(`Generación ${gen}. ${a ? `Sobrevivieron <b>${sv.length} de ${N}</b> y se reprodujeron.` : 'Sin producto: se reproducen un poco mejor los sensibles.'} Resisten A: <b>${pc(1)} %</b>. Resisten B: <b>${pc(2)} %</b>.${a && pc(a) > 80 ? ' <span class="bad-txt">El producto ya casi no sirve.</span>' : ''}`); };
      el.querySelectorAll('[data-a]').forEach((b) => (b.onclick = () => step(+b.dataset.a))); const init = () => { reset(); draw('200 individuos. Unos pocos ya resisten A o B por azar, <b>antes</b> de usar cualquier producto.'); }; $('#r').onclick = init; init();
    } });
})();
