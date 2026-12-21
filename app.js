{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const money = n => '$' + n.toLocaleString('es-MX');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = { pink: '#ff9db5', rose: '#f0708f', blush: '#ffdbe4', blue: '#2436e0', deep: '#1a27ad', sky: '#cfdcff', yellow: '#ffd02e', amber: '#eeb000', ink: '#14175a', red: '#f0353f', wine: '#c41f2d', green: '#12a86b' };

/* ---------- Ilustraciones: cada útil apunta hacia arriba en 60 x 260 ---------- */
const shade = (x, y, w, h, o = .16) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#14175a" opacity="${o}"/>`;
const shine = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="#fff" opacity=".55"/>`;
const pens = {
  boli: `<path d="M28 6h4l2 14h-8z" fill="#c9cede"/><circle cx="30" cy="5" r="2.5" fill="${C.blue}"/><path d="M24 20h12l7 32H17z" fill="#e9ecf7"/><path d="M30 20h6l7 32H30z" fill="#c9cede"/><rect x="17" y="52" width="26" height="208" fill="#7f8cf7"/><rect x="26" y="52" width="8" height="208" fill="${C.blue}"/>${shade(36, 52, 7, 208)}${shine(20, 60, 3, 190)}`,
  lapiz: `<path d="M30 4 15 56h30z" fill="#ffdfae"/><path d="M30 4 38 56h7z" fill="#e8b878"/><path d="M30 4l-5 17h10z" fill="#33375e"/><path d="M15 56q4-9 8 0 7-11 14 0 4-9 8 0v204H15z" fill="${C.yellow}"/><path d="M37 56q4-9 8 0v204h-8z" fill="${C.amber}"/>${shine(18, 66, 3, 180)}<path d="M23 58v202M37 58v202" stroke="${C.amber}" stroke-width="1.5"/>`,
  plumon: `<path d="M24 14q6-12 12 0v18H24z" fill="${C.red}"/><path d="M19 30h22l5 30H14z" fill="#fff"/><path d="M33 30h8l5 30H35z" fill="#cdd3ea"/><rect x="9" y="60" width="42" height="200" rx="5" fill="${C.red}"/><path d="M39 60h7a5 5 0 0 1 5 5v195H39z" fill="${C.wine}"/><rect x="9" y="104" width="42" height="70" fill="#fff"/>${shade(39, 104, 12, 70, .1)}<path d="M17 140q5-22 10 0t10 0 7-6" fill="none" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>${shine(14, 180, 4, 70)}`,
  marca: `<path d="M20 22 40 8v28H20z" fill="#e7f500"/><path d="M15 34h30l6 26H9z" fill="#33375e"/><rect x="5" y="60" width="50" height="200" rx="7" fill="#eaff00"/><path d="M41 60h7a7 7 0 0 1 7 7v193H41z" fill="#c5dc00"/><rect x="5" y="112" width="50" height="50" fill="#33375e"/><path d="M14 137h32" stroke="#eaff00" stroke-width="10"/>${shine(11, 172, 5, 80)}`,
  crayon: `<path d="M25 8q5-4 10 0l8 38H17z" fill="${C.green}"/><path d="M32 6q2 0 3 2l8 38h-9z" fill="#0b8152"/><rect x="11" y="46" width="38" height="214" fill="${C.green}"/><rect x="11" y="66" width="38" height="194" fill="#8fe3bf"/><path d="M11 82q5-9 9.500 0t9.500 0 9.500 0 9.500 0M11 94q5-9 9.500 0t9.500 0 9.500 0 9.500 0" fill="none" stroke="#0b8152" stroke-width="3"/><ellipse cx="30" cy="142" rx="13" ry="30" fill="#0b8152"/>${shade(39, 46, 10, 214)}`,
  goma: `<rect x="3" y="26" width="54" height="234" rx="10" fill="${C.blue}"/><path d="M13 20h34a12 12 0 0 1 12 12v66L1 122V32a12 12 0 0 1 12-12z" fill="#ffc3d1"/><path d="M47 20a12 12 0 0 1 12 12v66l-13 5V20z" fill="${C.rose}" opacity=".6"/>${shade(46, 104, 11, 156)}${shine(9, 36, 5, 66)}`
};
const eraser = `<svg viewBox="0 0 150 90"><g transform="rotate(-12 75 45)"><rect x="8" y="20" width="134" height="54" rx="12" fill="${C.deep}"/><rect x="8" y="16" width="134" height="48" rx="12" fill="${C.blue}"/><path d="M20 16h52L58 64H20A12 12 0 0 1 8 52V28a12 12 0 0 1 12-12z" fill="#ffc3d1"/><path d="M18 22h46" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/><text x="101" y="49" text-anchor="middle" font-family="Bagel Fat One,sans-serif" font-size="21" fill="#fff">Borrón</text></g></svg>`;

/* ---------- Hoja de prueba ---------- */
const tools = [
  { id: 'boli', name: 'Pluma', color: C.blue, w: 3 },
  { id: 'lapiz', name: 'Lápiz', color: '#5b5e78', w: 2 },
  { id: 'plumon', name: 'Plumón', color: C.red, w: 11 },
  { id: 'marca', name: 'Marcatextos', color: '#f1ff4d', w: 30 },
  { id: 'crayon', name: 'Crayón', color: C.green, w: 13 },
  { id: 'goma', name: 'Goma', color: '#000', w: 46 }
];
const byId = Object.fromEntries(tools.map(t => [t.id, t]));
const pad = $('#pad'), ink = $('#ink'), marker = $('#marker');
const ic = ink.getContext('2d'), mc = marker.getContext('2d');
let W = 0, H = 0, tool = 'boli', strokes = [], touched = false, busy = false, anim = 0;

$('#tray').innerHTML = tools.map(t => `<button type="button" class="tool" data-t="${t.id}" aria-pressed="${t.id === tool}"><svg viewBox="0 0 60 260" aria-hidden="true">${pens[t.id]}</svg><span>${t.name}</span></button>`).join('');
$('#tray').onclick = e => {
  const b = e.target.closest('.tool'); if (!b) return;
  tool = b.dataset.t;
  document.querySelectorAll('.tool').forEach(x => x.setAttribute('aria-pressed', x === b));
};

const seg = (ctx, a, b, color, w) => {
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0] + .01, b[1]); ctx.stroke();
};
function mark(id, a, b) {
  const t = byId[id];
  if (id === 'goma') {
    for (const c of [ic, mc]) { c.globalCompositeOperation = 'destination-out'; seg(c, a, b, '#000', t.w); c.globalCompositeOperation = 'source-over'; }
  } else if (id === 'crayon') {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(6, d * 5);
    ic.fillStyle = t.color;
    for (let i = 0; i < n; i++) {
      const k = Math.random(), r = Math.sqrt(Math.random()) * t.w / 2, q = Math.random() * 6.283;
      ic.fillRect(a[0] + (b[0] - a[0]) * k + Math.cos(q) * r, a[1] + (b[1] - a[1]) * k + Math.sin(q) * r, 1.8, 1.8);
    }
  } else seg(id === 'marca' ? mc : ic, a, b, t.color, t.w);
}
const px = p => [p[0] * W, p[1] * H];
const paint = s => s.p.forEach((p, i) => mark(s.id, px(s.p[Math.max(0, i - 1)]), px(p)));
const clear = () => { ic.clearRect(0, 0, W, H); mc.clearRect(0, 0, W, H); };

/* Rayones de muestra, como los que deja la gente en el mostrador */
function samples() {
  const out = [], add = (id, n, f) => out.push({ id, p: Array.from({ length: n + 1 }, (_, i) => { const [x, y] = f(i / n); return [x / W, y / H]; }) });
  const r = $('h1').getBoundingClientRect(), o = pad.getBoundingClientRect(), big = W > 760;
  const top = r.top - o.top, fs = parseFloat(getComputedStyle($('h1')).fontSize), left = r.left - o.left;
  add('marca', 30, t => [left + t * fs * 3.1, top + fs * .62 + Math.sin(t * 9) * 3]);
  const u = big ? Math.min(W / 1200, H / 520) : W / 560;
  const X = big ? W * .7 : W * .1, Y = big ? H * .2 : H * .69;
  const at = (x, y) => [X + x * u, Y + y * u];
  add('boli', 170, t => at(t * 270 + 24 * Math.cos(t * 50), 24 * Math.sin(t * 50) + t * 8));
  if (big) {
    add('plumon', 60, t => at(20 + t * 220, 100 + (Math.abs((t * 6) % 2 - 1) - .5) * 52));
    add('crayon', 110, t => at(75 + t * 58 * Math.cos(t * 26), 225 + t * 58 * Math.sin(t * 26)));
    const star = (cx, cy, R) => t => { const k = Math.min(4.999, t * 5), i = Math.floor(k), f = k - i, v = j => { const q = -Math.PI / 2 + j * 4 * Math.PI / 5; return [cx + R * Math.cos(q), cy + R * Math.sin(q)]; }; const a = v(i), b = v(i + 1); return at(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); };
    add('lapiz', 60, star(215, 220, 50));
  } else {
    add('crayon', 80, t => at(385 + t * 42 * Math.cos(t * 24), t * 42 * Math.sin(t * 24)));
  }
  return out;
}
function seed(animated) {
  cancelAnimationFrame(anim); clear(); strokes = samples();
  if (!animated || calm) return strokes.forEach(paint);
  const list = strokes; let s = 0, i = 0, then = performance.now();
  const step = now => {
    if (touched) return;
    const n = Math.max(1, Math.round((now - then) / 4)); then = now;
    for (let k = 0; k < n && s < list.length; k++) {
      const p = list[s].p; mark(list[s].id, px(p[Math.max(0, i - 1)]), px(p[i]));
      if (++i >= p.length) { s++; i = 0; }
    }
    if (s < list.length) anim = requestAnimationFrame(step);
  };
  anim = requestAnimationFrame(step);
}
/* Si alguien raya antes de que termine la muestra, se completa de golpe */
function takeOver() { if (touched) return; touched = true; cancelAnimationFrame(anim); clear(); strokes.forEach(paint); }

let first = true;
function fit() {
  const w = pad.clientWidth, h = pad.clientHeight; if (w === W && h === H) return;
  W = w; H = h; const d = Math.min(2, devicePixelRatio || 1);
  for (const c of [ink, marker]) { c.width = W * d; c.height = H * d; c.getContext('2d').setTransform(d, 0, 0, d, 0, 0); }
  if (touched) strokes.forEach(paint); else { seed(first); first = false; }
}
const ready = document.fonts ? Promise.race([document.fonts.load('40px "Bagel Fat One"'), new Promise(r => setTimeout(r, 1500))]).catch(() => {}) : Promise.resolve();
ready.then(() => { fit(); const padSize = new ResizeObserver(fit); padSize.observe(pad); });

let cur = null;
const pos = e => { const r = ink.getBoundingClientRect(); return [(e.clientX - r.left) / W, (e.clientY - r.top) / H]; };
ink.addEventListener('pointerdown', e => {
  if (busy || e.button || cur) return;
  takeOver(); ink.setPointerCapture(e.pointerId);
  const p = pos(e); cur = { id: tool, p: [p], pid: e.pointerId }; strokes.push(cur); mark(tool, px(p), px(p));
});
ink.addEventListener('pointermove', e => {
  if (!cur || e.pointerId !== cur.pid) return;
  const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
  for (const v of evs.length ? evs : [e]) { const p = pos(v); mark(cur.id, px(cur.p.at(-1)), px(p)); cur.p.push(p); }
});
for (const n of ['pointerup', 'pointercancel']) ink.addEventListener(n, () => { cur = null; });

$('#sweeper').innerHTML = eraser;
$('#wipe').onclick = () => {
  if (busy) return; takeOver(); strokes = []; cur = null;
  if (calm) return clear();
  busy = true; const sw = $('#sweeper'), t0 = performance.now(), rows = 5, dur = 1300; let last = null;
  sw.style.visibility = 'visible';
  const go = now => {
    const t = Math.min(1, (now - t0) / dur), k = t * rows, i = Math.min(rows - 1, Math.floor(k)), f = k - i;
    const p = [(i % 2 ? 1 - f : f) * W, H * (i + .5) / rows];
    for (const c of [ic, mc]) { c.globalCompositeOperation = 'destination-out'; seg(c, last || p, p, '#000', H / rows + 14); c.globalCompositeOperation = 'source-over'; }
    last = p; sw.style.transform = `translate(${p[0]}px,${p[1]}px)`;
    if (t < 1) requestAnimationFrame(go); else { clear(); sw.style.visibility = 'hidden'; busy = false; }
  };
  requestAnimationFrame(go);
};
$('#save').onclick = () => {
  const c = document.createElement('canvas'); c.width = ink.width; c.height = ink.height;
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(marker, 0, 0);
  x.globalCompositeOperation = 'multiply'; x.drawImage(ink, 0, 0);
  const a = document.createElement('a'); a.download = 'mi-garabato.png'; a.href = c.toDataURL('image/png'); a.click();
};

/* ---------- Productos ---------- */
const lay = (id, x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-30 -130)">${pens[id]}</g>`;
const art = (inner, w = 240, h = 220) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${inner}</svg>`;
const washi = (x, y, c, d, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 52h118l-8 8 8 8-8 8H0z" fill="${c}"/><path d="M12 64h88" stroke="${d}" stroke-width="5" stroke-dasharray="3 11" stroke-linecap="round"/><circle r="58" cy="18" fill="${d}"/><circle r="58" cy="10" fill="${c}"/><circle r="36" cy="10" fill="#fff"/><circle r="30" cy="10" fill="#d9b48a"/><circle r="26" cy="14" fill="${C.sky}"/></g>`;
const clip = (x, y, r, c) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M-14-34v58a14 14 0 0 0 28 0v-72a21 21 0 0 0-42 0v76" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
const goods = [
  { id: 'libreta', cat: 'Papel', name: 'Libreta Renglón Chueco', d: 'Rayas que no van derechas, para ideas que tampoco.', price: 149, c: C.pink, wide: 1,
    a: art(`<g transform="rotate(-7 230 130)"><rect x="118" y="26" width="236" height="200" rx="8" fill="${C.deep}"/><rect x="112" y="20" width="230" height="196" fill="#fff"/><path d="M112 20h115v196H112z" fill="#eef2ff"/><path d="${[0, 1, 2, 3, 4, 5, 6].map(i => `M122 ${48 + i * 24}q24-14 48 0t48 0M238 ${48 + i * 24}q24 14 48 0t48 0`).join('')}" fill="none" stroke="#8ea2ff" stroke-width="2.500"/><path d="M227 20v196" stroke="${C.blue}" stroke-width="3"/><path d="M250 92q14-30 28 0t28 0" fill="none" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/></g>${lay('boli', 372, 130, 24, .8)}`, 460, 240) },
  { id: 'boli', cat: 'Escribir', name: 'Pluma Tinta Terca', d: 'Punto medio que arranca a la primera.', price: 28, c: C.sky, a: art(lay('boli', 90, 122, 32, .85) + lay('boli', 150, 122, 32, .85)) },
  { id: 'goma', cat: 'Escribir', name: 'Goma Borrón', d: 'La que nos dio nombre. No mancha.', price: 22, c: C.yellow, a: art(`<g transform="translate(25 48) scale(1.270)">${eraser}</g><path d="M40 196q12-10 24 0M92 204q10-8 18 0M150 194q12-9 22 0" stroke="${C.rose}" stroke-width="6" fill="none" stroke-linecap="round"/>`).replace(/<svg viewBox="0 0 150 90">/, '<svg viewBox="0 0 150 90" width="150" height="90">') },
  { id: 'lapiz', cat: 'Escribir', name: 'Lápiz Dos y Medio', d: 'Ni muy duro ni muy suave.', price: 14, c: C.blue, t: '#fff', a: art(lay('lapiz', 64, 130, 14, .82) + lay('lapiz', 120, 122, 14, .82) + lay('lapiz', 176, 130, 14, .82)) },
  { id: 'notas', cat: 'Papel', name: 'Notas Pégalo Ahí', d: '200 hojas que sí se quedan pegadas.', price: 58, c: C.blush, a: art(`<g transform="rotate(-8 120 110)"><path d="M54 46h140v134H54z" fill="${C.amber}"/><path d="M48 36h140v104q-8 24-34 30H48z" fill="${C.yellow}"/><path d="M188 140q-8 24-34 30 8-14 4-26 16 4 30-4z" fill="#fff0ae"/><path d="M70 78q14-20 28 0t28 0 28 0M70 112h62" stroke="${C.blue}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`) },
  { id: 'crayones', cat: 'Arte', name: 'Crayones Fuera de la Línea', d: 'Caja con 12. Cera suave y colores tercos.', price: 89, c: C.yellow, wide: 1,
    a: art([[C.red, C.wine], [C.pink, C.rose], [C.green, '#0b8152'], [C.sky, '#8ea2ff'], ['#ff8a2b', '#d9660c'], [C.blue, C.deep]].map(([c, d], i) => `<g transform="translate(${112 + i * 41} ${28 - (i % 2) * 14})"><path d="M10 0q6-5 12 0l8 34H2z" fill="${c}"/><rect y="34" width="32" height="150" fill="${c}"/><path d="M18-2q3 0 4 2l8 34h2v150H21V34z" fill="${d}"/></g>`).join('') + `<path d="M92 120h276v120H92z" fill="${C.ink}"/><path d="M92 120q34 34 69 0t69 0 69 0 69 0v26H92z" fill="${C.blue}"/><path d="M344 128l24-8v120h-24z" fill="#0c0e3d"/><text x="218" y="205" font-family="Bagel Fat One,sans-serif" font-size="38" fill="#fff" text-anchor="middle">12 colores</text>`, 460, 240) },
  { id: 'marca', cat: 'Escribir', name: 'Marcatextos Subráyame', d: 'Seca rápido y no traspasa la hoja.', price: 36, c: C.pink, a: art(`<path d="M20 178q90-14 200 0" stroke="#eaff00" stroke-width="30" fill="none"/>` + lay('marca', 134, 102, 38, .78)) },
  { id: 'washi', cat: 'Organizar', name: 'Cintas de Papel', d: 'Dos rollos de 10 m. Se quitan sin romper.', price: 64, c: C.sky, a: art(washi(78, 62, C.pink, C.rose, .95) + washi(132, 128, C.yellow, C.amber, .88)) },
  { id: 'clips', cat: 'Organizar', name: 'Clips Panzones', d: '30 piezas. Agarran hasta 40 hojas.', price: 39, c: '#fff1b8', a: art(clip(66, 104, -20, C.blue) + clip(126, 96, 12, C.rose) + clip(184, 122, 38, C.green)) },
  { id: 'tijeras', cat: 'Arte', name: 'Tijeras Zigzag', d: 'Corte derecho o en picos, según la mano.', price: 118, c: C.blush, a: art(`<g transform="rotate(20 120 110)"><path d="M112 116 138 6q14 14 8 34l-20 80z" fill="#c9cede"/><path d="M128 116 102 6q-14 14-8 34l20 80z" fill="#eef0f8"/><path d="M118 112q-10 24-26 30M122 112q10 24 26 30" stroke="${C.blue}" stroke-width="15" stroke-linecap="round"/><ellipse cx="80" cy="168" rx="25" ry="31" transform="rotate(24 80 168)" fill="none" stroke="${C.blue}" stroke-width="15"/><ellipse cx="160" cy="168" rx="25" ry="31" transform="rotate(-24 160 168)" fill="none" stroke="${C.deep}" stroke-width="15"/><circle cx="120" cy="106" r="7" fill="${C.yellow}"/></g>`) }
];
const cats = ['Todo', 'Escribir', 'Papel', 'Arte', 'Organizar'];
let cat = 'Todo';
$('#filters').innerHTML = cats.map(c => `<button type="button" aria-pressed="${c === cat}">${c}</button>`).join('');
const drawGoods = () => {
  $('#grid').innerHTML = goods.filter(g => cat === 'Todo' || g.cat === cat).map(g => `<article class="item${g.wide ? ' wide' : ''}" style="--c:${g.c};${g.t ? `--t:${g.t}` : ''}"><div class="art">${g.a}</div><div class="info"><div><h3>${g.name}</h3><p>${g.d}</p><b>${money(g.price)}</b></div><button type="button" class="add" data-id="${g.id}" aria-label="Agregar ${g.name} a la bolsa">+</button></div></article>`).join('');
};
drawGoods();
$('#filters').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; cat = b.textContent;
  $('#filters').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); drawGoods();
};
$('#grid').onclick = e => {
  const b = e.target.closest('.add'); if (!b) return; const g = goods.find(x => x.id === b.dataset.id);
  addItem({ key: g.id, name: g.name, note: '', price: g.price });
};

