/* Service worker: funciona sin conexión tras la primera visita */
const CACHE = 'bioatlas-v1';
const ASSETS = [
  './',
  'index.html',
  'css/styles.css',
  'icon.svg',
  'manifest.webmanifest',
  'js/core.js',
  'js/content/moleculas.js',
  'js/content/c01-quimica.js',
  'js/content/c02-vida.js',
  'js/content/c03-salud.js',
  'js/content/c04-aplicada.js',
  'js/content/glosario.js',
  'js/content/hitos.js',
  'js/content/recursos.js',
  'js/labs/moleculas.js',
  'js/labs/quimica.js',
  'js/labs/bio.js',
  'js/labs/casa.js',
  'js/app.js',
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('bioatlas-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
// Solo se borran cachés propias: los otros cursos comparten dominio.
// Red primero (contenido siempre fresco), caché como respaldo sin conexión.
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match('index.html'))));
});
