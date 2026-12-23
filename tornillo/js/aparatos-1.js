/* Catálogo de aparatos. Todo va en coordenadas del propio aparato (w×h).
   bg: la base que se queda en la mesa · parts: de abajo arriba · f: sujeciones · av: averías posibles
   front: cara buena (si se trabaja por detrás) · run: animación al encenderlo · en: va soldada o montada en otra pieza */
const APARATOS = [], APA = {};
const D = d => { d.i = APARATOS.length; APARATOS.push(d); APA[d.id] = d; };
/* sujeciones: tornillo, pestaña, conector, palanca, pegamento, tira adhesiva, soldadura, rosca */
const sc = (x, y, r = 4, k = 'ph', c) => ({ t: 's', x, y, r, k, c });
const scs = (l, r, k, c) => l.map(([x, y]) => sc(x, y, r, k, c));
const cls = (...l) => l.map(([x, y]) => ({ t: 'c', x, y }));
const pe = (x, y, ax, ay, col = ['#d33', '#222'], o = {}) => ({ t: 'p', x, y, ax, ay, col, w: 10, h: 7, ...o });
const fx = (x, y, ax, ay, o = {}) => ({ t: 'p', x, y, ax, ay, flex: 1, col: ['#d98a3a'], w: 14, h: 6, ...o });
const la = (x, y, w = 16) => ({ t: 'l', x, y, w });
const gls = (...l) => l.map(([x, y]) => ({ t: 'g', x, y }));
const tb = (x, y, dx, dy) => ({ t: 't', x, y, dx, dy });
const sos = (...l) => l.map(([x, y]) => ({ t: 'j', x, y }));
const ri = (x, y, r) => ({ t: 'r', x, y, r });
/* carcasa vista por dentro */
const dentro = (p, x, y, w, h, rad, c, g = 4) => p.pl(x, y, w, h, rad, c, 2).hueco(x + g, y + g, w - 2 * g, h - 2 * g, Math.max(1, rad - g), tono(c, -.34));

/* ───────── 1 · Mando a distancia ───────── */
D({
  id: 'mando', n: 'Mando a distancia', mod: 'Zapeador Z-40', lvl: 1, w: 74, h: 208, pago: 18, C: { a: '#3a3e4b', b: '#d8483a' }, alt: [{ a: '#c9ccd2', b: '#3f7fd0' }, { a: '#7a4a35', b: '#f0b93a' }],
  dato: 'La luz del mando es infrarroja. Tú no la ves, pero muchas cámaras de móvil sí: apunta y pulsa un botón.',
  bg(p, C) { dentro(p, 2, 2, 70, 204, 12, C.a); p.ranuras(12, 178, 50, 5, 4, tono(C.a, -.34), 1); for (const y of [40, 90, 140]) p.r(6, y, 5, 3, tono(C.a, -.1)).r(63, y, 5, 3, tono(C.a, -.1)); },
  parts: [
    { id: 'goma', n: 'Membrana de goma', c: 4, d(p) { p.vo(q => q.rr(12, 14, 50, 158, 4, '#98a0ac'), 2); for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) p.bola(22 + i * 15, 26 + j * 16.5, 5, j === 0 && i === 0 ? '#d8483a' : '#c3c9d2').ci(22 + i * 15, 26 + j * 16.5, 2, '#33363f'); } },
    { id: 'placa', n: 'Placa principal', c: 9, m: '3.0 V', f: scs([[15, 98], [59, 98]], 3), d(p) { p.pcb(9, 14, 56, 160, 3, PARDO, 3, 16); p.chip(24, 44, 26, 14, 'IR40', 'v'); p.cuarzo(20, 74, 16, 8).res(42, 72).res(42, 80, 0, ['#2a6', '#333', '#c33']).cap(50, 118, 6); p.r(14, 156, 10, 14, MET).r(50, 156, 10, 14, MET).r(16, 158, 2, 10, '#fff').r(52, 158, 2, 10, '#fff'); p.seri('Z40', 14, 24, '#f5e2bd').seri('REV2', 14, 140, '#f5e2bd'); } },
    { id: 'led', n: 'LED infrarrojo', en: 'placa', c: 3, m: '1.2 V', f: sos([34, 22], [40, 22]), d(p) { p.r(34, 14, 1, 8, MET).r(40, 14, 1, 8, MET).vo(q => q.rr(32, 4, 11, 12, 5, '#8e4a7a'), 1).px(35, 7, '#fff').r(31, 14, 13, 2, '#5b2d4f'); } },
    { id: 'tapa', n: 'Carcasa trasera', shell: 1, c: 6, f: [sc(26, 150, 3), ...cls([5, 34], [69, 34], [5, 92], [69, 92], [37, 5])], d(p, C) { p.pl(2, 2, 70, 204, 12, C.a, 3).ranuras(22, 22, 30, 6, 5, C.a).tx('ZAPEADOR', 37, 66, tono(C.a, .35), 1, 1).tx('Z-40', 37, 75, tono(C.a, .35), 1, 1); p.hueco(15, 108, 44, 86, 3, '#23252e').r(18, 112, 16, 2, MET).r(40, 190, 16, 2, MET).tx('+', 26, 116, '#777', 1, 1).tx('-', 48, 116, '#777', 1, 1); } },
    { id: 'pila1', n: 'Pila AA', g: 'Pilas', c: 2, m: '1.5 V', d(p) { p.pila(17, 111, 80, 20, 1, '#c33a2f', 'AA'); } },
    { id: 'pila2', n: 'Pila AA', g: 'Pilas', c: 2, m: '1.5 V', d(p) { p.pila(38, 111, 80, 20, 1, '#c33a2f', 'AA'); } },
    { id: 'tapita', n: 'Tapa de las pilas', shell: 1, c: 3, f: cls([37, 109]), d(p, C) { p.pl(13, 104, 48, 92, 5, tono(C.a, .06), 3).po([[37, 114], [44, 122], [30, 122]], tono(C.a, -.5)).ranuras(24, 128, 26, 4, 5, tono(C.a, .06)); } }
  ],
  obj: [37, 88],
  av: [{ p: 'pila1', t: 'cambia', v: 'oxidado', s: 'Las pilas llevan ahí desde el Mundial de 2010.' }, { p: 'placa', t: 'limpia', v: 'oxido', z: [40, 150, 26], s: 'Solo funciona si le pego un golpe.' }, { p: 'goma', t: 'limpia', v: 'pegajoso', s: 'Los botones se quedan pegados. Fue un batido.' }, { p: 'led', t: 'cambia', v: 'quemado', s: 'Hay que ponerlo a dos dedos de la tele.' }],
  front(p, C) { p.pl(2, 2, 70, 204, 12, C.a, 3); p.vo(q => q.rr(32, 0, 11, 5, 2, '#5b2d4f'), 1); p.bola(18, 18, 6, C.b).bola(56, 18, 5, '#6b7080'); for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { p.pl(11 + i * 18, 34 + j * 14, 15, 10, 4, '#e7e9ec', 1); p.tx(j < 3 ? j * 3 + i + 1 : ['-', '0', '+'][i], 19 + i * 18, 36.5 + j * 14, '#30333d', 1, 1); } p.ci(37, 120, 23, tono(C.a, -.5)).ci(37, 120, 21, tono(C.a, .16)).bola(37, 120, 8, '#e7e9ec'); for (const [a, b, t] of [[37, 105, '+'], [37, 135, '-'], [22, 120, '<'], [52, 120, '>']]) p.tx(t, a, b - 2, '#fff6dc', 1, 1); ['#d8483a', '#3fa35a', '#f0b93a', '#3f7fd0'].forEach((c, i) => p.pl(9 + i * 15, 152, 12, 7, 3, c, 1)); p.tx('ZAPEADOR', 37, 178, tono(C.a, .5), 1, 1).r(20, 188, 34, 1, tono(C.a, .3)); },
  run(p, t) { if (Math.floor(t * 6) % 3) { p.ci(37.5, 2, 3, '#ff7ac8'); p.al(.35, () => { p.ci(37.5, 1, 7, '#ff7ac8'); }); } if (Math.floor(t * 3) % 2) p.ci(18, 18, 3, '#ffb0a0'); }, son: 'bip'
});