/* ---------- Arma tu libreta ---------- */
const covers = { Rosa: [C.pink, C.blue], Amarillo: [C.yellow, C.red], Rojo: [C.red, C.blush], Cielo: [C.sky, C.blue], Tinta: [C.ink, C.pink], Verde: [C.green, C.yellow] };
const nb = { color: 'Rosa', pattern: 'Garabato', rule: 'Raya', bind: 'Espiral', owner: '' };
const patterns = {
  Liso: () => '',
  Garabato: c => [0, 1, 2, 3, 4].map(i => `<path d="M${Array.from({ length: 121 }, (_, j) => { const t = j / 120, q = t * 38 + i, r = 30 + 8 * Math.sin(i * 2 + t * 9); return `${(70 + t * 330 + r * Math.cos(q)).toFixed(1)} ${(76 + i * 98 + r * Math.sin(q) + 9 * Math.sin(t * 7 + i)).toFixed(1)}`; }).join('L')}" fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round"/>`).join(''),
  Puntos: c => Array.from({ length: 80 }, (_, i) => `<circle cx="${82 + (i % 8) * 46 + (Math.floor(i / 8) % 2) * 23}" cy="${50 + Math.floor(i / 8) * 50}" r="13" fill="${c}"/>`).join(''),
  Cuadros: c => Array.from({ length: 5 }, (_, i) => `<path d="M${88 + i * 72} 0v560M60 ${64 + i * 100}h360" stroke="${c}" stroke-width="28" opacity=".6"/>`).join(''),
  Confeti: c => Array.from({ length: 60 }, (_, i) => `<rect x="${70 + (i * 97) % 320}" y="${36 + (i * 61) % 470}" width="28" height="9" rx="4" transform="rotate(${(i * 47) % 180} ${84 + (i * 97) % 320} ${40 + (i * 61) % 470})" fill="${i % 3 ? c : '#fff'}"/>`).join('')
};
const rules = {
  Raya: Array.from({ length: 15 }, (_, i) => `<path d="M150 ${70 + i * 28}h300" stroke="#9db0ff" stroke-width="2"/>`).join('') ,
  Cuadro: Array.from({ length: 19 }, (_, i) => `<path d="M150 ${50 + i * 24}h300M${156 + i * 24} 30v470" stroke="#b9caff" stroke-width="1.5"/>`).join(''),
  Punto: Array.from({ length: 228 }, (_, i) => `<circle cx="${160 + (i % 12) * 26}" cy="${56 + Math.floor(i / 12) * 24}" r="2.200" fill="#7f8cf7"/>`).join(''),
  Blanca: ''
};
const radios = (box, key, list, f) => { $(box).innerHTML = list.map(v => `<label><input type="radio" name="${key}" value="${v}"${nb[key] === v ? ' checked' : ''}${key === 'color' ? ` aria-label="${v}"` : ''}>${f(v)}</label>`).join(''); };
radios('#optColor', 'color', Object.keys(covers), v => `<span class="sw" style="--s:${covers[v][0]}" title="${v}"></span>`);
radios('#optPattern', 'pattern', Object.keys(patterns), v => `<span>${v}</span>`);
radios('#optRule', 'rule', Object.keys(rules), v => `<span>${v}</span>`);
radios('#optBind', 'bind', ['Espiral', 'Cosida'], v => `<span>${v}${v === 'Cosida' ? ' (+$40)' : ''}</span>`);
const nbPrice = () => 129 + (nb.bind === 'Cosida' ? 40 : 0) + (nb.owner ? 25 : 0);
function drawBook() {
  const [bg, fg] = covers[nb.color];
  const bind = nb.bind === 'Espiral'
    ? Array.from({ length: 15 }, (_, i) => `<circle cx="78" cy="${56 + i * 30}" r="6" fill="${C.ink}"/><path d="M78 ${56 + i * 30}c-10-20-42-16-42 0s26 14 34 6" fill="none" stroke="#e9ecf7" stroke-width="5.500" stroke-linecap="round"/>`).join('')
    : `<path d="M66 30h44v480H66a10 10 0 0 1-10-10V40a10 10 0 0 1 10-10z" fill="${C.ink}"/><path d="M98 46v450" stroke="#fff" stroke-width="4" stroke-dasharray="18 12" stroke-linecap="round"/>`;
  const label = nb.owner ? `<g transform="rotate(-3 240 180)"><rect x="142" y="132" width="200" height="100" rx="10" fill="#fff"/><path d="M162 206h160" stroke="#b9caff" stroke-width="3"/><text x="242" y="197" text-anchor="middle" font-family="Gochi Hand,cursive" font-size="${nb.owner.length > 9 ? 30 : 42}" fill="${C.blue}">${esc(nb.owner)}</text></g>` : '';
  $('#preview').innerHTML = `<svg viewBox="20 10 535 545" role="img" aria-label="Libreta ${nb.color}, estampado ${nb.pattern}, hoja ${nb.rule}, encuadernado ${nb.bind}"><defs><clipPath id="cv"><rect x="56" y="30" width="330" height="480" rx="12"/></clipPath><clipPath id="sh"><rect x="140" y="30" width="310" height="470"/></clipPath></defs>
  <g transform="rotate(9 290 500)"><rect x="140" y="36" width="318" height="470" fill="${C.deep}"/><rect x="140" y="30" width="310" height="470" fill="#fff"/><g clip-path="url(#sh)">${rules[nb.rule]}</g></g>
  <rect x="66" y="44" width="334" height="480" rx="12" fill="${C.deep}"/><rect x="62" y="36" width="332" height="480" rx="10" fill="#e4e9fb"/>
  <rect x="56" y="30" width="330" height="480" rx="12" fill="${bg}"/><g clip-path="url(#cv)">${patterns[nb.pattern](fg)}<rect x="372" y="30" width="14" height="480" fill="${C.ink}" opacity=".14"/></g>${label}${bind}</svg>`;
  $('#makerPrice').textContent = money(nbPrice());
}
drawBook();
$('#maker').addEventListener('input', e => { nb[e.target.name] = e.target.name === 'owner' ? e.target.value.trim() : e.target.value; drawBook(); });
$('#maker').addEventListener('submit', e => {
  e.preventDefault();
  const note = [nb.color, nb.pattern, 'hoja ' + nb.rule.toLowerCase(), nb.bind.toLowerCase(), nb.owner && `«${nb.owner}»`].filter(Boolean).join(', ');
  addItem({ key: 'nb:' + note, name: 'Tu libreta', note, price: nbPrice() });
});

