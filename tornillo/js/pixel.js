/* Pincel de píxeles: todo el arte del juego se dibuja por código con estas herramientas. */
const TAU = Math.PI * 2;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const azar = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const semilla = str => { let h = 2166136261; for (const c of String(str)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w | 0); c.height = Math.max(1, h | 0); return c; };

const _rgb = {};
const rgb = h => _rgb[h] || (_rgb[h] = h.length === 4 ? [1, 2, 3].map(i => parseInt(h[i] + h[i], 16)) : [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)));
const hex = (r, g, b) => '#' + ((1 << 24) + (clamp(Math.round(r), 0, 255) << 16) + (clamp(Math.round(g), 0, 255) << 8) + clamp(Math.round(b), 0, 255)).toString(16).slice(1);
const _mez = {};
const mezcla = (a, b, t) => { const k = a + b + t; if (_mez[k]) return _mez[k]; const A = rgb(a), B = rgb(b); return _mez[k] = hex(lerp(A[0], B[0], t), lerp(A[1], B[1], t), lerp(A[2], B[2], t)); };
/* Oscurecer tira a azul noche y aclarar a luz cálida: así las rampas tienen color de verdad */
const tono = (c, k) => k < 0 ? mezcla(c, '#120c28', -k) : k > 0 ? mezcla(c, '#fff6dc', k) : c;

/* Letra de 3×5: cada cifra es una fila en binario */
const LETRA = { A: 25755, B: 65656, C: 34443, D: 65556, E: 74647, F: 74644, G: 34553, H: 55755, I: 72227, J: 11152, K: 55655, L: 44447, M: 57755, N: 65555, 'Ñ': 70655, O: 25552, P: 65644, Q: 25563, R: 65655, S: 34216, T: 72222, U: 55557, V: 55552, W: 55775, X: 55255, Y: 55222, Z: 71247, 0: 75557, 1: 26227, 2: 61247, 3: 61216, 4: 55711, 5: 74616, 6: 34652, 7: 71222, 8: 25252, 9: 25316, '-': '00700', '+': '02720', '.': '00002', ',': '00024', ':': '02020', '/': 11244, '!': 22202, '?': 61202, '*': '05250', '%': 51245, '(': 12221, ')': 42224, '<': 12421, '>': 42124, '=': '07070', '°': 25200, '#': 57575, '♥': 57720, '_': '00007', "'": 22000, '|': 22222, '[': 64446, ']': 31113, '~': '03600' };

