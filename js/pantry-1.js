/* Despensa, parte 1: carne, mar, huevos y verduras.
   I(id, nombre, categoría, radio, sabor, etiquetas, dibujo, extra)
   sabor: u umami, s sal, d dulce, p picante, a ácido, g graso, f fresco (0 a 5) */
const ING = {}, LIST = [];
function I(id, name, cat, r, fl, tags, draw, x) {
  const f = {}; fl.replace(/([usdpagf])(\d(?:\.\d)?)/g, (_, k, v) => f[k] = +v);
  ING[id] = Object.assign({ id, name, cat, r, fl: f, tags: tags ? tags.split(' ') : [], draw, kind: 'item' }, x);
  LIST.push(ING[id]);
}

/* ================= CARNE ================= */
I('chashu', 'Chashu de panceta', 'carne', 76, 'u4g4s2', 'carne cerdo', () => {
  const p = blob(68, 65, .05, 12); vol(p, '#f3d9b8', { b: 68 });
  inside(p, () => {
    line(p, 13, '#8a4a28'); line(p, 5, '#5f2d17');
    const sp = []; for (let i = 0; i < 60; i++) { const t = i / 60, a = t * TAU * 1.85 + 1, r = 6 + t * 50; sp.push([Math.cos(a) * r, Math.sin(a) * r * .95]); }
    line(sp, 15, '#b9714d'); line(sp, 11, '#cf8d69');
    for (let i = 0; i < 46; i++) { const q = pick(sp), a = Math.atan2(q[1], q[0]) + 1.6; at(q[0] + rnd(-4, 4), q[1] + rnd(-4, 4), a, () => line([[-6, 0], [0, rnd(-1, 1)], [6, 0]], 1.1, pick(['#e3b091', '#a65f3f', '#b87352']))); }
    dots(10, [1, 2.2], 50, 50, 'rgba(255,255,255,.55)');
  });
  gloss(-34, -36, 15, 5);
});
I('lomo', 'Chashu de lomo', 'carne', 74, 'u3g2s2', 'carne cerdo', () => {
  const p = blob(68, 50, .06, 10); vol(p, '#e9ab97', { b: 60 });
  inside(p, () => {
    line(p, 12, '#a8613f'); line(p, 5, '#7a3c22');
    for (let i = 0; i < 26; i++) { const x = rnd(-52, 52), y = rnd(-34, 34); line([[x - 9, y - 3], [x, y + rnd(-3, 3)], [x + 9, y + 3]], rnd(.8, 1.6), pick(['#f6cbbb', '#d38b75', '#f9ddd0'])); }
    dots(26, [.8, 1.8], 62, 45, '#3d1c10');
  });
  gloss(-30, -26, 13, 4);
});
I('kakuni', 'Kakuni glaseado', 'carne', 52, 'u4g5d2s2', 'carne cerdo', () => {
  const p = rrect(-42, -38, 84, 76, 13); vol(p, '#8b3f1c', { b: 45, d: 4 });
  inside(p, () => {
    [-26, -6, 15].forEach((y, i) => line([[-50, y + rnd(-3, 3)], [-15, y + rnd(-4, 4)], [18, y + rnd(-4, 4)], [50, y]], i === 1 ? 6 : 9, i % 2 ? '#b8683a' : '#e8b886'));
    for (let i = 0; i < 18; i++) { const x = rnd(-38, 38), y = rnd(-34, 34); line([[x - 7, y], [x + 7, y + rnd(-2, 2)]], 1, 'rgba(60,20,6,.45)'); }
    g.fillStyle = 'rgba(120,40,8,.28)'; g.fillRect(-60, -60, 120, 120);
  });
  gloss(-20, -27, 17, 4.5, -.05, .7); gloss(-33, -14, 3.5, 8, .05, .5);
});
I('bacon', 'Beicon crujiente', 'carne', 82, 'u3g4s4', 'carne cerdo', () => {
  const a = [], b = []; for (let i = 0; i <= 12; i++) { const x = -76 + i * 12.6, w = Math.sin(i * 1.15) * 6; a.push([x, -15 + w]); b.unshift([x, 15 + w + rnd(-2, 2)]); }
  const p = smooth([...a, ...b], true); vol(p, '#b23c2b', { b: 60 });
  inside(p, () => { [[-9, 5, '#f4d3ae'], [1, 4, '#e8b48d'], [9, 6, '#f6dcbc'], [14, 2, '#8c2a1c']].forEach(([o, w, c]) => { const q = []; for (let i = 0; i <= 12; i++) q.push([-76 + i * 12.6, o + Math.sin(i * 1.15) * 6 + rnd(-1.6, 1.6)]); line(q, w, c); }); });
});
I('picada', 'Carne picada picante', 'carne', 60, 'u4g3p3s2', 'carne cerdo picante', () => {
  dots(26, [2, 4], 52, 46, 'rgba(214,60,14,.5)');
  pile(54, 46, 40, () => { const c = pick(['#8c4a28', '#a35c34', '#7a3a1e', '#b56d40']); const p = blob(rnd(5, 9), rnd(4, 7), .25, 6); vol(p, c, { b: 8, d: 1.2, w: 1 }); });
  dots(12, [1.4, 2.4], 40, 34, '#e2431a'); dots(9, 1.6, 40, 34, '#7fb33c');
});
I('pollo', 'Chashu de pollo', 'carne', 62, 'u3g1s1', 'carne pollo', () => {
  const p = blob(55, 52, .05, 11); vol(p, '#f6e3c8', { b: 55 });
  inside(p, () => {
    line(p, 9, '#c98643'); line(p, 3.5, '#93551f');
    line(arcP(27, .4, 4.6, 3, 2), 2, '#e0bd94'); line(arcP(14, 2, 6, 5, 0), 2, '#e3c39c');
    for (let i = 0; i < 24; i++) { const x = rnd(-36, 36), y = rnd(-34, 34); line([[x - 5, y - 2], [x + 5, y + 2]], 1.1, 'rgba(214,176,133,.8)'); }
  });
  gloss(-26, -28, 11, 4);
});
I('karaage', 'Karaage', 'carne', 50, 'u3g4s2', 'carne pollo frito', () => {
  const p = blob(42, 36, .16, 9); crust(p, '#c2742c', 42, 90);
  inside(p, () => { for (let i = 0; i < 6; i++) { const q = blob(rnd(7, 13), rnd(6, 10), .2, 7, rnd(-26, 26), rnd(-22, 22)); g.globalAlpha = .55; vol(q, pick(['#e0a04e', '#a65a1d', '#d58b3b']), { b: 20, w: 0 }); g.globalAlpha = 1; } });
  gloss(-16, -17, 7, 3);
});
I('pechuga', 'Pechuga a la plancha', 'carne', 74, 'u2s1', 'carne pollo', () => {
  for (let i = 0; i < 5; i++) at(-48 + i * 24, i * 2 - 4, -.12 + i * .06, () => { const p = blob(17, 40, .05, 9); vol(p, '#f4e2c6', { b: 36 }); inside(p, () => { line(p, 7, '#b77a3a'); for (let k = 0; k < 7; k++) line([[-9, -26 + k * 9], [9, -23 + k * 9]], 1, 'rgba(208,170,122,.8)'); }); });
});
I('wagyu', 'Wagyu en lonchas', 'carne', 78, 'u5g5', 'carne ternera', () => {
  [[-14, -8, -.25], [12, 10, .2]].forEach(([x, y, r]) => at(x, y, r, () => {
    const p = blob(58, 36, .1, 11); vol(p, '#c93a44', { b: 55, hi: .2 });
    inside(p, () => { veins(26, 40, '#fbe3d8', 2); veins(18, 24, '#f7cfc3', 1.2); line(p, 5, '#fbe6d6'); });
  }));
  gloss(-34, -26, 12, 3, -.3, .5);
});
I('rosbif', 'Rosbif rosado', 'carne', 78, 'u4g2s1', 'carne ternera', () => {
  [[-26, -4, -.3], [0, 2, -.05], [27, 8, .2]].forEach(([x, y, r]) => at(x, y, r, () => {
    const p = blob(33, 46, .06, 10); vol(p, '#c85058', { b: 42 });
    inside(p, () => { g.fillStyle = rgrad(0, 0, 10, 46, '#d4606a', '#c6626080', '#8a4a34'); g.fillRect(-60, -60, 120, 120); line(p, 6, '#54291a'); for (let k = 0; k < 10; k++) { const yy = rnd(-34, 34), xx = rnd(-20, 20); line([[xx - 8, yy], [xx + 8, yy + 3]], 1, 'rgba(255,205,200,.45)'); } });
  }));
});
I('jamon', 'Jamón ibérico', 'carne', 72, 'u5s4g3', 'carne cerdo españa', () => {
  [[-8, -10, .1], [10, 12, -.25]].forEach(([x, y, r]) => at(x, y, r, () => {
    const p = blob(56, 27, .13, 12); vol(p, '#a8222f', { b: 50, hi: .25 });
    inside(p, () => { line(p, 8, '#f2cfae'); veins(12, 44, 'rgba(247,208,190,.8)', 1.6); g.globalAlpha = .3; line([[-50, 6], [-20, -6], [14, 7], [52, -4]], 10, '#5e0d18'); g.globalAlpha = 1; });
  }));
});
I('chorizo', 'Chorizo', 'carne', 38, 'u3s3g4p2', 'carne cerdo españa picante', () => {
  const p = blob(32, 31, .04, 11); vol(p, '#b52c18', { b: 32 });
  inside(p, () => { dots(20, [2, 4.5], 27, 26, ['#f1b996', '#e58f6c', '#f7d4bb']); dots(16, [1, 2.6], 28, 28, '#7c150c'); line(p, 4, '#6e130b'); });
  gloss(-12, -15, 7, 2.5);
});
I('salchicha', 'Salchicha', 'carne', 68, 'u3s3g3', 'carne cerdo', () => {
  const p = rrect(-60, -16, 120, 32, 16); vol(p, '#c5502c', { b: 40, d: 4 });
  inside(p, () => { for (let i = -2; i <= 2; i++) { line([[i * 21 - 7, -13], [i * 21 + 7, 13]], 5, '#7d2a12'); line([[i * 21 - 6, -11], [i * 21 + 7, 11]], 2.6, '#f0a583'); } });
  gloss(-10, -9, 38, 2.6, 0, .5);
});
I('pulpito', 'Salchicha pulpito', 'carne', 48, 'u3s3g3', 'carne cerdo kawaii', () => {
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .2, c = i % 2 ? .5 : -.5; tube([[Math.cos(a) * 14, Math.sin(a) * 14], [Math.cos(a) * 30, Math.sin(a) * 30], [Math.cos(a + c * .5) * 41, Math.sin(a + c * .5) * 41]], 9.5, '#dc4a34'); }
  vol(oval(24), '#e6563c', { b: 24, d: 4 });
  fill(oval(3.2, 4, -8, 0), '#2a0d08'); fill(oval(3.2, 4, 8, 0), '#2a0d08'); fill(oval(1.2, 1.2, -9, -1.5), '#fff'); fill(oval(1.2, 1.2, 7, -1.5), '#fff');
  line(arcP(4, .2, 2.9, 0, 5), 1.8, '#2a0d08'); gloss(-9, -13, 7, 3);
});
I('pato', 'Magret de pato', 'carne', 74, 'u4g4', 'carne pato', () => {
  for (let i = 0; i < 5; i++) at(-46 + i * 23, 3 - i * 1.5, .1, () => { const p = blob(16, 36, .06, 9); vol(p, '#b8434c', { b: 32 }); inside(p, () => { line([[-18, -30], [18, -29]], 17, '#f0d6ae'); line([[-18, -37], [18, -36]], 9, '#8c4a1d'); for (let k = 0; k < 5; k++) line([[-8, -10 + k * 9], [8, -8 + k * 9]], 1, 'rgba(255,190,180,.5)'); }); });
});
I('tonkatsu', 'Tonkatsu', 'carne', 84, 'u3g4s2', 'carne cerdo frito', () => {
  const p = blob(76, 46, .06, 11); crust(p, '#d08c35', 72, 190);
  inside(p, () => { for (let i = -2; i <= 2; i++) { line([[i * 26 - 3, -52], [i * 26 + 3, 52]], 5.5, '#7e4412'); line([[i * 26 - 1.5, -52], [i * 26 + 4.5, 52]], 2.6, '#f7e6cf'); } });
});
I('tsukune', 'Albóndiga tsukune', 'carne', 36, 'u3g2d1', 'carne pollo', () => {
  const p = blob(29, 28, .06, 9); vol(p, '#a85d2b', { b: 28, d: 4 }); inside(p, () => { dots(20, [1.5, 3.5], 25, 25, ['#8a4519', '#c47b42', '#7a3a14']); dots(5, 1.6, 22, 22, '#6f9d3a'); }); gloss(-10, -11, 9, 4, -.6, .7);
});
I('gyoza', 'Gyoza', 'carne', 58, 'u3g2s2', 'carne masa', () => {
  const pts = [[-50, 10], [-42, -14], [-20, -29], [0, -33], [20, -29], [42, -14], [50, 10], [28, 20], [0, 23], [-28, 20]];
  const p = smooth(pts, true); vol(p, '#f5e4bf', { b: 44 });
  inside(p, () => { line([[-52, 18], [0, 30], [52, 18]], 17, '#c07d2e'); line([[-52, 24], [0, 34], [52, 24]], 11, '#8d5216'); });
  for (let i = 0; i < 7; i++) { const a = -2.75 + i * .4; line([[Math.cos(a) * 46, 8 + Math.sin(a) * 38], [Math.cos(a + .12) * 33, 10 + Math.sin(a + .12) * 25]], 3.4, '#c9a86c'); line([[Math.cos(a) * 45 - 1.5, 7 + Math.sin(a) * 37], [Math.cos(a + .12) * 33 - 1.5, 9 + Math.sin(a + .12) * 25]], 1.5, '#fff8e4'); }
});
I('wonton', 'Wonton de gamba', 'carne', 48, 'u3s1', 'mar masa', () => {
  const w = blob(42, 36, .2, 9); vol(w, '#f6ead0', { b: 40 }); inside(w, () => { for (let i = 0; i < 9; i++) { const a = rnd(TAU); line([[Math.cos(a) * 16, Math.sin(a) * 14], [Math.cos(a) * 42, Math.sin(a) * 38]], 1.6, 'rgba(190,160,110,.6)'); } });
  const p = blob(19, 17, .06, 8); fill(p, 'rgba(240,140,110,.75)'); gloss(-6, -7, 7, 3); line(p, 1.2, 'rgba(180,120,70,.6)');
});
I('costilla', 'Costilla lacada', 'carne', 84, 'u4g4d2', 'carne cerdo', () => {
  [-1, 1].forEach(k => { vol(rrect(k > 0 ? 46 : -80, -9, 34, 18, 9), '#f2e6cd', { b: 20 }); });
  const p = blob(60, 32, .08, 11); vol(p, '#7a2f12', { b: 48, d: 4 });
  inside(p, () => { for (let i = 0; i < 26; i++) { const x = rnd(-50, 50), y = rnd(-24, 24); line([[x - 10, y], [x + 10, y + rnd(-3, 3)]], 2, pick(['#96431d', '#5c1f0a', '#ab5828'])); } dots(16, 1.8, 48, 22, '#f5e3bd'); });
  gloss(-16, -17, 24, 4, -.1, .55);
});

