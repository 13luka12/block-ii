// Bump VERSION on every release so phones pick up the new files.
// Only app code is cached here. Training data lives in IndexedDB/localStorage and is never touched.
const VERSION = 'v3.1.0';
const CACHE = 'block-ii-' + VERSION;
const FILES = ['./', './index.html', './css/app.css', './js/exercises.js', './js/programs.js', './js/engine.js', './js/store.js', './js/ui.js',
  './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('block-ii-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first so updates arrive; cache fallback so the gym with no signal still works.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then(r => {
    if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(m => m || caches.match('./index.html'))));
});
