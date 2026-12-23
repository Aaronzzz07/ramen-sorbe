/* La partida: dinero, experiencia, encargos y guardado. */
const CLAVE = 'tornillo.partida';
const J0 = () => ({ v: 1, din: 30, xp: 0, niv: 1, her: { torn: 0, pua: 0, aire: 0, sold: 0, calor: 0, multi: 0, iman: 0, termo: 0 }, deco: {}, taps: ['azul'], tapete: 'azul', pint: [], enc: [], ras: [], vit: [], obj: {}, foto: {}, apa: {}, log: {}, st: { rep: 0, torn: 0, clip: 0, cable: 0, tira: 0, perf: 0, limp: 0, combo: 0, tres: 0, obj: 0, dev: 0, rastro: 0, sobran: 0, boom: 0, film: 0, gato: 0, gan: 0 }, aj: { ayuda: true, vib: true }, tips: {}, banco: null, n: 0, f: 0 });
const mezclaJ = o => { const a = J0(); for (const k in a) if (o && o[k] !== undefined) a[k] = a[k] && typeof a[k] === 'object' && !Array.isArray(a[k]) && o[k] ? { ...a[k], ...o[k] } : o[k]; return a; };
let J = J0(), nuevaJ = true;
try { const t = localStorage.getItem(CLAVE); if (t) { J = mezclaJ(JSON.parse(t)); nuevaJ = false; } } catch (e) { }
/* si el aparato que había en la mesa ya no existe o cambió de piezas, no se puede recuperar */
const bancoOk = S => { try { const d = S && APA[S.d]; if (!d || S.p.length !== d.parts.length || !S.p.every((p, i) => p.f.length === (d.parts[i].f || []).length)) return null; S.av.forEach(a => { delete a.hot; delete a.pt; }); return S; } catch (e) { return null; } };
const saneaJ = () => { J.banco = bancoOk(J.banco); J.enc = J.enc.filter(e => APA[e.d]); J.ras = J.ras.filter(e => APA[e.d]); J.vit = J.vit.filter(e => APA[e.d]); }; saneaJ();
let _gt = 0, alGuardar = null;
function guardaYa() { clearTimeout(_gt); _gt = 0; J.f = Date.now(); try { localStorage.setItem(CLAVE, JSON.stringify(J)); } catch (e) { } alGuardar && alGuardar(); }
const guardaJ = () => { if (!_gt) _gt = setTimeout(guardaYa, 700); };
addEventListener('pagehide', guardaYa); document.addEventListener('visibilitychange', () => { if (document.hidden) guardaYa(); });

const xpPara = n => 30 + 22 * n, NIVMAX = 14, desbloq = (n = J.niv) => APARATOS.filter(d => d.lvl <= n);
const elige = L => L[Math.random() * L.length | 0];
const vale = d => Math.round(d.pago * (1 + .05 * (J.niv - d.lvl)));

/* averías sin pisarse: una por pieza */
function averias(d, n) { const L = d.av.map((a, i) => i), r = [], us = new Set(); while (r.length < n && L.length) { const i = L.splice(Math.random() * L.length | 0, 1)[0], a = d.av[i]; if (us.has(a.p) || (a.de && us.has(a.de))) continue; us.add(a.p); if (a.de) us.add(a.de); r.push(i); } return r; }
const objetoAl = p => { if (Math.random() > p) return null; const q = Math.random(), r = q < .06 ? 3 : q < .28 ? 2 : 1, L = OBJETOS.filter(o => o.r === r), nue = L.filter(o => !J.obj[o.id]); return elige(nue.length && Math.random() < .7 ? nue : L).id; };
function pide() {
  J.n++; if (J.n === 1) return { k: 1, d: 'mando', c: 'paqui', q: 0, av: [0], sem: 41, obj: null };
  const usados = new Set(J.enc.map(e => e.d)), cl = new Set(J.enc.map(e => e.c)), L = desbloq().filter(d => !usados.has(d.id)), peso = d => (1 + 2.2 * (d.lvl / J.niv) ** 2) * ((J.apa[d.id] || {}).rep ? 1 : 2.6); let t = L.reduce((a, d) => a + peso(d), 0) * Math.random(), d = L[0]; for (const x of L) { t -= peso(x); if (t <= 0) { d = x; break; } }
  const esp = J.niv >= 3 && Math.random() < .13, n = esp ? 3 : J.st.rep < 2 ? 1 : J.niv < 3 ? 1 + (Math.random() < .35) : J.niv < 7 ? 1 + (Math.random() < .6) : 1 + (Math.random() < .75) + (Math.random() < .3);
  const c = d.id === 'ovni' ? 'zorg' : elige(GENTE.filter(g => g.id !== 'zorg' && !cl.has(g.id))).id, k = d.alt ? Math.random() * (d.alt.length + 1) | 0 : 0;
  return { k: J.n, d: d.id, c, q: Math.random() * PIDE[d.id].length | 0, av: averias(d, n), sem: Math.random() * 1e9 | 0, v: k ? { alt: k - 1 } : null, obj: J.st.rep < 2 && !J.st.obj ? null : objetoAl(esp ? 1 : .34), esp };
}
const rellena = () => { while (J.enc.length < 3) J.enc.push(pide()); };
const sueldo = e => Math.round(vale(APA[e.d]) * (1 + .3 * (e.av.length - 1)) * (e.esp ? 1.6 : 1));
const sintoma = e => APA[e.d].av[e.av[0]].s;