class Pincel {
  constructor(w, h) { this.w = w; this.h = h; this.c = lienzo(w, h); this.g = this.c.getContext('2d', { willReadFrequently: true }); }
  r(x, y, w, h, c) { if (w > 0 && h > 0) { this.g.fillStyle = c; this.g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); } return this; }
  px(x, y, c) { return this.r(x, y, 1, 1, c); }
  /* rectángulo de esquinas redondas, escalón a escalón */
  rr(x, y, w, h, rad, c) {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); if (w < 1 || h < 1) return this; rad = clamp(Math.round(rad), 0, Math.min(w, h) >> 1); this.g.fillStyle = c;
    for (let i = 0; i < rad; i++) { const n = rad - Math.round(Math.sqrt(rad * rad - (rad - i - .5) ** 2)); this.g.fillRect(x + n, y + i, w - 2 * n, 1); this.g.fillRect(x + n, y + h - 1 - i, w - 2 * n, 1); }
    this.g.fillRect(x, y + rad, w, h - 2 * rad); return this;
  }
  /* disco; el centro puede ir en medio píxel */
  ci(cx, cy, r, c) { this.g.fillStyle = c; for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) { const d = y + .5 - cy, q = r * r - d * d; if (q <= 0) continue; const n = Math.sqrt(q), a = Math.round(cx - n), b = Math.round(cx + n); if (b > a) this.g.fillRect(a, y, b - a, 1); } return this; }
  el(cx, cy, rx, ry, c) { this.g.fillStyle = c; for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) { const d = (y + .5 - cy) / ry, q = 1 - d * d; if (q <= 0) continue; const n = Math.sqrt(q) * rx, a = Math.round(cx - n), b = Math.round(cx + n); if (b > a) this.g.fillRect(a, y, b - a, 1); } return this; }
  /* aro de grosor t */
  ar(cx, cy, r, c, t = 1, a0 = 0, a1 = TAU) { this.g.fillStyle = c; const R = Math.ceil(r + 1), full = a1 - a0 >= TAU; for (let y = Math.floor(cy) - R; y <= Math.floor(cy) + R; y++) for (let x = Math.floor(cx) - R; x <= Math.floor(cx) + R; x++) { const dx = x + .5 - cx, dy = y + .5 - cy, d = Math.hypot(dx, dy); if (d > r || d <= r - t) continue; if (!full) { let a = Math.atan2(dy, dx); while (a < a0) a += TAU; if (a > a1) continue; } this.g.fillRect(x, y, 1, 1); } return this; }
  ln(x0, y0, x1, y1, c, t = 1) { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); this.g.fillStyle = c; const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, o = t >> 1; let e = dx + dy; for (; ;) { this.g.fillRect(x0 - o, y0 - o, t, t); if (x0 === x1 && y0 === y1) break; const q = 2 * e; if (q >= dy) { e += dy; x0 += sx; } if (q <= dx) { e += dx; y0 += sy; } } return this; }
  tr(pts, c, t = 1) { for (let i = 1; i < pts.length; i++) this.ln(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], c, t); return this; }
  /* polígono relleno por barrido */
  po(pts, c) { this.g.fillStyle = c; const ys = pts.map(p => p[1]), a = Math.floor(Math.min(...ys)), b = Math.ceil(Math.max(...ys)); for (let y = a; y < b; y++) { const xs = [], Y = y + .5; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; if ((p[1] <= Y) !== (q[1] <= Y)) xs.push(p[0] + (Y - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); } xs.sort((m, n) => m - n); for (let i = 0; i + 1 < xs.length; i += 2) { const l = Math.round(xs[i]), r = Math.round(xs[i + 1]); if (r > l) this.g.fillRect(l, y, r - l, 1); } } return this; }
  /* texto de 3×5, ampliable */
  tx(s, x, y, c, k = 1, al = 0) { s = String(s).toUpperCase(); const W = s.length * 4 * k - k; x = Math.round(al === 1 ? x - W / 2 : al === 2 ? x - W : x); y = Math.round(y); this.g.fillStyle = c; for (const ch of s) { const g = LETRA[ch]; if (g !== undefined) { const f = String(g).padStart(5, '0'); for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (+f[j] >> (2 - i) & 1) this.g.fillRect(x + i * k, y + j * k, k, k); } x += 4 * k; } return this; }
  /* degradado vertical por bandas con tramado */
  gr(x, y, w, h, a, b, n = 6) { for (let j = 0; j < h; j++) { const t = j / Math.max(1, h - 1) * (n - 1), k = Math.floor(t), f = t - k; this.r(x, y + j, w, 1, mezcla(a, b, k / (n - 1))); if (f > .62 && j % 2 === 0) for (let i = (j >> 1) % 2; i < w; i += 2) this.px(x + i, y + j, mezcla(a, b, Math.min(1, (k + 1) / (n - 1)))); } return this; }
  /* motas sueltas */
  no(x, y, w, h, c, n, s = 1) { const r = azar(s * 7919 + n); for (let i = 0; i < n; i++) this.px(x + Math.floor(r() * w), y + Math.floor(r() * h), c); return this; }
  di(x, y, w, h, c, o = 0) { for (let j = 0; j < h; j++) for (let i = (j + o) % 2; i < w; i += 2) this.px(x + i, y + j, c); return this; }
  bo(x, y, w, h) { this.g.clearRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); return this; }
  /* todo lo que se dibuje dentro de f borra */
  hu(f) { this.g.globalCompositeOperation = 'destination-out'; f(this); this.g.globalCompositeOperation = 'source-over'; return this; }
  /* todo lo que se dibuje dentro de f se queda sobre lo ya pintado */
  de(f) { this.g.globalCompositeOperation = 'source-atop'; f(this); this.g.globalCompositeOperation = 'source-over'; return this; }
  al(a, f) { this.g.globalAlpha = a; f(this); this.g.globalAlpha = 1; return this; }
  pon(im, x, y) { this.g.drawImage(im.c || im, Math.round(x), Math.round(y)); return this; }
  /* espejo horizontal de lo que dibuje f respecto al eje x=m */
  es(m, f) { f(this); this.g.save(); this.g.translate(2 * m, 0); this.g.scale(-1, 1); f(this); this.g.restore(); return this; }

  /* placa: contorno, canto de luz arriba y canto de sombra abajo */
  pl(x, y, w, h, rad, c, d = 2) { return this.rr(x, y, w, h, rad, tono(c, -.62)).rr(x + 1, y + 1, w - 2, h - 2, rad - 1, tono(c, -.28)).rr(x + 1, y + 1, w - 2, h - 2 - d, rad - 1, tono(c, .42)).rr(x + 1, y + 2, w - 2, h - 3 - d, rad - 1, c); }
  /* hueco hundido */
  po2(x, y, w, h, rad, c) { return this.rr(x, y, w, h, rad, tono(c, .3)).rr(x, y, w, h - 1, rad, tono(c, -.6)).rr(x + 1, y + 2, w - 2, h - 3, rad - 1, c); }
  hueco(x, y, w, h, rad, c) { return this.po2(x, y, w, h, rad, c); }
  /* botón redondo con volumen */
  bola(cx, cy, r, c) { return this.ci(cx, cy, r, tono(c, -.62)).ci(cx, cy, r - 1, tono(c, -.25)).ci(cx - .5, cy - .8, r - 1.6, c).ci(cx - r * .28, cy - r * .36, Math.max(.8, r * .28), tono(c, .45)); }
  /* Da volumen a cualquier silueta plana: contorno oscuro, luz arriba-izquierda y sombra abajo-derecha */
  bi(d = 2, f = 1) {
    const w = this.w, h = this.h, im = this.g.getImageData(0, 0, w, h), D = im.data, A = new Uint8Array(w * h); for (let i = 0; i < A.length; i++) A[i] = D[i * 4 + 3] > 40 ? 1 : 0;
    const en = (x, y) => x >= 0 && y >= 0 && x < w && y < h && A[y * w + x], O = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (A[y * w + x] && !(en(x - 1, y) && en(x + 1, y) && en(x, y - 1) && en(x, y + 1))) O[y * w + x] = 1;
    const os = (x, y) => !en(x, y) || O[y * w + x], luz = [255, 246, 220], som = [18, 12, 40];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x; if (!A[i]) continue; let k = 0; if (O[i]) k = -.58; else if (os(x, y - 1)) k = .42; else { let b = 0; for (let j = 1; j <= d; j++) if (os(x, y + j)) { b = 1; break; } if (b) k = -.26; else if (os(x - 1, y)) k = .2; else if (os(x + 1, y)) k = -.14; }
      if (k) { const q = k < 0 ? som : luz, t = Math.abs(k) * f; for (let j = 0; j < 3; j++) D[i * 4 + j] = lerp(D[i * 4 + j], q[j], t); }
    }
    this.g.putImageData(im, 0, 0); return this;
  }
  /* pinta algo en capa aparte, le da volumen y lo pega */
  vo(f, d = 2, k = 1) { const p = new Pincel(this.w, this.h); f(p); p.bi(d, k); return this.pon(p, 0, 0); }
}

