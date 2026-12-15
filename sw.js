// Service worker: makes the app work offline. Bump VERSION whenever any file changes.
const VERSION = 'spiewnik-v9';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
const OPTIONAL = ['./library.json']; // may be missing

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL).then(() => Promise.all(OPTIONAL.map(u => c.add(u).catch(() => {}))))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Pages: network first (fresh version), fall back to cache when offline.
  // Song library: network first so new songs show up immediately, cache when offline.
  if (new URL(req.url).pathname.endsWith('/library.json')) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => {
      const copy = r.clone(); caches.open(VERSION).then(c => c.put('./library.json', copy)); return r;
    }).catch(() => caches.match('./library.json')));
    return;
  }
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return r;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  // Everything else (icons, Google Fonts): stale-while-revalidate.
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
