/* Guarda el juego en el teléfono y lo sirve desde ahí. Generado por version.py */
const V = 'tornillo-f0085cfdcce0', FILES = ["./", "css/estilo.css", "fuentes/jersey-15-latin-400-normal.woff2", "fuentes/rubik-latin-400-normal.woff2", "fuentes/rubik-latin-500-normal.woff2", "fuentes/rubik-latin-700-normal.woff2", "iconos/icono-180.png", "iconos/icono-192.png", "iconos/icono-512-m.png", "iconos/icono-512.png", "js/aparatos-1.js", "js/aparatos-2.js", "js/aparatos-3.js", "js/aparatos-4.js", "js/app.js", "js/banco.js", "js/contenido.js", "js/juego.js", "js/modelo.js", "js/nube.js", "js/piezas.js", "js/pixel.js", "js/sonido.js", "js/ui.js", "manifest.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('tornillo-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true })).then(h => h || fetch(r)));
});