/* Recorta un lienzo a lo que tiene pintado. Devuelve {c,x,y,w,h,m}: m es la máscara de opacidad. */
function recorta(p, min = 40) {
  const w = p.w, h = p.h, D = p.g.getImageData(0, 0, w, h).data; let a = w, b = h, c = -1, d = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (D[(y * w + x) * 4 + 3] > min) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; }
  if (c < 0) { a = b = 0; c = d = 0; }
  const W = c - a + 1, H = d - b + 1, out = lienzo(W, H), m = new Uint8Array(W * H); out.getContext('2d').drawImage(p.c, -a, -b);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) m[y * W + x] = D[((y + b) * w + x + a) * 4 + 3] > min ? 1 : 0;
  return { c: out, x: a, y: b, w: W, h: H, m };
}
/* silueta de un color, y contorno exterior de 1 px */
function silueta(c, col) { const o = lienzo(c.width, c.height), g = o.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, o.width, o.height); return o; }
function contorno(c, col) { const o = lienzo(c.width + 2, c.height + 2), g = o.getContext('2d'); for (const [x, y] of [[0, 1], [2, 1], [1, 0], [1, 2]]) g.drawImage(c, x, y); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, o.width, o.height); g.globalCompositeOperation = 'destination-out'; g.drawImage(c, 1, 1); return o; }
function oscuro(c, k = .5) { const o = lienzo(c.width, c.height), g = o.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(18,12,40,${k})`; g.fillRect(0, 0, o.width, o.height); return o; }
