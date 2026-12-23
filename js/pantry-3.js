/* Despensa, parte 3: espolvorear, salsas, caldos, tares y fideos. */

/* ================= ESPOLVOREAR =================
   draw() pinta UNA partícula; den = partículas por gesto, sp = dispersión */
function S(id, name, r, den, sp, f, tags, draw, x) { I(id, name, 'spr', r, f, tags, draw, Object.assign({ kind: 'spr', den, sp }, x)); }
S('s_cebolleta', 'Cebolleta picada', 9, 3, 34, 'f3', 'veg', () => { g.scale(1, rnd(.6, 1)); const r = rnd(3.8, 6); line(arcP(r, 0, TAU), 4.2, '#356b17'); line(arcP(r, 0, TAU), 2.8, pick(['#6fbb2f', '#93d24e', '#57a324', '#d4ecae'])); });
S('s_sesamo', 'Sésamo tostado', 5, 6, 40, 'u1g1', 'vegano', () => vol(new Path2D('M-4 0 C-2 -3 3 -2.6 4 0 C3 2.6 -2 3 -4 0Z'), pick(['#f6e2b4', '#eccf92', '#fff1cf']), { b: 4, d: .8, w: .8, ol: '#9c7434' }));
S('s_sesamon', 'Sésamo negro', 5, 6, 40, 'u1g1', 'vegano', () => vol(new Path2D('M-4 0 C-2 -3 3 -2.6 4 0 C3 2.6 -2 3 -4 0Z'), pick(['#2a2320', '#1b1513', '#3b312c']), { b: 4, d: .8, w: .6 }));
S('s_shichimi', 'Shichimi togarashi', 5, 9, 38, 'p3', 'picante', () => fill(blob(rnd(1.2, 2.8), rnd(1, 2), .3, 5), pick(['#d8361a', '#ef7d1c', '#f0c23a', '#3f6b2a', '#231a14', '#c2281a', '#f7e6bf'])));
S('s_chile', 'Copos de chile', 6, 6, 38, 'p4', 'picante', () => { fill(blob(rnd(1.8, 4), rnd(1.4, 2.6), .35, 5), pick(['#cf2412', '#e6451f', '#a3160b', '#f0702f'])); if (R() < .15) fill(oval(1.5), '#ffe3a0'); });
S('s_pimienta', 'Pimienta negra', 4, 9, 38, 'p1', '', () => fill(blob(rnd(.9, 2.3), rnd(.8, 1.8), .35, 5), pick(['#1d1613', '#4a3b32', '#2e241f', '#8c7a66'])));
S('s_katsuo', 'Copos de bonito', 20, 2, 34, 'u4', 'mar pescado', () => { const p = blob(rnd(10, 17), rnd(5, 9), .35, 7); g.globalAlpha = .88; vol(p, pick(['#d9a07c', '#c78562', '#ecc3a3']), { b: 14, w: .8, d: 1.4 }); line([[-10, 0], [0, rnd(-3, 3)], [10, 0]], 1, 'rgba(140,72,46,.5)'); });
S('s_aonori', 'Aonori', 5, 9, 36, 'u2', 'alga', () => fill(blob(rnd(1.4, 3.6), rnd(1, 2), .4, 5), pick(['#2f7a35', '#1f5f2b', '#4c9b46', '#79b85a'])));
S('s_kizami', 'Nori en hilos', 16, 3, 32, 'u2', 'alga', () => line([[-rnd(8, 14), 0], [0, rnd(-3, 3)], [rnd(8, 14), rnd(-2, 2)]], 2.6, pick(['#17271b', '#223a28', '#0f1c13'])));
S('s_furikake', 'Furikake', 6, 7, 36, 'u3s2', 'mar', () => { const k = ri(0, 3); if (k === 0) line([[-4, 0], [4, rnd(-1, 1)]], 1.8, '#17271b'); else if (k === 1) fill(blob(2.6, 2, .3, 5), '#f3b73a'); else if (k === 2) fill(oval(3, 1.7), '#f6e2b4'); else fill(blob(3, 2, .3, 5), '#e06a50'); });
S('s_ajo', 'Ajo frito', 8, 4, 34, 'u2g1', 'veg', () => vol(blob(rnd(3, 6), rnd(2.4, 4), .3, 6), pick(['#d59a3a', '#e6b85c', '#b97a23']), { b: 5, d: 1, w: .8 }));
S('s_cebollaf', 'Cebolla crujiente', 11, 4, 34, 'd1g2', 'veg frito', () => { const p = smooth([[-7, 2], [-2, -5], [5, -4], [7, 3]]); line(p, 4.4, '#6e3508'); line(p, 3, pick(['#c27a26', '#a55d14', '#dd9a3e'])); });
S('s_maiz', 'Granos de maíz', 11, 2, 30, 'd3', 'veg', () => kern(.95));
S('s_masago', 'Huevas masago', 5, 8, 26, 'u2s2', 'mar', () => { vol(oval(3.4), pick(['#ff8a1c', '#ff7410', '#ffa03a']), { b: 3.6, d: .8, w: .6 }); fill(oval(1, undefined, -1, -1.2), '#fff'); });
S('s_cacahuete', 'Cacahuete picado', 8, 4, 34, 'u1g2', 'vegano', () => vol(blob(rnd(3, 5.4), rnd(2.6, 4), .3, 6), pick(['#e7c085', '#d8a660', '#f3d9a8']), { b: 5, d: 1.2, w: .8 }));
S('s_parmesano', 'Queso rallado', 9, 5, 34, 'u2g2s2', 'queso', () => line([[-rnd(3, 6), 0], [0, rnd(-2, 2)], [rnd(3, 6), 0]], rnd(1.6, 2.6), pick(['#ffe9a6', '#fff4cf', '#ffd870'])));
S('s_tenkasu', 'Tenkasu crujiente', 8, 5, 34, 'g2', 'frito', () => vol(blob(rnd(3, 5.6), rnd(3, 5), .3, 6), pick(['#f3cd7c', '#e7b456', '#fbe2a6']), { b: 5, d: 1.2, w: .8 }));
S('s_seabura', 'Grasa seabura', 9, 4, 36, 'g4', 'cerdo', () => { fill(blob(rnd(3, 6.5), rnd(2.6, 5), .3, 6), 'rgba(255,250,236,.92)'); fill(oval(1.5, 1, -1, -1), '#fff'); });
S('s_brotesc', 'Microbrotes', 14, 2, 32, 'f3', 'veg verde', () => { line([[0, 10], [rnd(-3, 3), 2], [0, -4]], 1.8, '#d8ebb3'); [-1, 1].forEach(s => vol(oval(4.6, 3.2, s * 4, -6, s * .5), pick(['#5cae34', '#46922a']), { b: 6, d: 1, w: .7 })); });
S('s_petalos', 'Pétalos', 11, 2, 36, '', 'flor', () => vol(new Path2D('M0 8 C-9 2 -7 -8 0 -5 C7 -8 9 2 0 8Z'), pick(['#ffbcd4', '#ffd7e5', '#f79abd']), { b: 9, d: 1.2, w: .8, lo: .12 }));
S('s_oro', 'Pan de oro', 9, 2, 32, '', 'lujo', () => { const p = blob(rnd(3, 7), rnd(2.4, 5), .45, 6); fill(p, grad(-6, -6, 6, 6, '#fff3a8', '#e8ae1c', '#fff0a0')); line(p, .7, '#a8760a'); });
S('s_konpeito', 'Kompeitō', 9, 2, 34, 'd3', 'dulce raro kawaii', () => { const c = pick(['#ffb0cb', '#fff', '#a8e0f5', '#ffe57c', '#bdeaa0']); vol(petals(8, 6.4, .22), c, { b: 6, d: 1.4, w: .8, lo: .2 }); });
S('s_fideochoco', 'Virutas de colores', 7, 5, 34, 'd2', 'dulce raro', () => { const c = pick(['#ff4d79', '#ffd21f', '#35b6e6', '#59c44a', '#ffffff', '#9b59d6']); line([[-3.4, 0], [3.4, 0]], 4, sh(c, -.4)); line([[-3.4, 0], [3.4, 0]], 2.8, c); });
S('s_sal', 'Escamas de sal', 5, 8, 36, 's4', '', () => fill(poly([[-2.4, -2], [2.4, -2.4], [2.6, 2], [-2, 2.4]]), 'rgba(255,255,255,.95)'));
S('s_bichitos', 'Grillos tostados', 16, 1, 34, 'u2', 'raro', () => { [-1, 1].forEach(s => { line([[2, 0], [7, s * 6], [-3, s * 8]], 1.4, '#4a260c'); line([[-3, 0], [-6, s * 5]], 1, '#4a260c'); line([[-9, 0], [-14, s * 4]], .8, '#4a260c'); }); vol(oval(9.5, 3.8), '#8d5323', { b: 8, d: 1.2, w: .8 }); vol(oval(3.2, undefined, -8, 0), '#6b3a14', { b: 8, w: .8 }); });