/* ================= MAR ================= */
I('naruto', 'Narutomaki', 'mar', 40, 'u2', 'mar pescado kawaii', () => {
  const p = petals(14, 36, .13); vol(p, '#fffdf6', { b: 34, lo: .18, ol: '#b9a58f' });
  const s = []; for (let i = 0; i < 44; i++) { const t = i / 43, a = t * TAU * 1.7 - 1, r = 2 + t * 22; s.push([Math.cos(a) * r, Math.sin(a) * r]); } line(s, 5.4, '#f0609a'); line(s, 1.6, '#ff9cc2');
});
I('kamaboko', 'Kamaboko', 'mar', 46, 'u2', 'mar pescado kawaii', () => {
  const p = new Path2D('M-38 20 C-42 -34 42 -34 38 20 Q38 26 31 26 L-31 26 Q-38 26 -38 20Z'); vol(p, '#fffdf4', { b: 36, lo: .16, ol: '#c98ba0' });
  inside(p, () => { line(new Path2D('M-38 26 C-42 -36 42 -36 38 26'), 13, '#f47fa8'); line(new Path2D('M-38 26 C-42 -36 42 -36 38 26'), 4, '#ffb0cb'); });
});
I('gamba', 'Gamba cocida', 'mar', 50, 'u3s1d1', 'mar marisco', () => {
  const q = []; for (let i = 0; i <= 8; i++) { const t = i / 8, a = -2.5 + t * 4.4; q.push([Math.cos(a) * 26, Math.sin(a) * 26, lerp(17, 7.5, t), a]); }
  const e = q[8]; at(e[0], e[1], e[3] + 1.7, () => { [-.5, 0, .5].forEach(r => at(0, 0, r, () => vol(oval(5, 13, 0, 13), '#e85a2c', { b: 14, w: 1 }))); });
  for (let i = 8; i >= 0; i--) { const [x, y, w] = q[i]; vol(oval(w, w, x, y), i % 2 ? '#fbd9c2' : '#f58f5e', { b: 26, w: 1.3 }); }
  for (let i = 0; i < 8; i++) { const [x, y, w, a] = q[i]; at(x, y, a, () => line([[w * .1, -3], [w * .8, 0]], 2.4, '#ec6434')); }
  gloss(-22, -20, 7, 3);
});
I('ebiten', 'Tempura de gamba', 'mar', 84, 'u3g3', 'mar marisco frito', () => {
  at(62, 0, 0, () => [-.45, .1, .55].forEach(r => at(0, 0, r, () => vol(oval(16, 7, 10, 0), '#e2461f', { b: 14 }))));
  const p = smooth([[-78, 0], [-62, -18], [-20, -21], [30, -16], [64, -8], [66, 7], [30, 17], [-22, 21], [-62, 17]], true); crust(p, '#e3b157', 66, 170);
  for (let i = 0; i < 16; i++) { const x = rnd(-66, 50), s = R() < .5 ? -1 : 1; vol(blob(rnd(3, 7), rnd(3, 5), .3, 6, x, s * rnd(16, 22)), '#edc573', { b: 8, w: 1 }); }
});
I('vieira', 'Vieira sellada', 'mar', 38, 'u4d2', 'mar marisco', () => {
  const p = blob(32, 31, .03, 11); vol(p, '#f7e3c2', { b: 32 }); inside(p, () => { g.fillStyle = rgrad(0, 0, 4, 33, 'rgba(190,110,40,.75)', 'rgba(216,150,78,.45)', 'rgba(255,240,214,0)'); g.fillRect(-40, -40, 80, 80); [-14, 0, 14].forEach(k => { line([[k - 26, -26], [k + 26, 26]], 2.4, 'rgba(110,52,12,.7)'); }); }); gloss(-13, -15, 7, 3);
});
I('salmon', 'Salmón', 'mar', 66, 'u3g3', 'mar pescado', () => {
  const p = smooth([[-58, -8], [-44, -24], [10, -27], [52, -22], [59, 0], [46, 21], [-6, 26], [-50, 22]], true); vol(p, '#f7793f', { b: 50 });
  inside(p, () => { for (let i = -3; i <= 4; i++) line([[i * 18 - 12, -30], [i * 18 + 3, -8], [i * 18 - 4, 12], [i * 18 - 16, 32]], 3, 'rgba(255,220,190,.9)'); }); gloss(-28, -17, 14, 3.4, -.1);
});
I('atun', 'Tataki de atún', 'mar', 70, 'u4', 'mar pescado', () => {
  for (let i = 0; i < 4; i++) at(-42 + i * 28, 0, .16, () => { const p = rrect(-16, -31, 32, 62, 11); vol(p, '#b3203c', { b: 30 }); inside(p, () => { line(p, 9, '#d79c84'); line(p, 4, '#7a4a38'); line([[-8, -18], [3, 0], [-6, 20]], 1.4, 'rgba(255,170,180,.6)'); line([[4, -20], [10, 0], [4, 18]], 1.2, 'rgba(255,170,180,.5)'); }); });
});
I('pulpo', 'Tentáculo de pulpo', 'mar', 66, 'u4s1', 'mar marisco españa', () => {
  const q = []; for (let i = 0; i <= 40; i++) { const t = i / 40, a = .6 + t * 7.4, r = 54 * (1 - t * .8); q.push([Math.cos(a) * r, Math.sin(a) * r, lerp(13, 3, t), a]); }
  q.forEach(([x, y, w]) => fill(oval(w + 1.4, undefined, x, y), '#4c1226')); q.forEach(([x, y, w]) => fill(oval(w, undefined, x, y), '#a33a56'));
  q.forEach(([x, y, w, a]) => fill(oval(w * .55, undefined, x + Math.cos(a) * w * .35, y + Math.sin(a) * w * .35), '#c4657c'));
  q.forEach(([x, y, w, a], i) => { if (i % 2) return; const k = w * .52; const X = x - Math.cos(a) * w * .5, Y = y - Math.sin(a) * w * .5; fill(oval(k, undefined, X, Y), '#7a2039'); fill(oval(k * .78, undefined, X, Y), '#ffdfe0'); fill(oval(k * .32, undefined, X, Y), '#c98291'); });
});
I('calamar', 'Anilla de calamar', 'mar', 36, 'u2', 'mar marisco', () => {
  const p = new Path2D(); p.addPath(blob(30, 28, .05, 10)); line(arcP(22, 0, TAU), 15.5, '#a58c94'); line(arcP(22, 0, TAU), 13, '#fbf3ee'); line(arcP(26.5, 0, TAU), 3, 'rgba(196,120,160,.55)'); line(arcP(22, 3.5, 5.2), 4, '#ffffff');
});
I('mejillon', 'Mejillón', 'mar', 50, 'u3s2', 'mar marisco', () => {
  const p = new Path2D('M-42 6 C-36 -30 14 -34 42 -8 C46 8 26 28 -6 26 C-28 25 -42 18 -42 6Z'); vol(p, '#1f2a44', { b: 42, d: 4, hi: .2 });
  inside(p, () => { const q = new Path2D('M-34 5 C-28 -22 12 -25 35 -6 C36 8 20 20 -6 19 C-24 18 -34 14 -34 5Z'); fill(q, '#c5cfe0'); vol(blob(27, 14, .12, 9, 3, -1), '#ef8d33', { b: 24 }); line([[-20, 2], [2, 6], [24, 0]], 2.4, '#a54d10'); }); gloss(-2, -8, 9, 2.6, -.2);
});
I('almeja', 'Almeja', 'mar', 44, 'u3s2', 'mar marisco', () => {
  const p = petals(1, 38, .02); vol(p, '#e8d5b5', { b: 38 }); inside(p, () => { for (let r = 12; r < 60; r += 8) line(arcP(r, 0, TAU, 0, 30), 2.4, r % 16 ? '#b98d5b' : '#8d6237'); });
  vol(blob(24, 17, .08, 9, 0, -4), '#f8e7c9', { b: 22 }); vol(blob(12, 8, .1, 8, 3, -3), '#eab16d', { b: 12, w: 1 });
});
I('surimi', 'Palito de cangrejo', 'mar', 56, 'u2d1', 'mar pescado', () => {
  const p = rrect(-50, -13, 100, 26, 8); vol(p, '#fff6ee', { b: 34, lo: .2, ol: '#a5583f' }); inside(p, () => { g.fillStyle = '#e5422b'; g.fillRect(-60, -16, 120, 15); for (let i = -10; i < 12; i++) line([[i * 10, -14], [i * 10 + 9, 14]], 1.1, 'rgba(255,255,255,.55)'); line([[-52, -1], [52, -1]], 2, '#f5a08c'); });
});
I('cangrejo', 'Cangrejito', 'mar', 72, 'u4s2', 'mar marisco kawaii', () => {
  [-1, 1].forEach(s => { for (let i = 0; i < 4; i++) { const a = -.15 + i * .38; tube([[s * 26, 6 + i * 4], [s * (44 + Math.cos(a) * 8), -2 + i * 14], [s * (54 + (i === 3 ? -6 : 0)), 14 + i * 14]], 6, '#d63a1e'); }
    tube([[s * 24, -12], [s * 42, -24], [s * 40, -42]], 9, '#d63a1e'); at(s * 38, -50, s * .25, () => { vol(blob(12, 15, .04, 9), '#e4482a', { b: 14 }); fill(poly([[-2.5, -18], [2.5, -18], [0, -3]]), '#7a1407'); }); });
  const p = blob(35, 28, .03, 12); vol(p, '#e4482a', { b: 34, d: 4 }); inside(p, () => { dots(16, [1, 2.4], 26, 20, '#f8a27e'); line(arcP(22, .4, 2.7, 0, -4), 2, '#a82410'); });
  [-1, 1].forEach(s => { fill(oval(4.6, undefined, s * 9, -25), '#fff'); fill(oval(2.6, undefined, s * 9, -26), '#1a0a06'); }); gloss(-14, -12, 9, 4);
});
I('langosta', 'Bogavante', 'mar', 104, 'u5s2d1', 'mar marisco lujo', () => {
  g.scale(1.15, 1.15);
  [-1, 1].forEach(s => { line([[s * 5, -46], [s * 26, -66], [s * 54, -60]], 2, '#b32a12'); for (let i = 0; i < 3; i++) tube([[s * 14, -10 + i * 11], [s * 32, -6 + i * 13], [s * 40, 8 + i * 13]], 4, '#c22f16'); tube([[s * 14, -26], [s * 32, -34], [s * 34, -48]], 9, '#c22f16'); at(s * 35, -60, s * .1, () => { vol(blob(14, 21, .05, 10), '#dd3c1c', { b: 20 }); fill(poly([[-3, -25], [3, -25], [s * 1, -5]]), '#6e1206'); }); });
  for (let i = 0; i < 3; i++) at(0, 76, (i - 1) * .55, () => vol(oval(8, 15, 0, 10), '#dd3c1c', { b: 14 }));
  for (let i = 4; i >= 0; i--) vol(oval(19 - i * 1.7, 9.5, 0, 20 + i * 12), i % 2 ? '#cf3417' : '#e4492a', { b: 20 });
  const p = blob(20, 36, .02, 12, 0, -14); vol(p, '#dd3c1c', { b: 34, d: 4 }); line([[0, -44], [0, 14]], 1.8, '#8d1b09'); fill(oval(3, undefined, -8, -42), '#1a0a06'); fill(oval(3, undefined, 8, -42), '#1a0a06'); gloss(-9, -24, 4, 12, .1);
});
I('ikura', 'Huevas de salmón', 'mar', 42, 'u3s3', 'mar', () => pile(34, 31, 29, () => { vol(oval(7.6), '#f4501e', { b: 7, d: 1.6, w: .9 }); fill(oval(3, undefined, 1, 1.4), 'rgba(170,20,0,.55)'); fill(oval(2.1, undefined, -2.4, -2.8), 'rgba(255,255,255,.9)'); }));
I('uni', 'Erizo de mar', 'mar', 44, 'u5s2g1', 'mar lujo', () => { [-1, 0, 1].forEach(k => at(k * 20, Math.abs(k) * 3, k * .14, () => { const p = blob(12, 34, .06, 11); vol(p, '#eb9a22', { b: 28 }); inside(p, () => { for (let i = 0; i < 70; i++) fill(oval(rnd(1.2, 2.4), undefined, rnd(-12, 12), rnd(-34, 34)), pick(['#f8bd55', '#d07a0e', '#ffd685'])); line([[0, -30], [0, 30]], 1.6, 'rgba(150,75,0,.5)'); }); })); });
I('anguila', 'Anguila unagi', 'mar', 68, 'u4d3g3', 'mar pescado', () => {
  const p = rrect(-60, -26, 120, 52, 11); vol(p, '#8a4215', { b: 50, d: 4 }); inside(p, () => { line([[-62, 0], [0, 2], [62, 0]], 3, '#5a2407'); for (let i = -11; i < 12; i++) line([[i * 6, 2], [i * 6 + 5, -26]], 1.6, i % 2 ? '#a9591f' : '#6e2f0c'); for (let i = -11; i < 12; i++) line([[i * 6, 2], [i * 6 + 5, 27]], 1.6, i % 2 ? '#a9591f' : '#6e2f0c'); }); gloss(-10, -17, 34, 4, -.03, .5); dots(14, 1.7, 50, 20, '#fff0cd');
});
I('ostra', 'Ostra', 'mar', 54, 'u4s3', 'mar marisco lujo', () => {
  const p = blob(47, 37, .13, 13); vol(p, '#8b8a86', { b: 44 }); inside(p, () => { line(p, 9, '#5d5b58'); line(p, 3, '#c7c4bb'); }); fill(blob(37, 27, .06, 11), '#e9ecea'); vol(blob(27, 18, .12, 9, -2, 2), '#d5cdb8', { b: 24, w: 1 }); line(blob(24, 15, .16, 10, -2, 2), 2.4, 'rgba(60,60,58,.55)'); vol(oval(6.5, undefined, 20, -9), '#fbf5f2', { b: 7, w: .8 }); gloss(18, -11, 2.4, 2, 0, 1);
});
I('mentaiko', 'Mentaiko', 'mar', 54, 'u3s4p2', 'mar picante', () => { const p = smooth([[-48, 2], [-34, -14], [6, -17], [40, -11], [49, 2], [36, 14], [-4, 16], [-36, 14]], true); vol(p, '#ef6a62', { b: 40 }); inside(p, () => { dots(90, [.8, 1.7], 46, 15, ['#ff9b90', '#d43f3c', '#ffc1b8']); veins(5, 34, 'rgba(180,20,30,.55)', 1.3); }); gloss(-14, -9, 15, 2.8, -.08); });
I('chikuwa', 'Chikuwa', 'mar', 34, 'u2', 'mar pescado', () => { vol(oval(27), '#c98b46', { b: 26 }); inside(oval(27), () => dots(14, [2, 5], 26, 26, 'rgba(120,64,16,.35)')); fill(oval(21.5), '#fdf5e4'); fill(oval(9.5), '#7d5a37'); fill(oval(8, 8, 1.2, 1.2), '#4a2f18'); line(arcP(16, 3.4, 5), 3, '#ffffff'); });
I('boqueron', 'Boquerón', 'mar', 58, 'u3s2', 'mar pescado españa', () => { fill(poly([[40, 0], [54, -12], [50, 0], [54, 12]]), '#6d8597'); const p = new Path2D('M-52 0 C-38 -16 14 -14 44 -2 L44 3 C14 14 -38 14 -52 0Z'); vol(p, '#c6d3da', { b: 40 }); inside(p, () => { g.fillStyle = '#4b6c86'; g.fillRect(-60, -18, 120, 12); line([[-34, -4], [40, 0]], 2.4, '#f4fafd'); }); fill(oval(4, undefined, -38, -2), '#fff'); fill(oval(2.3, undefined, -38, -2), '#111'); line(arcP(9, -1, 1, -38, 0), 1.3, '#58707f'); });