/* ───────── 2 · Cinta de casete ───────── */
const hub = (p, x, y, a) => { p.ci(x, y, 11, '#f1ead8').ar(x, y, 11, '#a39c8b').ci(x, y, 7, '#1a1c25'); for (let i = 0; i < 6; i++) { const b = a + i * TAU / 6; p.ln(x + Math.cos(b) * 8, y + Math.sin(b) * 8, x + Math.cos(b) * 5, y + Math.sin(b) * 5, '#f1ead8', 2); } };
D({
  id: 'casete', n: 'Cinta de casete', mod: 'Mix del 94', lvl: 1, w: 200, h: 126, pago: 16, C: { a: '#33363f', b: '#e8503a' }, alt: [{ a: '#e4e0d4', b: '#2f8f8a' }, { a: '#5a4a8c', b: '#f2a83b' }],
  dato: 'Una cinta de 60 minutos lleva unos 90 metros de tira magnética enrollada en dos carretes.',
  bg(p, C) { dentro(p, 2, 2, 196, 122, 7, C.a, 4); p.po([[38, 122], [46, 98], [154, 98], [162, 122]], tono(C.a, -.2)); for (const [x, y] of [[12, 12], [188, 12], [12, 114], [188, 114], [100, 90]]) p.ci(x, y, 6, tono(C.a, .1)); for (const x of [62, 138]) p.ci(x, 50, 14, tono(C.a, -.55)); },
  parts: [
    { id: 'lamina1', n: 'Lámina deslizante', c: 2, d(p) { p.al(.75, () => p.rr(16, 12, 168, 78, 3, '#aeb9c4')).al(1, () => { }).ln(18, 13, 182, 13, '#e8eef4').hu(() => { p.ci(62, 50, 9, '#000').ci(138, 50, 9, '#000'); }); } },
    { id: 'fieltro', n: 'Almohadilla de fieltro', c: 2, d(p) { p.vo(q => q.r(80, 113, 40, 3, ORO), 1).pl(92, 106, 16, 8, 1, '#c9bda6', 2); } },
    { id: 'rod1', n: 'Rodillo guía', g: 'Rodillos', c: 2, d(p) { p.bola(24, 104, 8, '#e8e4d8').ci(24, 104, 2, '#333'); } },
    { id: 'rod2', n: 'Rodillo guía', g: 'Rodillos', c: 2, d(p) { p.bola(176, 104, 8, '#e8e4d8').ci(176, 104, 2, '#333'); } },
    { id: 'carL', n: 'Carrete lleno', c: 4, d(p) { p.carrete(62, 50, 11, 38); } },
    { id: 'carR', n: 'Carrete vacío', c: 4, d(p) { p.carrete(138, 50, 11, 24); } },
    { id: 'cinta', n: 'Tramo de cinta', c: 3, d(p) { p.tr([[26, 62], [15, 104], [22, 113], [90, 116]], '#6b4633', 2).tr([[110, 116], [178, 113], [185, 104], [161, 58]], '#6b4633', 2).r(90, 116, 20, 2, '#6b4633'); } },
    { id: 'lamina2', n: 'Lámina deslizante', c: 2, d(p) { p.al(.5, () => p.rr(16, 12, 168, 78, 3, '#c4ced8')).ln(18, 13, 182, 13, '#eef4fa').ln(18, 89, 182, 89, '#8c97a3').hu(() => { p.ci(62, 50, 9, '#000').ci(138, 50, 9, '#000'); }); } },
    {
      id: 'tapa', n: 'Media carcasa', shell: 1, c: 6, f: scs([[12, 12], [188, 12], [12, 114], [188, 114], [100, 90]], 3.5), d(p, C) {
        p.pl(2, 2, 196, 122, 7, C.a, 3); p.vo(q => q.po([[36, 122], [44, 98], [156, 98], [164, 122]], tono(C.a, .06)), 1).ci(70, 112, 3, '#16171f').ci(130, 112, 3, '#16171f').r(84, 108, 6, 6, '#16171f').r(110, 108, 6, 6, '#16171f');
        p.rr(18, 10, 164, 72, 4, tono('#f4efe2', -.3)).rr(18, 10, 164, 71, 4, '#f4efe2').r(18, 58, 164, 6, C.b).r(18, 66, 164, 3, tono(C.b, .4)).r(18, 71, 164, 2, tono(C.b, .7)).ln(26, 29, 174, 29, '#c9c1ae').ln(26, 22, 174, 22, '#c9c1ae').tx('CARA A  MIX PARA EL COCHE', 100, 16, '#3a4fa0', 1, 1).rr(24, 74, 12, 5, 1, '#33363f').tx('60', 176, 74, '#33363f', 1, 2);
        p.rr(42, 34, 116, 32, 15, '#33363f').hu(() => { p.ci(62, 50, 12, '#000').ci(138, 50, 12, '#000').r(82, 40, 36, 20, '#000'); }).al(.3, () => p.r(82, 40, 36, 20, '#8fa8c0')).ln(84, 58, 100, 41, '#dfeaf5');
      }
    }
  ],
  obj: [100, 74],
  av: [{ p: 'cinta', t: 'cambia', v: 'roto', s: 'Se la comió el radiocasete del coche.' }, { p: 'fieltro', t: 'cambia', v: 'oxidado', s: 'Suena como si cantaran debajo del agua.' }, { p: 'rod1', t: 'limpia', v: 'grasa', s: 'Chirría y va a tirones.' }, { p: 'carL', t: 'limpia', v: 'polvo', s: 'Estuvo veinte años en una guantera con arena.' }],
  run(p, t) { hub(p, 62, 50, t * 2.2); hub(p, 138, 50, t * 3.4); }, son: 'cinta'
});

