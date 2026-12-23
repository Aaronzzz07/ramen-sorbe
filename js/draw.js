/* Herramientas de dibujo: todo el juego se pinta por código con estas piezas. */
const TAU = Math.PI * 2;
let g = null;                 // contexto activo (lo cambia withCtx)
let R = Math.random;          // azar activo (con semilla al dibujar sprites)

function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function withCtx(ctx, seed, fn) {
  const pg = g, pR = R;
  g = ctx; if (seed !== null) R = mulberry(seed);
  try { fn(); } finally { g = pg; R = pR; }
}
const rnd = (a = 1, b) => b === undefined ? R() * a : a + R() * (b - a);
const ri = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(R() * a.length)];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/* ---------- color ---------- */
function toRGB(c) {
  if (Array.isArray(c)) return c;
  if (c[0] === '#') {
    if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
    return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  }
  return c.match(/[\d.]+/g).slice(0, 3).map(Number);
}
const css = c => `rgb(${c.map(v => Math.round(v)).join()})`;
const al = (c, a) => { const [r, gg, b] = toRGB(c); return `rgba(${r | 0},${gg | 0},${b | 0},${a})`; };
function mx(a, b, t) { a = toRGB(a); b = toRGB(b); return css(a.map((v, i) => lerp(v, b[i], t))); }
const sh = (c, t) => t >= 0 ? mx(c, '#fffaf0', t) : mx(c, '#2a0d08', -t);
const lum = c => { const [r, gg, b] = toRGB(c); return (r * .3 + gg * .59 + b * .11) / 255; };

/* ---------- caminos ---------- */
function smooth(pts, closed) {
  const p = new Path2D(), n = pts.length;
  if (closed) {
    const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let s = m(pts[n - 1], pts[0]);
    p.moveTo(s[0], s[1]);
    for (let i = 0; i < n; i++) { const e = m(pts[i], pts[(i + 1) % n]); p.quadraticCurveTo(pts[i][0], pts[i][1], e[0], e[1]); }
    p.closePath();
  } else {
    p.moveTo(pts[0][0], pts[0][1]);
    if (n === 1) p.lineTo(pts[0][0] + .1, pts[0][1]);
    for (let i = 1; i < n - 1; i++) p.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
    if (n > 1) p.lineTo(pts[n - 1][0], pts[n - 1][1]);
  }
  return p;
}
function blob(rx, ry = rx, j = .06, n = 10, cx = 0, cy = 0, rot = 0) {
  const pts = [], off = rnd(TAU);
  for (let i = 0; i < n; i++) {
    const a = off + i / n * TAU, k = 1.04 + rnd(-j, j);
    const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
    pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return smooth(pts, true);
}
function oval(rx, ry = rx, cx = 0, cy = 0, rot = 0) { const p = new Path2D(); p.ellipse(cx, cy, rx, ry, rot, 0, TAU); return p; }
function rrect(x, y, w, h, r) {
  const p = new Path2D(); r = Math.min(r, w / 2, h / 2);
  p.moveTo(x + r, y); p.arcTo(x + w, y, x + w, y + h, r); p.arcTo(x + w, y + h, x, y + h, r);
  p.arcTo(x, y + h, x, y, r); p.arcTo(x, y, x + w, y, r); p.closePath(); return p;
}
function poly(pts) { const p = new Path2D(); pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); return p; }
function arcP(r, a0, a1, cx = 0, cy = 0) { const p = new Path2D(); p.arc(cx, cy, r, a0, a1); return p; }
function star(n, r1, r2, rot = -Math.PI / 2) { const a = []; for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1, t = rot + i * Math.PI / n; a.push([Math.cos(t) * r, Math.sin(t) * r]); } return a; }
function petals(n, r, deep = .3, rot = 0, steps = 90) {
  const a = []; for (let i = 0; i < steps; i++) { const t = i / steps * TAU; const k = 1 - deep + deep * Math.pow(Math.abs(Math.cos(n * t / 2)), .7); a.push([Math.cos(t + rot) * r * k, Math.sin(t + rot) * r * k]); }
  return smooth(a, true);
}
function heartP(s) {
  const p = new Path2D(); p.moveTo(0, s * .9);
  p.bezierCurveTo(-s * 1.5, -s * .15, -s * .75, -s * 1.15, 0, -s * .4);
  p.bezierCurveTo(s * .75, -s * 1.15, s * 1.5, -s * .15, 0, s * .9); p.closePath(); return p;
}

