#!/usr/bin/env python3
"""Regenera sw.js. Hay que lanzarlo después de cualquier cambio para que los teléfonos bajen la versión nueva."""
import hashlib, json, pathlib
aqui = pathlib.Path(__file__).parent
fs = sorted(p for d in ('css', 'js', 'fuentes', 'iconos') for p in (aqui / d).iterdir() if p.suffix != '.txt') + [aqui / 'index.html', aqui / 'manifest.webmanifest']
v = hashlib.sha256(b''.join(p.read_bytes() for p in fs)).hexdigest()[:12]
lista = ['./'] + [p.relative_to(aqui).as_posix() for p in fs if p.name != 'index.html']
(aqui / 'sw.js').write_text(f"""/* Guarda el juego en el teléfono y lo sirve desde ahí. Generado por version.py */
const V = 'tornillo-{v}', FILES = {json.dumps(lista)};
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, {{ cache: 'reload' }})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('tornillo-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {{
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => c.match(r.mode === 'navigate' ? './' : r, {{ ignoreSearch: true }})).then(h => h || fetch(r)));
}});
""")
print(v, len(lista), 'archivos')