/* ───────── 3 · Calculadora solar ───────── */
D({
  id: 'calcu', n: 'Calculadora solar', mod: 'Suma y Sigue SL-8', lvl: 1, w: 112, h: 180, pago: 20, C: { a: '#e6dfcf', b: '#e2683c' }, alt: [{ a: '#4a5a78', b: '#f2c03b' }, { a: '#e79aa8', b: '#6a4a8c' }],
  dato: 'Una calculadora solar de bolsillo gasta tan poco que le basta la luz de una bombilla de escritorio.',
  bg(p, C) { dentro(p, 2, 2, 108, 176, 9, C.a); p.rr(16, 12, 80, 30, 2, '#22252e'); for (const [x, y] of [[13, 92], [99, 92]]) p.ci(x, y, 5, tono(C.a, -.1)); },
  parts: [
    { id: 'goma', n: 'Teclado de goma', c: 4, d(p, C) { p.vo(q => q.rr(12, 66, 88, 104, 3, '#a7adb8'), 2); for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) p.pl(18 + i * 20, 72 + j * 19, 16, 14, 4, i === 3 ? C.b : '#cdd2da', 2).ci(26 + i * 20, 79 + j * 19, 2.4, '#2c2f38'); } },
    { id: 'lcd', n: 'Pantalla LCD', film: 1, c: 9, m: '1.4 V', d(p) { p.pl(14, 10, 84, 32, 2, '#7d8a78', 1).rr(18, 13, 76, 24, 1, '#a9b89c').seg7('88888888', 21, 16, 7, 17, '#9bab8e').dorados(20, 38, 24, 3, 0, 1, 3); } },
    { id: 'placa', n: 'Placa principal', c: 8, m: '1.5 V', f: [...scs([[13, 92], [99, 92]], 3), fx(56, 54, 56, 40, { w: 48, h: 7 })], d(p) { p.pcb(8, 48, 96, 122, 3, VERDE, 11, 20); p.zoc(31, 50, 50, 9, '#e9e4d6', 15); p.ci(56, 84, 13, '#101117').ci(56, 83, 11.5, '#22242e').ci(52, 79, 3, '#454958'); p.smds(26, 108, 4, 11, 0).res(24, 120).seri('SL-8', 14, 160); p.ci(78, 132, 17, tono(ORO, -.4)).ci(78, 132, 15, '#8d949f'); } },
    { id: 'pila', n: 'Pila de botón', c: 3, m: '1.5 V', f: cls([78, 117]), d(p) { p.boton(78, 132, 15, '#c9d0d9').tx('LR44', 78, 139, '#5a616e', 1, 1); } },
    { id: 'solar', n: 'Célula solar', c: 7, m: '1.8 V', f: [pe(20, 56, 30, 34, ['#d33', '#222'])], d(p) { p.pl(24, 20, 64, 20, 1, '#2b2140', 1); for (let i = 0; i < 4; i++) p.r(27 + i * 15, 23, 13, 13, '#43306a').r(27 + i * 15, 23, 13, 1, '#7b5fb4').r(33 + i * 15, 23, 1, 13, '#9b86c4'); } },
    { id: 'tapa', n: 'Tapa trasera', shell: 1, c: 6, f: scs([[14, 14], [98, 14], [14, 166], [98, 166]], 3.5), d(p, C) { p.pl(2, 2, 108, 176, 9, C.a, 3); p.pegata(26, 58, 60, 34, '#dfe3e8', ['SUMA Y SIGUE', 'SL-8 1.5V', 'NO MOJAR'], '#4a505c').barras(32, 82, 48, 7); p.ranuras(34, 112, 44, 4, 6, C.a); } },
    ...[[14, 14], [98, 14], [14, 166], [98, 166]].map(([x, y], i) => ({ id: 'pata' + i, n: 'Patita de goma', g: 'Patitas', sweep: 1, c: 1, d(p) { p.bola(x, y, 7, '#3a3d48'); } }))
  ],
  obj: [88, 150],
  av: [{ p: 'pila', t: 'cambia', v: 'gastado', s: 'Solo funciona al sol y yo trabajo en un sótano.' }, { p: 'lcd', t: 'cambia', v: 'roto', s: 'Pone números que no existen.' }, { p: 'goma', t: 'limpia', v: 'migas', s: 'El 7 cruje.' }, { p: 'solar', t: 'suelto', s: 'Se cayó y ahora se apaga si la muevo.' }],
  front(p, C) { p.pl(2, 2, 108, 176, 9, C.a, 3); p.rr(8, 8, 96, 46, 5, tono(C.a, -.55)).rr(9, 9, 94, 44, 4, '#2c303b').tx('SUMA Y SIGUE', 14, 13, '#e8e0cc').r(66, 11, 32, 9, '#43306a').r(74, 11, 1, 9, '#8b70c4').r(82, 11, 1, 9, '#8b70c4').r(90, 11, 1, 9, '#8b70c4').hueco(13, 23, 86, 26, 2, '#a9b89c'); for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) { const k = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', 'C', '+', '%', 'M', 'R', '='][j * 4 + i]; p.pl(11 + i * 23, 62 + j * 22, 20, 17, 4, i === 3 ? C.b : k === 'C' ? '#b8434a' : '#4a4f5e', 2).tx(k, 21.5 + i * 23, 67.5 + j * 22, '#fff6dc', 1, 1); } },
  run(p, t) { const s = '3.14159265'; p.r(15, 26, 82, 21, '#b4c4a4'); p.seg7(s.slice(0, 1 + Math.floor(t * 3) % 14), 18, 28, 6, 15, '#1e2a1e'); }, son: 'teclas'
});

