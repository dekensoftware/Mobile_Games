// Offline copy of the game. Written by build.py from src/sw.js.txt; don't edit the built one.
// VERSION changes with every published update: phones then download the new page and offer "New version available · tap to update".
// ASSETS (the TV pictures and the word list) are kept from one version to the next and only downloaded when their fingerprint changes.
const VERSION = 'games-20261231-104229', KEEP = 'games-assets';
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
  "img/price/3-in-1-juicer.jpg": "4c6887bfab",
  "img/price/4k-dash-cam.jpg": "711ec795c1",
  "img/price/75-inch-tcl-4k-tv.jpg": "42868fa564",
  "img/price/amazon-echo-dot-max-speaker.jpg": "e0797e3b66",
  "img/price/amazon-echo-studio-speaker.jpg": "5cbfa64de6",
  "img/price/amazon-fire-tv-cube.jpg": "47252c8935",
  "img/price/amazon-fire-tv-stick-hd.jpg": "cb7dd21c3a",
  "img/price/apple-airpods-5.jpg": "964faa891e",
  "img/price/apple-airpods-max-headphones.jpg": "f192d0a6c5",
  "img/price/apple-airpods-pro-3.jpg": "9b93a4bd6a",
  "img/price/apple-airtag-one.jpg": "865fd8decc",
  "img/price/apple-ipad-air-13-inch.jpg": "7fecf84f62",
  "img/price/apple-macbook-air-laptop-13-inch.jpg": "5f7766a5b6",
  "img/price/apple-macbook-neo-laptop.jpg": "c0bd91eed2",
  "img/price/apple-watch-series-12.jpg": "46986b017c",
  "img/price/apple-wired-earpods.jpg": "e1f5b6b820",
  "img/price/asics-gel-nimbus-running-shoes.jpg": "1604cb6ce5",
  "img/price/bacon-12-ounces.jpg": "02c9ad181d",
  "img/price/bananagrams.jpg": "9958191c7e",
  "img/price/beats-360-wireless-headphones.jpg": "e3e7e7a202",
  "img/price/big-and-tall-office-chair.jpg": "65a772296b",
  "img/price/big-mouth-billy-bass-singing-fish.jpg": "b2b72609ae",
  "img/price/bmw-x5.jpg": "cc9d83f5d3",
  "img/price/bose-quietcomfort-headphones.jpg": "ff58ec23a7",
  "img/price/bose-soundlink-flex-speaker.jpg": "9d6c1af782",
  "img/price/butter-4-sticks.jpg": "18ad0fb4ea",
  "img/price/chevy-colorado-pickup.jpg": "6166bfd4bf",
  "img/price/chevy-corvette.jpg": "ae4051c959",
  "img/price/chevy-silverado-pickup.jpg": "fdee2accee",
  "img/price/chicken-breast-1-pound.jpg": "af8e3fbd45",
  "img/price/countertop-ice-maker.jpg": "ccdd41a810",
  "img/price/crock-pot-7-quarts.jpg": "175afae302",
  "img/price/cuisinart-cast-iron-dutch-oven.jpg": "2b0c97324d",
  "img/price/de-longhi-espresso-machine-with-a-frother.jpg": "730aa00081",
  "img/price/dewalt-electric-sander.jpg": "1ddef43bf9",
  "img/price/dewalt-jobsite-table-saw.jpg": "6bfedeff6d",
  "img/price/dewalt-miter-saw.jpg": "eebce1c23e",
  "img/price/dodge-durango-with-a-hemi.jpg": "12d50c4cae",
  "img/price/dyson-v10-cordless-vacuum.jpg": "8f3226ea8c",
  "img/price/dyson-v9-cordless-vacuum.jpg": "41a0245096",
  "img/price/eggs-a-dozen.jpg": "c5aba8a24c",
  "img/price/fujifilm-instax-mini-12-camera.jpg": "949b67a871",
  "img/price/gaming-chair-with-a-footrest.jpg": "26d7da320b",
  "img/price/gmc-canyon-pickup.jpg": "df41c512e3",
  "img/price/google-pixel-phone.jpg": "c146d5a43f",
  "img/price/ground-beef-1-pound.jpg": "ad347fe53e",
  "img/price/ground-coffee-12-ounces.jpg": "1e3c565d87",
  "img/price/henckels-paring-knives-set-of-2.jpg": "2482bc2268",
  "img/price/hoka-running-shoes.jpg": "75fd59ee94",
  "img/price/honda-civic-hatchback.jpg": "d5143fa44b",
  "img/price/honda-civic-sedan.jpg": "f8304f40cb",
  "img/price/honda-civic-type-r.jpg": "62b0b3a85b",
  "img/price/honda-passport.jpg": "f55b33db45",
  "img/price/honda-prelude.jpg": "f96f236413",
  "img/price/hp-stream-laptop-14-inch.jpg": "27dfa43cb2",
  "img/price/inflatable-t-rex-costume-for-adults.jpg": "b81276c028",
  "img/price/jeep-grand-wagoneer.jpg": "262a1126b5",
  "img/price/jeep-wrangler.jpg": "cb235a5f80",
  "img/price/keurig-k-express-coffee-maker.jpg": "18f4b86a79",
  "img/price/kia-telluride.jpg": "35efe07c72",
  "img/price/kindle-paperwhite-signature-bundle.jpg": "65b8de0171",
  "img/price/kitchen-funnels-set-of-4.jpg": "c9316bec8f",
  "img/price/kitchen-scissors-pack-of-3.jpg": "6acc6646c5",
  "img/price/kitchenaid-artisan-stand-mixer.jpg": "e349659999",
  "img/price/left-center-right-dice-game.jpg": "b399132528",
  "img/price/magic-8-ball.jpg": "0400cf270e",
  "img/price/megaphone.jpg": "adb76cd620",
  "img/price/men-s-levi-s-505-jeans.jpg": "69a1da728f",
  "img/price/nespresso-vertuo-pop-coffee-machine.jpg": "9dc84f3ad7",
  "img/price/ninja-blendpro-blender-and-processor.jpg": "4f07fe269a",
  "img/price/ninja-iced-coffee-maker.jpg": "07e80ee36a",
  "img/price/nissan-frontier-pickup.jpg": "ecbafb9008",
  "img/price/nissan-rogue-hybrid.jpg": "e6ac94d41f",
  "img/price/olive-oil-17-ounces.jpg": "e562de26fa",
  "img/price/paper-plates-50.jpg": "813e087b38",
  "img/price/pet-rock.jpg": "d055c2a96b",
  "img/price/philips-sonicare-9500-electric-toothbrush.jpg": "d30cb1253b",
  "img/price/pineapple-corer.jpg": "55ed9b5090",
  "img/price/pork-chops-1-pound.jpg": "9895a55afc",
  "img/price/portable-phone-charger.jpg": "51b39670db",
  "img/price/refurbished-dell-desktop-computer.jpg": "a59d4c5cbd",
  "img/price/roomba-robot-vacuum-and-mop.jpg": "91ec9cee34",
  "img/price/rubber-horse-head-mask.jpg": "07e3a21f09",
  "img/price/slinky.jpg": "4e3b26bc77",
  "img/price/sonos-beam-soundbar.jpg": "df759d4408",
  "img/price/strawberries-1-pound.jpg": "922705c964",
  "img/price/subaru-forester.jpg": "2a669c1c60",
  "img/price/subaru-outback.jpg": "6de32f9594",
  "img/price/sugar-4-pounds.jpg": "bd2470d618",
  "img/price/toilet-paper-12-mega-rolls.jpg": "6e6d73abe2",
  "img/price/toyota-camry.jpg": "47449fe7a3",
  "img/price/trash-bags-40.jpg": "494388c3b2",
  "img/price/volkswagen-atlas.jpg": "a8cf0375fc",
  "img/price/white-rice-5-pounds.jpg": "13c4f403e5",
  "img/price/whole-milk-a-gallon.jpg": "1649b497a7",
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
