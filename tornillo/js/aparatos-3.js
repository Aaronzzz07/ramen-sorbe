/* ───────── Linterna ───────── */
D({
  id: 'linterna', n: 'Linterna', mod: 'Faro de Bolsillo', lvl: 1, w: 212, h: 76, pago: 14, C: { a: '#c9362e', b: '#c3cad4' }, alt: [{ a: '#3a6ab0', b: '#c3cad4' }, { a: '#e0b030', b: '#33363f' }],
  dato: 'Si una linterna parpadea al agitarla, casi siempre es el muelle: está oxidado y no hace buen contacto.',
  bg(p, C) { p.vo(q => q.rr(44, 18, 128, 40, 4, C.a).po([[44, 18], [44, 58], [14, 72], [14, 4]], C.a), 3); p.hueco(48, 23, 120, 30, 3, tono(C.a, -.5)).po([[40, 24], [40, 52], [18, 64], [18, 12]], tono(C.a, -.5)); for (let i = 0; i < 9; i++) p.r(60 + i * 12, 19, 5, 3, tono(C.a, -.3)).r(60 + i * 12, 54, 5, 3, tono(C.a, -.3)); },
  parts: [
    { id: 'muelle', n: 'Muelle de contacto', c: 2, m: '0 ohm', d(p) { for (let i = 0; i < 5; i++) p.ln(160 + i * 3, 26, 162 + i * 3, 50, tono(MET, -.45), 2).ln(159 + i * 3, 26, 161 + i * 3, 50, MET, 1); p.r(156, 34, 4, 8, MET); } },
    { id: 'pila1', n: 'Pila D', g: 'Pilas', c: 3, m: '1.5 V', d(p) { p.pila(52, 25, 52, 27, 0, '#2f55a8', 'D'); } },
    { id: 'pila2', n: 'Pila D', g: 'Pilas', c: 3, m: '1.5 V', d(p) { p.pila(105, 25, 52, 27, 0, '#2f55a8', 'D'); } },
    { id: 'inter', n: 'Interruptor', c: 3, m: '0 ohm', f: scs([[104, 13], [130, 13]], 2.5), d(p) { p.pl(98, 10, 38, 11, 2, '#30333d', 2).pl(110, 7, 14, 8, 2, '#e8e4d8', 2); } },
    { id: 'reflector', n: 'Reflector', c: 5, d(p) { p.vo(q => q.po([[42, 28], [42, 48], [20, 64], [20, 12]], '#dfe6ee'), 2); p.de(() => { for (let i = 0; i < 5; i++) p.ln(20, 16 + i * 11, 42, 30 + i * 4, '#f8fbff'); }); } },
    { id: 'bombi', n: 'Bombilla', c: 3, m: '12 ohm', f: [ri(35, 38, 7)], d(p) { p.pl(38, 33, 10, 10, 1, ORO, 2).ci(33, 38, 6, tono('#fff0b0', -.4)).ci(33, 38, 5, '#fff3c4').ln(31, 36, 35, 40, '#c8743a').px(31, 35, '#fff'); } },
    { id: 'cristal', n: 'Cristal', film: 1, c: 4, d(p) { p.rr(13, 8, 6, 60, 2, '#6fa8c8').rr(14, 9, 4, 58, 2, '#c4e6f4').r(15, 14, 1, 40, '#fff'); } },
    { id: 'aro', n: 'Aro del foco', c: 3, f: [ri(10, 38, 24)], d(p, C) { p.pl(3, 3, 15, 70, 4, C.b, 3); for (let i = 0; i < 11; i++) p.r(5, 8 + i * 5.6, 11, 1, tono(C.b, -.45)); } },
    { id: 'medio', n: 'Tapa del tubo', shell: 1, c: 5, f: scs([[56, 28], [160, 28], [56, 48], [160, 48]], 3), d(p, C) { p.pl(46, 22, 124, 32, 4, tono(C.a, .06), 3); p.tx('FARO', 108, 33, tono(C.a, .6), 2, 1); } },
    { id: 'culo', n: 'Tapón trasero', shell: 1, c: 3, f: [ri(186, 38, 18)], d(p, C) { p.pl(168, 14, 28, 48, 5, C.a, 3); for (let i = 0; i < 7; i++) p.r(172 + i * 3, 18, 1, 40, tono(C.a, -.45)); p.ar(201, 38, 7, tono(MET, -.5), 2).ar(201, 37.5, 6.5, MET, 1); } }
  ],
  obj: null,
  av: [{ p: 'bombi', t: 'cambia', v: 'quemado', s: 'Se fue la luz y resulta que esta también.' }, { p: 'muelle', t: 'limpia', v: 'oxido', s: 'Solo alumbra si la agito como una maraca.' }, { p: 'pila2', t: 'cambia', v: 'oxidado', s: 'Vino en la mochila del campamento de 2003.' }, { p: 'reflector', t: 'limpia', v: 'polvo', s: 'Alumbra, pero marrón.' }],
  run(p, t) { const f = t < .5 ? Math.floor(t * 14) % 2 : 1; if (!f) return; p.al(.9, () => p.rr(13, 8, 5, 60, 2, '#fffbe0')); for (let i = 0; i < 4; i++) p.al(.22, () => p.po([[14, 10 + i * 3], [14, 66 - i * 3], [0, 76 - i * 4], [0, i * 4]], '#fff2a0')); }, son: 'clic'
});

