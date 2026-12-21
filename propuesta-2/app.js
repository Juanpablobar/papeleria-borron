{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const money = n => '$' + n.toLocaleString('es-MX');

/* ---------- Colección ---------- */
const goods = [
  { id: 'abierta', name: 'Libreta de tela A5', d: 'Rayada, 192 páginas, costura a hilo', price: 420, wide: 1, alt: 'Libreta abierta con hojas rayadas y una pluma encima' },
  { id: 'pluma', name: 'Pluma Notario', d: 'Latón lacado, repuesto estándar', price: 890, alt: 'Pluma azul con detalles de latón sobre papel blanco' },
  { id: 'lapices', name: 'Lápices de cedro', d: 'Caja con 6, graduación 2½', price: 240, alt: 'Seis lápices hexagonales con remate dorado' },
  { id: 'sobres', name: 'Sobres y lacre', d: 'Juego de 12, papel de algodón', price: 360, alt: 'Sobre blanco cerrado con lacre rojo junto a un sobre azul' },
  { id: 'goma', name: 'Goma Borrón', d: 'Juego de 2, no deja residuo', price: 65, alt: 'Dos gomas blancas con funda azul' }
];
$('#grid').innerHTML = goods.map(g => `<article class="item${g.wide ? ' wide' : ''}"><div class="pic"><img src="img/${g.id}.webp" loading="lazy" alt="${g.alt}"></div><div class="info"><h3>${g.name}</h3><b>${money(g.price)}</b><p>${g.d}</p><button type="button" data-id="${g.id}" aria-label="Agregar ${g.name} a la bolsa">Agregar</button></div></article>`).join('');
$('#grid').onclick = e => {
  const b = e.target.closest('[data-id]'); if (!b) return;
  const g = goods.find(x => x.id === b.dataset.id); addItem({ key: g.id, img: g.id, name: g.name, note: '', price: g.price });
};

/* ---------- Personalizar ---------- */
const colors = { tinta: ['Tinta', '#1b2d63'], bermellon: ['Bermellón', '#c4371f'], grafito: ['Grafito', '#33363c'], niebla: ['Niebla', '#b3bcc3'] };
const pick = { color: 'tinta', paper: 'Rayado' };
$('#colors').innerHTML = Object.entries(colors).map(([k, [n, c]]) => `<label><input type="radio" name="color" value="${k}" aria-label="${n}"${k === pick.color ? ' checked' : ''}><span class="sw" style="--s:${c}"></span></label>`).join('');
$('#papers').innerHTML = ['Rayado', 'Punteado', 'Liso'].map(p => `<label><input type="radio" name="paper" value="${p}"${p === pick.paper ? ' checked' : ''}><span>${p}</span></label>`).join('');
const initials = () => $('#initials').value.trim().toUpperCase();
const cost = () => 420 + (initials() ? 90 : 0);

/* Esquinas de la zona de grabado en la foto, en % (calculadas con la cámara del render) */
const quad = [[42.74, 30.59], [89.33, 39.4], [83.26, 55.34], [34.39, 45.55]];
function project() {
  const f = $('#frame'), W = f.clientWidth, H = f.clientHeight, w = 1140, h = 600;
  const [a, b, c, d] = quad.map(([x, y]) => [x / 100 * W, y / 100 * H]);
  const dx1 = b[0] - c[0], dx2 = d[0] - c[0], dy1 = b[1] - c[1], dy2 = d[1] - c[1];
  const sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1], det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det, k = (dx1 * sy - sx * dy1) / det;
  const m = [(b[0] - a[0] + g * b[0]) / w, (b[1] - a[1] + g * b[1]) / w, 0, g / w, (d[0] - a[0] + k * d[0]) / h, (d[1] - a[1] + k * d[1]) / h, 0, k / h, 0, 0, 1, 0, a[0], a[1], 0, 1];
  $('#stamp').style.transform = `matrix3d(${m.map(v => v.toFixed(9)).join(',')})`;
}
const frameSize = new ResizeObserver(project); frameSize.observe($('#frame'));
function draw() {
  const n = colors[pick.color][0]; $('#colorName').textContent = n; $('#stampText').textContent = initials(); $('#price').textContent = money(cost());
  const src = `img/libreta-${pick.color}.webp`, im = $('#cover');
  if (!im.src.endsWith(src)) { im.src = src; im.alt = `Libreta con pasta de tela color ${n.toLowerCase()}`; }
}
draw();
$('#maker').addEventListener('input', e => { if (e.target.name in pick) pick[e.target.name] = e.target.value; draw(); });
$('#maker').addEventListener('submit', e => {
  e.preventDefault(); const i = initials(), note = `${colors[pick.color][0]}, papel ${pick.paper.toLowerCase()}${i ? `, iniciales ${i}` : ''}`;
  addItem({ key: 'nb:' + note, img: 'libreta-' + pick.color, name: 'Libreta personalizada', note, price: cost() });
});
addEventListener('load', () => Object.keys(colors).forEach(k => { new Image().src = `img/libreta-${k}.webp`; }));