/* ---------- Servicios ---------- */
const jobs = [
  ['Imprimir y copiar', 'Blanco y negro o color, desde USB o correo. Listo mientras esperas.', 2, 'por hoja'],
  ['Engargolar la tesis', 'Arillo metálico o de plástico, con pastas a tu gusto.', 45, 'por tomo'],
  ['Surtir la lista de útiles', 'Nos pasas la lista de la escuela y la armamos completa en 24 horas.', 60, 'por lista'],
  ['Grabar una pluma', 'Hasta 20 letras con láser. Perfecto para regalar.', 80, 'por pieza'],
  ['Envolver el regalo', 'Papel, moño y tarjeta escrita a mano.', 35, 'por regalo'],
  ['Aprender lettering', 'Taller los sábados a las 11:00, con materiales incluidos.', 320, 'por persona']
];
$('#todo').innerHTML = jobs.map(([n, d, p, u], i) => `<li><label for="job${i}"><input type="checkbox" id="job${i}"><strong>${n}</strong><span>${d}</span><b>${money(p)} ${u}</b></label></li>`).join('');
const sum = () => {
  const on = jobs.filter((_, i) => $('#job' + i).checked);
  $('#sum').innerHTML = on.length ? `${on.length === 1 ? 'Un pendiente' : on.length + ' pendientes'} menos, desde <b>${money(on.reduce((a, j) => a + j[2], 0))}</b>. Pídelo en cualquiera de las <a href="#tiendas">tiendas</a>.` : 'Nada palomeado todavía.';
};
$('#todo').onchange = sum; sum();

