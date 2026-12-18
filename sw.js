const CACHE = 'shadow-heroes-v3';
const ASSETS = [
  './',
  './manifest.json',
  'icons/icon-152x152.png',
  'icons/icon-192x192.png',
  'icons/icon-512x512.png',
  'assets/intro.jpg',
  'assets/hubab.jpg',
  'assets/nuaym.jpg',
  'assets/rabia.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Pages: network first so new deploys show up; fall back to the cached shell offline.
// Other same-origin GETs: cache first, then network (and cache the response).
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./', copy)); }
      return res;
    }).catch(() => caches.match('./')));
    return;
  }
  // Audio uses range requests; let the browser handle those directly.
  if (req.headers.has('range')) return;
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
