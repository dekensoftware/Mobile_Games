// Offline copy of the game. Written by build.py from src/sw.js.txt; don't edit the built one.
// VERSION changes with every published update: phones then download the new page and offer "New version available · tap to update".
// ASSETS (the TV pictures and the word list) are kept from one version to the next and only downloaded when their fingerprint changes.
const VERSION = 'games-20261230-113116', KEEP = 'games-assets';
const PAGE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const ASSETS = {
  "img/tv/blank.jpg": "22e9984f03",
  "img/tv/bs.jpg": "74570d0349",
  "img/tv/canasta.jpg": "d9e06d2541",
  "img/tv/cave.jpg": "47a9db023a",
  "img/tv/charts.jpg": "70c2458ba9",
  "img/tv/critter.jpg": "06d704a57e",
  "img/tv/dom.jpg": "5f21ec729f",
  "img/tv/draw.jpg": "a93345138f",
  "img/tv/euchre.jpg": "11049e18bc",
  "img/tv/flush.jpg": "b01748ce3d",
  "img/tv/gin.jpg": "33fbaee99b",
  "img/tv/hearts.jpg": "2e041b9e9b",
  "img/tv/kaboom.jpg": "439e7aae3f",
  "img/tv/likely.jpg": "0398fc77a9",
  "img/tv/mao.jpg": "6bce4d1863",
  "img/tv/meow.jpg": "d10ded88a9",
  "img/tv/mind.jpg": "a1fa1d4b6a",
  "img/tv/mineflinger.jpg": "04377ef522",
  "img/tv/notme.jpg": "ff9a4b5461",
  "img/tv/ohell.jpg": "836023a7f6",
  "img/tv/pairs.jpg": "ce6bf06038",
  "img/tv/peek.jpg": "5a4c716c79",
  "img/tv/photo.jpg": "c7431a7403",
  "img/tv/pitch.jpg": "c80c1a0a8d",
  "img/tv/poker.jpg": "e52b74f9f3",
  "img/tv/quiz.jpg": "e6875e8adf",
  "img/tv/rummy.jpg": "d4dcac20c9",
  "img/tv/said.jpg": "75ed056b57",
  "img/tv/sarge.jpg": "5caa680882",
  "img/tv/sketch.jpg": "90d09bd39d",
  "img/tv/spades.jpg": "5ca66b33f8",
  "img/tv/study.jpg": "1951f8a0d7",
  "img/tv/survey.jpg": "032ae32e22",
  "img/tv/tri.jpg": "cc67ec7e47",
  "img/tv/truths.jpg": "9cb36b6b4c",
  "img/tv/wheel.jpg": "264234041a",
  "words.txt": "8069ce51ec"
};
const keyOf = p => new URL(p + '?v=' + ASSETS[p], self.registration.scope).href;

self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's own short-term cache, so an update really gets the new files
  e.waitUntil(Promise.all([
    caches.open(VERSION).then(c => c.addAll(PAGE.map(f => new Request(f, {cache: 'reload'})))),
    caches.open(KEEP).then(c => Promise.all(Object.keys(ASSETS).map(p => c.match(keyOf(p)).then(hit => hit || c.add(new Request(keyOf(p), {cache: 'reload'}))))))
  ]));
});
self.addEventListener('activate', e => {
  const want = new Set(Object.keys(ASSETS).map(keyOf));
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== KEEP).map(k => caches.delete(k))))
    .then(() => caches.open(KEEP)).then(c => c.keys().then(rs => Promise.all(rs.filter(r => !want.has(r.url)).map(r => c.delete(r)))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const path = url.href.split('?')[0].slice(self.registration.scope.length);
  if (Object.prototype.hasOwnProperty.call(ASSETS, path)) {
    const key = keyOf(path);
    e.respondWith(caches.open(KEEP).then(c => c.match(key).then(hit => hit || fetch(key).then(res => { if (res.ok) c.put(key, res.clone()); return res; }))));
    return;
  }
  e.respondWith(
    caches.open(VERSION).then(c => c.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req.url, {cache: 'no-cache'}).then(res => {
      if (res.ok) c.put(req, res.clone());
      return res;
    }).catch(() => c.match('index.html'))))
  );
});
