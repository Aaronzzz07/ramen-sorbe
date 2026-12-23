/* Componentes que se repiten en muchos aparatos: chips, condensadores, placas, motores, pilas… */
const MET = '#b9c1cc', ORO = '#dcab45', NEG = '#2a2c36', COB = '#c8743a', VERDE = '#1f7a4d', AZUL = '#1d5fa8', ROJO = '#a8323a', MORADO = '#5a3a94', PARDO = '#a9713a';

Object.assign(Pincel.prototype, {
  /* chip con patillas: 'h' a los lados, 'v' arriba y abajo, 'q' en los cuatro, '' sin patillas */
  chip(x, y, w, h, t = '', pat = 'h', c = NEG) {
    const pin = '#d5dae2', ps = '#7f8896';
    if (pat === 'h' || pat === 'q') for (let i = 2; i < h - 2; i += 3) { this.r(x - 2, y + i, 2, 1, pin).r(x + w, y + i, 2, 1, pin).r(x - 2, y + i + 1, 2, 1, ps).r(x + w, y + i + 1, 2, 1, ps); }
    if (pat === 'v' || pat === 'q') for (let i = 2; i < w - 2; i += 3) this.r(x + i, y - 2, 1, 2, pin).r(x + i, y + h, 1, 2, pin).r(x + i + 1, y - 2, 1, 2, ps).r(x + i + 1, y + h, 1, 2, ps);
    this.r(x, y, w, h, tono(c, -.5)).r(x + 1, y + 1, w - 2, h - 2, c).r(x + 1, y + 1, w - 2, 1, tono(c, .28)).r(x + 1, y + h - 2, w - 2, 1, tono(c, -.3)); if (w > 9 && h > 9) this.px(x + 3, y + 3, tono(c, .5));
    if (t) this.tx(t, x + w / 2, y + h / 2 - 2, tono(c, .5), 1, 1); return this;
  },
  /* condensador electrolítico visto desde arriba */
  cap(cx, cy, r, c = '#27324f') { this.ci(cx, cy, r, tono(c, -.5)).ci(cx, cy, r - 1, c).ci(cx, cy, r - 2, '#cfd5de').ci(cx + .5, cy + .6, r - 2.6, '#aeb6c2'); const k = Math.max(1, r - 4); this.ln(cx - k, cy, cx + k - 1, cy, '#838c9a').ln(cx, cy - k, cx, cy + k - 1, '#838c9a'); return this.de(p => p.r(cx + r - 2, cy - r, 2, 2 * r, tono(c, .6))); },
  /* condensador tumbado */
  capt(x, y, w, h, c = '#27324f') { return this.pl(x, y, w, h, 2, c, 2).r(x + w - 4, y + 1, 2, h - 2, tono(c, .55)).r(x + 2, y + 3, w - 7, 1, tono(c, .35)); },
  smd(x, y, v = 0, c = '#6b4a34') { return v ? this.r(x, y, 3, 6, '#dfe4ea').r(x, y + 1, 3, 4, c).r(x, y + 1, 1, 4, tono(c, .3)) : this.r(x, y, 6, 3, '#dfe4ea').r(x + 1, y, 4, 3, c).r(x + 1, y, 4, 1, tono(c, .3)); },
  smds(x, y, n, dx, dy, v = 0, c) { for (let i = 0; i < n; i++) this.smd(x + i * dx, y + i * dy, v, i % 3 === 1 ? '#25272f' : c); return this; },
  res(x, y, v = 0, cs = ['#a33', '#333', '#e90']) { const b = '#d9bd8c'; if (v) { this.r(x + 1, y - 3, 1, 18, MET).rr(x, y, 4, 12, 1, tono(b, -.4)).r(x, y + 1, 3, 10, b).r(x, y + 1, 1, 10, tono(b, .5)); cs.forEach((c, i) => this.r(x, y + 2 + i * 3, 4, 1, c)); } else { this.r(x - 3, y + 1, 18, 1, MET).rr(x, y, 12, 4, 1, tono(b, -.4)).r(x + 1, y, 10, 3, b).r(x + 1, y, 10, 1, tono(b, .5)); cs.forEach((c, i) => this.r(x + 2 + i * 3, y, 1, 4, c)); } return this; },
  bobina(cx, cy, r, c = COB) { this.ci(cx, cy, r, tono(c, -.6)); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; this.ln(cx + Math.cos(a) * (r * .45), cy + Math.sin(a) * (r * .45), cx + Math.cos(a) * (r - 1.5), cy + Math.sin(a) * (r - 1.5), i % 2 ? c : tono(c, .35)); } return this.ci(cx, cy, r * .42, '#1c1e26'); },
  choque(x, y, w, t = '4R7') { return this.pl(x, y, w, w, 1, '#4a4d58', 1).ci(x + w / 2, y + w / 2, w / 2 - 2, '#33363f').tx(t, x + w / 2, y + w / 2 - 2, '#9aa1ae', 1, 1); },
  cuarzo(x, y, w, h) { return this.pl(x, y, w, h, Math.min(w, h) >> 1, '#c3cad4', 1).tx('8M', x + w / 2, y + h / 2 - 2, '#6d7685', 1, 1); },
  led(cx, cy, c = '#e33', r = 3) { return this.bola(cx, cy, r, c); },
  tran(x, y) { return this.r(x + 1, y + 7, 1, 3, MET).r(x + 4, y + 7, 1, 3, MET).r(x + 7, y + 7, 1, 3, MET).pl(x, y, 9, 8, 3, NEG, 1); },
  regul(x, y) { return this.pl(x, y, 14, 7, 0, MET, 1).ci(x + 7, y + 3.5, 2, '#5b6372').pl(x, y + 7, 14, 10, 0, NEG, 1).r(x + 2, y + 17, 2, 4, MET).r(x + 6, y + 17, 2, 4, MET).r(x + 10, y + 17, 2, 4, MET); },

  /* pistas, vías y puntos de soldadura al azar (siempre los mismos) encima de lo pintado */
  pistas(x, y, w, h, c, s = 1, n = 18) {
    const R = azar(s * 99991 + 7), cl = tono(c, .2), cd = tono(c, -.22), D = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
    return this.de(() => {
      for (let i = 0; i < n; i++) {
        let px = x + 4 + Math.floor(R() * (w - 8) / 3) * 3, py = y + 4 + Math.floor(R() * (h - 8) / 3) * 3, d = Math.floor(R() * 4) * 2; const m = 1 + Math.floor(R() * 3), k = 3 + Math.floor(R() * 4), v = [px, py];
        for (let q = 0; q < k; q++) { const L = 4 + Math.floor(R() * 14); let nx = clamp(px + D[d][0] * L, x + 3, x + w - 4), ny = clamp(py + D[d][1] * L, y + 3, y + h - 4); if (d % 2) { const l = Math.min(Math.abs(nx - px), Math.abs(ny - py)); nx = px + D[d][0] * l; ny = py + D[d][1] * l; } for (let j = 0; j < m; j++) this.ln(px + (D[d][1] ? j * 2 : 0), py + (D[d][0] ? j * 2 : 0), nx + (D[d][1] ? j * 2 : 0), ny + (D[d][0] ? j * 2 : 0), cl); px = nx; py = ny; d = (d + (R() < .5 ? 1 : 7)) % 8; }
        for (const [a, b] of [v, [px, py]]) this.r(a - 1, b - 1, 3, 3, tono(c, .42)).px(a, b, cd);
      }
    });
  },
  pcb(x, y, w, h, rad = 2, c = VERDE, s = 1, n) { return this.rr(x, y, w, h, rad, tono(c, -.6)).rr(x + 1, y + 1, w - 2, h - 2, rad - 1, tono(c, .22)).rr(x + 1, y + 2, w - 2, h - 3, rad - 1, tono(c, -.2)).rr(x + 1, y + 2, w - 2, h - 4, rad - 1, c).pistas(x, y, w, h, c, s, n === undefined ? Math.round(w * h / 620) : n); },
  /* serigrafía */
  seri(t, x, y, c = '#dfeee2') { return this.tx(t, x, y, c); },
  dorados(x, y, n, dx, dy, w = 2, h = 5) { for (let i = 0; i < n; i++) this.r(x + i * dx, y + i * dy, w, h, '#e8c25a').r(x + i * dx, y + i * dy, w, 1, '#fbe7a4'); return this; },
  pads(x, y, n, dx, dy) { for (let i = 0; i < n; i++) this.ci(x + i * dx, y + i * dy, 1.6, '#cfd6de').px(x + i * dx - 1, y + i * dy - 1, '#fff'); return this; },
  /* zócalo de conector */
  zoc(x, y, w, h, c = '#efe9da', n = 0) { this.pl(x, y, w, h, 1, c, 1).r(x + 2, y + 2, w - 4, Math.max(1, h - 4), tono(c, -.55)); const v = h > w, k = n || Math.floor((v ? h : w) / 3) - 1; for (let i = 0; i < k; i++) v ? this.r(x + 2, y + 2 + i * 3, w - 4, 1, ORO) : this.r(x + 2 + i * 3, y + 2, 1, h - 4, ORO); return this; },
  /* cinta plana por tramos rectos */
  cinta(pts, w, c = '#d98a3a') { for (const [o, k] of [[0, tono(c, -.5)], [2, c]]) { const W = w - o; for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [m, n] = pts[i]; this.r(Math.min(a, m) - W / 2, Math.min(b, n) - W / 2, Math.abs(m - a) + W, Math.abs(n - b) + W, k); } } for (let l = -Math.floor(w / 2) + 2; l < w / 2 - 1; l += 2) for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [m, n] = pts[i]; a === m ? this.ln(a + l, b, m + l, n, tono(c, .28)) : this.ln(a, b + l, m, n + l, tono(c, .28)); } return this; },
  cable(pts, c, t = 2) { return this.tr(pts.map(([a, b]) => [a, b + 1]), tono(c, -.5), t).tr(pts, c, t); },

  altavoz(cx, cy, r, c = '#3a3d49') { this.ci(cx, cy, r, tono(MET, -.6)).ci(cx, cy, r - 1, MET).ci(cx, cy + .6, r - 2, tono(MET, -.35)).ci(cx, cy, r * .82, tono(c, -.5)).ci(cx, cy, r * .78, c); for (let k = .68; k > .4; k -= .12) this.ar(cx, cy, r * k, tono(c, .12)); this.ci(cx, cy, r * .34, tono(c, -.4)).ci(cx - .5, cy - .5, r * .28, tono(c, .18)).ci(cx - r * .1, cy - r * .12, Math.max(1, r * .09), tono(c, .6)); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + .78; this.ci(cx + Math.cos(a) * (r - 2.5), cy + Math.sin(a) * (r - 2.5), 1.2, '#41454f'); } return this; },
  motor(cx, cy, r, eje = 1) { this.ci(cx, cy, r, tono(MET, -.62)).ci(cx, cy, r - 1, tono(MET, -.2)).ci(cx - .5, cy - .8, r - 1.8, MET).ar(cx, cy, r * .7, tono(MET, -.25)); if (eje) this.ci(cx, cy, r * .34, '#5d6473').ci(cx, cy, r * .2, '#eef2f6'); return this; },
  motorl(x, y, w, h) { return this.pl(x, y, w, h, 3, MET, 3).r(x + 4, y + 2, 2, h - 5, tono(MET, -.3)).r(x + w - 6, y + 2, 2, h - 5, tono(MET, -.3)).r(x + 8, y + 3, w - 17, 1, '#fff'); },
  ventil(cx, cy, r, c = '#30333e', a = 0, n = 9) { this.ci(cx, cy, r, tono(c, -.5)); for (let i = 0; i < n; i++) { const b = a + i * TAU / n; for (let q = .3; q < .95; q += .5 / r) for (let k = 0; k < .42; k += .6 / (r * q)) { const t = b + k + q * .55; this.px(cx + Math.cos(t) * r * q, cy + Math.sin(t) * r * q, k < .1 ? tono(c, .42) : k < .28 ? tono(c, .16) : c); } } return this.ci(cx, cy, r * .32, tono(c, -.4)).ci(cx, cy - .5, r * .28, tono(c, .1)); },
  disipa(x, y, w, h, v = 1, c = '#aab3c0', p = 4) { this.r(x, y, w, h, tono(c, -.6)); if (v) for (let i = 1; i < w - 1; i += p) this.r(x + i, y + 1, p - 1, h - 2, c).r(x + i, y + 1, 1, h - 2, tono(c, .5)).r(x + i + p - 2, y + 1, 1, h - 2, tono(c, -.25)); else for (let i = 1; i < h - 1; i += p) this.r(x + 1, y + i, w - 2, p - 1, c).r(x + 1, y + i, w - 2, 1, tono(c, .5)).r(x + 1, y + i + p - 2, w - 2, 1, tono(c, -.25)); return this; },
  /* pila cilíndrica */
  pila(x, y, L, d, v = 1, c = '#c33a2f', t = '') {
    const f = (a, b, w, h, k) => v ? this.r(x + b, y + a, h, w, k) : this.r(x + a, y + b, w, h, k), B = tono(c, -.15);
    f(0, d * .32, 2, d * .36, '#d8dde4'); f(2, 0, L - 2, d, tono(c, -.62)); f(3, 1, L - 4, d - 2, c); f(3, 1, L * .26, d - 2, ORO); f(3, d - 4, L - 4, 3, B); f(3, d - 4, L * .26, 3, tono(ORO, -.35)); f(3, 3, L - 4, 2, tono(c, .45)); f(3, 3, L * .26, 2, tono(ORO, .6)); f(3 + L * .26, 1, 1, d - 2, tono(c, -.5)); f(L - 2, 1, 1, d - 2, '#aab2bd');
    if (t) v ? [...t].forEach((q, i) => this.tx(q, x + d / 2, y + L * .42 + i * 7, '#fff6dc', 1, 1)) : this.tx(t, x + L * .62, y + d / 2 - 2, '#fff6dc', 1, 1); return this;
  },
  lipo(x, y, w, h, t = '3.7V', c = '#3b3f4d') { return this.pl(x, y, w, h, 2, c, 2).r(x + 3, y + 3, w - 6, 5, tono(c, -.35)).rr(x + 4, y + 11, w - 8, h - 17, 1, tono(c, .16)).tx(t, x + w / 2, y + h / 2 - 5, '#f4efe0', w > 44 ? 2 : 1, 1).tx('LI-ION', x + w / 2, y + h / 2 + 7, tono(c, .5), 1, 1).r(x + 6, y + h - 9, 5, 4, '#f0c630').r(x + 8, y + h - 8, 1, 2, '#222'); },
  boton(cx, cy, r, c = MET) { return this.ci(cx, cy, r, tono(c, -.6)).ci(cx, cy, r - 1, tono(c, -.18)).ci(cx, cy - .6, r - 2, c).tx('+', cx + .5, cy - 2, tono(c, -.5), 1, 1); },
  engra(cx, cy, r, n = 12, c = ORO, a = 0, hu = .25, rad = 0) { const d = tono(c, -.6); for (let i = 0; i < n; i++) { const b = a + i * TAU / n; this.ln(cx + Math.cos(b) * (r - 3), cy + Math.sin(b) * (r - 3), cx + Math.cos(b) * (r - .6), cy + Math.sin(b) * (r - .6), d, 3); } this.ci(cx, cy, r - 1.4, d); for (let i = 0; i < n; i++) { const b = a + i * TAU / n; this.px(cx + Math.cos(b) * (r - 1.6), cy + Math.sin(b) * (r - 1.6), c); } this.ci(cx, cy, r - 2.4, tono(c, -.18)).ci(cx - .4, cy - .7, r - 3, c); if (rad) { for (let i = 0; i < rad; i++) { const b = a + (i + .5) * TAU / rad; this.ci(cx + Math.cos(b) * r * .5, cy + Math.sin(b) * r * .5, r * .2, d); } } return this.ci(cx, cy, r * hu + 1, tono(c, -.45)).ci(cx, cy, r * hu, tono(c, .5)); },
  lente(cx, cy, r, c = '#23356b') { return this.ci(cx, cy, r, '#14151d').ci(cx, cy, r - 1, '#4c505e').ci(cx, cy, r - 2, '#1a1c26').ci(cx, cy, r - 3.4, tono(c, -.35)).ci(cx, cy, (r - 3.4) * .72, c).ci(cx, cy, (r - 3.4) * .36, tono(c, -.6)).ci(cx - r * .28, cy - r * .32, Math.max(1, r * .16), '#dff0ff').ci(cx + r * .24, cy + r * .28, Math.max(.8, r * .08), '#8fb6e8'); },
  rejilla(x, y, w, h, c, p = 4) { for (let j = 0; j < h; j += p) for (let i = (j / p % 2) * (p / 2); i < w; i += p) this.r(x + i, y + j, 2, 2, tono(c, -.55)).px(x + i, y + j + 1, tono(c, -.3)); return this; },
  ranuras(x, y, w, n, dy, c, t = 2) { for (let i = 0; i < n; i++) this.r(x, y + i * dy, w, t, tono(c, -.55)).r(x, y + i * dy + t, w, 1, tono(c, .25)); return this; },
  cristal(x, y, w, h, c = '#1a2230', rad = 2) { return this.rr(x, y, w, h, rad, tono(c, -.6)).rr(x + 1, y + 1, w - 2, h - 2, rad - 1, c).de(() => { for (let i = 0; i < 5; i++) this.ln(x + w * .55 + i, y, x + w * .55 + i - h * .5, y + h, tono(c, .13)); for (let i = 0; i < 2; i++) this.ln(x + w * .55 + 9 + i, y, x + w * .55 + 9 + i - h * .5, y + h, tono(c, .13)); }); },
  pomo(cx, cy, r, c = NEG, a = -2.2) { this.ci(cx, cy + 1, r + 1, tono(c, -.7)).ci(cx, cy, r, tono(c, -.35)); for (let i = 0; i < 16; i++) { const b = i / 16 * TAU; this.px(cx + Math.cos(b) * (r - .8), cy + Math.sin(b) * (r - .8), tono(c, .25)); } return this.ci(cx, cy, r * .72, tono(c, .1)).ci(cx - .4, cy - .6, r * .62, tono(c, .22)).ln(cx + Math.cos(a) * r * .25, cy + Math.sin(a) * r * .25, cx + Math.cos(a) * r * .8, cy + Math.sin(a) * r * .8, '#fff6dc', r > 7 ? 2 : 1); },
  pegata(x, y, w, h, c, ls = [], k = '#23262e') { this.rr(x, y, w, h, 1, tono(c, -.3)).rr(x, y, w, h - 1, 1, c); ls.forEach((l, i) => this.tx(l, x + w / 2, y + 3 + i * 7, k, 1, 1)); return this; },
  barras(x, y, w, h, c = '#23262e', s = 3) { const R = azar(s); for (let i = 0; i < w;) { const a = 1 + Math.floor(R() * 2); this.r(x + i, y, a, h, c); i += a + 1 + Math.floor(R() * 2); } return this; },
  /* dígitos de siete segmentos */
  seg7(s, x, y, w, h, c, off) { const S = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g', E: 'afged', r: 'eg', o: 'cdeg', L: 'fed', H: 'fbegc', A: 'abcefg', ' ': '', P: 'abefg' }, t = Math.max(1, Math.round(w / 5)), m = (h - t) >> 1; for (const ch of String(s)) { if (ch === ':' || ch === '.') { if (ch === ':') this.r(x, y + h * .28, t, t, c); this.r(x, ch === ':' ? y + h * .66 : y + h - t, t, t, c); x += t + 2; continue; } const f = S[ch] || '', q = { a: [1, 0, w - 2, t], g: [1, m, w - 2, t], d: [1, h - t, w - 2, t], f: [0, 1, t, m - 1], b: [w - t, 1, t, m - 1], e: [0, m + 1, t, m - 1], c: [w - t, m + 1, t, m - 1] }; for (const k in q) { const [a, b, W, H] = q[k]; if (f.includes(k)) this.r(x + a, y + b, W, H, c); else if (off) this.r(x + a, y + b, W, H, off); } x += w + 2; } return this; },
  /* bobina de cinta */
  carrete(cx, cy, r, R, c = '#f1ead8', a = 0, cinta = '#4b2f22') { this.ci(cx, cy, R, tono(cinta, -.5)).ci(cx, cy, R - 1, cinta); for (let q = R - 3; q > r; q -= 3) this.ar(cx, cy, q, tono(cinta, .13)); this.ci(cx, cy, r, tono(c, -.45)).ci(cx, cy - .5, r - 1, c); this.ci(cx, cy, r * .62, '#1a1c25'); for (let i = 0; i < 6; i++) { const b = a + i * TAU / 6; this.ln(cx + Math.cos(b) * r * .72, cy + Math.sin(b) * r * .72, cx + Math.cos(b) * r * .42, cy + Math.sin(b) * r * .42, c, 2); } return this; },
  disco(cx, cy, r, c = '#d6dde6') { this.ci(cx, cy, r, tono(c, -.55)).ci(cx, cy, r - 1, c); this.de(() => { for (let i = 0; i < 26; i++) { const a = -.95 + i * .018, b = a + Math.PI; for (const q of [a, b]) this.ln(cx, cy, cx + Math.cos(q) * r, cy + Math.sin(q) * r, tono(c, .5)); } for (let i = 0; i < 18; i++) for (const q of [.55, .55 + Math.PI]) this.ln(cx, cy, cx + Math.cos(q + i * .02) * r, cy + Math.sin(q + i * .02) * r, tono(c, -.16)); }); return this.ar(cx, cy, r - 1, tono(c, -.3)); }
});

