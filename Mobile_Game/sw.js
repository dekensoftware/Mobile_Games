// Offline copy of the game. VERSION changes with every published update:
// phones then download the new files and offer "New version available · tap to update".
const VERSION = 'games-20261209-101805';
const FILES = ['./', 'index.html', 'words.txt', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's own short-term cache, so an update really gets the new files
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSION).then(c => c.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req.url, {cache: 'no-cache'}).then(res => {
      if (res.ok) c.put(req, res.clone());
      return res;
    }).catch(() => c.match('index.html'))))
  );
});