/* ───────── Disquete ───────── */
D({
  id: 'disquete', n: 'Disquete', mod: 'Guardar Como 1.44', lvl: 2, w: 136, h: 140, pago: 22, C: { a: '#2f6fc0', b: '#c3cad4' }, alt: [{ a: '#23252e', b: '#c3cad4' }, { a: '#d8483a', b: '#c3cad4' }, { a: '#e0b030', b: '#8d95a3' }],
  dato: 'Caben 1,44 MB: media canción en MP3. Para guardar un móvil actual harían falta unos 90.000 disquetes.',
  bg(p, C) { p.vo(q => q.po([[4, 4], [126, 4], [132, 10], [132, 136], [4, 136]], C.a), 3); p.hueco(10, 10, 116, 120, 4, tono(C.a, -.34)).ci(68, 74, 9, tono(C.a, -.6)); },
  parts: [
    { id: 'tela1', n: 'Forro limpiador', g: 'Forros', c: 2, d(p) { p.ci(68, 74, 53, '#b9b4a6').ci(68, 74, 52, '#efebdf').de(() => p.no(18, 24, 100, 100, '#d8d2c2', 260, 3)).hu(() => p.ci(68, 74, 14, '#000')); } },
    { id: 'disco', n: 'Disco magnético', c: 7, d(p) { p.ci(68, 74, 50, '#1c1410').ci(68, 74, 49, '#43302a'); for (let r = 46; r > 20; r -= 6) p.ar(68, 74, r, '#523c34'); p.de(() => { for (let i = 0; i < 16; i++) p.ln(68, 74, 68 + Math.cos(-.9 + i * .02) * 50, 74 + Math.sin(-.9 + i * .02) * 50, '#6a5046'); }).ci(68, 74, 15, tono(MET, -.5)).ci(68, 73.5, 14, MET).r(66, 72, 5, 5, '#444').r(75, 78, 5, 3, '#444'); } },
    { id: 'tela2', n: 'Forro limpiador', g: 'Forros', c: 2, d(p) { p.ci(68, 74, 53, '#c9c4b6').ci(68, 74, 52, '#fbf8ee').de(() => p.no(18, 24, 100, 100, '#e4dfd0', 260, 8)).hu(() => p.ci(68, 74, 16, '#000').r(56, 20, 24, 34, '#000')); } },
    { id: 'muelle', n: 'Muelle de la persiana', c: 2, d(p) { p.tr([[100, 14], [114, 24], [100, 34]], tono(MET, -.4), 2).tr([[100, 13], [114, 23], [100, 33]], '#eef2f6', 1).ar(115, 24, 3, MET, 1); } },
    { id: 'tapa', n: 'Carcasa frontal', shell: 1, c: 4, f: cls([10, 62], [126, 62], [10, 130], [126, 130]), d(p, C) { p.vo(q => q.po([[4, 4], [126, 4], [132, 10], [132, 136], [4, 136]], C.a), 3); p.hu(() => p.r(62, 8, 14, 32, '#000')).rr(20, 64, 96, 66, 3, tono(C.a, -.4)).rr(21, 65, 94, 66, 2, '#f6f3ea').r(21, 65, 94, 10, '#d8483a').tx('TRABAJO FINAL', 68, 82, '#2a3a8c', 1, 1).tx('BUENO', 68, 92, '#2a3a8c', 1, 1).tx('DEFINITIVO (3)', 68, 102, '#2a3a8c', 1, 1); for (let i = 0; i < 3; i++) p.r(28, 88 + i * 10, 80, 1, '#cfc8b6'); p.r(8, 122, 7, 7, '#14151b').r(120, 122, 7, 7, '#14151b').tx('HD', 118, 50, tono(C.a, .5), 1, 1); } },
    { id: 'persi', n: 'Persiana metálica', c: 3, f: cls([68, 44]), d(p, C) { p.pl(34, 5, 66, 42, 2, C.b, 2).hu(() => p.r(42, 9, 16, 32, '#000')).r(70, 6, 1, 38, tono(C.b, -.3)).r(71, 6, 1, 38, tono(C.b, .5)).po([[86, 20], [92, 26], [80, 26]], tono(C.b, -.4)); } }
  ],
  obj: null,
  av: [{ p: 'disco', t: 'limpia', v: 'polvo', s: 'Está aquí mi trabajo final. El bueno. El definitivo.' }, { p: 'muelle', t: 'cambia', v: 'roto', s: 'La persianita se quedó abierta y le entra frío.' }, { p: 'disco', t: 'limpia', v: 'grasa', s: 'Lo usé de posavasos. No me mires así.' }, { p: 'persi', t: 'cambia', v: 'oxidado', s: 'Se atascó dentro del ordenador y salió con unos alicates.' }],
  run(p, t) { const q = Math.min(1, t * 1.4) * 14; p.r(34, 5, 66, 42, 'rgba(0,0,0,0)'); const n = Math.min(100, Math.floor(t * 28)); p.rr(26, 108, 84, 16, 2, '#1c1e28').rr(28, 110, 80 * n / 100, 12, 1, '#4ae08a').tx(n < 100 ? `LEYENDO ${n}%` : 'RECUPERADO', 68, 114, '#fff', 1, 1); }, son: 'disco'
});

