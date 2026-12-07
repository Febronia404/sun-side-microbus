/* الشمس والميكروباص — service worker
   network-first for the page so a new deploy always wins when online,
   precache + cache-first for the assets so it opens offline after one visit. */
var CACHE = 'ssb-v4';
var SHELL = 'index.html';
var ASSETS = [
  SHELL,
  'routes.js',
  'routes2.js',
  'routes3.js',
  'p_t0.js', 'p_l0.js',
  'p_m0.js', 'p_m1.js', 'p_m2.js', 'p_m3.js', 'p_m4.js', 'p_m5.js', 'p_m6.js',
  'manifest.json',
  'icons/icon-192.png', 'icons/icon-512.png',
  'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      // one by one: a single missing file must not abort the whole install
      return Promise.all(ASSETS.map(function (u) {
        return c.add(u).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;

  var isDoc = req.mode === 'navigate' || req.destination === 'document';

  if (isDoc) {
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(SHELL, copy); }).catch(function () {});
        }
        return res;
      }).catch(function () {
        return caches.match(SHELL).then(function (hit) {
          return hit || caches.match(req) || Response.error();
        });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
        }
        return res;
      });
    })
  );
});
