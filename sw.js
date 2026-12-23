/* Guarda el juego entero en el teléfono y lo sirve desde ahí. Generado por build.sh */
const V = 'sorbe-ed8235c66a77', FILES = ["./", "css/style.css", "fuentes.css", "fuentes/dela.woff2", "fuentes/mplus-500.woff2", "fuentes/mplus-700.woff2", "fuentes/mplus-800.woff2", "iconos/icono-180.png", "iconos/icono-192.png", "iconos/icono-512-m.png", "iconos/icono-512.png", "js/audio.js", "js/bowl.js", "js/content.js", "js/draw.js", "js/kitchen.js", "js/pantry-1.js", "js/pantry-2.js", "js/pantry-3.js", "js/play.js", "js/ui.js", "manifest.webmanifest", "pwa.css", "pwa.js"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('sorbe-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/tornillo/')) return; /* tornillo/ es otro juego, con su propio sw.js */
  e.respondWith(caches.open(V).then(c => c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true })).then(h => h || fetch(r)));
});