/* ───────── 4 · Despertador digital ───────── */
D({
  id: 'desper', n: 'Despertador digital', mod: 'Ondamar Gallo 6', lvl: 1, w: 204, h: 108, pago: 24, C: { a: '#8a4b32', b: '#ff4a36' }, alt: [{ a: '#ded8c8', b: '#46e07a' }, { a: '#2e3240', b: '#4ab8ff' }],
  dato: 'Los despertadores de enchufe cuentan los 50 ciclos por segundo de la red eléctrica para no atrasarse.',
  bg(p, C) { dentro(p, 2, 6, 200, 96, 8, C.a); p.rr(20, 14, 116, 12, 1, '#231a20'); },
  parts: [
    { id: 'display', n: 'Módulo de dígitos', c: 11, m: '5.0 V', d(p, C) { p.pcb(18, 16, 122, 34, 2, VERDE, 21, 6).pl(24, 19, 110, 24, 1, '#2a1518', 1).seg7('88:88', 36, 22, 14, 18, tono(C.b, -.55)).dorados(30, 45, 16, 6, 0, 2, 3); } },
    { id: 'botones', n: 'Tira de botones', c: 6, d(p) { p.pcb(150, 16, 42, 20, 2, VERDE, 5, 2); for (let i = 0; i < 4; i++) p.pl(153 + i * 9, 20, 8, 8, 1, '#30333d', 1).ci(157 + i * 9, 24, 2, '#e6e2d6'); } },
    { id: 'placa', n: 'Placa de control', c: 12, m: '9.0 V', f: [...scs([[26, 90], [118, 56]], 3), fx(60, 58, 60, 44, { w: 40 }), pe(134, 64, 160, 34, ['#e8c23a', '#eee', '#39a'], { w: 7, h: 10, v: 1 })], d(p) { p.pcb(16, 52, 124, 44, 2, VERDE, 8, 9).zoc(38, 54, 44, 8, '#e9e4d6', 13).zoc(130, 58, 8, 13).chip(50, 68, 34, 14, 'LM8560', 'v').cap(98, 74, 7).cap(114, 84, 6).res(28, 68).res(28, 76).seri('GALLO6', 86, 88); } },
    { id: 'cond', n: 'Condensador grande', en: 'placa', c: 4, m: '470 uF', f: sos([92, 64], [106, 64]), d(p) { p.r(91, 58, 2, 6, MET).r(105, 58, 2, 6, MET).capt(84, 52, 32, 11, '#2b3a6b').tx('470', 92, 55, '#cdd6f0'); } },
    { id: 'zumba', n: 'Zumbador', c: 5, m: '32 ohm', f: [pe(134, 82, 160, 62, ['#d33', '#222'], { w: 7, h: 9, v: 1 })], d(p) { p.altavoz(168, 62, 20, '#4a4038'); } },
    { id: 'trafo', n: 'Transformador', c: 12, m: '230 / 9 V', f: scs([[150, 92], [194, 92]], 3), d(p) { p.r(144, 88, 56, 8, tono(MET, -.45)).r(144, 88, 56, 7, MET).pl(152, 70, 40, 26, 1, '#7d8592', 2); for (let i = 0; i < 5; i++) p.r(153, 73 + i * 4, 38, 1, '#5c6472'); p.pl(160, 72, 24, 20, 2, '#d9a441', 2).tx('9V', 172, 79, '#6b4612', 1, 1); } },
    { id: 'tapa', n: 'Tapa trasera', shell: 1, c: 6, f: scs([[14, 18], [190, 18], [14, 90], [190, 90]], 4), d(p, C) { p.pl(2, 6, 200, 96, 8, C.a, 3).ranuras(70, 18, 64, 5, 5, C.a).pegata(24, 48, 48, 30, '#e4dccb', ['ONDAMAR', 'GALLO 6', '230V 4W'], '#4a3a30').hueco(88, 50, 64, 38, 3, '#26232a').r(92, 54, 3, 10, MET).r(92, 72, 3, 10, MET); p.ci(172, 60, 7, '#1c1a20').ci(172, 60, 5, '#3a3640'); } },
    { id: 'pila', n: 'Pila de 9 V', c: 4, m: '9.1 V', f: [pe(100, 58, 96, 78, ['#d33', '#222'], { w: 8, h: 18, v: 1 })], d(p) { p.pl(106, 54, 42, 30, 2, '#2f55a8', 2).r(107, 55, 8, 28, ORO).r(120, 60, 24, 3, '#fff6dc').tx('9V', 132, 68, '#fff6dc', 2, 1); } },
    { id: 'tapita', n: 'Tapa de la pila', shell: 1, c: 2, f: cls([120, 50]), d(p, C) { p.pl(85, 47, 70, 44, 3, tono(C.a, .07), 3).po([[120, 54], [126, 60], [114, 60]], tono(C.a, -.5)).ranuras(104, 66, 32, 4, 5, tono(C.a, .07)); } }
  ],
  obj: [30, 40],
  av: [{ p: 'cond', t: 'cambia', v: 'hinchado', s: 'Los números tiemblan como si tuvieran frío.' }, { p: 'trafo', t: 'cambia', v: 'quemado', s: 'Hizo «puf» y huele raro.' }, { p: 'zumba', t: 'suelto', s: 'Da la hora pero no suena. Me han despedido.' }, { p: 'display', t: 'cambia', v: 'gastado', s: 'El 8 parece un 6 y el 6 parece un 5.' }, { p: 'placa', t: 'pista', pts: [[44, 88], [52, 88], [58, 94], [82, 94], [90, 86]], s: 'Se reinicia a medianoche. Todas las medianoches.' }],
  front(p, C) { p.r(20, 100, 24, 6, '#23202a').r(160, 100, 24, 6, '#23202a').pl(2, 6, 200, 96, 8, C.a, 3); p.no(6, 10, 190, 86, tono(C.a, -.14), 260, 4); p.de(() => { for (let i = 0; i < 7; i++) p.ln(6, 16 + i * 13, 198, 13 + i * 13, tono(C.a, -.1)); }); p.rr(14, 18, 146, 62, 4, '#100c14').cristal(15, 19, 144, 60, '#23141a', 3).seg7('88:88', 32, 30, 22, 38, tono(C.b, -.82)); for (let i = 0; i < 3; i++) p.pl(168, 20 + i * 20, 24, 14, 3, '#2a2832', 2); p.tx('ONDAMAR', 88, 86, tono(C.a, .55), 1, 1); for (let i = 0; i < 5; i++) p.pl(40 + i * 26, 2, 20, 6, 2, '#2a2832', 2); },
  run(p, t, C) { const m = Math.floor(t * 1.5) % 60; p.seg7(`07${Math.floor(t * 2) % 2 ? ':' : ' '}`.slice(0, 2), 32, 30, 22, 38, C.b); if (Math.floor(t * 2) % 2) p.r(80, 40, 4, 4, C.b).r(80, 55, 4, 4, C.b); p.seg7(String(m).padStart(2, '0'), 86, 30, 22, 38, C.b); p.ci(146, 26, 2, C.b); }, son: 'alarma'
});