/* ───────── Walkie-talkie ───────── */
D({
  id: 'walkie', n: 'Walkie-talkie', mod: 'Cambio y Corto', lvl: 3, w: 92, h: 214, pago: 34, C: { a: '#e2a92f', b: '#2a2d38' }, alt: [{ a: '#4a7a4a', b: '#23262e' }, { a: '#c33a2f', b: '#e8e4d8' }],
  dato: 'Los walkies van a turnos: mientras aprietas para hablar, no puedes oír. Por eso se dice «cambio».',
  bg(p, C) { p.vo(q => q.rr(60, 0, 11, 66, 4, C.b), 2); dentro(p, 6, 54, 80, 156, 10, C.a); p.ci(46, 104, 27, tono(C.a, -.55)); },
  parts: [
    { id: 'alta', n: 'Altavoz', c: 7, m: '8 ohm', f: [pe(62, 128, 50, 112, ['#d33', '#222'], { w: 9, h: 7 })], d(p) { p.altavoz(46, 104, 25, '#4a4e5c'); } },
    { id: 'ptt', n: 'Botón de hablar', c: 3, d(p) { p.pl(7, 78, 9, 38, 3, '#d8483a', 2); } },
    { id: 'placa', n: 'Placa de radio', c: 12, m: '9.0 V', f: [...scs([[20, 70], [72, 70], [20, 142], [72, 142]], 3)], d(p) { p.pcb(14, 64, 64, 84, 3, VERDE, 61, 8).zoc(56, 124, 12, 8).chip(22, 100, 22, 14, 'RX', 'v').cap(64, 110, 5).cuarzo(24, 80, 14, 8).res(24, 122).res(24, 130).seri('27MHZ', 34, 140); } },
    { id: 'bobi', n: 'Bobina de antena', en: 'placa', c: 5, m: '1.2 uH', f: sos([52, 76], [70, 76]), d(p) { p.r(51, 72, 1, 6, MET).r(70, 72, 1, 6, MET); for (let i = 0; i < 6; i++) p.r(53 + i * 3, 80 - (i % 2), 2, 11, i % 2 ? COB : tono(COB, .35)); p.r(52, 85, 20, 1, tono(COB, -.5)); } },
    { id: 'pila', n: 'Pila de 9 V', c: 4, m: '9.1 V', f: [pe(46, 156, 46, 170, ['#d33', '#222'], { w: 18, h: 8 })], d(p) { p.pl(26, 162, 40, 40, 2, '#2f55a8', 2).r(27, 163, 38, 9, ORO).tx('9V', 46, 180, '#fff6dc', 2, 1); } },
    { id: 'tapa', n: 'Carcasa trasera', shell: 1, c: 6, f: scs([[16, 64], [76, 64], [16, 152], [76, 152]], 3.5), d(p, C) { p.pl(6, 54, 80, 156, 10, C.a, 3).ranuras(26, 74, 40, 5, 6, C.a).tx('CAMBIO', 46, 112, tono(C.a, -.5), 1, 1).tx('Y CORTO', 46, 120, tono(C.a, -.5), 1, 1); p.vo(q => q.rr(36, 128, 20, 60, 5, C.b), 3); } },
    { id: 'tapita', n: 'Tapa de la pila', shell: 1, c: 2, f: cls([46, 194]), d(p, C) { p.pl(14, 190, 64, 18, 4, tono(C.a, .08), 2).po([[46, 203], [51, 198], [41, 198]], tono(C.a, -.5)); } }
  ],
  obj: [66, 178],
  av: [{ p: 'bobi', t: 'cambia', v: 'quemado', s: 'Solo oigo a un camionero de Burgos.' }, { p: 'alta', t: 'suelto', s: 'Yo hablo y hablo y nadie dice «cambio».' }, { p: 'pila', t: 'cambia', v: 'gastado', s: 'Funciona si lo froto muy fuerte entre las manos.' }, { p: 'ptt', t: 'limpia', v: 'pegajoso', s: 'El botón se queda pulsado y todo el edificio me oye cantar.' }],
  front(p, C) { p.vo(q => q.rr(20, 0, 11, 66, 4, C.b), 2).pl(60, 44, 14, 14, 3, C.b, 2).pl(6, 54, 80, 156, 10, C.a, 3).pl(78, 78, 9, 38, 3, '#d8483a', 2).rr(14, 66, 60, 26, 4, '#1c1e28').rr(16, 68, 56, 22, 3, '#3a3024'); for (let j = 0; j < 8; j++) p.rr(18, 102 + j * 7, 52, 4, 2, tono(C.a, -.6)).r(20, 106 + j * 7, 48, 1, tono(C.a, .35)); p.bola(26, 172, 6, C.b).bola(46, 172, 6, C.b).bola(66, 172, 6, C.b).tx('CAMBIO', 46, 188, tono(C.a, -.55), 1, 1).tx('Y CORTO', 46, 196, tono(C.a, -.55), 1, 1); },
  run(p, t) { p.rr(16, 68, 56, 22, 3, '#e29a3a').tx('CANAL', 20, 71, '#4a2a10').seg7(String(1 + Math.floor(t / 2) % 9), 52, 71, 9, 16, '#4a2a10'); for (let i = 0; i < 7; i++) { const h = 1 + Math.abs(Math.sin(t * 9 + i * 2)) * 8; p.r(20 + i * 4, 88 - h, 3, h, '#4a2a10'); } for (let i = 0; i < 3; i++) { const q = (t + i / 3) % 1; p.al(1 - q, () => p.ar(25.5, 4, 3 + q * 16, '#fff6dc', 1, -2.6, -.5)); } }, son: 'radio'
});

