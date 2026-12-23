/* Convierte la ficha de un aparato en algo desmontable: recorta cada pieza, calcula qué tapa a qué
   y a qué está agarrada cada sujeción. También dibuja daños, suciedad y la vista explosionada. */
const TINTES = [
  { id: 'trans', n: 'Transparente', a: '#a9c8dc', al: .42, p: 320 }, { id: 'oro', n: 'Bañado en oro', a: '#e6b93c', p: 500 }, { id: 'chicle', n: 'Rosa chicle', a: '#f08ab8', p: 60 }, { id: 'menta', n: 'Verde menta', a: '#7fd0b0', p: 60 },
  { id: 'lava', n: 'Rojo lava', a: '#d23c2e', p: 80 }, { id: 'noche', n: 'Azul noche', a: '#2c3f7c', p: 80 }, { id: 'uva', n: 'Uva', a: '#7a4fb8', p: 90 }, { id: 'hueso', n: 'Hueso', a: '#ece4d0', p: 50 }, { id: 'carbon', n: 'Carbón', a: '#2b2d36', p: 70 }, { id: 'limon', n: 'Limón', a: '#ecd23c', p: 90 }
];
const colores = (d, v) => v && v.t ? { ...d.C, a: (TINTES.find(x => x.id === v.t) || {}).a || d.C.a, al: (TINTES.find(x => x.id === v.t) || {}).al } : v && v.alt !== undefined && d.alt && d.alt[v.alt] ? { ...d.C, ...d.alt[v.alt] } : { ...d.C };

const _mod = new Map();
function modelo(d, C = d.C) {
  const k = d.id + C.a + C.b + (C.c || '') + (C.al || ''); if (_mod.has(k)) return _mod.get(k);
  const mk = f => { const p = new Pincel(d.w, d.h); f(p); return recorta(p); }, M = { d, C, ix: { base: -1 }, base: mk(p => d.bg(p, C)), ps: [], hijosBase: [], n: d.parts.length };
  d.parts.forEach((q, i) => { M.ix[q.id] = i; M.ps.push({ ...q, i, s: mk(p => q.d(p, C)), hijos: [], f: (q.f || []).map((f, n) => ({ ...f, i, n })) }); });
  for (const q of M.ps) if (q.en !== undefined) { q.pa = M.ix[q.en]; (q.pa < 0 ? M.hijosBase : M.ps[q.pa].hijos).push(q.i); }
  const en = (s, x, y) => { x = Math.floor(x - s.x); y = Math.floor(y - s.y); return x >= 0 && y >= 0 && x < s.w && y < s.h && s.m[y * s.w + x]; };
  M.toca = (i, x, y) => i < 0 ? en(M.base, x, y) || M.hijosBase.some(h => en(M.ps[h].s, x, y)) : en(M.ps[i].s, x, y) || M.ps[i].hijos.some(h => en(M.ps[h].s, x, y));
  M.tocaSolo = (i, x, y) => en(i < 0 ? M.base : M.ps[i].s, x, y);
  const pisa = (a, b) => { const x0 = Math.max(a.x, b.x), y0 = Math.max(a.y, b.y), x1 = Math.min(a.x + a.w, b.x + b.w), y1 = Math.min(a.y + a.h, b.y + b.h); let n = 0; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (a.m[(y - a.y) * a.w + x - a.x] && b.m[(y - b.y) * b.w + x - b.x] && ++n >= 8) return true; return false; };
  const partes = i => [M.ps[i].s, ...M.ps[i].hijos.map(h => M.ps[h].s)];
  for (const q of M.ps) {
    q.sobre = []; q.bajo = q.bajo || [];
    for (const r of M.ps) { if (r.en !== undefined || r.i === q.i) continue; if (q.en !== undefined ? r.i > q.pa && partes(r.i).some(b => pisa(q.s, b)) : r.i > q.i && partes(q.i).some(a => partes(r.i).some(b => pisa(a, b)))) q.sobre.push(r.i); }
  }
  for (const q of M.ps) q.bajo = M.ps.filter(r => r.en === undefined && r.sobre.includes(q.i)).map(r => r.i);
  for (const q of M.ps) q.niv = q.en !== undefined ? 0 : 1 + Math.max(0, ...q.bajo.map(j => M.ps[j].niv));
  for (const q of M.ps) if (q.en !== undefined) q.niv = (q.pa < 0 ? 0 : M.ps[q.pa].niv) + .3;
  M.nivs = Math.max(...M.ps.map(q => q.niv));
  /* ¿a qué está agarrada cada sujeción? */
  for (const q of M.ps) for (const f of q.f) {
    if (f.t === 'j') f.to = q.pa === undefined ? -1 : q.pa;
    else if (f.to !== undefined) f.to = M.ix[f.to]; else { f.to = -1; if (f.t === 'p' && M.ix.placa !== undefined && M.ix.placa !== q.i && M.tocaSolo(M.ix.placa, f.x, f.y)) f.to = M.ix.placa; else for (let j = q.i - 1; j >= 0; j--) if (M.ps[j].en === undefined && M.tocaSolo(j, f.x, f.y)) { f.to = j; break; } }
    f.z = Math.max(q.en !== undefined ? q.pa : q.i, f.to);
    if (f.t === 'p') { let dx = f.ax - f.x, dy = f.ay - f.y, L = Math.hypot(dx, dy) || 1; f.rx = f.x + dx / L * 9 - dy / L * 5; f.ry = f.y + dy / L * 9 + dx / L * 5; }
  }
  M.des = M.ps.filter(q => q.en === undefined).length;
  M.torn = M.ps.reduce((a, q) => a + q.f.filter(f => f.t === 's').length, 0);
  if (_mod.size > 14) _mod.delete(_mod.keys().next().value);
  _mod.set(k, M); return M;
}

