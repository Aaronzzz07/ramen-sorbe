/* Sonido: todo sintetizado, sin archivos. */
const Snd = (() => {
  let ac = null, out, mus, noise, loops = {}, on = true, music = true, timer = 0, next = 0, beat = 0;
  try { on = localStorage.getItem('sorbe.son') !== '0'; music = localStorage.getItem('sorbe.mus') !== '0'; } catch (e) { }
  function start() {
    if (ac) { if (ac.state !== 'running') ac.resume().catch(() => { }); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    ac = new C(); const cp = ac.createDynamicsCompressor(); cp.connect(ac.destination);
    out = ac.createGain(); out.gain.value = on ? .8 : 0; out.connect(cp); mus = ac.createGain(); mus.gain.value = music ? .32 : 0; mus.connect(cp);
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    [['sizzle', 'highpass', 3800, .7], ['fry', 'bandpass', 2400, .6], ['boil', 'lowpass', 420, 1], ['torch', 'bandpass', 720, .5], ['pour', 'bandpass', 1150, 2.2]].forEach(([k, t, f, q]) => {
      const s = ac.createBufferSource(); s.buffer = noise; s.loop = true; s.playbackRate.value = .8 + Math.random() * .4; const b = ac.createBiquadFilter(); b.type = t; b.frequency.value = f; b.Q.value = q; const v = ac.createGain(); v.gain.value = 0; s.connect(b).connect(v).connect(out); s.start(Math.random()); loops[k] = v;
    });
    next = ac.currentTime + .1; timer = setInterval(sched, 120);
    document.addEventListener('visibilitychange', () => sleep(document.hidden));
    /* el iPhone solo deja recuperar el sonido con un toque */
    addEventListener('pointerup', () => { if (ac.state !== 'running') ac.resume().catch(() => { }); }, true);
  }
  /* en segundo plano no suena nada */
  function sleep(v) { if (ac) (v ? ac.suspend() : ac.resume()).catch(() => { }); }
  const loop = (k, v) => { if (ac) loops[k].gain.setTargetAtTime(v, ac.currentTime, .06); };
  function tone(f, f2, d, v, type = 'sine', t = 0, dst = out) { const T = ac.currentTime + t, o = ac.createOscillator(), a = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, T); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, T + d); a.gain.setValueAtTime(0, T); a.gain.linearRampToValueAtTime(v, T + .006); a.gain.exponentialRampToValueAtTime(.0008, T + d); o.connect(a).connect(dst); o.start(T); o.stop(T + d + .02); }
  function puff(f, f2, d, v, q = 1, t = 0, type = 'bandpass', dst = out) { const T = ac.currentTime + t, s = ac.createBufferSource(), b = ac.createBiquadFilter(), a = ac.createGain(); s.buffer = noise; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, T); b.frequency.exponentialRampToValueAtTime(f2, T + d); a.gain.setValueAtTime(0, T); a.gain.linearRampToValueAtTime(v, T + .01); a.gain.exponentialRampToValueAtTime(.0008, T + d); s.connect(b).connect(a).connect(dst); s.start(T, Math.random()); s.stop(T + d + .02); }
  const r = (a, b) => a + Math.random() * (b - a);
  const FX = {
    plop: () => { const f = r(300, 420); tone(f, f * 2.3, .12, .3); puff(900, 400, .1, .1); }, soft: () => { tone(r(150, 190), 80, .1, .3); puff(500, 200, .06, .08); }, tap: () => tone(r(640, 720), 500, .05, .1, 'triangle'), clack: () => { tone(1500, 900, .04, .12, 'square'); puff(3000, 1800, .04, .1); },
    grab: () => tone(420, 620, .06, .09, 'triangle'), chop: () => { puff(4200, 900, .09, .4, .7); tone(210, 90, .08, .35); }, sprinkle: () => puff(r(5200, 7600), 5000, .035, .05, 3), squirt: () => puff(r(500, 700), 300, .07, .07, 3), flip: () => { puff(700, 2600, .14, .2); tone(200, 420, .12, .12); },
    ding: () => { [1568, 2350, 3140].forEach((f, i) => tone(f, f, .9 - i * .2, .13 / (i + 1))); }, slurp: () => { for (let i = 0; i < 7; i++) puff(500 + i * 170, 900 + i * 240, .075, .26, 4, i * .055); }, crunch: () => { for (let i = 0; i < 5; i++) puff(r(1500, 3800), r(700, 1500), .045, .28, 1.4, i * .05 + r(0, .02)); }, gulp: () => { tone(260, 120, .12, .3); tone(200, 330, .1, .2, 'sine', .14); },
    good: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, .5, .14, 'triangle', i * .085)), mid: () => [523, 587, 659].forEach((f, i) => tone(f, f, .35, .13, 'triangle', i * .12)), bad: () => [392, 370, 330].forEach((f, i) => tone(f, f * .97, .4, .15, 'triangle', i * .19)), bell: () => { [880, 1318, 1760].forEach((f, i) => { tone(f, f, 1.1, .12 / (i + 1)); tone(f * 1.005, f, 1, .07 / (i + 1), 'sine', .16); }); }, whoosh: () => puff(300, 1300, .32, .12, .8), snap: () => { puff(2600, 1200, .05, .3); tone(900, 300, .05, .2, 'square'); }
  };
  const fx = k => { if (ac && on && FX[k]) try { FX[k](); } catch (e) { } };
  // lo-fi de barra: la «ruta real» F–G–Em–Am con punteo pentatónico
  const m2f = m => 440 * Math.pow(2, (m - 69) / 12), CH4 = [[53, 57, 60, 64], [55, 59, 62, 64], [52, 55, 59, 62], [57, 60, 64, 67]], PENT = [72, 74, 76, 79, 81, 84, 86, 88]; let mel = 3;
  function sched() {
    if (!music || ac.state !== 'running') { next = ac.currentTime + .1; return; }
    const st = 60 / 74 / 2; if (next < ac.currentTime - .5) next = ac.currentTime + .05;
    while (next < ac.currentTime + .35) {
      const b = beat % 32, t = next - ac.currentTime + (b % 2 ? st * .22 : 0), c = CH4[b >> 3];
      if (b % 8 === 0) { c.forEach((m, i) => { tone(m2f(m), m2f(m), 2.6, .055, 'triangle', t + i * .02, mus); tone(m2f(m + 12), m2f(m + 12), 1.4, .018, 'sine', t + i * .02, mus); }); }
      if (b % 8 === 0 || b % 8 === 3 || b % 8 === 6) tone(m2f(c[0] - 12), m2f(c[0] - 12), .5, .17, 'sine', t, mus);
      if (b % 4 === 0) tone(120, 46, .16, .22, 'sine', t, mus); if (b % 4 === 2) puff(1900, 1300, .1, .07, .7, t, 'bandpass', mus); puff(8200, 7000, .035, b % 2 ? .02 : .034, 1, t, 'highpass', mus);
      if (Math.random() < (b % 2 ? .3 : .5) && (beat >> 5) % 4 !== 3) { mel = Math.min(7, Math.max(0, mel + Math.round(r(-2.4, 2.4)))); const f = m2f(PENT[mel]); tone(f, f, .85, .085, 'triangle', t, mus); tone(f * 2, f * 2, .3, .025, 'sine', t, mus); tone(f, f, .6, .024, 'triangle', t + st * 1.5, mus); }
      next += st; beat++;
    }
  }
  return {
    start, fx, loop, sleep, get on() { return on; }, get music() { return music; },
    toggle() { on = !on; if (ac) out.gain.setTargetAtTime(on ? .8 : 0, ac.currentTime, .03); try { localStorage.setItem('sorbe.son', on ? 1 : 0); } catch (e) { } return on; },
    toggleMusic() { music = !music; if (ac) mus.gain.setTargetAtTime(music ? .32 : 0, ac.currentTime, .1); try { localStorage.setItem('sorbe.mus', music ? 1 : 0); } catch (e) { } return music; }
  };
})();