/* ---------- Empresas ---------- */
$('#services').innerHTML = [
  ['Papelería corporativa', 'Hojas membretadas, tarjetas, carpetas y sobres con tu identidad', '100 piezas', '10 días hábiles'],
  ['Libretas con logotipo', 'Grabado en dorado, plata o en seco, y guardas impresas', '25 piezas', '15 días hábiles'],
  ['Regalos de fin de año', 'Selección, empaque y envío a cada destinatario', '20 juegos', '15 días hábiles'],
  ['Resurtido de oficina', 'Entrega mensual con factura única y precio fijo por un año', 'Sin mínimo', '48 horas']
].map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td data-l="Mínimo">${r[2]}</td><td data-l="Entrega">${r[3]}</td></tr>`).join('');

/* ---------- Tiendas: [domingo, lunes a sábado] ---------- */
const shops = [
  ['Ciudad de México', 'Calle de los Impresores 24, Roma Norte', [[11, 17], [9, 20]], 'domingo de 11:00 a 17:00'],
  ['Guadalajara', 'Av. de la Imprenta 310, Americana', [null, [10, 20]], 'domingo cerrado'],
  ['Oaxaca', 'Callejón del Papel 7, Centro', [[10, 15], [10, 19]], 'domingo de 10:00 a 15:00']
];
function state(h) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const d = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), at = k => (k % 7 ? h[1] : h[0]), t = at(d), n = +p.hour;
  if (t && n >= t[0] && n < t[1]) return [true, `Abierto hasta las ${t[1]}:00`];
  if (t && n < t[0]) return [false, `Cerrado, abre hoy a las ${t[0]}:00`];
  return at(d + 1) ? [false, `Cerrado, abre mañana a las ${at(d + 1)[0]}:00`] : [false, `Cerrado, abre el lunes a las ${h[1][0]}:00`];
}
const drawShops = () => { $('#shops').innerHTML = shops.map(([c, a, h, t]) => { const [o, s] = state(h); return `<div><h3>${c}</h3><p>${a}</p><p>Lunes a sábado de ${h[1][0]}:00 a ${h[1][1]}:00, ${t}</p><p class="state${o ? ' open' : ''}">${s}</p></div>`; }).join(''); };
drawShops(); setInterval(drawShops, 60000);

/* ---------- Bolsa ---------- */
let bag = [];
try { const b = JSON.parse(localStorage.getItem('borron2-bolsa')); if (Array.isArray(b)) bag = b.filter(x => x && x.key && x.price > 0 && x.n > 0); } catch {}
const dlg = $('#bag'); let timer;
function sync() { try { localStorage.setItem('borron2-bolsa', JSON.stringify(bag)); } catch {} $('#bagCount').textContent = bag.reduce((a, x) => a + x.n, 0); }
function addItem(x) {
  const f = bag.find(b => b.key === x.key); if (f) f.n++; else bag.push({ ...x, n: 1 }); sync();
  const t = $('#toast'); t.textContent = `${x.name} se agregó a tu bolsa`; t.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => t.classList.remove('on'), 2400);
}
function drawBag(done) {
  $('#bagBody').innerHTML = !bag.length
    ? `<div class="empty"><p>${done ? 'Pedido de prueba completado. Esta tienda es de muestra, así que no se cobró ni se apartó nada.' : 'Todavía no agregas nada.'}</p><button type="button" class="btn" data-a="close">Ver la colección</button></div>`
    : bag.map((x, i) => `<div class="line"><img src="img/${esc(x.img)}.webp" alt=""><strong>${esc(x.name)}${x.note ? `<small>${esc(x.note)}</small>` : ''}</strong><span>${money(x.price * x.n)}</span><div class="qty"><button type="button" data-a="less" data-i="${i}" aria-label="Quitar uno">−</button><span>${Number(x.n)}</span><button type="button" data-a="more" data-i="${i}" aria-label="Agregar uno">+</button></div></div>`).join('') + `<div class="total"><span>Total</span><b>${money(bag.reduce((a, x) => a + x.price * x.n, 0))}</b></div><button type="button" class="btn" data-a="done">Apartar en tienda</button>`;
}
$('#bagOpen').onclick = () => { drawBag(); dlg.showModal(); };
$('#bagClose').onclick = () => dlg.close();
dlg.onclick = e => {
  if (e.target === dlg) return dlg.close();
  const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, i = +b.dataset.i;
  if (a === 'close') { dlg.close(); $('#coleccion').scrollIntoView(); return; }
  if (a === 'done') { bag = []; sync(); drawBag(true); return; }
  bag[i].n += a === 'more' ? 1 : -1; if (!bag[i].n) bag.splice(i, 1); sync(); drawBag();
  (dlg.querySelector(`[data-a="${a}"][data-i="${i}"]`) || $('#bagClose')).focus();
};
sync();
}
