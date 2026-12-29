/* Visor de moléculas en 3D (bolas y varillas) dibujado en canvas, sin bibliotecas */
(function () {
  'use strict';
  const COL = { H: '#e8e6ee', C: '#6d6a78', O: '#f0524a', N: '#5a86ff', S: '#efc02f', P: '#ff9440', Cl: '#3fc46b' };
  const NAME = { H: 'Hidrógeno', C: 'Carbono', O: 'Oxígeno', N: 'Nitrógeno', S: 'Azufre', P: 'Fósforo', Cl: 'Cloro' };
  const R = { H: 0.27, C: 0.4, N: 0.4, O: 0.39, S: 0.5, P: 0.5, Cl: 0.48 };
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
  let raf = 0;
  CA.stopSpin = () => { cancelAnimationFrame(raf); raf = 0; };
  // Dibuja y anima una molécula en un canvas. Devuelve { set, reset }
  CA.spin = (cv, id, o = {}) => {
    CA.stopSpin();
    const c = cv.getContext('2d'), still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let m, ax = -0.35, ay = 0.5, auto = !!o.auto && !still, drag = null, showH = true, labels = false, zoom = 1;
    const draw = () => {
      const W = cv.width, Hh = cv.height, ca = Math.cos(ay), sa = Math.sin(ay), cb = Math.cos(ax), sb = Math.sin(ax);
      const ext = Math.max(1.6, ...m.a3.map((a) => Math.hypot(a[1], a[2], a[3]))) + 0.6, S = (Math.min(W, Hh) / 2 / ext) * zoom, cam = ext * 4;
      const P = m.a3.map(([el, x, y, z]) => { const x1 = x * ca + z * sa, z1 = -x * sa + z * ca, y1 = y * cb - z1 * sb, z2 = y * sb + z1 * cb, k = cam / (cam - z2); return { el, x: W / 2 + x1 * S * k, y: Hh / 2 - y1 * S * k, z: z2, k }; });
      c.clearRect(0, 0, W, Hh);
      const items = [];
      m.b3.forEach(([a, b, n]) => { if (!showH && (P[a].el === 'H' || P[b].el === 'H')) return; items.push({ z: (P[a].z + P[b].z) / 2 - 0.05, bond: [P[a], P[b], n] }); });
      P.forEach((p) => { if (showH || p.el !== 'H') items.push({ z: p.z, atom: p }); });
      items.sort((a, b) => a.z - b.z).forEach((it) => {
        if (it.bond) {
          const [p, q, n] = it.bond, dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1, w = S * (n > 1 ? 0.085 : 0.13), mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
          for (let i = 0; i < n; i++) { const off = (i - (n - 1) / 2) * S * 0.2, ox = (-dy / L) * off, oy = (dx / L) * off; c.lineWidth = w; c.lineCap = 'round';
            c.strokeStyle = shade(COL[p.el], -0.18); c.beginPath(); c.moveTo(p.x + ox, p.y + oy); c.lineTo(mx + ox, my + oy); c.stroke();
            c.strokeStyle = shade(COL[q.el], -0.18); c.beginPath(); c.moveTo(mx + ox, my + oy); c.lineTo(q.x + ox, q.y + oy); c.stroke(); }
        } else {
          const p = it.atom, r = R[p.el] * S * p.k, g = c.createRadialGradient(p.x - r * 0.35, p.y - r * 0.4, r * 0.1, p.x, p.y, r);
          g.addColorStop(0, shade(COL[p.el], 0.55)); g.addColorStop(0.55, COL[p.el]); g.addColorStop(1, shade(COL[p.el], -0.4));
          c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill();
          if (labels && p.el !== 'C') { c.fillStyle = p.el === 'H' || p.el === 'S' ? '#201828' : '#fff'; c.font = `700 ${Math.max(11, r * 0.95)}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(p.el, p.x, p.y); }
        }
      });
    };
    const loop = () => { if (!cv.isConnected) return CA.stopSpin(); if (auto && !drag) ay += 0.008; draw(); raf = auto ? requestAnimationFrame(loop) : 0; };
    const kick = () => { if (!raf) draw(); };
    if (!o.fixed) {
      cv.onpointerdown = (e) => { drag = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch { /* sin captura */ } };
      cv.onpointermove = (e) => { if (!drag) return; ay += (e.clientX - drag[0]) * 0.011; ax += (e.clientY - drag[1]) * 0.011; drag = [e.clientX, e.clientY]; kick(); };
      cv.onpointerup = cv.onpointercancel = () => { drag = null; };
    }
    const api = { set(k) { m = CA.mols[k]; ax = -0.35; ay = 0.5; if (o.name) o.name.textContent = `${m.n} · ${CA.formula(m.f)} · toca para ver más`; CA.stopSpin(); loop(); }, auto(v) { auto = v; CA.stopSpin(); loop(); }, hs(v) { showH = v; kick(); }, labels(v) { labels = v; kick(); }, zoom(v) { zoom = v; kick(); }, turn(dx, dy) { ay += dx; ax += dy; kick(); }, isAuto: () => auto };
    api.set(id); return api;
  };

  CA.lab('moleculas', { title: 'Moléculas en 3D', icon: '⚛️', desc: 'Gira 35 moléculas con el dedo: del agua a la penicilina. Compara su dibujo plano con su forma real.',
    run(el) {
      const cats = [...new Set(Object.values(CA.mols).map((m) => m.cat))], q = new URLSearchParams(location.hash.split('?')[1] || '').get('m');
      let id = CA.mols[q] ? q : 'agua', cat = CA.mols[id].cat;
      el.innerHTML = `<div class="chips" id="mc" role="group" aria-label="Familia"></div><div class="chips" id="ml" role="group" aria-label="Molécula"></div>
        <div class="split"><div class="panel viewer"><canvas id="mv" width="760" height="620" tabindex="0" aria-label="Molécula en 3D. Arrastra para girar o usa las flechas del teclado."></canvas><div class="legend" id="mg"></div>
          <div class="row" style="margin-top:10px"><button class="btn small" id="ma"></button><button class="btn small" id="mh" aria-pressed="true">Ocultar hidrógenos</button><button class="btn small" id="mt" aria-pressed="false">Mostrar letras</button></div>
          <label class="sl">Tamaño<input type="range" id="mz" min="0.7" max="2.2" step="0.05" value="1"></label></div>
        <div class="panel" id="mi" aria-live="polite"></div></div>`;
      const $ = (s) => el.querySelector(s), v = CA.spin($('#mv'), id, { auto: true });
      let hs = true, lb = false;
      const info = () => { const m = CA.mols[id], count = {}; m.a3.forEach((a) => (count[a[0]] = (count[a[0]] || 0) + 1));
        $('#mi').innerHTML = `<h2 style="margin-top:0">${CA.esc(m.n)}</h2><p>${CA.esc(m.d)}</p><div class="kv"><b>Fórmula</b><span>${CA.formula(m.f)}</span><b>Masa molar</b><span>${m.mw} g/mol</span><b>Átomos</b><span>${m.a3.length}</span></div><h3>Dibujo plano</h3>${CA.mol2d(id)}<p class="small muted">En el dibujo plano no se escriben los carbonos ni sus hidrógenos.</p>`;
        $('#mg').innerHTML = Object.keys(count).map((e) => `<span><i style="background:${COL[e]}"></i>${NAME[e]} × ${count[e]}</span>`).join(''); };
      const list = () => {
        $('#mc').innerHTML = cats.map((c) => `<button class="chip ${c === cat ? 'on' : ''}" data-c="${c}">${c}</button>`).join('');
        $('#ml').innerHTML = Object.entries(CA.mols).filter(([, m]) => m.cat === cat).map(([k, m]) => `<button class="chip ${k === id ? 'on' : ''}" data-m="${k}">${CA.esc(m.n)}</button>`).join('');
        el.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { cat = b.dataset.c; id = Object.keys(CA.mols).find((k) => CA.mols[k].cat === cat); v.set(id); list(); info(); }));
        el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { id = b.dataset.m; v.set(id); list(); info(); }));
      };
      const at = () => ($('#ma').textContent = v.isAuto() ? '⏸ Detener giro' : '▶ Girar sola');
      $('#ma').onclick = () => { v.auto(!v.isAuto()); at(); };
      $('#mh').onclick = (e) => { hs = !hs; v.hs(hs); e.target.textContent = hs ? 'Ocultar hidrógenos' : 'Mostrar hidrógenos'; e.target.setAttribute('aria-pressed', hs); };
      $('#mt').onclick = (e) => { lb = !lb; v.labels(lb); e.target.textContent = lb ? 'Ocultar letras' : 'Mostrar letras'; e.target.setAttribute('aria-pressed', lb); };
      $('#mz').oninput = (e) => v.zoom(+e.target.value);
      $('#mv').onkeydown = (e) => { const k = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, -0.15], ArrowDown: [0, 0.15] }[e.key]; if (k) { e.preventDefault(); e.stopPropagation(); v.turn(...k); } };
      at(); list(); info();
    } });
})();