/* cara buena del aparato, para fichas y estanterías */
const _cara = new Map();
function cara(d, C = d.C) {
  const k = d.id + C.a + C.b + (C.al || ''); if (_cara.has(k)) return _cara.get(k); const p = new Pincel(d.w, d.h);
  if (d.front) d.front(p, C); else { const q = new Pincel(d.w, d.h); d.bg(q, C); p.pon(q, 0, 0); for (const r of d.parts) { const z = new Pincel(d.w, d.h); r.d(z, C); p.pon(z, 0, 0); } }
  _cara.set(k, p.c); return p.c;
}

/* ruido suave para manchas con forma */
function manchas(w, h, s, paso = 7) { const R = azar(s), a = Math.ceil(w / paso) + 2, b = Math.ceil(h / paso) + 2, v = Array.from({ length: a * b }, R), su = t => t * t * (3 - 2 * t); return (x, y) => { const X = x / paso, Y = y / paso, i = X | 0, j = Y | 0, u = su(X - i), k = su(Y - j); return lerp(lerp(v[j * a + i], v[j * a + i + 1], u), lerp(v[(j + 1) * a + i], v[(j + 1) * a + i + 1], u), k); }; }

const SUCIO = {
  polvo: { n: 'Polvo', c: ['#c2b8a6', '#b3a997', '#d6cdbc'], u: .3, a: .92, h: 'aire' }, migas: { n: 'Migas', c: ['#c98f4a', '#a86a30', '#e8bd7c'], u: .52, a: 1, h: 'aire' }, pelo: { n: 'Pelos', c: ['#6b5a50', '#a3978c', '#4a3f3a'], u: .42, a: .95, h: 'pinza' },
  oxido: { n: 'Corrosión', c: ['#5fd0b8', '#d8f4ea', '#2f9a94'], u: .4, a: .95, h: 'alcohol' }, pegajoso: { n: 'Pringue', c: ['#8a4a20', '#a86430', '#6a3414'], u: .42, a: .78, h: 'alcohol' }, grasa: { n: 'Grasa', c: ['#5a4a2a', '#6e5c36', '#463a22'], u: .36, a: .72, h: 'alcohol' }, pasta: { n: 'Pasta reseca', c: ['#b8b4aa', '#9a968c', '#d4d0c6'], u: .18, a: 1, h: 'alcohol' }
};
/* capa de suciedad recortada a la pieza */
function mugre(s, v, z, sem) {
  const o = lienzo(s.w, s.h), g = o.getContext('2d'), T = SUCIO[v], f = manchas(s.w, s.h, sem), f2 = manchas(s.w, s.h, sem + 9, 3), R = azar(sem + 5); g.globalAlpha = T.a;
  for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) { if (!s.m[y * s.w + x]) continue; let k = f(x, y) * .6 + f2(x, y) * .4; if (z) { const q = Math.hypot(x + s.x - z[0], y + s.y - z[1]) / z[2]; if (q > 1) continue; k += (1 - q) * .35; } if (v === 'polvo') { /* velo parejo, algo más espeso a corros, con motas claras */ const e = clamp((k - .2) / .6, 0, 1), borde = z ? clamp((1 - Math.hypot(x + s.x - z[0], y + s.y - z[1]) / z[2]) * 3.5, 0, 1) : 1, mota = R(); g.globalAlpha = (mota < .035 ? .95 : .46 + e * e * .42 + mota * .07) * borde; g.fillStyle = mota < .035 ? T.c[2] : e > .55 ? T.c[0] : T.c[1]; g.fillRect(x, y, 1, 1); continue; } if (k < T.u) continue; if (v === 'migas' && R() < .35) continue; g.fillStyle = k > T.u + .32 ? T.c[1] : R() < .28 ? T.c[2] : T.c[0]; g.fillRect(x, y, 1, 1); }
  if (v === 'pelo' || v === 'polvo') { g.globalAlpha = T.a; g.globalCompositeOperation = v === 'pelo' ? 'source-over' : 'source-atop'; const n = v === 'pelo' ? Math.round(s.w * s.h / 90) : Math.round(s.w * s.h / 600); for (let i = 0; i < n; i++) { let x = R() * s.w, y = R() * s.h, a = R() * TAU; if (z && Math.hypot(x + s.x - z[0], y + s.y - z[1]) > z[2]) continue; g.fillStyle = T.c[i % 3 ? 2 : 0]; for (let j = 0; j < 14; j++) { x += Math.cos(a); y += Math.sin(a); a += (R() - .5) * .7; const X = x | 0, Y = y | 0; if (X >= 0 && Y >= 0 && X < s.w && Y < s.h && s.m[Y * s.w + X]) g.fillRect(X, Y, 1, 1); } } }
  if (v === 'pegajoso') { g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .5; g.fillStyle = '#ffd8a0'; for (let i = 0; i < 14; i++) g.fillRect(R() * s.w | 0, R() * s.h | 0, 3, 1); }
  return o;
}

