/* Sonido: todo sintetizado, sin archivos. */
const Son = (() => {
  let ac = null, out, mus, ruido, bucles = {}, on = true, musica = true, est = 0, next = 0, beat = 0;
  try { on = localStorage.getItem('tornillo.son') !== '0'; musica = localStorage.getItem('tornillo.mus') !== '0'; est = +localStorage.getItem('tornillo.est') || 0; } catch (e) { }
  const guarda = (k, v) => { try { localStorage.setItem('tornillo.' + k, v); } catch (e) { } };
  function inicia() {
    if (ac) { if (ac.state !== 'running') ac.resume().catch(() => { }); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    ac = new C(); const cp = ac.createDynamicsCompressor(); cp.threshold.value = -16; cp.connect(ac.destination);
    out = ac.createGain(); out.gain.value = on ? .85 : 0; out.connect(cp); mus = ac.createGain(); mus.gain.value = musica ? .3 : 0; mus.connect(cp);
    ruido = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    for (const [k, t, f, q] of [['aire', 'highpass', 2600, .4], ['frota', 'bandpass', 3400, .8], ['calor', 'lowpass', 900, .6], ['suelda', 'highpass', 5200, .5], ['pela', 'bandpass', 2200, 1.6]]) { const s = ac.createBufferSource(); s.buffer = ruido; s.loop = true; const b = ac.createBiquadFilter(); b.type = t; b.frequency.value = f; b.Q.value = q; const v = ac.createGain(); v.gain.value = 0; s.connect(b).connect(v).connect(out); s.start(0, Math.random()); bucles[k] = { v, b }; }
    { const o = ac.createOscillator(), b = ac.createBiquadFilter(), v = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 90; b.type = 'lowpass'; b.frequency.value = 900; v.gain.value = 0; o.connect(b).connect(v).connect(out); o.start(); bucles.motor = { v, o }; }
    { const o = ac.createOscillator(), v = ac.createGain(); o.type = 'triangle'; o.frequency.value = 160; v.gain.value = 0; o.connect(v).connect(out); o.start(); bucles.goma = { v, o }; }
    next = ac.currentTime + .1; setInterval(sec, 110);
    document.addEventListener('visibilitychange', () => { (document.hidden ? ac.suspend() : ac.resume()).catch(() => { }); });
    addEventListener('pointerup', () => { if (ac.state !== 'running' && !document.hidden) ac.resume().catch(() => { }); }, true);
  }
  const bucle = (k, v, f) => { if (!ac) return; const b = bucles[k]; b.v.gain.setTargetAtTime(v, ac.currentTime, v ? .03 : .05); if (f) (b.o || b.b).frequency.setTargetAtTime(f, ac.currentTime, .03); };
  const callados = () => { for (const k in bucles) bucle(k, 0); };
  function tono_(f, f2, d, v, tipo = 'sine', t = 0, dst = out) { const T = ac.currentTime + t, o = ac.createOscillator(), a = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, T); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, T + d); a.gain.setValueAtTime(0, T); a.gain.linearRampToValueAtTime(v, T + .004); a.gain.exponentialRampToValueAtTime(.0006, T + d); o.connect(a).connect(dst); o.start(T); o.stop(T + d + .02); }
  function soplo(f, f2, d, v, q = 1, t = 0, tipo = 'bandpass', dst = out) { const T = ac.currentTime + t, s = ac.createBufferSource(), b = ac.createBiquadFilter(), a = ac.createGain(); s.buffer = ruido; b.type = tipo; b.Q.value = q; b.frequency.setValueAtTime(f, T); b.frequency.exponentialRampToValueAtTime(f2, T + d); a.gain.setValueAtTime(0, T); a.gain.linearRampToValueAtTime(v, T + .003); a.gain.exponentialRampToValueAtTime(.0006, T + d); s.connect(b).connect(a).connect(dst); s.start(T, Math.random()); s.stop(T + d + .02); }
  const r = (a, b) => a + Math.random() * (b - a), m2f = m => 440 * 2 ** ((m - 69) / 12), PENT = [0, 2, 4, 7, 9], esc = n => m2f(72 + PENT[n % 5] + 12 * Math.floor(n / 5));
  const FX = {
    trinca: k => { soplo(3200 + k * 900, 2000, .018, .16, 3); tono_(420 + k * 260, 300, .02, .05, 'square'); },
    fuera: n => { tono_(esc(n), esc(n) * 1.5, .07, .16, 'triangle'); soplo(2400, 900, .05, .16); },
    tink: () => { const f = r(3800, 5200); tono_(f, f, .22, .05); tono_(f * 1.47, f * 1.47, .14, .03); tono_(f * 2.1, f * 2.1, .08, .015); },
    aprieta: n => { soplo(1500, 500, .05, .3, 1.4); tono_(180, 90, .07, .3); tono_(esc(n), esc(n), .16, .1, 'triangle', .02); },
    clac: n => { soplo(2600, 1300, .025, .5, 1.2); tono_(1150, 420, .035, .2, 'square'); soplo(4200, 2400, .02, .28, 2, .035); tono_(esc(n) * .5, esc(n) * .5, .1, .08, 'triangle', .03); },
    clic: () => { soplo(3600, 2400, .014, .3, 2); tono_(1900, 1200, .02, .07, 'square'); },
    enchufa: n => { soplo(1800, 900, .03, .4, 1.5); soplo(3400, 2600, .02, .34, 2, .05); tono_(260, 180, .05, .22, 'triangle', .05); tono_(esc(n), esc(n), .14, .07, 'triangle', .06); },
    desench: n => { soplo(900, 3000, .05, .34, 1.2); tono_(320, 760, .06, .18, 'triangle'); tono_(esc(n), esc(n), .1, .06, 'sine', .04); },
    palanca: () => { soplo(2200, 1400, .02, .36, 2); tono_(700, 1500, .04, .12, 'square'); soplo(3800, 3000, .02, .24, 2, .06); },
    coge: () => { tono_(300, 520, .06, .12, 'triangle'); soplo(1200, 2200, .04, .08); },
    deja: k => { tono_(lerp(320, 95, k), lerp(200, 55, k), .11, .3); soplo(lerp(2600, 700, k), 300, .06, .2); },
    encaja: (k, n) => { tono_(lerp(260, 80, k), 48, .13, .5); soplo(lerp(2400, 900, k), 240, .07, .34); soplo(3000, 2200, .02, .22, 2, .04); tono_(esc(n), esc(n) * 1.001, .24, .1, 'triangle', .04); },
    no: () => { tono_(170, 130, .09, .16, 'square'); tono_(150, 110, .1, .14, 'square', .1); },
    rosca: k => { soplo(1400 + k * 1200, 900, .022, .2, 2); },
    chup: () => { soplo(700, 5200, .12, .34, 1); soplo(300, 160, .06, .3, 1, .12); tono_(240, 90, .06, .2, 'sine', .12); },
    gota: n => { tono_(500, 1100, .09, .16); tono_(esc(n + 3), esc(n + 3), .3, .09, 'triangle', .05); soplo(6000, 3800, .2, .08, .6); },
    boing: n => { tono_(220, 900, .1, .24, 'triangle'); tono_(esc(n), esc(n), .16, .1, 'triangle', .08); soplo(1800, 4200, .06, .24, 1, .02); },
    tapa: n => { tono_(esc(n) * .5, esc(n) * .75, .045, .16, 'triangle'); soplo(2800, 1600, .02, .32, 1.6); },
    tapin: n => { soplo(2100, 1100, .022, .4, 1.4); tono_(esc(n) * .5, esc(n) * .5, .06, .15, 'triangle'); },
    limpio: () => [79, 83, 86, 91].forEach((m, i) => tono_(m2f(m), m2f(m), .4, .08, 'sine', i * .05)),
    halla: () => { [76, 81, 88].forEach((m, i) => tono_(m2f(m), m2f(m), .3, .12, 'triangle', i * .07)); },
    pitok: () => { tono_(1980, 1980, .09, .12, 'square'); }, pitmal: () => { tono_(220, 210, .28, .14, 'square'); },
    rasga: () => { soplo(1200, 5200, .16, .4, .8); tono_(300, 1300, .12, .14, 'triangle'); tono_(1568, 1568, .3, .08, 'triangle', .1); },
    papel: () => { soplo(3200, 1800, .09, .2, .6); soplo(4200, 2400, .07, .16, .7, .07); }, giro: () => soplo(260, 1500, .26, .2, .7),
    moneda: () => { tono_(988, 988, .07, .14, 'square'); tono_(1319, 1319, .32, .12, 'square', .07); }, boton: () => { soplo(1900, 1100, .02, .24, 1.6); tono_(520, 400, .035, .09, 'triangle'); },
    inter: () => { soplo(900, 500, .03, .5, 1.2); tono_(150, 90, .05, .36); soplo(2600, 1800, .02, .3, 2, .04); }, obtur: () => { soplo(2600, 1600, .03, .4, 1.4); soplo(1500, 900, .05, .36, 1.2, .07); },
    nivel: () => [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => { tono_(m2f(m), m2f(m), .5, .12, 'triangle', i * .08); tono_(m2f(m) * 2, m2f(m) * 2, .3, .04, 'square', i * .08); }),
    bien: () => [[60, 64, 67], [65, 69, 72], [67, 71, 74], [72, 76, 79]].forEach((a, i) => a.forEach(m => tono_(m2f(m + 12), m2f(m + 12), i === 3 ? 1.1 : .22, .07, 'triangle', i * .16))),
    falla: () => { soplo(4000, 500, .3, .3, .6); [300, 240, 170, 90].forEach((f, i) => tono_(f, f * .8, .16, .14, 'sawtooth', i * .12)); }, chispazo: () => { for (let i = 0; i < 6; i++) soplo(r(3000, 7000), r(1200, 3000), .03, .5, .8, i * .03 + r(0, .02)); tono_(90, 50, .2, .4, 'sawtooth'); },
    enciende: () => { tono_(60, 220, .5, .16, 'sawtooth'); soplo(200, 1800, .4, .1, .7); }, caja: () => { soplo(500, 300, .12, .5, .8); soplo(900, 500, .1, .4, .8, .14); tono_(90, 60, .15, .4); }, foto: () => { FX.obtur(); [84, 88, 91].forEach((m, i) => tono_(m2f(m), m2f(m), .3, .06, 'sine', .15 + i * .06)); }
  };
  /* lo que se oye cuando el aparato vuelve a la vida */
  const mel = (ns, p, tipo = 'square', v = .07, d = .12) => ns.forEach((n, i) => { if (n !== null) tono_(m2f(n), m2f(n), d, v, tipo, i * p); });
  const VIDA = {
    bip: () => mel([84, null, 84, null, 91], .09, 'sine', .14, .07), cinta: () => { soplo(500, 420, 1.6, .05, .6); mel([57, 64, 69, 72, 71, 67, 64, 60], .2, 'triangle', .12, .3); }, teclas: () => { for (let i = 0; i < 12; i++) { soplo(r(1700, 2600), 1200, .022, .34, 1.4, i * .09 + r(0, .03)); tono_(r(180, 260), 140, .03, .12, 'triangle', i * .09); } },
    alarma: () => mel([88, 88, 88, 88, null, null, 88, 88, 88, 88], .09, 'square', .07, .06), bicho: () => mel([84, 88, 91, null, 91, 96], .1, 'square', .06, .09), clic: () => { FX.clic(); setTimeout(() => FX.clic(), 160); setTimeout(() => FX.clic(), 240); },
    radio: () => { soplo(1800, 900, .5, .16, .5); [[62, 66, 69], [67, 71, 74], [69, 73, 76], [62, 66, 69]].forEach((a, i) => a.forEach(m => tono_(m2f(m), m2f(m), .3, .06, 'triangle', .45 + i * .32))); }, boot: () => { mel([79, 84], .11, 'square', .08, .3); mel([60, 60, 67, 60, 64, 67, 72, 67], .13, 'square', .045, .1); },
    musica: () => { [0, .5, 1, 1.5].forEach(t => { tono_(130, 45, .12, .4, 'sine', t); soplo(6000, 5000, .04, .12, 1, t + .25); }); mel([69, 72, 76, 72, 74, 71, 67, 71], .25, 'triangle', .1, .24); }, politono: () => mel([88, 86, 78, 80, 85, 83, 74, 76, 83, 81, 73, 76, 81], .125, 'square', .05, .11), foto: () => { FX.obtur(); tono_(700, 2400, .9, .02, 'sine', .3); soplo(700, 600, .8, .1, 1.6, .3); },
    disco: () => { for (let i = 0; i < 9; i++) soplo(r(700, 1500), 500, .03, .3, 2, .3 + i * r(.09, .15)); tono_(120, 420, .8, .05, 'sawtooth'); }, tictac: () => { for (let i = 0; i < 10; i++) soplo(i % 2 ? 3200 : 2500, 2000, .015, .34, 3, i * .2); }, movil: () => mel([76, 83, 88, 91], .1, 'sine', .13, .5), motor: () => { tono_(70, 320, 1.4, .07, 'sawtooth'); soplo(400, 2200, 1.5, .16, .6); }, dron: () => { tono_(90, 460, 1.4, .06, 'sawtooth'); tono_(94, 470, 1.4, .06, 'square'); },
    tostada: () => { soplo(5200, 4800, .7, .04, .4); FX.clac(4); tono_(300, 900, .12, .2, 'triangle', .02); }, tele: () => { soplo(4200, 3800, .8, .18, .3); mel([72, 76, 79, 84], .15, 'triangle', .1, .25); }, sinte: () => { [0, 4, 7, 11, 12, 11, 7, 4].forEach((n, i) => { const T = ac.currentTime + i * .16, o = ac.createOscillator(), b = ac.createBiquadFilter(), a = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = m2f(48 + n); b.type = 'lowpass'; b.Q.value = 12; b.frequency.setValueAtTime(300, T); b.frequency.exponentialRampToValueAtTime(3200, T + .1); b.frequency.exponentialRampToValueAtTime(300, T + .3); a.gain.setValueAtTime(.12, T); a.gain.exponentialRampToValueAtTime(.001, T + .34); o.connect(b).connect(a).connect(out); o.start(T); o.stop(T + .36); }); },
    robot: () => { for (let i = 0; i < 7; i++) tono_(r(140, 420), r(140, 420), .11, .1, 'square', i * .13); }, impre: () => { for (let i = 0; i < 22; i++) soplo(1500 + (i % 4) * 260, 1300, .03, .2, 4, i * .05); }, ovni: () => { for (let i = 0; i < 6; i++) tono_(400, 1300, .16, .07, 'sine', i * .2), tono_(1300, 400, .16, .07, 'sine', i * .2 + .1); }
  };
  const seguro = f => { if (ac && on && ac.state === 'running') try { f(); } catch (e) { } };
  const fx = (k, a, b) => FX[k] && seguro(() => FX[k](a || 0, b || 0)), vida = k => VIDA[k] && seguro(VIDA[k]), nota = n => seguro(() => { tono_(m2f(60 + n), m2f(60 + n), .35, .12, 'triangle'); tono_(m2f(72 + n), m2f(72 + n), .2, .04, 'square'); });
  /* emisoras: acordes + punteo + batería mínima */
  const EMI = [
    { n: 'Lo-fi del taller', bpm: 74, ac: [[50, 57, 60, 65], [55, 59, 62, 65], [48, 55, 59, 64], [57, 60, 64, 67]], esc: [69, 72, 74, 76, 79, 81], o: 'triangle', sw: .16 },
    { n: 'Radio 8 bits', bpm: 104, ac: [[48, 55, 60, 64], [45, 52, 57, 60], [53, 57, 60, 65], [55, 59, 62, 67]], esc: [72, 74, 76, 79, 81, 84], o: 'square', sw: 0 },
    { n: 'Bossa del bar', bpm: 92, ac: [[50, 57, 60, 64], [55, 59, 65, 69], [48, 55, 59, 64], [45, 55, 61, 64]], esc: [69, 71, 72, 74, 76, 79], o: 'sine', sw: .08 },
    { n: 'Madrugada', bpm: 58, ac: [[45, 52, 59, 60], [41, 53, 57, 64], [48, 55, 62, 64], [43, 50, 59, 62]], esc: [72, 74, 76, 79, 83, 84], o: 'sine', sw: 0 }
  ]; let mm = 3;
  function sec() {
    if (!musica || !ac || ac.state !== 'running') { if (ac) next = ac.currentTime + .1; return; } const E = EMI[est] || EMI[0], p = 60 / E.bpm / 2;
    while (next < ac.currentTime + .3) {
      const i = beat % 8, c = E.ac[(beat >> 3) % 4], t = Math.max(0, next - ac.currentTime) + (i % 2 ? E.sw * p : 0), q = E.o === 'square' ? .45 : 1;
      if (i === 0 || (est === 2 && i === 3) || i === 5) c.slice(1).forEach((n, k) => tono_(m2f(n), m2f(n), p * (i ? 1.6 : 3.4), .1 * q, E.o === 'square' ? 'triangle' : E.o, t + k * .014, mus));
      if (i === 0 || i === 4 || (est === 2 && i === 3)) tono_(m2f(c[0] - 12), m2f(c[0] - 12), p * 1.8, .3, 'triangle', t, mus);
      if (est !== 3) { if (i === 0 || (i === 5 && est !== 2)) tono_(110, 42, .14, .42, 'sine', t, mus); if (i === 4 && est !== 2) soplo(1900, 1100, .1, .16, .7, t, 'bandpass', mus); if (i % 2 === (est === 2 ? 0 : 1)) soplo(7200, 6200, .03, .06, 1, t, 'highpass', mus); }
      if (Math.random() < (est === 3 ? .24 : .42)) { mm = clamp(mm + Math.floor(Math.random() * 3) - 1, 0, E.esc.length - 1); tono_(m2f(E.esc[mm]), m2f(E.esc[mm]), p * 1.8, .11 * q, E.o, t, mus); }
      next += p; beat++;
    }
  }
  return {
    inicia, fx, vida, nota, bucle, callados, EMI, get on() { return on; }, get musica() { return musica; }, get est() { return est; }, get listo() { return !!ac; },
    setOn(v) { on = v; guarda('son', v ? 1 : 0); if (ac) out.gain.setTargetAtTime(v ? .85 : 0, ac.currentTime, .02); }, setMusica(v) { musica = v; guarda('mus', v ? 1 : 0); if (ac) mus.gain.setTargetAtTime(v ? .3 : 0, ac.currentTime, .1); }, setEst(n) { est = n; beat = 0; guarda('est', n); }
  };
})();