/* ───────── Móvil moderno ───────── */
D({
  id: 'movil', n: 'Móvil de cristal', mod: 'Lámina 12', lvl: 7, w: 112, h: 214, pago: 120, C: { a: '#5a6a80', b: '#16181f' }, alt: [{ a: '#c8a48a', b: '#16181f' }, { a: '#6a8a78', b: '#16181f' }],
  dato: 'Las tiras que sujetan la batería se despegan estirándolas despacio, casi en paralelo. Si tiras hacia arriba, se parten.',
  bg(p, C) { p.pl(4, 4, 104, 206, 14, C.a, 2).rr(8, 8, 96, 198, 11, tono(C.a, -.5)).rr(9, 10, 94, 195, 10, tono(C.a, -.3)); p.r(2, 60, 3, 22, C.a).r(107, 54, 3, 30, C.a).rr(14, 14, 34, 34, 6, '#101218'); },
  parts: [
    { id: 'bobina', n: 'Bobina de carga', c: 9, m: '0.4 ohm', d(p) { p.ci(66, 118, 24, '#2a2d38'); for (let r = 22; r > 10; r -= 2) p.ar(66, 118, r, r % 4 ? COB : tono(COB, .3), 1); p.ci(66, 118, 9, '#3a3d48'); } },
    { id: 'usb', n: 'Conector de carga', c: 10, m: '5.0 V', f: [...scs([[26, 200], [86, 200]], 2.6, 'pe')], d(p) { p.cinta([[28, 168], [28, 194], [44, 194]], 9).pl(42, 192, 28, 13, 3, MET, 2).rr(48, 197, 16, 5, 2, '#16181f').r(22, 194, 8, 10, '#c98436').r(82, 194, 8, 10, MET); } },
    { id: 'alta', n: 'Altavoz', c: 8, m: '8 ohm', f: scs([[98, 172]], 2.4), d(p) { p.pl(74, 168, 28, 22, 3, '#30333d', 2).rejilla(79, 173, 18, 10, '#5a5f70', 4); } },
    { id: 'haptic', n: 'Motor háptico', c: 8, m: '12 ohm', f: scs([[36, 174]], 2.4), d(p) { p.pl(32, 170, 40, 18, 2, '#aab3c0', 2).tx('BRR', 54, 177, '#5a616e', 1, 1); } },
    { id: 'bat', n: 'Batería', c: 18, m: '3.8 V', f: [tb(56, 160, 0, 1), tb(82, 160, 0, 1), fx(38, 74, 48, 84, { w: 12, h: 7 })], d(p) { p.lipo(44, 78, 58, 84, '3.8V', '#1f2129').tx('LAMINA', 73, 92, '#9aa1ae', 1, 1); } },
    { id: 'placa', n: 'Placa lógica', c: 38, m: '3.8 V', f: scs([[56, 16], [98, 66], [16, 160]], 2.4, 'pe'), d(p) { const c = '#1a4f58'; p.vo(q => q.po([[52, 12], [100, 12], [102, 72], [42, 72], [42, 166], [12, 166], [12, 54], [52, 54]], c), 1).pistas(12, 12, 90, 154, c, 71, 16); p.zoc(31, 70, 14, 8, '#e8c25a').zoc(18, 84, 16, 7, '#e8c25a').zoc(18, 94, 16, 7, '#e8c25a').smds(16, 104, 2, 9, 0).smds(16, 110, 2, 9, 0).seri('L12', 18, 150); } },
    { id: 'cpu', n: 'Procesador', en: 'placa', c: 24, m: '1.1 V', f: sos([62, 24], [92, 24], [62, 54], [92, 54]), d(p) { p.chip(64, 26, 26, 26, 'A12', '', '#33363f').ar(77, 39, 9, '#454a58'); } },
    { id: 'lata', n: 'Blindaje', c: 4, f: cls([28, 118], [28, 142]), d(p) { p.pl(14, 116, 27, 30, 2, MET, 2).ci(27, 130, 6, tono(MET, -.15)); } },
    { id: 'cam', n: 'Cámaras', c: 26, m: '2.8 V', f: [...scs([[46, 18]], 2.4, 'pe'), fx(26, 87, 30, 46, { w: 16, h: 7 })], d(p) { p.pl(13, 13, 36, 36, 6, '#23262f', 2).lente(23, 23, 8).lente(23, 39, 8).lente(39, 31, 7).ci(40, 42, 2, '#fff3c0'); } },
    { id: 'chapita', n: 'Chapa de conectores', c: 2, f: scs([[18, 74], [48, 80]], 2.4, 'pe'), d(p) { p.vo(q => q.rr(13, 68, 38, 15, 2, '#c9d0d9'), 1); } },
    { id: 'pantalla', n: 'Pantalla', film: 1, c: 46, m: '5.7 V', f: [...scs([[46, 206], [66, 206]], 2.4, 'pe'), ...gls([8, 40], [104, 40], [8, 106], [104, 106], [8, 172], [104, 172], [56, 10])], d(p, C) { p.rr(6, 6, 100, 198, 12, '#05060a').rr(7, 7, 98, 196, 11, '#2a2d38').rr(8, 8, 96, 194, 10, C.b).de(() => { for (let i = 0; i < 9; i++) p.ln(78 + i, 6, 8 + i, 160, tono(C.b, .06)); for (let i = 0; i < 4; i++) p.ln(94 + i, 6, 24 + i, 160, tono(C.b, .06)); }).rr(42, 12, 28, 8, 4, '#05060a').ci(62, 16, 2, '#1a2a4a'); } }
  ],
  obj: [58, 176],
  av: [{ p: 'pantalla', t: 'cambia', v: 'roto', s: 'Cayó boca abajo. Las tostadas y los móviles, siempre igual.' }, { p: 'bat', t: 'cambia', v: 'hinchado', s: 'Está gordito y la pantalla se levanta sola.' }, { p: 'usb', t: 'limpia', v: 'pelo', s: 'Solo carga en ángulo de 37 grados.' }, { p: 'cam', t: 'cambia', v: 'roto', s: 'Todas mis fotos parecen impresionistas.' }, { p: 'placa', t: 'limpia', v: 'oxido', z: [26, 104, 22], s: 'Nadó en la piscina. Él no sabía.' }, { p: 'cpu', t: 'junta', s: 'Se reinicia en mitad de los audios largos. Casi que lo agradezco.' }],
  run(p, t) { p.rr(9, 9, 94, 192, 9, '#1a3a7a').gr(10, 14, 92, 180, '#2a5ab8', '#e87a9a', 7); p.rr(42, 12, 28, 8, 4, '#05060a'); const h = String(9 + Math.floor(t / 3) % 3); p.tx(`${h}:${String(41 + Math.floor(t) % 18).padStart(2, '0')}`, 56, 34, '#fff', 4, 1).tx('MARTES', 56, 60, '#fff', 1, 1); const c = ['#4ae08a', '#ffb13a', '#ff5a6a', '#4ab8ff', '#a06aff', '#f4f04a', '#fff', '#2a2d38', '#ff8ac0', '#5ad1c4', '#e2563c', '#c9ced6']; for (let i = 0; i < 12; i++) { const y = 92 + Math.floor(i / 4) * 24, a = clamp(t * 4 - i * .4, 0, 1); if (a > 0) p.rr(16 + (i % 4) * 21 + (1 - a) * 8, y + (1 - a) * 8, 16 * a, 16 * a, 4 * a, c[i]); } p.al(.35, () => p.rr(12, 172, 88, 24, 7, '#fff')); for (let i = 0; i < 4; i++) p.rr(16 + i * 21, 176, 16, 16, 4, c[(i * 5 + 3) % 12]); }, son: 'movil'
});
{ const m = APA.movil.parts.find(p => p.id === 'usb'); m.f.push(fx(26, 97, 28, 170, { w: 16, h: 7 })); }