/* ---------- Tiendas ---------- */
const door = (x, c) => `<rect x="${x}" y="150" width="66" height="130" fill="${c}"/><rect x="${x + 10}" y="162" width="46" height="68" fill="#e8eeff"/><path d="M${x + 10} 230 ${x + 42} 162h14v20l-22 48z" fill="#fff"/><circle cx="${x + 56}" cy="244" r="4" fill="${C.yellow}"/>`;
const awn = (x, y, w, n, a, b) => Array.from({ length: n }, (_, i) => { const s = w / n; return `<path d="M${x + i * s} ${y}h${s}v30a${s / 2} ${s / 2} 0 0 1-${s} 0z" fill="${i % 2 ? b : a}"/>`; }).join('');
const sign = (y, c) => `<text x="180" y="${y}" text-anchor="middle" font-family="Bagel Fat One,sans-serif" font-size="40" fill="${c}">Borrón</text>`;
const mini = (id, x, y, s = .4, r = 0) => lay(id, x, y, r, s);
const shops = [
  { city: 'Ciudad de México', addr: 'Calle Sacapuntas 24, Roma Norte', h: [[11, 17], [9, 20]], txt: 'Lunes a sábado de 9:00 a 20:00, domingo de 11:00 a 17:00',
    a: `<path d="M20 60q160-70 320 0v220H20z" fill="${C.pink}"/><path d="M300 44q24 8 40 16v220h-40z" fill="${C.rose}"/>${sign(88, C.ink)}<rect x="44" y="150" width="180" height="100" fill="${C.ink}"/><rect x="52" y="158" width="164" height="84" fill="#e8eeff"/><g>${mini('lapiz', 78, 204, .28)}${mini('plumon', 106, 204, .28)}${mini('crayon', 136, 204, .28)}${mini('boli', 164, 204, .28)}${mini('marca', 192, 204, .28)}</g><rect x="52" y="236" width="164" height="8" fill="${C.amber}"/>${door(246, C.blue)}${awn(34, 112, 292, 10, C.blue, '#fff')}` },
  { city: 'Guadalajara', addr: 'Av. del Renglón 310, Americana', h: [null, [10, 20]], txt: 'Lunes a sábado de 10:00 a 20:00, domingo cerrado',
    a: `<path d="M20 280V84L60 30h240l40 54v196z" fill="${C.blue}"/><path d="M300 30l40 54v196h-40z" fill="${C.deep}"/>${sign(86, '#fff')}<circle cx="224" cy="200" r="58" fill="${C.pink}"/><circle cx="224" cy="200" r="48" fill="#e8eeff"/><path d="M190 234 236 154q14 4 22 14l-44 78q-14-2-24-12z" fill="#fff"/>${mini('goma', 208, 214, .26, 12)}${mini('lapiz', 244, 208, .3, -10)}${door(56, C.red)}${awn(40, 112, 280, 7, C.pink, C.yellow)}` },
  { city: 'Oaxaca', addr: 'Andador del Garabato 7, Centro', h: [[10, 15], [10, 19]], txt: 'Lunes a sábado de 10:00 a 19:00, domingo de 10:00 a 15:00',
    a: `<rect x="20" y="36" width="320" height="244" fill="${C.green}"/><rect x="300" y="36" width="40" height="244" fill="#0b8152"/><rect x="10" y="26" width="340" height="16" fill="#fff"/>${sign(88, '#fff')}<path d="M44 260v-70a42 42 0 0 1 84 0v70zM232 260v-70a42 42 0 0 1 84 0v70z" fill="#fff"/><path d="M52 252v-62a34 34 0 0 1 68 0v62zM240 252v-62a34 34 0 0 1 68 0v62z" fill="#dfe8ff"/>${mini('plumon', 72, 212, .3)}${mini('boli', 100, 212, .3)}${mini('crayon', 260, 212, .3)}${mini('marca', 290, 212, .3)}${door(147, C.rose)}${Array.from({ length: 11 }, (_, i) => `<path d="M${22 + i * 29} 106h26v20l-13-8-13 8z" fill="${[C.pink, C.yellow, '#fff', C.sky][i % 4]}"/>`).join('')}<path d="M20 106h320" stroke="${C.ink}" stroke-width="2"/>` }
];
/* Las tres ciudades comparten la hora del centro de México */
function openState(h) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const d = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), at = k => (k % 7 ? h[1] : h[0]), t = at(d), n = +p.hour;
  if (t && n >= t[0] && n < t[1]) return [true, `Abierto, cierra a las ${t[1]}:00`];
  if (t && n < t[0]) return [false, `Cerrado, abre hoy a las ${t[0]}:00`];
  return at(d + 1) ? [false, `Cerrado, abre mañana a las ${at(d + 1)[0]}:00`] : [false, `Cerrado, abre el lunes a las ${h[1][0]}:00`];
}
const drawShops = () => { $('#shops').innerHTML = shops.map(s => { const [o, t] = openState(s.h); return `<article class="shop"><h3>${s.city}</h3><p>${s.addr}</p><p>${s.txt}</p><div><span class="state${o ? ' open' : ''}">${t}</span></div><svg viewBox="0 0 360 280" aria-hidden="true">${s.a}</svg></article>`; }).join(''); };
drawShops(); setInterval(drawShops, 60000);

