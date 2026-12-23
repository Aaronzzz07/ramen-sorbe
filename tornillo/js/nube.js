/* Copia de la partida en la cuenta de quien juega, solo cuando la página se abre dentro de Claude.
   La partida buena sigue siendo la del dispositivo; esto la rescata si el navegador la borra o si se juega en otro sitio. */
let nube = false;
(async () => {
  if (!window.claude || !claude.use) return;
  const f0 = nuevaJ ? 0 : J.f, rep0 = J.st.rep, espera = ms => new Promise(r => setTimeout(r, ms));
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return; const doc = db.doc(`data/users/${id}/partida`);
    /* sin una respuesta fiable no se escribe nada: podría pisar una partida más nueva */
    let s = await doc.get(); for (let i = 0; i < 5 && s.metadata.fromCache; i++) { await espera(3000); s = await doc.get(); } if (s.metadata.fromCache) return;
    const c = s.exists ? s.data() : null;
    if (c && c.f > f0 && J.st.rep === rep0) {
      J = mezclaJ(JSON.parse(c.j)); saneaJ(); nuevaJ = false; try { localStorage.setItem(CLAVE, JSON.stringify(J)); } catch (e) { }
      if ($('#portada').hidden) { cierraHoja(true); if (Banco.S) { Banco.foco(null); Banco.cierra(); } irA('enc'); aviso('Partida recuperada', 'Sigues donde lo dejaste', 'i:ok'); } else $('#entrar').textContent = 'Volver al taller';
    }
    nube = true; let ocupado = false, otra = false, ult = 0, to = 0;
    const manda = async () => { clearTimeout(to); to = 0; if (ocupado) { otra = true; return; } ocupado = true; otra = false; ult = Date.now(); try { await doc.set({ f: J.f, j: JSON.stringify(J) }); } catch (e) { } ocupado = false; if (otra) luego(); };
    const luego = () => { if (!to) to = setTimeout(manda, Math.max(800, 15000 - (Date.now() - ult))); };
    alGuardar = () => { if (document.hidden) manda(); else luego(); }; if (!c || c.f < J.f) luego();
  } catch (e) { }
})();