/* ================= SALSAS =================
   oil: gotas que flotan; si no, cordón espeso */
function Z(id, name, col, oil, f, tags, x) {
  I(id, name, 'sal', 46, f, tags, null, Object.assign({ kind: 'sauce', col, oil }, x));
  ING[id].draw = () => {
    // botella vista desde arriba
    vol(oval(38), mx(col, '#ffffff', .1), { b: 38, d: 5 }); line(oval(29), 2, al(sh(col, -.5), .45));
    vol(oval(20), oil ? '#2b2320' : sh(col, lum(col) > .6 ? -.22 : .35), { b: 20, d: 3 }); vol(oval(8.5), sh(col, .12), { b: 9, w: 1.2 }); fill(oval(3), sh(col, -.6)); gloss(-21, -21, 7, 3);
  };
}
Z('z_rayu', 'Aceite de chile', '#e2330f', 1, 'p4g2', 'picante');
Z('z_mayu', 'Aceite de ajo negro', '#1c120d', 1, 'u3g2', '');
Z('z_negiyu', 'Aceite de cebolleta', '#6fae22', 1, 'f2g2', '');
Z('z_sesamo', 'Aceite de sésamo', '#c98412', 1, 'u1g2', '');
Z('z_oliva', 'Aceite de oliva', '#b8b21c', 1, 'f1g3', 'españa');
Z('z_trufa', 'Aceite de trufa', '#7d5a30', 1, 'u4g2', 'lujo');
Z('z_mayo', 'Mayonesa', '#fff3cf', 0, 'g4s1', '');
Z('z_mayop', 'Mayo picante', '#ff9a5c', 0, 'g3p2', 'picante');
Z('z_sriracha', 'Sriracha', '#d8200f', 0, 'p4a1', 'picante');
Z('z_teriyaki', 'Teriyaki', '#4a1f0b', 0, 'd3s2u2', '');
Z('z_soja', 'Soja', '#2c0f06', 1, 's4u3', '');
Z('z_tahini', 'Crema de sésamo', '#d9b27c', 0, 'g3u2', 'vegano');
Z('z_cheddar', 'Queso fundido', '#ffae17', 0, 'g4s2', 'queso');
Z('z_ketchup', 'Kétchup', '#c9140e', 0, 'd2a2', 'raro');
Z('z_mostaza', 'Mostaza', '#eab308', 0, 'a2p1', 'raro');
Z('z_alioli', 'Alioli', '#fffbe6', 0, 'g4u1', 'españa');
Z('z_wasabi', 'Crema de wasabi', '#9ccb5a', 0, 'p3f2', 'picante');
Z('z_pesto', 'Pesto', '#3f7d20', 0, 'f3g2', 'verde');
Z('z_choco', 'Chocolate', '#4a2412', 0, 'd4', 'dulce raro');
Z('z_miel', 'Miel', '#f0a012', 0, 'd4', 'dulce');
Z('z_condensada', 'Leche condensada', '#fff9ea', 0, 'd5', 'dulce raro');
Z('z_azul', 'Salsa azul eléctrico', '#1fa3ff', 0, 'd1', 'raro');
Z('z_rosa', 'Salsa rosa chicle', '#ff5fae', 0, 'd2', 'raro');
Z('z_lila', 'Crema de boniato lila', '#9a5fd6', 0, 'd2', 'veg');