/* ---------- pintura ---------- */
function inside(p, fn) { g.save(); g.clip(p); fn(); g.restore(); }
function at(x, y, rot, fn, sx = 1, sy = sx) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(sx, sy); fn(); g.restore(); }
function fill(p, c) { g.fillStyle = c; g.fill(p); }
function line(p, w, c, cap = 'round') { g.lineWidth = w; g.strokeStyle = c; g.lineCap = cap; g.lineJoin = 'round'; g.stroke(Array.isArray(p) ? smooth(p) : p); }
function grad(x0, y0, x1, y1, ...st) { const l = g.createLinearGradient(x0, y0, x1, y1); st.forEach((c, i) => l.addColorStop(i / (st.length - 1), c)); return l; }
function rgrad(x, y, r0, r1, ...st) { const l = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach((c, i) => l.addColorStop(i / (st.length - 1), c)); return l; }

/* Forma con volumen: base, luz arriba-izquierda, sombra abajo-derecha y contorno. */
function vol(p, c, o = {}) {
  const b = o.b || 50, hi = o.hi ?? .3, lo = o.lo ?? .3, d = o.d ?? 2.4, w = o.w ?? 1.5;
  fill(p, c);
  g.save(); g.clip(p);
  g.fillStyle = grad(-b * .75, -b * .75, b * .75, b * .75, `rgba(255,250,235,${hi})`, 'rgba(255,250,235,0)', `rgba(50,10,0,${lo})`);
  g.fillRect(-b * 2, -b * 2, b * 4, b * 4);
  g.lineWidth = d * 1.6;
  g.save(); g.translate(-d * .6, -d * .6); g.strokeStyle = al(sh(c, -.55), .4); g.stroke(p); g.restore();
  g.save(); g.translate(d * .6, d * .6); g.strokeStyle = al(sh(c, .65), .6); g.stroke(p); g.restore();
  g.restore();
  if (w) line(p, w, al(o.ol || sh(c, -.5), .85));
}
function gloss(x, y, rx, ry, rot = -.6, a = .6) { fill(oval(rx, ry, x, y, rot), `rgba(255,255,255,${a})`); }
function dots(n, r, rx, ry, col, cx = 0, cy = 0) {
  for (let i = 0; i < n; i++) { const a = rnd(TAU), k = Math.sqrt(R()); fill(oval(Array.isArray(r) ? rnd(r[0], r[1]) : r, undefined, cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k), Array.isArray(col) ? pick(col) : col); }
}
/* Tira con borde y brillo: fideos, brotes, tallos... */
function tube(pts, w, c, o = {}) {
  const p = Array.isArray(pts) ? smooth(pts) : pts;
  line(p, w + (o.e ?? 1.6), al(o.ol || sh(c, -.5), .9));
  line(p, w, c);
  g.save(); g.translate(-w * .16, -w * .16); line(p, w * .32, al(sh(c, .7), o.hi ?? .75)); g.restore();
}
function pile(n, rx, ry, fn) {
  for (let i = 0; i < n; i++) { const a = rnd(TAU), k = Math.sqrt(1 - i / n) * .95 + .05; at(Math.cos(a) * rx * 1.22 * k * Math.sqrt(R() * .75 + .25), Math.sin(a) * ry * 1.22 * k * Math.sqrt(R() * .75 + .25), rnd(TAU), () => fn(i, i / n)); }
}
function veins(n, len, c, w = 1.2) {
  for (let i = 0; i < n; i++) {
    let x = rnd(-60, 60), y = rnd(-60, 60), a = rnd(TAU); const pts = [[x, y]];
    for (let k = 0; k < 5; k++) { a += rnd(-.7, .7); x += Math.cos(a) * len / 5; y += Math.sin(a) * len / 5; pts.push([x, y]); }
    line(pts, rnd(w * .6, w * 1.5), c);
  }
}
/* costra crujiente */
function crust(p, c, b, n = 70) {
  vol(p, c, { b });
  inside(p, () => {
    for (let i = 0; i < n; i++) {
      const x = rnd(-b, b), y = rnd(-b, b), r = rnd(1.5, 4.5);
      fill(blob(r, r * .8, .3, 6, x + .8, y + 1), al(sh(c, -.45), .5));
      fill(blob(r, r * .8, .3, 6, x, y), sh(c, rnd(-.12, .4)));
    }
  });
}
function mk(w, h = w) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