/* ================= HUEVOS ================= */
const eggHalf = (o, w, y, r = 1) => { g.scale(r, r); const p = new Path2D('M0 -50 C27 -50 41 -14 41 9 C41 34 23 50 0 50 C-23 50 -41 34 -41 9 C-41 -14 -27 -50 0 -50Z'); vol(p, w, { b: 48, lo: .2, ol: sh(o, -.35) }); inside(p, () => { line(p, 8, o); line(p, 3, sh(o, -.2)); }); y(); gloss(-23, -21, 5, 11, .4, .55); };
I('ajitama', 'Ajitama a medias', 'huevo', 54, 'u3s2g2', 'huevo', () => eggHalf('#c98e52', '#fbf0da', () => { const p = blob(25, 25, .04, 10, 0, 8); vol(p, '#f38a14', { b: 26, ol: '#b85a06' }); inside(p, () => { g.fillStyle = rgrad(-3, 5, 2, 25, '#ffb033', 'rgba(247,140,20,.4)', 'rgba(214,92,4,.55)'); g.fillRect(-40, -40, 80, 90); }); gloss(-8, -1, 8, 4.5, -.5, .75); }));
I('ajitama_e', 'Huevo marinado entero', 'huevo', 54, 'u3s2g2', 'huevo', () => { const p = new Path2D('M0 -48 C26 -48 39 -14 39 9 C39 33 22 48 0 48 C-22 48 -39 33 -39 9 C-39 -14 -26 -48 0 -48Z'); vol(p, '#b87436', { b: 44, d: 5 }); inside(p, () => dots(7, [6, 13], 34, 40, 'rgba(120,62,16,.2)')); gloss(-16, -19, 7, 13, .5, .6); }, { cutTo: 'ajitama' });
I('duro', 'Huevo duro a medias', 'huevo', 54, 'u2', 'huevo', () => eggHalf('#efe6d6', '#ffffff', () => { const p = blob(23, 23, .03, 10, 0, 8); vol(p, '#ffd23e', { b: 24, ol: '#c79a1c' }); inside(p, () => dots(26, [.8, 1.6], 20, 20, ['#ffe58a', '#e8b11e'], 0, 8)); }));
I('duro_e', 'Huevo cocido entero', 'huevo', 54, 'u2', 'huevo', () => { const p = new Path2D('M0 -48 C26 -48 39 -14 39 9 C39 33 22 48 0 48 C-22 48 -39 33 -39 9 C-39 -14 -26 -48 0 -48Z'); vol(p, '#fdf8ec', { b: 44, d: 5, lo: .24, ol: '#a99b82' }); gloss(-16, -19, 7, 13, .5, .9); }, { cutTo: 'duro' });
I('onsen', 'Huevo onsen', 'huevo', 58, 'u3g2', 'huevo', () => { const w = blob(50, 45, .1, 11); fill(w, 'rgba(255,255,255,.78)'); vol(blob(42, 37, .1, 10), '#fffdf6', { b: 40, lo: .12, w: 0 }); line(w, 1.2, 'rgba(180,165,140,.7)'); const y = oval(21, 20, 2, 1); fill(oval(23.5, 22.5, 2, 1), 'rgba(255,214,140,.65)'); vol(y, '#f9a11f', { b: 21, w: 0 }); gloss(-5, -7, 7, 4, -.5, .85); });
I('frito', 'Huevo frito', 'huevo', 76, 'u2g3s1', 'huevo', () => { const p = blob(66, 58, .15, 13); vol(p, '#fffdf5', { b: 60, lo: .14, ol: '#8a5a22' }); inside(p, () => { line(p, 7, 'rgba(196,128,44,.75)'); line(p, 3, '#8f551a'); dots(9, [3, 6], 52, 46, 'rgba(226,210,176,.45)'); }); vol(oval(25, 25, 4, 2), '#ffb01c', { b: 26, d: 4, ol: '#d17c05' }); gloss(-5, -8, 8, 5, -.5, .9); });
I('yema', 'Yema cruda', 'huevo', 30, 'u3g3', 'huevo', () => { vol(oval(24), '#ff9e12', { b: 24, d: 4, ol: '#c96a00' }); gloss(-8, -9, 7, 4.5, -.6, .95); gloss(9, 11, 4, 2, -.7, .4); });
I('codorniz', 'Huevo de codorniz', 'huevo', 34, 'u2', 'huevo', () => eggHalf('#f1e7d6', '#ffffff', () => vol(oval(21, undefined, 0, 7), '#ffc02e', { b: 22 }), .58));
I('tamago', 'Tamagoyaki', 'huevo', 54, 'u1d3', 'huevo dulce', () => { [[-14, -12], [12, 13]].forEach(([x, y]) => at(x, y, .12, () => { const p = rrect(-34, -21, 68, 42, 9); vol(p, '#ffd24c', { b: 34 }); inside(p, () => { [0, 7, 14].forEach(k => line(rrect(-27 + k * 1.5, -15 + k * .8, 54 - k * 3, 30 - k * 1.7, 6), 1.8, k % 2 ? '#e0a01c' : '#c88512')); }); })); });
I('kinshi', 'Tortilla en tiras', 'huevo', 58, 'u1d1', 'huevo', () => pile(46, 34, 30, () => { const l = rnd(16, 27); tube([[-l, 0], [-l / 3, rnd(-6, 6)], [l / 3, rnd(-6, 6)], [l, rnd(-3, 3)]], 4.4, pick(['#ffd74f', '#ffcb2e', '#ffe278'])); }));
I('centenario', 'Huevo centenario', 'huevo', 54, 'u4s2', 'huevo raro', () => eggHalf('#3a2413', '#6b4a22', () => { inside(oval(38, 46), () => { g.fillStyle = 'rgba(40,20,5,.35)'; g.fillRect(-60, -60, 120, 120); }); const p = blob(25, 25, .04, 10, 0, 8); vol(p, '#34433d', { b: 26 }); inside(p, () => { line(p, 6, '#5d6f5b'); g.fillStyle = rgrad(-2, 8, 1, 14, '#141b18', 'rgba(20,27,24,0)'); g.fillRect(-40, -40, 80, 90); }); }));
I('pollito', 'Huevo pollito', 'huevo', 50, 'u2', 'huevo kawaii', () => { at(0, -39, 0, () => [-.6, 0, .6].forEach(r => at(0, 4, r, () => fill(oval(4, 9, 0, -5), '#e8402a')))); [-1, 1].forEach(s => vol(oval(9, 14, s * 33, 8, s * .5), '#ffcf3a', { b: 14 })); vol(oval(35, 40, 0, 4), '#ffdf55', { b: 38, d: 4 }); [-1, 1].forEach(s => { fill(oval(4, 4.8, s * 13, -2), '#26120a'); fill(oval(1.5, undefined, s * 13 - 1.3, -3.6), '#fff'); fill(oval(6, 4, s * 20, 8), 'rgba(246,110,90,.6)'); }); vol(poly([[-7, 4], [7, 4], [0, 13]]), '#f0831d', { b: 8, w: 1.1 }); gloss(-15, -22, 8, 4); });