/* ================= CALDOS Y TARES ================= */
function drawPotlet(col, cloud) {
  vol(oval(40), '#c4ccd0', { b: 40, d: 5, ol: '#5a6468' }); fill(oval(34), '#7f898d'); fill(oval(32.5), sh(col, -.25)); fill(oval(31), rgrad(-6, -6, 4, 34, sh(col, .12), col, sh(col, -.18)));
  if (!cloud) dots(9, [2, 4.5], 24, 24, al(sh(col, .5), .45)); else dots(12, [1, 2.4], 26, 26, al(sh(col, .6), .7)); line(arcP(25, 3.5, 4.7), 3, 'rgba(255,255,255,.55)');
}
function drawDish(col) { vol(rrect(-36, -36, 72, 72, 15), '#fbfaf6', { b: 40, d: 4, ol: '#75808a', lo: .16 }); fill(rrect(-28, -28, 56, 56, 11), sh(col, -.3)); fill(rrect(-27, -27, 54, 55, 11), rgrad(-7, -7, 3, 42, sh(col, .16), col, sh(col, -.2))); line([[-19, -19], [3, -21]], 3.4, 'rgba(255,255,255,.55)'); }
function B(id, name, col, cloud, f, tags, x) { I(id, name, 'base', 46, f, tags, () => drawPotlet(col, cloud > .5), Object.assign({ kind: 'liquid', col, cloud, vol: 1 }, x)); }
function T(id, name, col, f, tags, x) { I(id, name, 'tare', 44, f, tags, () => drawDish(col), Object.assign({ kind: 'liquid', col, cloud: .5, vol: .22, str: 1 }, x)); }
B('b_tonkotsu', 'Tonkotsu cremoso', '#f1dfbd', 1, 'u4g5s1', 'cerdo carne', { short: 'Tonkotsu', oil: .6 });
B('b_paitan', 'Pollo cremoso', '#f5dc9c', .95, 'u4g4s1', 'pollo carne', { short: 'Paitan', oil: .5 });
B('b_chintan', 'Pollo clarito', '#eac063', .15, 'u4g1s1', 'pollo carne', { short: 'Chintan', oil: .8 });
B('b_dashi', 'Dashi', '#e6c57c', .08, 'u5s1', 'mar pescado', { short: 'Dashi', oil: .1 });
B('b_ternera', 'Ternera', '#b87a3a', .3, 'u5g3s1', 'ternera carne', { short: 'Ternera', oil: .8 });
B('b_marisco', 'Marisco', '#e0843f', .55, 'u5s2d1', 'mar marisco', { short: 'Marisco', oil: .5 });
B('b_verduras', 'Verduras', '#d9b84a', .15, 'u2d1f2', 'veg vegano', { short: 'Verduras', oil: .15 });
B('b_shiitake', 'Setas', '#8a5a2c', .2, 'u5', 'seta vegano', { short: 'Setas', oil: .1 });
B('b_kombu', 'Agua de kombu', '#dcd9a4', .05, 'u3', 'alga vegano', { short: 'Kombu', oil: 0 });
B('b_soja', 'Leche de soja', '#faf1da', 1, 'u1g3d1', 'vegano', { short: 'Soja', oil: .1 });
B('b_coco', 'Leche de coco', '#fffaf0', 1, 'g4d2', 'vegano', { short: 'Coco', oil: .3 });
B('b_tomate', 'Tomate', '#d9401f', .85, 'u3a3d2', 'veg vegano', { short: 'Tomate', oil: .3 });
B('b_maiz', 'Crema de maíz', '#ffd75e', 1, 'd4g2', 'veg', { short: 'Maíz', oil: .1 });
B('b_calabaza', 'Crema de calabaza', '#ef9426', 1, 'd3g1', 'veg vegano', { short: 'Calabaza', oil: .1 });
B('b_cocido', 'Caldo de cocido', '#e3b765', .35, 'u4g3s2', 'carne españa', { short: 'Cocido', oil: .9 });
B('b_agua', 'Agua', '#cfe3df', 0, '', 'vegano', { short: 'Agua', oil: 0 });
T('t_shoyu', 'Tare de soja', '#3d1808', 's4u3', '', { short: 'Shoyu', str: 1.7 });
T('t_shio', 'Tare de sal', '#efe0b0', 's5u1', '', { short: 'Shio', str: .4 });
T('t_misob', 'Miso blanco', '#dfae62', 's3u4d2', '', { short: 'Miso blanco', str: 1.6 });
T('t_misor', 'Miso rojo', '#92421a', 's4u5', '', { short: 'Miso rojo', str: 1.7 });
T('t_tantan', 'Pasta tantan', '#cf6a2c', 'g4u3p3', 'picante', { short: 'Tantan', str: 2 });
T('t_gochu', 'Gochujang', '#c5220f', 'p4d3u2', 'picante', { short: 'Gochujang', str: 2 });
T('t_kimchi', 'Jugo de kimchi', '#e6532a', 'p3a4s2', 'picante', { short: 'Kimchi', str: 1.6 });
T('t_infierno', 'Chile infernal', '#a10d08', 'p5', 'picante', { short: 'Infierno', str: 2.4 });
T('t_curry', 'Curry japonés', '#b8741a', 'u3p2d2g1', 'picante', { short: 'Curry', str: 2.2 });
T('t_ponzu', 'Ponzu', '#7a3a10', 'a4s3f1', '', { short: 'Ponzu', str: 1 });
T('t_tinta', 'Tinta de calamar', '#14141c', 'u4s2', 'mar', { short: 'Negro', str: 6 });
T('t_mirin', 'Mirin', '#edc055', 'd4', '', { short: 'Mirin', str: .6 });
T('t_vinagre', 'Vinagre de arroz', '#f3e6ae', 'a5', '', { short: 'Vinagre', str: .3 });
T('t_yuzu', 'Zumo de yuzu', '#f2e04a', 'a4f4', 'fruta', { short: 'Yuzu', str: .8 });
T('t_matcha', 'Matcha', '#7fae2e', 'f3u1', 'verde vegano', { short: 'Matcha', str: 3 });
T('t_remolacha', 'Remolacha', '#c81e63', 'd2', 'veg vegano', { short: 'Rosa', str: 3.4 });
T('t_azul', 'Flor de guisante azul', '#2456d8', 'f1', 'flor raro', { short: 'Azul', str: 4 });
T('t_lila', 'Boniato lila', '#7c3fc0', 'd3', 'veg', { short: 'Lila', str: 3 });
T('t_pimenton', 'Pimentón de la Vera', '#b52a12', 'u2p1', 'españa', { short: 'Pimentón', str: 2 });
T('t_colacao', 'Cacao', '#5a2f18', 'd3', 'raro dulce', { short: 'Cacao', str: 2.6 });

