/* =====================================================================
 * core.js — Espacio de nombres CA (BioAtlas) y ayudantes para escribir contenido
 * Cada archivo de js/content/ llama a CA.section({...}) con sus lecciones.
 * ===================================================================== */
(function () {
  'use strict';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const CA = (window.CA = {
    sections: [],      // secciones de la enciclopedia
    labs: {},          // laboratorios en el navegador: id -> { title, icon, desc, run(el) }
    glossary: [],      // [término, definición, sección]
    resources: [],     // { cat, items: [[nombre, url, descripción]] }
    incidents: [],     // línea de tiempo de incidentes
    esc,
  });

  CA.section = (s) => {
    s.lessons.forEach((l, i) => { l.sec = s.id; l.n = i + 1; });
    CA.sections.push(s);
  };
  CA.lab = (id, def) => { CA.labs[id] = Object.assign({ id }, def); };

  // ---------- Ayudantes de contenido (H) ----------
  const H = (CA.H = {});
  // Bloque de código con botón de copiar. lang: bash, python, powershell, text, nginx, yaml…
  H.code = (lang, text, title) => `<div class="code"><div class="code-h"><span>${esc(title || lang)}</span><button class="copy" type="button" aria-label="Copiar código">Copiar</button></div><pre><code class="lang-${esc(lang)}">${esc(String(text).replace(/^\n+|\s+$/g, ''))}</code></pre></div>`;
  // Recuadros: info, tip, warn, hito, cruce, ataque, defensa, noticia, reto
  const ICON = { info: 'ℹ️', tip: '💡', warn: '⚠️', hito: '🏁', cruce: '🔀', ataque: '🎯', defensa: '🛡️', noticia: '📰', reto: '🧩', ia: '🤖', peligro: '☠️', casa: '🏠', salud: '🩺', campo: '🌱' };
  H.box = (type, title, html) => `<div class="callout ${type}"><b>${ICON[type] || ''} ${title}</b>${html}</div>`;
  // Tabla: cabeceras y filas (las celdas aceptan HTML)
  H.table = (head, rows, cls) => `<div class="tbl-wrap"><table class="tbl ${cls || ''}"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  // Tabla de comandos: [[comando, qué hace], …]
  H.cmds = (rows) => H.table(['Comando', 'Qué hace'], rows.map(([c, d]) => [`<code>${esc(c)}</code>`, d]), 'cmds');
  // Enlace externo
  H.a = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${text || esc(url)}↗</a>`;
  // Referencia cruzada a otra sección o lección
  H.x = (target, text) => `<a class="xref" href="#/${target.includes('/') ? target : 's/' + target}">${text}</a>`;
  // Lista rápida
  H.ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
  H.ol = (items) => `<ol>${items.map((i) => `<li>${i}</li>`).join('')}</ol>`;
  // Línea de tiempo: [[año, título, texto], …]
  H.tl = (rows) => `<ol class="tl">${rows.map(([y, t, d]) => `<li><span class="tl-y">${y}</span><div><b>${t}</b>${d ? `<p>${d}</p>` : ''}</div></li>`).join('')}</ol>`;
  // Tarjetas de definición: [[título, texto], …]
  H.cards = (rows) => `<div class="mini-cards">${rows.map(([t, d]) => `<div class="mini-card"><b>${t}</b><p>${d}</p></div>`).join('')}</div>`;
  // Diagrama en texto monoespaciado
  H.diagram = (text, title) => `<figure class="diagram"><pre>${esc(String(text).replace(/^\n+|\s+$/g, ''))}</pre>${title ? `<figcaption>${title}</figcaption>` : ''}</figure>`;
  // Botón que abre un laboratorio
  H.lab = (id, text) => `<a class="btn lab-btn" href="#/lab/${id}">🧪 ${text || 'Abrir laboratorio'}</a>`;
  // Figura numerada (la numeración "Figura N.M" la pone app.js al mostrar la lección)
  H.fig = (svg, caption) => `<figure class="fig">${svg}<figcaption>${caption}</figcaption></figure>`;

  // ---------- Datos complementarios ----------
  CA.guide = {};    // lección -> { s: 'en palabras simples', k: ['idea clave', …] }
  CA.meta = {};     // sección -> { obj, pre, analogia, resumen, fuentes, horas }
  CA.figures = {};  // lección -> [ { svg, cap, after } ]
  CA.addFig = (lesson, svg, cap, after) => (CA.figures[lesson] = CA.figures[lesson] || []).push({ svg, cap, after });

  // Capítulo completo: cada lección trae su guía y su pregunta (la respuesta correcta se escribe primero y aquí se mueve de lugar)
  CA.L = (id, lvl, t, s, html, k, q) => ({ id, lvl, t, s, html, k, q });
  CA.chapter = (def, meta, lessons) => {
    CA.meta[def.id] = meta;
    def.lessons = lessons.map((l) => {
      CA.guide[l.id] = { s: l.s, k: l.k };
      const [p, o, e] = l.q, n = o.length, sh = [...l.id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % n;
      return { id: l.id, lvl: l.lvl, t: l.t, html: l.html, q: { p, o: o.map((_, i) => o[(i + sh) % n]), a: (n - sh) % n, e } };
    });
    CA.section(def);
  };

  // ---------- Moléculas en 2D ----------
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = (n) => String(n).replace(/\d/g, (d) => SUB[d]);
  CA.formula = (f) => String(f).replace(/([A-Za-z)])(\d+)/g, (m, a, n) => a + sub(n)).replace(/\+$/, '⁺').replace(/-$/, '⁻');
  CA.mol2d = (id, o = {}) => {
    const m = CA.mols[id], S = o.s || 34, xs = m.a2.map((a) => a[1] * S), ys = m.a2.map((a) => a[2] * S), pad = 34;
    const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, W = Math.max(...xs) - x0 + pad, Hh = Math.max(...ys) - y0 + pad;
    const X = (i) => xs[i] - x0, Y = (i) => ys[i] - y0, nb = m.a2.map(() => []);
    m.b2.forEach(([a, b]) => { nb[a].push(b); nb[b].push(a); });
    const lab = m.a2.map(([el, , , h, q], i) => {
      if (el === 'C' && nb[i].length) return null;
      const hs = h ? 'H' + (h > 1 ? sub(h) : '') : '', c = q > 0 ? '⁺' : q < 0 ? '⁻' : '';
      const right = nb[i].length === 1 && X(nb[i][0]) - X(i) > 8;
      return right && hs ? { t: hs + c + el, end: true, el } : { t: el + hs + c, el };
    });
    if (m.a2.length === 1) { // agua, amoniaco, metano: se dibujan sus hidrógenos
      const [el, , , h] = m.a2[0], ang = { 2: [38, 142], 3: [90, 210, 330], 4: [0, 90, 180, 270] }[h] || [90];
      return `<svg class="mol-svg" viewBox="0 0 120 120" style="max-width:130px" role="img" aria-label="Estructura de ${esc(m.n)}">${ang.map((g) => { const c = Math.cos((g * Math.PI) / 180), t = Math.sin((g * Math.PI) / 180); return `<line class="bond" x1="${60 + 12 * c}" y1="${60 + 12 * t}" x2="${60 + 33 * c}" y2="${60 + 33 * t}"/><text class="at at-H" x="${60 + 44 * c}" y="${65 + 44 * t}" text-anchor="middle">H</text>`; }).join('')}<text class="at at-${el}" x="60" y="65.5" text-anchor="middle">${el}</text></svg>`;
    }
    let out = '';
    m.b2.forEach(([a, b, n]) => {
      let [x1, y1, x2, y2] = [X(a), Y(a), X(b), Y(b)]; const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
      if (lab[a]) { x1 += ux * 11; y1 += uy * 11; } if (lab[b]) { x2 -= ux * 11; y2 -= uy * 11; }
      const line = (k, t = 0) => { out += `<line class="bond" x1="${(x1 + -uy * k + ux * t * 6).toFixed(1)}" y1="${(y1 + ux * k + uy * t * 6).toFixed(1)}" x2="${(x2 - uy * k - ux * t * 6).toFixed(1)}" y2="${(y2 + ux * k - uy * t * 6).toFixed(1)}"/>`; };
      if (n === 1) line(0); else if (n === 3) { line(0); line(4); line(-4); }
      else { // doble: la segunda línea va del lado con más vecinos (dentro del anillo)
        let side = 0; [...nb[a], ...nb[b]].forEach((k) => { if (k !== a && k !== b) side += Math.sign((X(k) - X(a)) * -uy + (Y(k) - Y(a)) * ux); });
        if (!side) { line(2.4); line(-2.4); } else { line(0); line(5 * Math.sign(side), 1); }
      }
    });
    lab.forEach((l, i) => { if (l) out += `<text class="at at-${l.el}" x="${(X(i) + (l.t.length > 1 ? (l.end ? 6 : -6) : 0)).toFixed(1)}" y="${(Y(i) + 5.5).toFixed(1)}" text-anchor="${l.t.length > 1 ? (l.end ? 'end' : 'start') : 'middle'}">${l.t}</text>`; });
    return `<svg class="mol-svg" viewBox="0 0 ${W.toFixed(0)} ${Hh.toFixed(0)}" style="max-width:${Math.round(W * (o.z || 1.25))}px" role="img" aria-label="Estructura de ${esc(m.n)}">${out}</svg>`;
  };
  const molW = (id) => { const xs = CA.mols[id].a2.map((a) => a[1]); return Math.round(Math.min(300, Math.max(125, (Math.max(...xs) - Math.min(...xs)) * 34 + 60))); };
  // Figura con una o varias moléculas: H.mol(['aspirina', 'paracetamol'], 'pie')
  H.mol = (ids, cap) => `<figure class="fig mols"><div class="mol-row">${[].concat(ids).map((id) => `<a class="mol-item" style="flex-basis:${molW(id)}px" href="#/lab/moleculas?m=${id}">${CA.mol2d(id)}<b>${esc(CA.mols[id].n)}</b><small>${CA.formula(CA.mols[id].f)} · ver en 3D</small></a>`).join('')}</div><figcaption>${cap}</figcaption></figure>`;

  // ---------- Mini motor de diagramas SVG (usa variables CSS: respeta tema claro/oscuro) ----------
  let uid = 0;
  const D = (CA.D = {});
  const lines = (t) => String(t).split('\n');
  const tw = (t) => Math.max(...lines(t).map((l) => l.length)) * 7.4 + 22;
  D.txt = (x, y, t, cls = '', anchor = 'middle') => { const L = lines(t), y0 = y - ((L.length - 1) * 16) / 2; return `<text x="${x}" y="${y0}" class="${cls}" text-anchor="${anchor}" dominant-baseline="middle">${L.map((l, i) => `<tspan x="${x}" dy="${i ? 16 : 0}">${esc(l)}</tspan>`).join('')}</text>`; };
  D.box = (x, y, w, h, t, cls = '') => `<g class="bx ${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>${t ? D.txt(x + w / 2, y + h / 2, t) : ''}</g>`;
  D.circ = (cx, cy, r, t, cls = '') => `<g class="bx ${cls}"><circle cx="${cx}" cy="${cy}" r="${r}"/>${t ? D.txt(cx, cy, t) : ''}</g>`;
  D.arrow = (x1, y1, x2, y2, label, cls = '', dy = -9) => `<g class="ar ${cls}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#m${uid})"/>${label ? D.txt((x1 + x2) / 2, (y1 + y2) / 2 + dy, label, 'lbl') : ''}</g>`;
  D.path = (d, cls = '') => `<path d="${d}" class="pth ${cls}" marker-end="url(#m${uid})"/>`;
  // Envoltorio: crea el marcador de flecha único de este SVG
  D.svg = (w, h, title, body) => { uid++; const b = typeof body === 'function' ? body() : body; return `<svg class="fig-svg${w > 470 ? ' wide' : ''}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title><defs><marker id="m${uid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="mk"/></marker></defs>${b}</svg>`; };
  // Importante: el cuerpo se pasa como función para que D.arrow use el marcador de este SVG.
  // Flujo horizontal de cajas: items = [[texto, clase], …]
  D.flow = (title, items, o = {}) => (() => {
    const h = o.h || 64, gap = o.gap || 46, ws = items.map(([t]) => Math.max(o.minw || 96, tw(t)));
    const W = ws.reduce((a, b) => a + b, 0) + gap * (items.length - 1) + 20, H = h + 40 + (o.labels ? 10 : 0);
    return D.svg(W, H, title, () => { let x = 10, out = ''; items.forEach(([t, c], i) => { out += D.box(x, 20, ws[i], h, t, c); if (i < items.length - 1) out += D.arrow(x + ws[i] + 3, 20 + h / 2, x + ws[i] + gap - 3, 20 + h / 2, o.labels && o.labels[i]); x += ws[i] + gap; }); return out; });
  })();
  // Capas apiladas (de arriba hacia abajo): items = [[texto, clase, nota-derecha], …]
  D.stack = (title, items, o = {}) => { const w = o.w || 360, h = o.h || 40, side = items.some((i) => i[2]) ? (o.side || 300) : 0, W = w + side + 20, H = items.length * (h + 8) + 12;
    return D.svg(W, H, title, () => items.map(([t, c, n], i) => D.box(10, 8 + i * (h + 8), w, h, t, c) + (n ? D.txt(w + 24, 8 + i * (h + 8) + h / 2, n, 'muted', 'start') : '')).join('')); };
  // Diagrama de secuencia: actores en columnas y mensajes en orden
  D.seq = (title, actors, msgs, o = {}) => { const cw = o.cw || 200, W = actors.length * cw, H = 70 + msgs.length * (o.step || 42) + 20;
    return D.svg(W, H, title, () => { let out = ''; actors.forEach((a, i) => { const x = cw / 2 + i * cw; out += D.box(x - 80, 8, 160, 40, a, 'c') + `<line x1="${x}" y1="48" x2="${x}" y2="${H - 8}" class="life"/>`; });
      msgs.forEach(([f, t, l, c], i) => { const y = 78 + i * (o.step || 42), x1 = cw / 2 + f * cw, x2 = cw / 2 + t * cw; if (f === t) { const w = Math.min(cw - 10, tw(l)); out += D.box(x1 - w / 2, y - 15, w, 30, l, (c || '') + ' note'); return; } out += D.arrow(x1 + (x2 > x1 ? 4 : -4), y, x2 + (x2 > x1 ? -6 : 6), y, l, c, -10); }); return out; }); };
  // Ciclo: cajas alrededor de un círculo con flechas entre ellas
  D.cycle = (title, items, o = {}) => { const R = o.r || 150, W = 2 * R + 220, H = 2 * R + 90, cx = W / 2, cy = H / 2, n = items.length;
    return D.svg(W, H, title, () => { let out = o.center ? D.txt(cx, cy, o.center, 'big') : ''; const P = items.map((_, i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
      P.forEach(([x, y], i) => { const [x2, y2] = P[(i + 1) % n], dx = x2 - x, dy = y2 - y, L = Math.hypot(dx, dy), k = Math.min(0.32, 62 / L); out += D.arrow(x + dx * k, y + dy * k, x2 - dx * k, y2 - dy * k, '', 'soft'); });
      P.forEach(([x, y], i) => { const [t, c] = items[i], w = Math.max(110, tw(t)); out += D.box(x - w / 2, y - 24, w, 48, t, c); }); return out; }); };
  // Anillos concéntricos (defensa en profundidad, capas de la web…)
  D.rings = (title, items) => { const n = items.length, R = 40 + n * 34, W = 2 * R + 20, H = 2 * R + 20;
    return D.svg(W, H, title, () => items.map(([t, c], i) => { const r = R - i * 34; return `<g class="bx ${c || ''}"><circle cx="${W / 2}" cy="${H / 2}" r="${r}"/></g>` + D.txt(W / 2, H / 2 - r + (i === n - 1 ? r : 17), t, 'small'); }).join('')); };
})();