/* ================= VERDURAS ================= */
I('negi', 'Rodajas de puerro', 'verdura', 50, 'f3u1', 'veg', () => { pile(15, 36, 34, () => { const r = rnd(8, 13), c = pick(['#cfe6a3', '#eef6d8', '#a9cf6c']); fill(oval(r + 1), sh('#7fae3f', -.3)); fill(oval(r), c); line(arcP(r * .72, 0, TAU), 1.4, '#8fbf4c'); line(arcP(r * .42, 0, TAU), 1.4, '#a9d068'); fill(oval(r * .2), '#6d9a35'); }); });
I('shiraga', 'Hilos de cebolleta', 'verdura', 56, 'f3', 'veg', () => pile(60, 26, 24, () => { const l = rnd(18, 32), k = rnd(-14, 14); tube([[-l, 0], [-l / 3, k], [l / 3, k * .6], [l, -k * .5]], 2.6, pick(['#fdfdf2', '#f4f8e2', '#dcebb8', '#ffffff']), { ol: '#8e9f63' }); }));
I('cebollino', 'Puñado de cebolleta', 'verdura', 50, 'f4', 'veg', () => pile(56, 38, 34, () => { const r = rnd(4.5, 6.8); g.scale(1, rnd(.6, 1)); line(arcP(r, 0, TAU), 4.6, '#356b17'); line(arcP(r, 0, TAU), 3.1, pick(['#6fbb2f', '#8fd048', '#57a324'])); }));
I('menma', 'Menma (bambú)', 'verdura', 62, 'u3s2', 'veg vegano', () => { for (let i = 0; i < 6; i++) at(rnd(-8, 8), -30 + i * 12, rnd(-.16, .16), () => { const p = rrect(-48, -9, 96, 18, 4); vol(p, pick(['#c98f3f', '#d9a552', '#b87f33']), { b: 34 }); inside(p, () => { for (let k = 0; k < 4; k++) line([[-46, -6 + k * 4], [0, -6 + k * 4 + rnd(-1, 1)], [46, -6 + k * 4]], 1, 'rgba(110,64,14,.5)'); }); gloss(-20, -5, 15, 1.8, 0, .5); }); });
const kern = (s = 1) => { const p = new Path2D(`M0 ${8 * s} C${-8 * s} ${5 * s} ${-8 * s} ${-7 * s} 0 ${-7 * s} C${8 * s} ${-7 * s} ${8 * s} ${5 * s} 0 ${8 * s}Z`); vol(p, pick(['#ffd42e', '#ffc414', '#ffe05e']), { b: 9, d: 1.6, w: 1, ol: '#b57c00' }); fill(oval(1.8 * s, 1.3 * s, 0, 5.5 * s), '#fff3b8'); };
I('maiz', 'Montón de maíz', 'verdura', 50, 'd3', 'veg', () => pile(44, 36, 32, () => kern()));
I('mazorca', 'Rodaja de mazorca', 'verdura', 46, 'd3', 'veg', () => { for (let i = 0; i < 16; i++) at(0, 0, i / 16 * TAU, () => at(0, -31, 0, () => kern(1.12))); vol(oval(24), '#fbeebc', { b: 22, w: 1 }); for (let i = 0; i < 16; i++) at(0, 0, i / 16 * TAU, () => line([[0, -12], [0, -21]], 2, '#dcb95c')); fill(oval(9), '#efd58b'); });
I('brotes', 'Brotes de soja', 'verdura', 66, 'f2', 'veg', () => pile(30, 34, 28, () => { const l = rnd(22, 34), k = rnd(-14, 14); const q = [[-l, 0], [-l / 3, k], [l / 3, k], [l, 0]]; tube(q, 4.8, '#fbf8ea', { ol: '#a89f79' }); vol(oval(6, 4.4, l, 0, .5), '#e9d35a', { b: 6, w: 1 }); line([[-l, 0], [-l - 7, rnd(-4, 4)]], 1.2, '#c9b98a'); }));
const leafy = (n, c, st, L = 40) => { for (let i = 0; i < n; i++) at(rnd(-9, 9), rnd(-9, 9), rnd(TAU), () => { line([[0, 0], [L * .5, 0]], 3.4, st); const p = blob(L * .5, L * .3, .13, 9, L * .66, 0); vol(p, pick(c), { b: L * .7 }); line([[L * .22, 0], [L * 1.05, 0]], 1.3, al(st, .8)); [-1, 1].forEach(s => { line([[L * .5, 0], [L * .72, s * L * .2]], 1, al(st, .7)); line([[L * .7, 0], [L * .9, s * L * .15]], 1, al(st, .7)); }); }); };
I('espinaca', 'Espinacas', 'verdura', 58, 'f2u1', 'veg verde', () => leafy(13, ['#2f6b22', '#3c7d2a', '#24561b'], '#9cc36a', 42));
I('bokchoy', 'Bok choy', 'verdura', 74, 'f2', 'veg verde', () => { [-.62, .62, -.3, .3, 0].forEach((r, i) => at(0, 34, r, () => { const p = blob(i > 3 ? 17 : 19, 26, .1, 10, 0, -68); vol(p, i > 3 ? '#5aa23a' : '#3f8a2c', { b: 90, hi: .1 }); line([[0, -40], [0, -90]], 3, '#cfe8a9'); [-1, 1].forEach(s => line([[0, -60], [s * 12, -76]], 1.4, '#a9d482')); const q = new Path2D('M-10 6 C-15 -20 -9 -44 -3 -56 L3 -56 C9 -44 15 -20 10 6Z'); vol(q, '#f1f6df', { b: 40, lo: .16, ol: '#93a86b' }); })); vol(oval(15, 8, 0, 39), '#e4edc6', { b: 14 }); });
I('col', 'Col salteada', 'verdura', 62, 'd1f1', 'veg', () => pile(17, 34, 30, () => { const p = blob(rnd(13, 21), rnd(10, 16), .2, 8); vol(p, pick(['#d9ecab', '#bddc80', '#eef5d3', '#a5cd63']), { b: 18 }); line([[-12, 0], [0, 2], [13, -1]], 2, 'rgba(255,255,255,.75)'); }));
I('zanahoria_f', 'Flor de zanahoria', 'verdura', 38, 'd2', 'veg kawaii', () => { const p = petals(5, 34, .34, .3); vol(p, '#f6821f', { b: 32 }); for (let i = 0; i < 5; i++) at(0, 0, i / 5 * TAU + .3, () => line([[8, 0], [24, 0]], 2, '#ffb566')); vol(oval(7), '#ffb25a', { b: 7, w: 1 }); });
I('zanahoria', 'Zanahoria en rodaja', 'verdura', 34, 'd2', 'veg', () => { const p = blob(28, 28, .03, 11); vol(p, '#f27f1c', { b: 28 }); line(blob(16, 16, .1, 9), 2, '#ffb765'); for (let i = 0; i < 12; i++) at(0, 0, i / 12 * TAU, () => line([[17, 0], [23, 0]], 1.4, '#ffaf57')); fill(oval(5), '#ffc27a'); });
I('sandiarab', 'Rábano sandía', 'verdura', 42, 'f3', 'veg', () => { const p = blob(36, 36, .025, 12); vol(p, '#e7f0c4', { b: 36 }); inside(p, () => { fill(blob(29, 29, .03, 12), '#e6447f'); for (let i = 0; i < 26; i++) at(0, 0, i / 26 * TAU, () => line([[8, 0], [27, rnd(-1, 1)]], 1.3, i % 2 ? '#ff8db3' : '#c22a63')); fill(oval(7), '#f7a1bf'); }); });
I('daikon', 'Daikon', 'verdura', 40, 'f2', 'veg', () => { const p = blob(34, 34, .02, 12); vol(p, '#f8f6ea', { b: 34, lo: .16, ol: '#a9a68a' }); line(blob(26, 26, .02, 12), 1.4, '#d8d6be'); for (let i = 0; i < 18; i++) at(0, 0, i / 18 * TAU, () => line([[8, 0], [23, 0]], 1, 'rgba(200,198,172,.8)')); });
I('brocoli', 'Brócoli', 'verdura', 48, 'f2', 'veg verde', () => { vol(rrect(-9, 8, 18, 34, 7), '#a5c96a', { b: 24 }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; vol(blob(13, 12, .1, 8, Math.cos(a) * 25, Math.sin(a) * 20 - 8), pick(['#3f8a2a', '#357a22']), { b: 32, hi: .15 }); } vol(blob(22, 18, .08, 10, 0, -9), '#4b9a33', { b: 26 }); dots(150, [1, 2.3], 35, 29, ['#6cb64a', '#2c651b', '#85c95f', '#3c8227'], 0, -8); });
I('cherry', 'Tomate cherry', 'verdura', 34, 'a2d2f1', 'veg', () => { const p = blob(27, 26, .03, 10); vol(p, '#e5321f', { b: 27 }); inside(p, () => { fill(blob(20, 19, .05, 10), '#f4694c'); [0, 2.1, 4.2].forEach(a => at(0, 0, a, () => { vol(blob(9, 6, .1, 8, 11, 0), '#d9371d', { b: 14, w: 0 }); [[8, -2], [13, 1], [10, 3]].forEach(q => fill(oval(2.2, 1.4, q[0], q[1], .4), '#ffe2a1')); })); }); gloss(-13, -14, 6, 2.6); });
I('pimiento', 'Aro de pimiento', 'verdura', 42, 'd2f1', 'veg', () => { const p = petals(4, 32, .2, .4); line(p, 11, '#7a100a'); line(p, 8.6, '#df2a1c'); g.save(); g.translate(-1.4, -1.4); line(p, 2.4, '#ff8d78'); g.restore(); });
I('jalapeno', 'Jalapeño', 'verdura', 28, 'p4f1', 'veg picante', () => { const p = blob(22, 21, .05, 9); vol(p, '#4b9a26', { b: 22 }); fill(blob(16, 15, .05, 9), '#c9e59a'); [0, 2.1, 4.2].forEach(a => at(0, 0, a, () => { fill(oval(6.5, 4.5, 8, 0), '#94c65a'); fill(oval(2.3, undefined, 7, -1), '#fff6cf'); fill(oval(2.3, undefined, 10, 2), '#fff6cf'); })); });
I('guindilla', 'Guindilla roja', 'verdura', 62, 'p5', 'veg picante', () => { tube([[-46, -12], [-56, -20]], 4.6, '#5a8f2a'); const p = new Path2D('M-48 -14 C-38 -30 6 -16 54 16 C16 12 -22 14 -44 0 Q-50 -6 -48 -14Z'); vol(p, '#d81f16', { b: 44, d: 4 }); fill(blob(8, 9, .1, 8, -45, -11), '#5a8f2a'); gloss(-14, -11, 18, 2.8, .38, .75); });
I('morada', 'Cebolla morada', 'verdura', 46, 'f2d1', 'veg', () => { [[34, 0, 0], [22, -3, 2], [12, 4, -1]].forEach(([r, x, y]) => { const p = blob(r, r * .94, .03, 11, x, y); line(p, 6.4, '#5e1e52'); line(p, 4.6, '#f4dcee'); line(p, 1.8, '#a8478f'); }); });
I('loto', 'Raíz de loto', 'verdura', 50, 'd1', 'veg', () => { const p = petals(8, 45, .09); vol(p, '#f2e4c4', { b: 44 }); for (let i = 0; i < 8; i++) at(0, 0, i / 8 * TAU + .39, () => { fill(oval(8.4, 6.4, 27, 0), '#9b7a47'); fill(oval(7, 5, 27.6, .8), '#5e4322'); }); for (let i = 0; i < 4; i++) at(0, 0, i / 4 * TAU, () => fill(oval(3.4, 2.6, 9, 0), '#6b4d28')); });
I('kabocha', 'Calabaza kabocha', 'verdura', 62, 'd3', 'veg', () => { const p = new Path2D('M-54 -12 Q0 52 54 -12 Q46 -20 38 -13 Q0 22 -38 -13 Q-46 -20 -54 -12Z'); vol(p, '#f5a11e', { b: 44 }); inside(p, () => { line(new Path2D('M-56 -10 Q0 55 56 -10'), 9, '#2c5a28'); line(new Path2D('M-54 -10 Q0 48 54 -10'), 2, '#93b14f'); dots(20, 1.6, 44, 22, '#ffcb6b', 0, 6); }); });
I('berenjena', 'Berenjena asada', 'verdura', 56, 'u2g1', 'veg', () => { [[-22, 0], [22, 2]].forEach(([x, y], i) => at(x, y, i ? .3 : -.2, () => { const p = blob(26, 34, .04, 10); vol(p, '#e9d3a0', { b: 32, ol: '#26102e' }); inside(p, () => { line(p, 8, '#4a1c5a'); [-16, -4, 8, 20].forEach(k => line([[-22, k - 7], [22, k + 7]], 3, 'rgba(130,76,24,.65)')); dots(12, 1.4, 18, 26, '#b98d4b'); }); })); });
I('edamame', 'Edamame', 'verdura', 46, 'u1f1', 'veg verde', () => pile(14, 32, 26, () => { const p = blob(12, 9, .05, 9); vol(p, pick(['#8cc63f', '#79b52f', '#a4d65a']), { b: 11, d: 2 }); line([[-8, -1], [0, 1], [8, -1]], 1, 'rgba(60,110,20,.5)'); gloss(-4, -4, 3.6, 1.6); }));
I('esparrago', 'Espárrago', 'verdura', 78, 'f2', 'veg verde', () => { const p = rrect(-70, -8, 112, 16, 7); vol(p, '#74ab3b', { b: 40 }); [-52, -24, 6].forEach(x => fill(poly([[x, -7], [x + 14, 0], [x, 7], [x + 5, 0]]), '#4b7d27')); const q = new Path2D('M36 -9 Q62 -14 74 0 Q62 14 36 9Z'); vol(q, '#4e8a2b', { b: 30 }); [44, 52, 60].forEach(x => { line([[x - 5, -9], [x + 4, 0], [x - 5, 9]], 1.8, '#a9cf6b'); }); });
I('aguacate', 'Aguacate en abanico', 'verdura', 62, 'g4', 'veg vegano', () => { for (let i = 0; i < 6; i++) at(-32 + i * 12.8, i * 1.4 - 4, -.32 + i * .12, () => { const p = new Path2D('M0 -40 C13 -34 15 14 6 38 C2 44 -6 42 -8 36 C-14 10 -12 -34 0 -40Z'); vol(p, '#dbe482', { b: 36, ol: '#3a5a1c' }); inside(p, () => { line(p, 8, '#8dbb3e'); line(p, 3.6, '#467020'); }); }); });
I('pepino', 'Pepino', 'verdura', 36, 'f4', 'veg', () => { const p = blob(29, 29, .02, 12); vol(p, '#d8efb0', { b: 29, ol: '#224f17' }); line(blob(28, 28, .02, 12), 3.4, '#347c22'); fill(oval(16), 'rgba(238,248,210,.9)'); for (let i = 0; i < 10; i++) at(0, 0, i / 10 * TAU, () => fill(oval(4, 1.7, 11, 0), '#c2d98a')); });
I('boniato', 'Boniato', 'verdura', 42, 'd3', 'veg', () => { const p = blob(36, 31, .03, 11); vol(p, '#f6c14a', { b: 34, ol: '#5c1b3c' }); inside(p, () => { line(p, 7, '#97305f'); dots(30, 1.3, 28, 24, '#e2a126'); }); });
I('cilantro', 'Cilantro', 'verdura', 48, 'f4', 'veg verde', () => { for (let i = 0; i < 4; i++) at(0, 28, -.75 + i * .5, () => { line([[0, 0], [rnd(-4, 4), -24], [0, -40]], 2.4, '#5d9434'); [[0, -48, 0], [-12, -36, -.7], [12, -36, .7]].forEach(([x, y, r]) => at(x, y, r, () => { const p = petals(3, 14, .42, -Math.PI / 2); vol(p, pick(['#4a9a2b', '#5cb038', '#3d8523']), { b: 13, w: 1 }); line([[0, 6], [0, -8]], 1, '#b1dc86'); })); }); });
I('shiso', 'Hoja de shiso', 'verdura', 56, 'f4', 'veg verde', () => { const a = []; for (let i = 0; i <= 13; i++) { const t = i / 13, w = Math.sin(Math.pow(t, .8) * Math.PI) * 38; a.push([-w - (i % 2 ? 4 : 0), 46 - t * 96]); } const b = a.slice().reverse().map(q => [-q[0], q[1]]); const p = poly([...a, ...b]); vol(p, '#4d9c37', { b: 46 }); line([[0, 52], [0, -44]], 2.4, '#bfe39a'); for (let i = 0; i < 6; i++) [-1, 1].forEach(s => line([[0, 34 - i * 13], [s * (28 - Math.abs(i - 2) * 4), 18 - i * 13]], 1.3, '#a5d480')); });
I('kimchi', 'Kimchi', 'verdura', 62, 'p4a3u3s2', 'veg picante', () => pile(18, 38, 33, () => { const p = blob(rnd(13, 21), rnd(9, 15), .22, 8); vol(p, pick(['#e0532a', '#d43a1d', '#f2a27c', '#f4d9b4', '#c92f17']), { b: 18 }); line([[-12, 1], [0, -2], [13, 1]], 2, 'rgba(255,238,214,.65)'); dots(3, 1.3, 11, 8, '#a11405'); }));
I('ajofrito', 'Láminas de ajo', 'verdura', 46, 'u2p1', 'veg', () => pile(13, 33, 29, () => { const p = new Path2D('M0 -13 C11 -10 13 7 4 13 C-3 15 -12 9 -11 -1 C-10 -9 -6 -13 0 -13Z'); vol(p, pick(['#e7b95d', '#d79b3c', '#f1d08a']), { b: 13 }); line(p, 2, 'rgba(142,82,20,.7)'); fill(oval(2.6, 5, 0, 1), 'rgba(160,100,30,.5)'); }));
I('beni', 'Jengibre rojo', 'verdura', 50, 'a3f2', 'veg', () => pile(44, 28, 24, () => { const l = rnd(11, 21); tube([[-l, 0], [0, rnd(-5, 5)], [l, 0]], 4.2, pick(['#e8264a', '#f24a68', '#c9163a'])); }));
I('lima', 'Rodaja de lima', 'verdura', 38, 'a5f2', 'veg fruta', () => citrus('#5da32b', '#c6e27a'));
I('limon', 'Rodaja de limón', 'verdura', 42, 'a5f2', 'veg fruta', () => { g.scale(1.1, 1.1); citrus('#f0b90d', '#ffe873'); });
function citrus(o, c) { const p = oval(34); vol(p, o, { b: 34 }); fill(oval(30.5), '#fffbe4'); for (let i = 0; i < 9; i++) at(0, 0, i / 9 * TAU, () => { const s = new Path2D('M4 0 L25 -7.6 Q29 0 25 7.6Z'); vol(s, c, { b: 40, w: 0, hi: .1, lo: .12 }); line([[10, 0], [22, rnd(-2, 2)]], 1, 'rgba(255,255,255,.6)'); }); fill(oval(3), '#fffbe4'); }
I('okra', 'Okra', 'verdura', 26, 'f1', 'veg verde', () => { const p = smooth(star(5, 24, 17), true); vol(p, '#6db13a', { b: 20 }); fill(smooth(star(5, 17, 11), true), '#e1efb6'); for (let i = 0; i < 5; i++) at(0, 0, i / 5 * TAU - Math.PI / 2, () => { fill(oval(4.2, 3, 8.5, 0), '#a6c96f'); fill(oval(2, undefined, 8.5, 0), '#fffbe2'); }); });
I('pinya', 'Piña', 'verdura', 58, 'd4a3', 'fruta raro', () => { line(arcP(33, 0, TAU), 32, '#a87200'); line(arcP(33, 0, TAU), 29, '#ffcf2f'); for (let i = 0; i < 22; i++) at(0, 0, i / 22 * TAU, () => line([[21, 0], [44, rnd(-1, 1)]], 1.8, i % 2 ? '#ffe681' : '#e5a60d')); for (let i = 0; i < 16; i++) at(0, 0, i / 16 * TAU, () => fill(oval(3, 2, 45.5, 0), '#d28a00')); });
I('judias', 'Judías verdes', 'verdura', 60, 'f2', 'veg verde', () => { for (let i = 0; i < 7; i++) at(rnd(-6, 6), -24 + i * 8, rnd(-.22, .22), () => { const k = rnd(-5, 5); tube([[-46, 0], [-15, k], [15, k], [46, 0]], 7.4, pick(['#5fa52c', '#4d8f22', '#76ba40'])); }); });
I('apio', 'Hojas de mizuna', 'verdura', 60, 'f3', 'veg verde', () => { for (let i = 0; i < 9; i++) at(rnd(-5, 5), 34, -.72 + i * .18, () => { line([[0, 0], [rnd(-3, 3), -40], [0, -76]], 2.4, '#d9ecb4'); for (let k = 0; k < 6; k++) [-1, 1].forEach(s => { const y = -26 - k * 9; fill(poly([[0, y], [s * (13 - k), y - 9], [s * 2, y - 7]]), pick(['#4a9a2b', '#64b53e'])); }); }); });