/* ───────── 5 · Mascota virtual ───────── */
D({
  id: 'mascota', n: 'Mascota virtual', mod: 'Bichito Huevo', lvl: 2, w: 116, h: 138, pago: 26, C: { a: '#f08ab0', b: '#5ad1c4' }, alt: [{ a: '#7ac74f', b: '#f2d13b' }, { a: '#6d6ae0', b: '#ff9d5c' }],
  dato: 'Los chips de estos bichos van tapados con una gota de resina negra: es la forma más barata de proteger el silicio.',
  bg(p, C) { p.vo(q => q.el(58, 74, 54, 60, C.a), 2); p.el(58, 74, 48, 54, tono(C.a, -.45)).el(58, 75, 47, 52, tono(C.a, -.3)); p.rr(28, 40, 60, 48, 3, '#20222b'); },
  parts: [
    { id: 'botones', n: 'Botones de goma', c: 3, d(p, C) { p.vo(q => q.rr(26, 98, 64, 14, 6, '#c9ced6'), 2); for (const x of [38, 58, 78]) p.bola(x, 105, 5, C.b); } },
    { id: 'lcd', n: 'Pantalla LCD', film: 1, c: 8, m: '1.4 V', d(p) { p.pl(30, 42, 56, 42, 2, '#8a968c', 1).rr(34, 45, 48, 34, 1, '#b9c7a5').no(36, 47, 44, 30, '#a5b592', 60, 2); } },
    { id: 'placa', n: 'Placa del bicho', c: 9, m: '3.0 V', f: scs([[26, 66], [90, 66]], 3), d(p) { p.vo(q => q.el(58, 78, 40, 40, AZUL), 1).pistas(20, 40, 76, 76, AZUL, 4, 12); p.ci(48, 60, 11, '#101117').ci(48, 59, 9.5, '#22242e').ci(45, 56, 2.4, '#454958'); p.smds(64, 52, 3, 0, 6).res(62, 74).cuarzo(66, 82, 14, 7).ci(48, 92, 14, tono(ORO, -.4)).ci(48, 92, 12, '#8d949f').seri('V3', 78, 100); } },
    { id: 'piezo', n: 'Piezoeléctrico', c: 4, m: '1.1 nF', f: [pe(70, 104, 84, 86, ['#d33', '#222'], { w: 9, h: 6 })], d(p) { p.ci(88, 82, 12, tono(ORO, -.55)).ci(88, 82, 11, ORO).ci(88, 82, 7, '#e9e6dc').ci(86, 80, 2, '#fff'); } },
    { id: 'pila', n: 'Pila CR2032', c: 3, m: '3.0 V', f: cls([48, 79]), d(p) { p.boton(48, 92, 13, '#cdd3dc').tx('2032', 48, 98, '#5a616e', 1, 1); } },
    { id: 'tapa', n: 'Media cáscara', shell: 1, c: 5, f: scs([[58, 24], [22, 98], [94, 98]], 3.5, 'tri'), d(p, C) { p.vo(q => q.el(58, 74, 54, 60, C.a), 3); p.de(() => p.al(.35, () => p.el(40, 44, 16, 20, tono(C.a, .7)))); p.ranuras(48, 62, 20, 4, 5, C.a).tx('BICHITO', 58, 90, tono(C.a, -.5), 1, 1).tx('DAR DE COMER', 58, 100, tono(C.a, -.35), 1, 1).pl(32, 36, 0, 0, 0, C.a); } },
    { id: 'anilla', n: 'Llavero', c: 2, d(p) { p.ar(58, 9, 8, tono(MET, -.55), 3).ar(58, 8.5, 7.4, MET, 2).ar(58, 8, 7, '#fff', 1, 3.4, 5); } }
  ],
  obj: [76, 58],
  av: [{ p: 'pila', t: 'cambia', v: 'gastado', s: 'El bicho lleva dormido desde 1998.' }, { p: 'lcd', t: 'cambia', v: 'roto', s: 'Mi hermana la pisó. A propósito.' }, { p: 'placa', t: 'limpia', v: 'oxido', z: [48, 92, 20], s: 'Pasó por la lavadora. Dos veces.' }, { p: 'piezo', t: 'suelto', s: 'Ya no pía. Echo de menos que píe.' }],
  front(p, C) { p.ar(58, 9, 8, tono(MET, -.55), 3).ar(58, 8.5, 7.4, MET, 2); p.vo(q => q.el(58, 74, 54, 60, C.a), 3); p.de(() => { p.al(.3, () => p.el(36, 38, 14, 16, '#ffffff')); p.po([[4, 96], [20, 104], [34, 94], [50, 106], [66, 94], [82, 105], [98, 95], [114, 104], [114, 138], [4, 138]], C.b); }); p.rr(24, 36, 68, 56, 8, tono(C.a, -.5)).rr(25, 37, 66, 54, 7, '#fdf6e4').hueco(32, 44, 52, 40, 2, '#b9c7a5'); for (const x of [36, 58, 80]) p.bola(x, 114, 6, '#fdf6e4'); p.tx('BICHITO', 58, 28, '#fff6dc', 1, 1); },
  run(p, t) { const k = '#25321f', b = Math.floor(t * 3) % 2, x = 50 + Math.round(Math.sin(t * 1.5) * 12), y = 54 - b * 2; p.ci(x + 8, y + 9, 8, k).ci(x + 8, y + 9, 6.6, '#b9c7a5').r(x + 4, y + 6, 2, 3, k).r(x + 10, y + 6, 2, 3, k).r(x + 6, y + 11, 4, 1, k).r(x + 2, y + 17 + b, 3, 2, k).r(x + 11, y + 17 + b, 3, 2, k).r(x + 1, y - 2, 2, 4, k).r(x + 13, y - 2, 2, 4, k); if (b) p.tx('♥', 38, 50, k); p.r(34, 81, 48, 1, k); }, son: 'bicho'
});

/* ───────── 6 · Ratón de bola ───────── */
const raton = (p, c) => p.vo(q => q.po([[30, 6], [80, 6], [98, 20], [106, 60], [106, 120], [94, 150], [74, 162], [36, 162], [16, 150], [4, 120], [4, 60], [12, 20]], c), 3);
D({
  id: 'raton', n: 'Ratón de bola', mod: 'Quesito PS/2', lvl: 2, w: 110, h: 168, pago: 26, C: { a: '#d9d3c3', b: '#b8b1a0' }, alt: [{ a: '#4b4f5e', b: '#33363f' }, { a: '#d9b36a', b: '#b98a3d' }],
  dato: 'Dentro, la bola gira dos rodillos con ruedas dentadas. Una luz pasa por los huecos y el ratón cuenta los parpadeos.',
  bg(p, C) { raton(p, C.a); p.vo(q => q.po([[34, 12], [76, 12], [92, 24], [100, 62], [100, 118], [88, 146], [72, 156], [38, 156], [22, 146], [10, 118], [10, 62], [18, 24]], tono(C.a, -.34)), 1).r(54, 14, 2, 40, tono(C.a, -.6)); },
  parts: [
    { id: 'rueda', n: 'Rueda de scroll', c: 4, d(p) { p.pl(48, 22, 14, 32, 4, '#4a4e5c', 2); for (let i = 0; i < 6; i++) p.r(49, 26 + i * 4, 12, 1, '#23252e'); p.r(42, 36, 6, 4, MET).r(62, 36, 6, 4, MET); } },
    { id: 'placa', n: 'Placa del ratón', c: 9, m: '5.0 V', f: scs([[24, 72], [86, 138]], 3), d(p) { p.vo(q => q.po([[18, 60], [92, 60], [94, 118], [84, 146], [26, 146], [16, 118]], VERDE), 1).pistas(18, 60, 76, 86, VERDE, 6, 14); p.hu(() => p.ci(55, 104, 21, '#000')).ar(55, 104, 22, tono(VERDE, -.5)); p.chip(24, 126, 14, 14, '', 'q').zoc(44, 62, 24, 8, '#efe9da').cap(80, 72, 5).smds(74, 132, 1, 8, 0); } },
    { id: 'micro1', n: 'Microinterruptor', en: 'placa', c: 4, m: 'CLIC', f: sos([22, 82], [34, 82]), d(p) { p.pl(20, 84, 16, 9, 1, '#2f323d', 1).r(25, 85, 6, 3, '#d8483a').r(22, 81, 1, 3, MET).r(34, 81, 1, 3, MET); } },
    { id: 'ejeX', n: 'Rodillo horizontal', g: 'Rodillos', c: 4, d(p) { p.r(32, 80, 42, 4, tono(MET, -.5)).r(32, 80, 42, 3, MET).pl(42, 78, 18, 8, 2, '#e8e4da', 1).engra(78, 82, 9, 14, '#454959', 0, .2); } },
    { id: 'ejeY', n: 'Rodillo vertical', g: 'Rodillos', c: 4, d(p) { p.r(79, 98, 4, 30, tono(MET, -.5)).r(79, 98, 3, 30, MET).pl(77, 100, 8, 16, 2, '#e8e4da', 1).engra(81, 132, 9, 14, '#454959', .2, .2); } },
    { id: 'cable', n: 'Cable PS/2', c: 6, f: [pe(56, 66, 56, 26, ['#3a6', '#eee', '#d33', '#222'], { w: 18, h: 7 })], d(p, C) { p.vo(q => q.r(52, 0, 7, 20, tono(C.a, -.12)), 1).pl(46, 14, 19, 12, 2, tono(C.a, -.3), 2); } },
    { id: 'tapa', n: 'Base del ratón', shell: 1, c: 6, f: scs([[34, 28], [55, 148]], 3.5), d(p, C) { raton(p, tono(C.a, -.06)); p.ci(55, 104, 28, tono(C.a, -.5)).ci(55, 105, 27, tono(C.a, -.24)).hu(() => p.ci(55, 104, 19, '#000')).ar(55, 104, 20, '#23252e'); p.pegata(26, 44, 58, 26, '#e9edf2', ['QUESITO PS/2', 'HECHO CON MIMO'], '#4a505c').barras(34, 60, 42, 7); } },
    { id: 'bola', n: 'Bola', c: 5, d(p) { p.bola(55, 104, 18, '#5b5f6e').ci(48, 96, 4, '#a3a8b6').ci(47, 95, 1.6, '#eef'); } },
    { id: 'aro', n: 'Aro de la bola', shell: 1, c: 2, f: [ri(55, 104, 24)], d(p, C) { p.ci(55, 104, 27, tono(C.b, -.6)).ci(55, 103.5, 26, C.b).ar(55, 103.5, 25, tono(C.b, .4)).hu(() => p.ci(55, 104, 15, '#000')).ar(55, 104, 16, tono(C.b, -.6)); for (const s of [-1, 1]) p.po([[55 + s * 21, 98], [55 + s * 24, 104], [55 + s * 21, 110], [55 + s * 18, 104]], tono(C.b, -.5)); } },
    { id: 'pad1', n: 'Patín', g: 'Patines', sweep: 1, c: 1, d(p) { p.pl(22, 20, 66, 13, 6, '#3f434f', 1); } },
    { id: 'pad2', n: 'Patín', g: 'Patines', sweep: 1, c: 1, d(p) { p.pl(30, 142, 50, 12, 6, '#3f434f', 1); } }
  ],
  obj: [30, 104],
  av: [{ p: 'ejeX', t: 'limpia', v: 'grasa', s: 'El puntero va a saltos, como un saltamontes.' }, { p: 'bola', t: 'limpia', v: 'pelo', s: 'La bola no rueda, se arrastra.' }, { p: 'micro1', t: 'cambia', v: 'gastado', s: 'Hago un clic y hace dos. O ninguno.' }, { p: 'cable', t: 'suelto', s: 'El gato mordió el cable y ya no responde.' }],
  front(p, C) { p.vo(q => q.r(52, 0, 7, 12, tono(C.a, -.12)), 1); raton(p, C.a); p.de(() => { p.r(54, 6, 2, 58, tono(C.a, -.5)); for (let x = 0; x < 110; x++) p.r(x, 62 + Math.round(((x - 55) / 55) ** 2 * 8), 1, 2, tono(C.a, -.5)); p.al(.25, () => p.el(36, 100, 18, 34, '#fff')); }); p.pl(47, 20, 16, 32, 6, C.b, 2); for (let i = 0; i < 6; i++) p.r(49, 25 + i * 4, 12, 1, tono(C.b, -.5)); p.tx('QUESITO', 55, 138, tono(C.a, -.4), 1, 1); },
  run(p, t, C) { for (let i = 0; i < 6; i++) { const y = 24 + ((i * 4 + t * 14) % 24); p.r(49, y, 12, 1, tono(C.b, .4)); } if (Math.floor(t * 2) % 4 === 0) p.al(.3, () => p.de(() => p.r(12, 8, 40, 52, '#fff'))); const x = 40 + Math.sin(t * 2) * 18, y = 92 + Math.sin(t * 3.1) * 14; p.po([[x, y], [x, y + 18], [x + 5, y + 14], [x + 8, y + 21], [x + 11, y + 19], [x + 8, y + 13], [x + 14, y + 13]], '#1c1e28').po([[x + 1, y + 3], [x + 1, y + 15], [x + 5, y + 12], [x + 8, y + 18], [x + 7, y + 12], [x + 11, y + 12]], '#fff'); }, son: 'clic'
});

