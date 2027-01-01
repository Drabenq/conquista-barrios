/* Guarda el juego para abrirlo sin conexión. Subir VERSION en cada publicación. */
const VERSION = 'v2.19', CAJA = 'conquista-'+VERSION;
const BASE = ['./','manifest.webmanifest','portada.jpg?v=2','lib/fuentes.css','lib/leaflet.css','lib/leaflet.js','lib/three.min.js','plataforma.js?v=1','iconos/192.png',
  'lib/fuentes/alegreya-sans-latin-400-normal.woff2','lib/fuentes/alegreya-sans-latin-500-normal.woff2','lib/fuentes/alegreya-sans-latin-700-normal.woff2','lib/fuentes/grenze-gotisch-latin-600-normal.woff2'];
addEventListener('install',e => { e.waitUntil(caches.open(CAJA).then(c => c.addAll(BASE)).then(() => skipWaiting())); });
addEventListener('activate',e => { e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('conquista-') && k !== CAJA).map(k => caches.delete(k)))).then(() => clients.claim())); });
addEventListener('fetch',e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; // los mapas van siempre por la red
  const guardar = r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CAJA).then(k => k.put(e.request,c))); } return r; };
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).then(guardar).catch(() => caches.match(e.request,{ignoreSearch:true}).then(r => r || caches.match('./'))));
  else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(guardar)));
});