/* «Pila AA» → «pila AA», pero «LED» se queda como está */
const minus = n => /^.[A-ZÁÉÍÓÚÑ]/.test(n) ? n : n[0].toLowerCase() + n.slice(1);
const DANO = { quemado: 'Quemadura', roto: 'Rotura', hinchado: 'Hinchazón', oxidado: 'Corrosión', gastado: 'Sin señal', grasa: 'Grasa' }, DANOX = { quemado: 'Se ha quemado y no tiene arreglo.', roto: 'Se ha partido.', hinchado: 'Se ha hinchado. Fuera con ella.', oxidado: 'La corrosión ha ganado.', gastado: 'No da señal ninguna.', grasa: 'La grasa ha calado hasta dentro.' };
/* pinta el daño encima de una copia de la pieza; devuelve {c,ox,oy} */
function herida(s, v, sem) {
  const m = v === 'hinchado' ? 3 : 0, o = lienzo(s.w + 2 * m, s.h + 2 * m), g = o.getContext('2d'), R = azar(sem); g.imageSmoothingEnabled = false; g.drawImage(s.c, 0, 0, s.w, s.h, 0, 0, o.width, o.height); g.globalCompositeOperation = 'source-atop';
  const w = o.width, h = o.height, cx = w * (.35 + R() * .3), cy = h * (.35 + R() * .3), px = (x, y, c, k = 1) => { g.fillStyle = c; g.fillRect(x | 0, y | 0, k, k); };
  if (v === 'quemado') { const rad = Math.max(6, Math.min(w, h) * .55), f = manchas(w, h, sem, 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = Math.hypot(x - cx, y - cy) / rad + (f(x, y) - .5) * .9; if (q > 1) continue; g.globalAlpha = q < .5 ? .92 : .6; px(x, y, q < .5 ? '#14100f' : '#3a2418'); } g.globalAlpha = 1; for (let i = 0; i < 9; i++) px(cx + (R() - .5) * rad, cy + (R() - .5) * rad, i % 3 ? '#8a5a3a' : '#e8803a'); }
  if (v === 'roto') { const L = Math.max(w, h); const N = 9, ra = Array.from({ length: N }, (_, k) => (k + R() * .7) / N * TAU), pt = ra.map(() => []); const raya = (x0, y0, x1, y1) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n), y = lerp(y0, y1, i / n); px(x, y + 1, '#0c0a14'); px(x, y, '#f4faff'); } }; ra.forEach((a0, k) => { let x = cx, y = cy, a = a0; const fin = L * (k % 3 === 1 ? .32 : 1.1); for (let j = 0; j < fin;) { const p = 5 + R() * 11; const X = x + Math.cos(a) * p, Y = y + Math.sin(a) * p; raya(x, y, X, Y); x = X; y = Y; j += p; a = a0 + (R() - .5) * .7; pt[k].push([x, y]); } }); for (let k = 0; k < N; k++) for (const n of [0, 2]) { const p = pt[k][n], q = pt[(k + 1) % N][n]; if (p && q && R() < .62) raya(p[0], p[1], q[0], q[1]); } g.globalAlpha = .4; for (let i = 0; i < 12; i++) px(cx + (R() - .5) * 12, cy + (R() - .5) * 12, '#fff', 2); g.globalAlpha = 1; }
  if (v === 'hinchado') { g.globalAlpha = .28; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(w * .42, h * .36, w * .26, h * .2, 0, 0, TAU); g.fill(); g.globalAlpha = .4; g.fillStyle = '#1a0a18'; g.beginPath(); g.ellipse(w * .5, h * 1.02, w * .6, h * .22, 0, 0, TAU); g.fill(); g.globalAlpha = 1; for (let i = 0; i < Math.max(10, w * h / 60); i++) { const a = R() * TAU, q = R() * .22; px(w * .5 + Math.cos(a) * w * q, h * .14 + Math.sin(a) * h * q * .7, i % 3 ? '#8a5226' : '#c98a3c', 2); } }
  if (v === 'oxidado') { const f = manchas(w, h, sem, 5); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const e = Math.min(1, Math.min(x, w - x, y, h - y) / Math.min(w, h) * 3), k = f(x, y) + (1 - e) * .25; if (k > .62) px(x, y, k > .8 ? '#e2f6ee' : k > .7 ? '#5fd0b8' : '#2f8f88'); } }
  if (v === 'grasa') { const f = manchas(w, h, sem, 5); g.globalAlpha = .75; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (f(x, y) > .42) px(x, y, f(x, y) > .7 ? '#3a2e18' : '#6a5830'); }
  return { c: o, ox: -m, oy: -m };
}