/* ───────── Tarjeta gráfica ───────── */
D({
  id: 'gpu', n: 'Tarjeta gráfica', mod: 'Tostapíxel RX', lvl: 9, w: 220, h: 122, pago: 160, C: { a: '#2b2e39', b: '#e2503c' }, alt: [{ a: '#e4e6ea', b: '#4ab8ff' }, { a: '#3a4a3a', b: '#8ae04a' }],
  dato: 'La pasta térmica rellena arañazos invisibles entre el chip y el disipador. Sin ella, el aire hace de manta.',
  bg(p) { p.pcb(12, 12, 200, 92, 2, '#23262e', 91, 26).dorados(60, 100, 32, 4, 0, 3, 14).r(4, 6, 8, 110, tono(MET, -.5)).r(5, 7, 6, 108, MET); for (let i = 0; i < 3; i++) p.r(6, 20 + i * 26, 4, 16, '#23252e'); for (const [x, y] of [[80, 34], [140, 34], [80, 82], [140, 82]]) p.ci(x, y, 5, '#8d95a3'); p.chip(94, 42, 32, 32, '', '', '#3a5a3a').r(99, 47, 22, 22, '#aab3c0').r(100, 48, 20, 20, '#c9d0d9').tx('TPX', 110, 56, '#6d7685', 1, 1); for (let i = 0; i < 4; i++) p.choque(172, 20 + i * 18, 14, 'R3').cap(194, 27 + i * 18, 5); },
  parts: [
    ...[[52, 26], [52, 50], [52, 74], [90, 18], [118, 18], [90, 86], [118, 86]].map(([x, y], i) => ({ id: 'vram' + i, n: 'Memoria', g: 'Memorias', opc: 1, en: 'base', c: 14, m: '1.35 V', f: i < 3 ? sos([x + 2, y - 1], [x + 18, y + 17]) : sos([x - 1, y + 2], [x + 21, y + 12]), d(p) { p.chip(x, y, 20, i < 3 ? 17 : 14, 'G6', ''); } })),
    ...[[52, 26], [52, 50], [52, 74], [90, 18], [118, 18], [90, 86], [118, 86]].map(([x, y], i) => ({ id: 'pad' + i, n: 'Almohadilla térmica', g: 'Almohadillas', sweep: 1, c: 2, d(p) { p.rr(x + 1, y + 1, 18, i < 3 ? 15 : 12, 1, '#5a8ab0').rr(x + 1, y + 1, 18, i < 3 ? 14 : 11, 1, '#8ac0e4').di(x + 2, y + 2, 16, i < 3 ? 12 : 9, '#a4d4f2'); } })),
    { id: 'disipa', n: 'Disipador', c: 26, f: scs([[80, 34], [140, 34], [80, 82], [140, 82]], 3.4), d(p) { p.disipa(24, 18, 172, 80, 1, '#b4bcc8', 4); for (const y of [30, 54, 78]) p.pl(20, y, 180, 7, 3, COB, 2); for (const [x, y] of [[80, 34], [140, 34], [80, 82], [140, 82]]) p.ci(x, y, 7, '#3a3e4a').ci(x, y, 6, '#6d7685'); } },
    { id: 'carcasa', n: 'Carcasa', shell: 1, c: 14, f: scs([[22, 20], [198, 20], [22, 96], [198, 96]], 3.4), d(p, C) { p.vo(q => q.po([[14, 14], [196, 10], [208, 22], [208, 94], [196, 106], [14, 102]], C.a), 3); for (const x of [50, 110, 170]) p.ci(x, 58, 30, tono(C.a, -.5)).ci(x, 58, 28, '#101218'); p.po([[80, 14], [84, 14], [72, 34], [68, 34]], C.b).po([[140, 100], [144, 100], [156, 80], [152, 80]], C.b).tx('TOSTAPIXEL', 110, 18, tono(C.a, .6), 1, 1); } },
    ...[50, 110, 170].map((x, i) => ({ id: 'vent' + i, n: 'Ventilador', g: 'Ventiladores', c: 12, m: '12 V', f: [ri(x, 58, 12)], d(p, C) { p.ventil(x, 58, 26, '#3a3e4c', i * .3, 9).ci(x, 58, 8, C.b).tx('TPX', x + .5, 56, '#fff6dc', 1, 1); } }))
  ],
  obj: null,
  av: [{ p: 'base', t: 'pasta', z: [110, 58, 15], s: 'A los cinco minutos de jugar huele a tostada.' }, { p: 'vent1', t: 'cambia', v: 'roto', s: 'Suena a helicóptero aterrizando en mi mesa.' }, { p: 'disipa', t: 'limpia', v: 'polvo', s: 'Tengo dos gatos. Creo que hay un tercero dentro.' }, { p: 'vram2', t: 'cambia', v: 'quemado', s: 'Salen cuadraditos morados. En todas partes.' }, { p: 'pad4', t: 'cambia', v: 'grasa', s: 'Deja un charquito aceitoso en el escritorio.' }],
  run(p, t, C) { [50, 110, 170].forEach((x, i) => { p.ci(x, 58, 27, '#101218').ventil(x, 58, 26, '#454a5a', t * 11 * (i === 1 ? -1 : 1), 9).ci(x, 58, 8, C.b).tx('TPX', x + .5, 56, '#fff6dc', 1, 1); p.ar(x, 58, 29, ['#ff5a5a', '#ffd04a', '#5ae08a', '#4ab8ff', '#a06aff'][(Math.floor(t * 3) + i) % 5], 2); }); }, son: 'motor'
});