const CAJAS = [
  { id: 'zapatos', n: 'Caja de zapatos', d: 'Cacharros pequeños de alguien que se muda.', p: 25, max: 4, min: 1, niv: 1, c: '#c98a4a' },
  { id: 'maleta', n: 'Maleta sin dueño', d: 'Pesa bastante y algo suena dentro.', p: 90, max: 8, min: 4, niv: 5, c: '#8a4a5a' },
  { id: 'arcon', n: 'Arcón del desván', d: 'Lo gordo. Lo raro. Lo que nadie se atrevió a tirar.', p: 260, max: 14, min: 8, niv: 9, c: '#4a6a7a' }
];
function rastro(c) { const L = APARATOS.filter(d => d.lvl >= c.min && d.lvl <= Math.min(c.max, J.niv + 2) && d.id !== 'ovni'), nue = L.filter(d => !J.vit.some(v => v.d === d.id) && !J.ras.some(v => v.d === d.id)), d = elige(nue.length ? nue : L), k = d.alt ? Math.random() * (d.alt.length + 1) | 0 : 0, raro = Math.random(); J.din -= c.p; J.st.rastro++; const e = { k: ++J.n, d: d.id, av: averias(d, 2 + (Math.random() < .5)), sem: Math.random() * 1e9 | 0, v: raro < .07 ? { t: raro < .03 ? 'oro' : 'trans' } : k ? { alt: k - 1 } : null, obj: objetoAl(1), caja: c.id }; J.ras.unshift(e); guardaJ(); return e; }
const venta = e => Math.round(APA[e.d].pago * 1.7 * (e.v && e.v.t === 'oro' ? 2.4 : e.v && e.v.t === 'trans' ? 1.7 : 1));

/* cuentas al entregar */
function liquida(S) {
  const d = APA[S.d], f = Banco.faltan(), ln = [], e = S.enc || {}, a = J.apa[d.id] = J.apa[d.id] || { rep: 0, des: 0 }; let xp = 0, est = 0, tot = 0; const sobran = f.t;
  if (S.tipo === 'libre') { a.des++; const rec = S.vacio && (!a.t || S.t < a.t) ? 1 : 0; if (rec) a.t = Math.round(S.t); xp = S.vacio ? 3 + d.lvl : 0; J.st.sobran += sobran ? 1 : 0; return { tipo: 'libre', rec, t: S.t, sobran, xp, ln, est: 0, tot: 0, sube: ganaXp(xp) }; }
  a.rep++; J.st.rep++; est = 1 + (sobran ? 0 : 1) + (!S.mal && !S.boom ? 1 : 0); if (est === 3) J.st.tres++; if (sobran) J.st.sobran++; if (!a.est || est > a.est) a.est = est;
  xp = 12 + d.lvl * 4 + S.av.length * 5 + (est - 1) * 2 + (e.esp ? 12 : 0);
  if (S.tipo === 'encargo') {
    const m = sueldo(e); ln.push(['Mano de obra', m]); if (S.gasto) ln.push(['Repuestos puestos', S.gasto]); let pr = 0; const P = (n, v) => { v = Math.round(v); if (v > 0) { ln.push([n, v, 1]); pr += v; } };
    if (!sobran) P('Ni un tornillo de sobra', m * .1); if (S.limp) P(`Limpieza a fondo ×${S.limp}`, S.limp * (2 + d.lvl * .6)); if (S.perf) P(`Soldadura perfecta ×${S.perf}`, S.perf * (1 + d.lvl * .12)); if (S.dev) P('Objeto devuelto', 6 + d.lvl * 1.5); if (J.deco.cafe) P('Café de la casa', m * .1); tot = ln.reduce((x, l) => x + l[1], 0);
  }
  J.din += tot; J.st.gan += tot; return { tipo: S.tipo, ln, tot, est, xp, sobran, sube: ganaXp(xp) };
}
function ganaXp(n) { let s = 0; const a = J.niv; J.xp += n; while (J.niv < NIVMAX && J.xp >= xpPara(J.niv)) { J.xp -= xpPara(J.niv); J.niv++; s++; } if (J.niv >= NIVMAX) J.xp = Math.min(J.xp, xpPara(NIVMAX)); return s ? { de: a, a: J.niv, nue: APARATOS.filter(d => d.lvl > a && d.lvl <= J.niv) } : null; }
function logrosNuevos() { const r = []; for (const l of LOGROS) if (!J.log[l.id] && l.c(J) >= l.m) { J.log[l.id] = 1; J.din += l.p; r.push(l); } if (r.length) guardaJ(); return r; }