/* ── Vista explosionada: cada pieza es una lámina con grosor, girada y separada en altura ── */
const _osc = new WeakMap(); const lado = c => { if (!_osc.has(c)) _osc.set(c, oscuro(c, .52)); return _osc.get(c); };
function explota(g, M, { cx, cy, s, ang = -.6, k = 1, q = .56, sep = 26, al = 1 }) {
  const { d } = M, co = Math.cos(ang), si = Math.sin(ang), tot = M.nivs * sep * k; g.imageSmoothingEnabled = false;
  const lam = (sp, z, th, a = 1) => {
    const pon = (c, h) => { const A = s * co, B = s * q * si, E = -s * si, F = s * q * co; g.setTransform(A, B, E, F, cx - A * d.w / 2 - E * d.h / 2, cy - B * d.w / 2 - F * d.h / 2 - s * h + s * tot * .5); g.drawImage(c, sp.x, sp.y); };
    g.globalAlpha = a * al; const L = lado(sp.c); for (let i = 0; i < th; i++) pon(L, z + i); pon(sp.c, z + th);
  };
  /* sombra */
  g.globalAlpha = .22 * al; { const A = s * co, B = s * q * si, E = -s * si, F = s * q * co; g.setTransform(A, B, E, F, cx - A * d.w / 2 - E * d.h / 2, cy - B * d.w / 2 - F * d.h / 2 + s * tot * .5 + s * 8); g.drawImage(silSombra(M.base.c), M.base.x, M.base.y); }
  const tr = M.C.al; lam(M.base, 0, 5, tr ? .8 : 1);
  const ord = M.ps.map((p, i) => i).sort((a, b) => M.ps[a].niv - M.ps[b].niv || a - b);
  for (const i of ord) { const p = M.ps[i]; lam(p.s, 5 + p.niv * 3 + p.niv * sep * k, p.shell ? 4 : p.g === 'Pilas' ? 5 : 2, p.shell && tr ? .5 : 1); }
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
}
const _som = new WeakMap(); const silSombra = c => { if (!_som.has(c)) _som.set(c, silueta(c, '#0a0618')); return _som.get(c); };