/* ───────── Portátil ───────── */
D({
  id: 'portatil', n: 'Ordenador portátil', mod: 'Bocadillo 14', lvl: 10, w: 220, h: 162, pago: 190, C: { a: '#9aa3b2', b: '#2a5ab8' }, alt: [{ a: '#33363f', b: '#d8483a' }, { a: '#d8c4a8', b: '#5a8a6a' }],
  dato: 'Casi todo el peso de un portátil fino es batería. El ordenador de verdad cabe en la palma de la mano.',
  bg(p, C) { p.pl(2, 2, 216, 158, 9, C.a, 2).rr(6, 6, 208, 150, 7, tono(C.a, -.5)).rr(7, 8, 206, 147, 6, tono(C.a, -.26)); for (let j = 0; j < 4; j++) for (let i = 0; i < 14; i++) p.r(16 + i * 13.5, 84 + j * 10, 12, 8, tono(C.a, -.36)); },
  parts: [
    { id: 'altL', n: 'Altavoz', g: 'Altavoces', c: 8, m: '4 ohm', f: scs([[18, 100]], 2.5), d(p) { p.pl(12, 94, 16, 44, 4, '#2a2d38', 2).altavoz(20, 118, 6); } },
    { id: 'altR', n: 'Altavoz', g: 'Altavoces', c: 8, m: '4 ohm', f: scs([[202, 100]], 2.5), d(p) { p.pl(192, 94, 16, 44, 4, '#2a2d38', 2).altavoz(200, 118, 6); } },
    { id: 'placa', n: 'Placa madre', c: 45, m: '19 V', f: scs([[16, 16], [204, 16], [128, 80], [16, 82]], 3), d(p) { const c = '#17506a'; p.vo(q => q.po([[10, 10], [210, 10], [210, 60], [188, 66], [188, 86], [12, 86], [10, 80]], c), 1).pistas(10, 10, 200, 76, c, 101, 26); p.hu(() => p.ci(40, 44, 24, '#000')); p.chip(84, 30, 28, 28, '', '', '#2f5a44').r(89, 35, 18, 18, '#aab3c0').r(90, 36, 16, 16, '#c9d0d9').zoc(126, 20, 62, 7, '#30333d', 18).zoc(144, 74, 7, 10).zoc(98, 80, 24, 7).chip(196, 40, 10, 14, '', 'h').cap(74, 20, 5).smds(70, 66, 3, 9, 0).seri('BOCATA', 70, 76); } },
    { id: 'cmos', n: 'Pila de la BIOS', en: 'placa', c: 3, m: '3.0 V', f: cls([199, 24]), d(p) { p.boton(200, 30, 7, '#cdd3dc'); } },
    { id: 'wifi', n: 'Tarjeta wifi', c: 12, m: '3.3 V', f: scs([[184, 80]], 2.5), d(p) { p.pcb(150, 70, 38, 16, 1, '#23262e', 3, 2).pl(158, 72, 18, 11, 1, MET, 1).ci(154, 74, 1.6, ORO).ci(154, 80, 1.6, ORO); } },
    { id: 'ram', n: 'Memoria RAM', c: 22, m: '1.2 V', f: [la(122, 40, 8), la(192, 40, 8)], d(p) { p.pcb(126, 26, 62, 26, 1, VERDE, 2, 2).dorados(129, 27, 19, 3, 0, 2, 4); for (let i = 0; i < 4; i++) p.chip(131 + i * 14, 35, 11, 12, '', ''); } },
    { id: 'ssd', n: 'Disco SSD', c: 24, m: '3.3 V', f: scs([[186, 62]], 2.5), d(p) { p.pcb(120, 55, 70, 14, 1, '#1a3a6a', 4, 2).dorados(121, 57, 1, 0, 0, 5, 10).pegata(130, 57, 46, 10, '#f4f2ea', ['256 GB'], '#30333d'); } },
    { id: 'frio', n: 'Ventilador y heatpipe', c: 26, m: '5.0 V', f: [...scs([[80, 26], [116, 26], [80, 62], [116, 62], [22, 24]], 2.8), pe(52, 78, 48, 66, ['#d33', '#eee', '#222'], { w: 10, h: 6 })], d(p) { p.pl(76, 22, 44, 44, 3, '#8d95a3', 1).pl(84, 30, 28, 28, 2, COB, 2); p.tr([[98, 44], [70, 44], [62, 26]], tono(COB, -.5), 8).tr([[98, 44], [70, 44], [62, 26]], COB, 6).tr([[98, 42], [70, 42], [61, 25]], tono(COB, .4), 1); p.vo(q => q.ci(40, 44, 27, '#2a2d38').rr(13, 17, 27, 27, 4, '#2a2d38'), 2).ventil(40, 44, 21, '#4a4f5e', 0, 13).disipa(14, 10, 50, 9, 1, COB, 3); } },
    { id: 'bat', n: 'Batería', c: 34, m: '11.4 V', f: [...scs([[38, 94], [110, 94], [182, 94], [38, 148], [182, 148]], 2.8), fx(110, 83, 110, 98, { w: 24, h: 7 })], d(p) { p.pl(32, 90, 156, 62, 3, '#23252e', 2); for (let i = 0; i < 3; i++) p.pl(44 + i * 45, 98, 42, 46, 3, '#343846', 2); p.pegata(56, 104, 40, 30, '#f0ece0', ['BOCADILLO', '11.4V', '50 WH', 'LI-ION'], '#4a505c').tx('!', 154, 114, '#f0c630', 3, 1); } },
    { id: 'tapa', n: 'Tapa inferior', shell: 1, c: 16, f: [...scs([[14, 14], [110, 12], [206, 14], [14, 148], [78, 150], [142, 150], [206, 148]], 3.4, 'tx'), ...cls([5, 80], [215, 80])], d(p, C) { p.pl(2, 2, 216, 158, 9, C.a, 3); for (let i = 0; i < 12; i++) p.rr(28 + i * 5, 30, 3, 26, 1, tono(C.a, -.6)); p.pl(20, 6, 180, 0, 0, C.a).tx('BOCADILLO 14', 150, 44, tono(C.a, -.4), 1, 1).pegata(74, 84, 72, 26, '#e6e9ee', ['MOD. ATUN-MAYO', 'S/N 00042'], '#4a505c').barras(84, 102, 52, 5).rr(24, 134, 40, 5, 2, '#23252e').rr(156, 134, 40, 5, 2, '#23252e').rr(24, 18, 172, 4, 2, '#23252e'); } }
  ],
  obj: [66, 80],
  av: [{ p: 'placa', t: 'pasta', z: [98, 44, 12], s: 'Se apaga solo en verano. Y en primavera.' }, { p: 'frio', t: 'limpia', v: 'polvo', s: 'Despega más que un avión.' }, { p: 'ram', t: 'limpia', v: 'polvo', z: [156, 30, 34], s: 'Pita tres veces y se queda pensando.' }, { p: 'ssd', t: 'cambia', v: 'gastado', s: 'Pone «no hay sistema». Yo tampoco tengo mucho.' }, { p: 'bat', t: 'cambia', v: 'hinchado', s: 'El ratón táctil hace clic él solo desde que engordó.' }, { p: 'cmos', t: 'cambia', v: 'gastado', s: 'Siempre cree que es 1 de enero de 2009.' }],
  front(p, C) { p.pl(20, 0, 180, 108, 6, C.a, 2).rr(25, 5, 170, 97, 3, '#0a0c12').rr(28, 8, 164, 90, 1, '#161922').de(() => { for (let i = 0; i < 6; i++) p.ln(130 + i, 5, 90 + i, 102, '#1f2430'); }); p.vo(q => q.po([[14, 108], [206, 108], [218, 156], [218, 161], [2, 161], [2, 156]], C.a), 2).po([[24, 112], [196, 112], [202, 138], [18, 138]], '#1c1e28'); for (let j = 0; j < 4; j++) for (let i = 0; i < 15; i++) p.r(24 - j * 1.6 + i * (11.6 + j * .22), 113 + j * 6.4, 10, 5, '#3a3e4c').r(24 - j * 1.6 + i * (11.6 + j * .22), 113 + j * 6.4, 10, 1, '#555b6c'); p.po([[86, 142], [134, 142], [137, 154], [83, 154]], tono(C.a, -.3)); },
  run(p, t) { if (t < 1.6) { p.r(28, 8, 164, 90, '#0a0c12').tx('BOCADILLO', 110, 40, '#fff', 2, 1); for (let i = 0; i < 6; i++) { const a = t * 6 - i * .5; p.ci(110 + Math.cos(a) * 9, 72 + Math.sin(a) * 9, 1.6, '#fff'); } return; } p.gr(28, 8, 164, 90, '#2456a8', '#5ad1c4', 6).po([[28, 98], [80, 50], [120, 98]], '#1a4f58').po([[80, 98], [140, 40], [192, 90], [192, 98]], '#17405a').ci(160, 30, 9, '#fff3b0').r(28, 90, 164, 8, '#101420').rr(31, 91, 6, 6, 1, '#4ab8ff'); for (let i = 0; i < 4; i++) p.rr(34, 14 + i * 17, 10, 10, 2, ['#ffb13a', '#ff5a6a', '#fff', '#4ae08a'][i]); const x = 70, y = 20; p.rr(x, y, 90, 56, 2, '#f4f2ea').r(x, y, 90, 7, '#30333d').ci(x + 4, y + 3.5, 1.6, '#ff5a5a'); const s = 'YA FUNCIONA! GRACIAS'; const n = Math.floor((t - 1.6) * 9) % 34; p.tx(s.slice(0, Math.min(n, 12)), x + 6, y + 14, '#30333d').tx(s.slice(13, Math.max(13, n)), x + 6, y + 24, '#30333d'); }, son: 'boot'
});