/* ───────── 7 · Radio de transistores ───────── */
D({
  id: 'radio', n: 'Radio de transistores', mod: 'Ondamar Verbena', lvl: 2, w: 204, h: 134, pago: 32, C: { a: '#d8543c', b: '#f3e7cd' }, alt: [{ a: '#2f8f8a', b: '#f3e7cd' }, { a: '#e2b03c', b: '#3b2c26' }],
  dato: 'La barra negra con hilo de cobre es la antena de onda media: por eso la radio se oye mejor o peor según cómo la gires.',
  bg(p, C) { dentro(p, 2, 10, 200, 118, 10, C.a, 5); p.ci(54, 70, 40, tono(C.a, -.62)); p.rejilla(24, 40, 62, 62, tono(C.a, -.5), 6); },
  parts: [
    { id: 'altavoz', n: 'Altavoz', c: 10, m: '8 ohm', f: scs([[18, 36], [90, 106]], 3), d(p) { p.vo(q => q.rr(14, 31, 80, 80, 8, tono(MET, -.1)), 2).altavoz(54, 71, 38, '#5a4a40'); } },
    { id: 'ferrita', n: 'Antena de ferrita', c: 7, m: '340 uH', f: [pe(128, 50, 116, 30, ['#c8743a', '#c8743a'])], d(p) { p.vo(q => q.rr(20, 18, 150, 9, 4, '#3a3b45'), 2); p.pl(92, 16, 34, 13, 1, COB, 1); for (let i = 0; i < 16; i++) p.r(94 + i * 2, 17, 1, 11, tono(COB, i % 2 ? .3 : -.3)); p.pl(40, 17, 14, 11, 1, '#efe7d2', 1); } },
    { id: 'placa', n: 'Placa de radio', c: 13, m: '3.0 V', f: [...scs([[106, 44], [190, 104]], 3), pe(108, 100, 84, 92, ['#d33', '#222'], { w: 8, h: 10, v: 1 })], d(p) { p.pcb(98, 36, 98, 76, 2, PARDO, 14, 14).zoc(122, 46, 14, 8).zoc(104, 94, 8, 13).tran(142, 44).tran(158, 44).tran(142, 62).res(114, 62).res(114, 70, 0, ['#e90', '#333', '#2a6']).res(114, 78).cap(178, 52, 7).cap(178, 68, 6).cap(126, 98, 6, '#7a2f2f').pl(140, 82, 14, 14, 1, MET, 1).ci(147, 89, 3, '#d8483a').pl(158, 82, 14, 14, 1, MET, 1).ci(165, 89, 3, '#f0c630').seri('VERBENA', 134, 102, '#f5e2bd'); } },
    { id: 'tandem', n: 'Condensador variable', en: 'placa', c: 8, m: '160 pF', f: sos([178, 80], [190, 80], [178, 96]), d(p) { p.pl(172, 78, 22, 20, 2, '#d8d2c0', 2).ci(183, 88, 6, tono(MET, -.4)).ci(183, 88, 5, MET).r(180, 87, 6, 2, '#444'); } },
    { id: 'trans', n: 'Transistor de salida', en: 'placa', c: 3, m: '0.6 V', f: sos([160, 74], [168, 74]), d(p) { p.r(160, 70, 1, 5, MET).r(168, 70, 1, 5, MET).pl(158, 60, 13, 11, 5, '#1f2128', 1).tx('AC', 164.5, 63, '#9aa1ae', 1, 1); } },
    { id: 'tapa', n: 'Tapa trasera', shell: 1, c: 6, f: [...scs([[14, 24], [190, 24]], 4, 'pl'), ...cls([40, 126], [102, 126], [164, 126])], d(p, C) { p.pl(2, 10, 200, 118, 10, C.a, 3).ranuras(24, 26, 50, 5, 5, C.a).ranuras(130, 26, 50, 5, 5, C.a).tx('ONDAMAR', 102, 32, tono(C.a, .6), 1, 1).hueco(20, 62, 164, 54, 3, '#25222a').r(23, 68, 3, 14, MET).r(23, 94, 3, 14, MET).r(178, 68, 3, 14, MET).r(178, 94, 3, 14, MET); } },
    { id: 'pila1', n: 'Pila gorda', g: 'Pilas', c: 3, m: '1.5 V', d(p) { p.pila(26, 64, 152, 24, 0, '#2f7a56', 'VOLTIO'); } },
    { id: 'pila2', n: 'Pila gorda', g: 'Pilas', c: 3, m: '1.5 V', d(p) { p.pila(26, 90, 152, 24, 0, '#2f7a56', 'VOLTIO'); } },
    { id: 'tapita', n: 'Tapa de las pilas', shell: 1, c: 3, f: cls([60, 60], [144, 60]), d(p, C) { p.pl(17, 58, 170, 62, 4, tono(C.a, .07), 3).ranuras(62, 98, 80, 3, 5, tono(C.a, .07)).tx('2 X 1.5V', 102, 76, tono(C.a, -.5), 1, 1); } },
    { id: 'antena', n: 'Antena telescópica', c: 6, f: [ri(188, 14, 9)], d(p) { p.r(20, 2, 60, 2, '#e8edf3').r(20, 4, 60, 1, '#6d7685').r(80, 1, 56, 4, '#dde3ea').r(80, 5, 56, 1, '#6d7685').r(136, 0, 46, 6, '#cfd6df').r(136, 6, 46, 1, '#6d7685').bola(18, 4, 3, MET).pl(180, 4, 17, 17, 6, MET, 2); } }
  ],
  obj: [40, 116],
  av: [{ p: 'tandem', t: 'limpia', v: 'polvo', s: 'Solo coge una emisora y ponen siempre jotas.' }, { p: 'trans', t: 'cambia', v: 'quemado', s: 'Empezó a oler a castañas asadas.' }, { p: 'altavoz', t: 'cambia', v: 'roto', s: 'Suena como una bolsa de patatas fritas.' }, { p: 'ferrita', t: 'suelto', s: 'Solo se oye ruido de mar.' }, { p: 'pila2', t: 'cambia', v: 'oxidado', s: 'Era de mi abuelo. Las pilas también.' }],
  front(p, C) { p.r(20, 2, 60, 2, '#e8edf3').r(20, 4, 60, 1, '#6d7685').r(80, 1, 56, 4, '#dde3ea').r(136, 0, 46, 6, '#cfd6df').bola(18, 4, 3, MET).pl(180, 4, 17, 17, 6, MET, 2).pl(2, 10, 200, 118, 10, C.a, 3).rr(10, 18, 94, 102, 8, tono(C.a, -.5)).rr(11, 19, 92, 100, 7, C.b); for (let j = 0; j < 15; j++) for (let i = 0; i < 14; i++) if (Math.hypot(i - 6.5, (j - 7)) < 7.4) p.r(16 + i * 6, 25 + j * 6, 3, 3, tono(C.b, -.62)).r(16 + i * 6, 27 + j * 6, 3, 1, tono(C.b, -.3)); p.rr(112, 20, 82, 36, 4, '#2a2328').rr(114, 22, 78, 32, 3, '#f6ecd2').tx('FM', 118, 26, '#b03a2a'); for (let i = 0; i < 12; i++) p.r(130 + i * 5, 26, 1, i % 3 ? 4 : 7, '#4a3a34'); p.tx('OM', 118, 44, '#2f6a8a'); for (let i = 0; i < 12; i++) p.r(130 + i * 5, 43, 1, i % 3 ? 4 : 7, '#4a3a34'); p.pomo(132, 84, 14, tono(C.b, -.1)).pomo(172, 84, 14, tono(C.b, -.1)).tx('VOLUMEN', 132, 104, C.b, 1, 1).tx('SINTONIA', 172, 104, C.b, 1, 1).tx('VERBENA', 153, 62, C.b, 1, 1); },
  run(p, t) { p.al(.35, () => p.r(114, 22, 78, 32, '#ffcf5a')); const x = 152 + Math.round(Math.sin(t * .8) * 26); p.r(x, 23, 2, 30, '#e0362a'); for (let i = 0; i < 3; i++) { const q = (t * .8 + i / 3) % 1; p.al(.5 * (1 - q), () => p.ar(57, 67, 12 + q * 34, '#fff6dc', 2)); } }, son: 'radio'
});