/* Cabezas de tornillo: ph estrella, tx torx, tri tres puntas, pl plano, hx allen, pe pentalobe */
const _tor = {};
function tornillo(r, k = 'ph', c = '#c4cbd5') {
  const id = r + k + c; if (_tor[id]) return _tor[id]; const n = r * 2 + 3, m = n / 2, p = new Pincel(n, n), d = tono(c, -.72);
  p.ci(m, m, r + .6, tono(c, -.66)).ci(m, m, r - .3, tono(c, -.2)).ci(m - .4, m - .6, r - .9, c).ci(m - r * .3, m - r * .4, Math.max(.7, r * .2), tono(c, .6));
  const L = Math.max(1, Math.round(r * .55)), M = Math.floor(m);
  if (k === 'ph') p.r(M - L, M, 2 * L + 1, 1, d).r(M, M - L, 1, 2 * L + 1, d); else if (k === 'pl') p.r(M - r + 1, M, 2 * r - 1, 1, d).r(M - r + 1, M + 1, 2 * r - 1, 1, tono(c, .5)); else if (k === 'tri') p.ln(M, M, M, M - L, d).ln(M, M, M - L, M + L, d).ln(M, M, M + L, M + L, d); else if (k === 'hx') p.ci(m, m, Math.max(1.4, r * .5), d); else { p.ci(m, m, Math.max(1.2, r * .42), d); const q = k === 'pe' ? 5 : 6; for (let i = 0; i < q; i++) p.px(m - .5 + Math.cos(i * TAU / q) * r * .52, m - .5 + Math.sin(i * TAU / q) * r * .52, d); }
  return _tor[id] = p.c;
}