/* ───────── Consola de sobremesa ───────── */
D({
  id: 'consola', n: 'Consola de 16 bits', mod: 'Croqueta Drive', lvl: 6, w: 216, h: 162, pago: 100, C: { a: '#2a2c36', b: '#c33a2f' }, alt: [{ a: '#c9c4d0', b: '#6a4fb0' }, { a: '#e4ddcb', b: '#2f6fc0' }],
  dato: 'Las consolas de cartucho no tenían pantalla de carga: el juego era un chip más conectado a la placa.',
  bg(p, C) { dentro(p, 2, 6, 212, 150, 10, C.a, 5); p.r(20, 152, 20, 6, '#14151b').r(176, 152, 20, 6, '#14151b'); },
  parts: [
    { id: 'fuente', n: 'Fuente interna', c: 16, m: '9.0 V', f: scs([[16, 22], [16, 74]], 3), d(p) { p.pcb(10, 16, 48, 64, 2, PARDO, 7, 4).pl(18, 24, 32, 26, 2, '#d9a441', 2).tx('9V 2A', 34, 34, '#6b4612', 1, 1).cap(26, 64, 7).cap(44, 64, 6); } },
    { id: 'placa', n: 'Placa base', c: 28, m: '5.0 V', f: [...scs([[70, 22], [202, 22], [70, 140], [202, 140], [16, 100]], 3.2)], d(p) { p.vo(q => q.po([[62, 14], [208, 14], [208, 148], [10, 148], [10, 90], [62, 90]], VERDE), 1).pistas(10, 14, 198, 134, VERDE, 121, 40); p.zoc(62, 42, 8, 13).zoc(98, 48, 84, 12, '#23252e', 26).chip(80, 82, 34, 18, '68000', 'v').chip(128, 78, 28, 28, 'VDP', 'q').chip(170, 82, 26, 14, 'Z80', 'v').chip(24, 104, 26, 14, 'YM', 'v').cap(86, 118, 6).cap(102, 118, 6).cap(182, 118, 7).smds(120, 118, 5, 10, 0).res(24, 128).res(44, 128).seri('CROQUETA DRIVE', 116, 134).seri('VA4', 24, 94); } },
    { id: 'opamp', n: 'Amplificador', en: 'placa', c: 6, m: '2.5 V', f: sos([62, 104], [76, 104], [62, 124], [76, 124]), d(p) { p.chip(60, 107, 18, 14, 'LM', 'v'); } },
    { id: 'reg', n: 'Regulador de tensión', en: 'placa', c: 6, m: '5.0 V', f: sos([190, 46], [200, 46]), d(p) { p.regul(188, 22); } },
    { id: 'puertos', n: 'Puertos de mandos', c: 9, f: scs([[74, 150], [146, 150]], 2.8), d(p) { p.pl(70, 142, 80, 14, 2, '#30333d', 2); for (const x of [80, 114]) { p.rr(x, 145, 28, 8, 3, MET).rr(x + 2, 146, 24, 6, 2, '#16171d'); for (let i = 0; i < 5; i++) p.px(x + 5 + i * 4, 148, ORO); } } },
    { id: 'blind', n: 'Chapa de blindaje', c: 6, f: scs([[76, 28], [200, 68], [76, 72]], 3), d(p) { p.vo(q => q.rr(72, 20, 134, 88, 2, MET), 2).hu(() => p.r(96, 46, 88, 16, '#000')); for (let j = 0; j < 3; j++) for (let i = 0; i < 11; i++) p.ci(84 + i * 11, 78 + j * 10, 2, tono(MET, -.55)); } },
    { id: 'tapa', n: 'Carcasa superior', shell: 1, c: 14, f: scs([[14, 18], [202, 18], [14, 144], [202, 144], [108, 146]], 4), d(p, C) { p.pl(2, 6, 212, 150, 10, C.a, 4); p.ci(138, 60, 50, tono(C.a, -.55)).ci(138, 59, 49, tono(C.a, .1)).ar(138, 59, 44, tono(C.a, -.3)).hueco(92, 44, 94, 20, 3, '#0e0f14').ranuras(12, 30, 34, 9, 6, C.a); p.tx('CROQUETA', 52, 114, tono(C.a, .7), 2, 1).tx('DRIVE', 34, 128, C.b, 1, 1).tx('16 BIT', 138, 92, ORO, 2, 1); p.pl(20, 92, 22, 10, 3, C.b, 2).pl(48, 92, 22, 10, 3, '#5a5f70', 2).ci(80, 97, 3, '#4a1a1a'); } },
    { id: 'cart', n: 'Cartucho', c: 9, d(p) { p.pl(98, 30, 82, 28, 3, '#16171d', 3).rr(106, 34, 66, 16, 1, '#58b7e0').r(106, 44, 66, 6, '#4aa35a').el(122, 43, 7, 5, '#a8622c').tx('CROQUETA 2', 150, 37, '#fff6dc', 1, 1); } }
  ],
  obj: [34, 118],
  av: [{ p: 'reg', t: 'cambia', v: 'quemado', s: 'Enciende la luz roja y ya. Bonita, pero poca cosa.' }, { p: 'opamp', t: 'cambia', v: 'gastado', s: 'La música suena como dentro de una lata.' }, { p: 'cart', t: 'limpia', v: 'polvo', s: 'Hay que meter el cartucho 14 veces. La 15 no, la 14.' }, { p: 'placa', t: 'limpia', v: 'pegajoso', z: [110, 122, 30], s: 'Horchata. Verano del 95.' }, { p: 'placa', t: 'pista', pts: [[118, 88], [122, 88], [122, 112], [160, 112], [168, 104]], s: 'Los personajes salen sin cabeza.' }, { p: 'fuente', t: 'suelto', s: 'Ni luz, ni ruido, ni nada.' }],
  run(p, t) { p.ci(80, 97, 3, '#ff4a3a').al(.3, () => p.ci(80, 97, 6, '#ff4a3a')); const s = t * 20; p.r(106, 34, 66, 10, '#58b7e0').r(106, 44, 66, 6, '#4aa35a'); for (let i = 0; i < 7; i++) { const X = 106 + ((i * 11 - s) % 66 + 66) % 66; if (X < 168) p.r(X, 46, 4, 4, '#2f7a3a'); } const y = 43 - Math.abs(Math.sin(t * 5)) * 7; p.el(122, y, 7, 5, '#a8622c').r(123, y - 2, 2, 2, '#111').r(127, y - 2, 1, 2, '#111'); p.r(150, 40 + Math.sin(t * 3) * 3, 4, 4, ORO); }, son: 'boot'
});
{ APA.consola.parts.find(p => p.id === 'fuente').f.push(pe(66, 48, 48, 44, ['#d33', '#e90', '#222'], { w: 8, h: 12, v: 1 })); }