/* ================= FIDEOS ================= */
const NOOD = {};
function F(id, name, col, w, wav, freq, time, f, tags, x) {
  const n = Object.assign({ col, w, wav, freq, time }, x);
  I(id, name, 'fid', 52, f, tags, () => { drawBundle(n); }, Object.assign({ kind: 'noodle' }, n)); NOOD[id] = ING[id];
}
/* madeja cruda para la bandeja */
function drawBundle(n) {
  const cols = n.cols || [n.col]; const w = clamp(n.w * .8, 1.8, 10);
  for (let i = 0; i < 46; i++) { const r = lerp(40, 9, i / 46), a = i * 2.4, sweep = rnd(1.6, 3.2), q = []; for (let k = 0; k <= 16; k++) { const t = a + k / 16 * sweep, rr = r + Math.sin(k * n.freq * 1.3 + i) * n.wav * .5; q.push([Math.cos(t) * rr, Math.sin(t) * rr * .92]); } tube(q, w, cols[i % cols.length], { e: 1.2 }); }
}
F('f_hakata', 'Fino recto (Hakata)', '#f8e7ae', 3.6, .8, .5, 11, '', '');
F('f_tokio', 'Medio rizado (Tokio)', '#f7d877', 5, 3.4, 1.4, 15, '', '');
F('f_sapporo', 'Rizado al huevo (Sapporo)', '#fbc83c', 5.8, 5, 1.7, 17, '', 'huevo');
F('f_tsuke', 'Grueso (Tsukemen)', '#ecc987', 8.4, 3, .9, 22, '', '');
F('f_instant', 'Instantáneo', '#f9d560', 4.2, 7, 3, 9, 's1', 'raro');
F('f_udon', 'Udon', '#fffaf0', 11, 2, .6, 24, '', 'vegano');
F('f_soba', 'Soba', '#a88a6c', 4.2, .6, .5, 13, 'u1', 'vegano');
F('f_somen', 'Somen', '#fffdf6', 2.4, .6, .6, 7, '', 'vegano');
F('f_arroz', 'Cinta de arroz', '#fbf7ee', 13, 3, .7, 14, '', 'vegano', { flat: 1 });
F('f_vidrio', 'Fideo de cristal', '#dfe6dc', 3.4, 3, 1, 10, '', 'vegano', { glass: 1 });
F('f_konjac', 'Shirataki', '#e6e8e4', 5, 4, 1.4, 8, '', 'vegano', { glass: 1 });
F('f_espinaca', 'De espinaca', '#7fb347', 5, 3, 1.2, 15, 'f1', 'veg verde');
F('f_tinta', 'De tinta negra', '#2b2a31', 5, 2.4, 1, 15, 'u1', 'mar');
F('f_remolacha', 'De remolacha', '#e8558a', 5, 3, 1.2, 15, 'd1', 'veg');
F('f_azul', 'Azul mariposa', '#4f83ec', 5, 3, 1.2, 15, '', 'raro');
F('f_curcuma', 'De cúrcuma', '#ffb400', 5, 3, 1.2, 15, '', 'veg');
F('f_arcoiris', 'Arcoíris', '#ff6b6b', 5, 3, 1.2, 15, '', 'raro', { cols: ['#ff6f7d', '#ffb03b', '#ffe15a', '#7ed068', '#58b7f2', '#a67cec'] });
F('f_espagueti', 'Espagueti', '#f2cd68', 5.4, .6, .4, 20, '', 'raro');

const CATS = {
  carne: 'Carne', mar: 'Mar', huevo: 'Huevos', verdura: 'Verduras', seta: 'Setas, algas y tofu', spr: 'Espolvorear', sal: 'Salsas y aceites',
  cara: 'Caras', flor: 'Flores y adornos', locura: 'Locuras', mesa: 'Mesa', aroma: 'Aromas', base: 'Caldos', tare: 'Tares y sabores', fid: 'Fideos'
};