/* ---------- Bolsa ---------- */
let bag = [];
try { const b = JSON.parse(localStorage.getItem('borron-bolsa')); if (Array.isArray(b)) bag = b.filter(x => x && x.key && x.price > 0 && x.n > 0); } catch {}
const dlg = $('#bag'); let toastT;
function sync() {
  try { localStorage.setItem('borron-bolsa', JSON.stringify(bag)); } catch {}
  $('#bagCount').textContent = bag.reduce((a, x) => a + x.n, 0);
}
function addItem(x) {
  const f = bag.find(b => b.key === x.key); if (f) f.n++; else bag.push({ ...x, n: 1 });
  sync(); const t = $('#toast'); t.textContent = `${x.name}: ya está en tu bolsa`; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200);
}
function drawBag(done) {
  $('#bagBody').innerHTML = !bag.length
    ? `<div class="empty">${eraser}<p>${done ? '<b>Pedido de prueba completado.</b><br>Esta tienda es de muestra, así que no se cobró ni se apartó nada.' : 'Tu bolsa está en blanco, como hoja nueva.'}</p><button type="button" class="btn" data-a="close">Ver productos</button></div>`
    : bag.map((x, i) => `<div class="line"><div><b>${esc(x.name)}</b>${x.note ? `<small>${esc(x.note)}</small>` : ''}</div><b>${money(x.price * x.n)}</b><div class="qty"><button type="button" data-a="less" data-i="${i}" aria-label="Quitar uno">−</button><span>${Number(x.n)}</span><button type="button" data-a="more" data-i="${i}" aria-label="Agregar uno">+</button></div></div>`).join('') + `<div class="total"><span>Total</span><b>${money(bag.reduce((a, x) => a + x.price * x.n, 0))}</b></div><button type="button" class="btn" data-a="done">Apartar en tienda</button>`;
}
$('#bagOpen').onclick = () => { drawBag(); dlg.showModal(); };
$('#bagClose').onclick = () => dlg.close();
dlg.onclick = e => {
  if (e.target === dlg) return dlg.close();
  const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, i = +b.dataset.i;
  if (a === 'close') { dlg.close(); $('#productos').scrollIntoView(); return; }
  if (a === 'done') { bag = []; sync(); drawBag(true); return; }
  bag[i].n += a === 'more' ? 1 : -1; if (!bag[i].n) bag.splice(i, 1);
  sync(); drawBag();
  (dlg.querySelector(`[data-a="${a}"][data-i="${i}"]`) || $('#bagClose')).focus();
};
sync();
}