/* ───────── 8 · Consola portátil ───────── */
D({
  id: 'porta', n: 'Consola portátil', mod: 'Pixelín 8', lvl: 3, w: 128, h: 208, pago: 42, C: { a: '#cfcabd', b: '#a02c5a' }, alt: [{ a: '#6a4fb0', b: '#f0c630' }, { a: '#3fa37a', b: '#23262e' }, { a: '#e2c23a', b: '#c3392e' }],
  dato: 'Soplar en los cartuchos no los arreglaba. Lo que ayudaba era sacarlos y volverlos a meter.',
  bg(p, C) { dentro(p, 2, 2, 124, 204, 9, C.a); p.rr(20, 22, 88, 74, 3, '#1d1f28').ci(36, 134, 17, tono(C.a, -.5)).ci(90, 134, 9, tono(C.a, -.5)).ci(106, 122, 9, tono(C.a, -.5)); },
  parts: [
    { id: 'cruceta', n: 'Goma de la cruceta', c: 3, d(p) { p.vo(q => q.ci(36, 134, 16, '#a9afba'), 2).pl(31, 122, 10, 24, 2, '#2c2f3a', 1).pl(24, 129, 24, 10, 2, '#2c2f3a', 1).ci(36, 134, 3, '#454a59'); } },
    { id: 'ab', n: 'Goma de los botones', c: 3, d(p, C) { p.vo(q => q.po([[80, 128], [104, 108], [118, 118], [118, 130], [96, 148], [82, 146]], '#a9afba'), 2).bola(90, 134, 8, C.b).bola(106, 122, 8, C.b); } },
    { id: 'lcd', n: 'Pantalla', film: 1, c: 16, m: '5.0 V', d(p) { p.pl(16, 18, 96, 84, 2, '#777d88', 2).rr(24, 25, 80, 70, 1, '#8fa04a').gr(25, 26, 78, 68, '#9bab52', '#8a9a48', 4); } },
    { id: 'altavoz', n: 'Altavoz', c: 7, m: '8 ohm', f: [pe(86, 164, 100, 176, ['#d33', '#222'], { w: 8, h: 9, v: 1 })], d(p) { p.altavoz(100, 176, 17); } },
    { id: 'placa', n: 'Placa base', c: 18, m: '5.0 V', f: [...scs([[14, 108], [114, 108], [64, 152]], 3.5), fx(64, 104, 64, 88, { w: 50, h: 7 })], d(p) { p.vo(q => q.po([[10, 40], [118, 40], [118, 152], [96, 158], [92, 172], [78, 172], [74, 158], [54, 158], [50, 196], [10, 196]], VERDE), 1).pistas(10, 40, 108, 156, VERDE, 17, 22); p.zoc(38, 98, 54, 9, '#efe9da', 16).zoc(82, 158, 8, 12).chip(24, 54, 26, 26, 'CPU', 'q').chip(64, 52, 26, 12, 'RAM', 'v').chip(64, 76, 26, 12, 'VRAM', 'v').cuarzo(98, 62, 14, 8).cap(104, 84, 6).cap(22, 124, 6).smds(34, 120, 4, 9, 0).chip(28, 136, 18, 10, 'AMP', 'v').res(16, 162).res(16, 172).pl(14, 180, 26, 12, 1, NEG, 1).seri('PIXELIN-8', 66, 130).seri('CPU-01', 66, 138).dorados(26, 42, 20, 4, 0, 2, 7); } },
    { id: 'fuse', n: 'Fusible', en: 'placa', c: 3, m: '0 ohm', f: sos([20, 150], [44, 150]), d(p) { p.r(19, 148, 27, 5, tono(MET, -.4)).r(19, 148, 5, 4, MET).r(41, 148, 5, 4, MET).r(25, 149, 15, 3, '#d9e6ee').r(26, 150, 13, 1, '#a55'); } },
    { id: 'blindaje', n: 'Chapa de blindaje', c: 6, f: scs([[20, 48], [108, 48]], 3), d(p) { p.vo(q => q.rr(14, 42, 100, 52, 2, MET), 2); for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) p.ci(26 + i * 9.6, 58 + j * 9, 1.8, tono(MET, -.6)); } },
    { id: 'tapa', n: 'Carcasa trasera', shell: 1, c: 9, f: scs([[14, 16], [114, 16], [14, 116], [114, 116], [14, 194], [114, 194]], 4, 'tri'), d(p, C) { p.pl(2, 2, 124, 204, 9, C.a, 3).pl(22, 6, 84, 92, 4, tono(C.a, -.08), 2).hueco(28, 8, 72, 78, 2, '#24262f'); p.dorados(38, 78, 14, 4, 0, 2, 5).tx('PIXELIN 8', 64, 104, tono(C.a, -.45), 1, 1).hueco(22, 122, 84, 72, 3, '#24262f').r(24, 128, 2, 12, MET).r(24, 148, 2, 12, MET).r(24, 168, 2, 12, MET).r(102, 128, 2, 12, MET).r(102, 148, 2, 12, MET).r(102, 168, 2, 12, MET); } },
    { id: 'cartucho', n: 'Cartucho', c: 8, d(p, C) { p.pl(30, 4, 68, 74, 4, '#8f949f', 3).ranuras(36, 8, 56, 3, 4, '#8f949f').pegata(37, 24, 54, 42, '#f3c945', ['', '', '', '', 'CROQUETA II'], '#6b2d1c').r(38, 25, 52, 22, '#58b7e0').r(38, 42, 52, 6, '#4aa35a').el(64, 40, 9, 6, '#a8622c').el(63, 38, 6, 3, '#d08a48').r(60, 38, 2, 2, '#1c1e28').r(66, 38, 2, 2, '#1c1e28'); } },
    ...[0, 1, 2].map(i => ({ id: 'pila' + i, n: 'Pila AA', g: 'Pilas', c: 2, m: '1.5 V', d(p) { p.pila(26, 125 + i * 22, 76, 21, 0, '#c33a2f', 'AA'); } })),
    { id: 'tapita', n: 'Tapa de las pilas', shell: 1, c: 3, f: cls([64, 121]), d(p, C) { p.pl(19, 119, 90, 78, 4, tono(C.a, .07), 3).ranuras(40, 166, 48, 4, 5, tono(C.a, .07)).po([[64, 126], [71, 133], [57, 133]], tono(C.a, -.4)); } }
  ],
  obj: [60, 184],
  av: [{ p: 'lcd', t: 'cambia', v: 'roto', s: 'Le salieron rayas. Dice mi madre que de tanto jugar.' }, { p: 'fuse', t: 'cambia', v: 'quemado', s: 'Le puse el cargador de la aspiradora.' }, { p: 'cartucho', t: 'limpia', v: 'polvo', s: 'He soplado el cartucho hasta marearme.' }, { p: 'placa', t: 'limpia', v: 'oxido', z: [28, 178, 24], s: 'Se cayó a un charco. Era un charco grande.' }, { p: 'altavoz', t: 'suelto', s: 'Funciona, pero jugar sin musiquita no es jugar.' }, { p: 'ab', t: 'limpia', v: 'pegajoso', s: 'El botón A está pegajoso y no quiero hablar de ello.' }],
  front(p, C) { p.pl(2, 2, 124, 204, 9, C.a, 3).r(4, 12, 120, 1, tono(C.a, -.3)); p.rr(12, 20, 104, 84, 7, tono('#4a4d5c', -.6)).rr(13, 21, 102, 82, 6, '#585c6e').r(18, 27, 34, 1, C.b).r(78, 27, 32, 1, C.b).tx('PIXELIN', 65, 25, '#cfd3de', 1, 1).hueco(28, 33, 72, 62, 1, '#8fa04a'); p.ci(20, 56, 2, '#5b2b33'); p.tx('PIXELIN 8', 14, 108, tono(C.a, -.6)); p.ci(34, 142, 19, tono(C.a, -.14)).pl(28, 125, 13, 34, 2, '#2c2f3a', 2).pl(17, 135, 35, 13, 2, '#2c2f3a', 2).ci(34.5, 141, 4, '#20222b'); p.vo(q => q.po([[72, 142], [100, 118], [116, 124], [118, 134], [92, 158], [76, 156]], tono(C.a, -.12)), 1).bola(86, 146, 9, C.b).bola(105, 131, 9, C.b).tx('B', 86.5, 160, '#444a6a', 1, 1).tx('A', 105.5, 145, '#444a6a', 1, 1); for (const x of [40, 62]) p.pl(x, 178, 17, 6, 3, '#7d8290', 1); p.tx('SELECT', 34, 187, '#444a6a').tx('START', 62, 187, '#444a6a'); for (let i = 0; i < 5; i++) p.ln(90 + i * 7, 196, 100 + i * 7, 176, tono(C.a, -.5), 2); },
  run(p, t) {
    const k = '#26331a', m = '#5d6f2c', x0 = 29, y0 = 35; p.ci(20, 56, 2, '#ff4a4a'); p.r(x0, y0, 70, 58, '#a3b45a');
    if (t < 2.2) { const y = Math.min(24, t * 16); p.tx('PIXELIN', x0 + 35, y0 + y, k, 2, 1); return; }
    const s = (t - 2.2) * 26, sal = Math.abs(Math.sin((t - 2.2) * 3.2)) * 16; p.ci(x0 + 56 - (s * .1 % 70), y0 + 12, 5, '#c0cf78'); for (let i = 0; i < 9; i++) { const X = Math.floor(i * 10 - s % 10); p.r(clamp(x0 + X, x0, x0 + 70), y0 + 48, Math.min(9, 70 - X), 10, m); p.r(clamp(x0 + X, x0, x0 + 70), y0 + 48, Math.min(9, 70 - X), 2, k); }
    for (let i = 0; i < 2; i++) { const X = 70 - (s + i * 42) % 84; if (X > 0 && X < 62) p.r(x0 + X, y0 + 40, 7, 8, k).r(x0 + X + 1, y0 + 41, 5, 3, m); } const Y = y0 + 40 - sal; p.r(x0 + 16, Y, 8, 8, k).r(x0 + 18, Y + 2, 1, 2, '#a3b45a').r(x0 + 21, Y + 2, 1, 2, '#a3b45a'); p.tx(String(Math.floor(s)).padStart(4, '0'), x0 + 4, y0 + 4, k);
  }, son: 'boot'
});