/* ───────── Tostadora ───────── */
D({
  id: 'tosta', n: 'Tostadora', mod: 'Zarzalux Crujiente', lvl: 5, w: 208, h: 172, pago: 66, C: { a: '#d9dde4', b: '#c33a2f' }, alt: [{ a: '#7ec0b0', b: '#f4efe2' }, { a: '#e8b0b8', b: '#6a3a4a' }],
  dato: 'El calor sale de un hilo de nicromo enrollado en mica. Un electroimán sujeta el carro hasta que acaba el tiempo.',
  bg(p, C) { p.pl(8, 40, 192, 122, 16, C.a, 4).rr(14, 46, 180, 108, 12, tono(C.a, -.55)).rr(15, 48, 178, 105, 11, tono(C.a, -.4)); p.r(26, 160, 24, 8, '#1c1e26').r(158, 160, 24, 8, '#1c1e26').r(40, 40, 104, 5, '#1c1e26'); },
  parts: [
    { id: 'nicro2', n: 'Resistencia trasera', g: 'Resistencias', c: 9, m: '26 ohm', f: scs([[30, 62], [150, 62]], 3), d(p) { p.pl(24, 56, 132, 74, 1, '#d8cdb0', 1); for (let i = 0; i < 8; i++) p.r(32, 68 + i * 7, 116, 1, '#8a6a4a').r(i % 2 ? 147 : 32, 68 + i * 7, 1, i < 7 ? 8 : 1, '#8a6a4a'); } },
    { id: 'carro', n: 'Carro del pan', c: 6, d(p) { p.r(20, 116, 140, 5, tono(MET, -.5)).r(20, 116, 140, 4, MET); for (let i = 0; i < 9; i++) p.r(28 + i * 15, 60, 2, 60, tono(MET, -.2)).r(28 + i * 15, 60, 1, 60, '#fff'); p.pl(156, 108, 26, 12, 2, MET, 2); } },
    { id: 'nicro1', n: 'Resistencia delantera', g: 'Resistencias', c: 9, m: '26 ohm', f: scs([[30, 74], [150, 74], [90, 130]], 3), d(p) { p.pl(24, 68, 132, 68, 1, '#e8dcbc', 1); for (let i = 0; i < 7; i++) p.r(32, 80 + i * 7, 116, 1, '#8a6a4a').r(i % 2 ? 147 : 32, 80 + i * 7, 1, i < 6 ? 8 : 1, '#8a6a4a'); p.tx('MICA', 90, 72, '#b0a27a', 1, 1); } },
    { id: 'muelle', n: 'Muelle del carro', c: 3, d(p) { for (let i = 0; i < 12; i++) p.r(172 + (i % 2) * 2, 56 + i * 4, 8, 2, i % 2 ? '#eef2f6' : tono(MET, -.3)); } },
    { id: 'placa', n: 'Temporizador', c: 11, m: '230 V', f: [...scs([[164, 128], [188, 150]], 2.8)], d(p) { p.pcb(150, 122, 42, 32, 2, PARDO, 9, 4).zoc(154, 136, 8, 13).pl(168, 126, 18, 14, 2, '#2a3a6b', 2).tx('CD', 177, 131, '#cdd6f0', 1, 1).cap(172, 146, 5); } },
    { id: 'iman', n: 'Electroimán', en: 'placa', c: 7, m: '80 ohm', f: sos([182, 143], [189, 143]), d(p) { p.pl(179, 130, 13, 14, 1, COB, 1); for (let i = 0; i < 5; i++) p.r(180, 132 + i * 2, 11, 1, tono(COB, i % 2 ? .3 : -.3)); p.r(183, 126, 5, 5, MET); } },
    { id: 'tapa', n: 'Panel lateral', shell: 1, c: 10, f: [...scs([[22, 54], [186, 54], [22, 148], [186, 148]], 4), ...cls([104, 156])], d(p, C) { p.pl(8, 40, 192, 122, 16, C.a, 4).de(() => { p.al(.35, () => p.rr(24, 50, 120, 14, 7, '#fff')); }).tx('ZARZALUX', 86, 92, tono(C.a, -.45), 2, 1).tx('CRUJIENTE', 86, 106, C.b, 1, 1).r(40, 116, 92, 1, tono(C.a, -.3)); p.r(170, 60, 8, 56, '#1c1e26'); } },
    { id: 'palanca', n: 'Palanca', c: 3, f: cls([174, 66]), d(p, C) { p.pl(160, 60, 28, 14, 5, C.b, 3); } },
    { id: 'rueda', n: 'Mando del tostado', sweep: 1, c: 3, d(p) { p.pomo(174, 136, 11, '#30333d', -1); } },
    { id: 'migas', n: 'Bandeja de migas', c: 4, d(p, C) { p.pl(46, 158, 104, 10, 3, tono(C.a, -.1), 2).pl(88, 160, 20, 6, 2, C.b, 1); } }
  ],
  obj: [100, 150],
  av: [{ p: 'nicro1', t: 'cambia', v: 'roto', s: 'Tuesta solo un lado. Como yo en la playa.' }, { p: 'migas', t: 'limpia', v: 'migas', s: 'Sale humo aunque no ponga pan.' }, { p: 'iman', t: 'cambia', v: 'quemado', s: 'La palanca no se queda abajo ni con cinta.' }, { p: 'carro', t: 'limpia', v: 'grasa', s: 'Alguien (yo) metió una rebanada con queso.' }, { p: 'nicro1', t: 'suelto', s: 'Baja, sube y el pan sale igual de blanco.' }],
  run(p, t) { const q = t % 4; if (q < 2.6) { p.al(.5 + .2 * Math.sin(t * 9), () => p.r(40, 36, 104, 6, '#ff8a2a')).al(.25, () => p.rr(44, 24, 96, 14, 6, '#ff8a2a')); } else { const h = Math.abs(Math.sin((q - 2.6) * 2.24)) * 32; for (const x of [52, 98]) { p.rr(x, 40 - h, 36, h, Math.min(6, h / 2), '#8a4a1f').rr(x + 2, 42 - h, 32, Math.max(0, h - 3), Math.min(5, h / 2), '#e0a45a'); } } if (q > 2.6 && q < 2.8) p.al(.7, () => p.tx('CLONC!', 96, 2, '#fff', 1, 1)); }, son: 'tostada'
});
{ APA.tosta.parts.find(p => p.id === 'nicro1').f.push(pe(158, 142, 140, 128, ['#d33', '#eee'], { w: 8, h: 10, v: 1 })); }
