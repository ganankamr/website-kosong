/* Visit Lawang — service worker
   Strategi:
   - Halaman & aset same-origin: cache-first, fallback ke network (lalu simpan salinannya ke cache).
   - Cross-origin (Google Maps embed, badge visitorbadge.io, font Google): network-only, tidak di-cache.
   Naikkan nomor versi CACHE_NAME setiap kali isi situs berubah besar, supaya cache lama dibuang saat activate. */
var CACHE_NAME = 'visit-lawang-v4';

var PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/assets/destinasi.html',
  '/assets/kuliner.html',
  '/assets/sejarah.html',
  '/assets/acara.html',
  '/assets/hotel.html',
  '/assets/sewa.html',
  '/assets/peta.html',
  '/assets/info.html',
  '/assets/icons/icon-192.png',
  '/assets/icons/icon-512.png',
  '/assets/icons/icon-maskable-512.png',
  '/assets/hero.jpg',
  '/assets/kuneer.jpg',
  '/assets/nasi-empok.jpg',
  '/assets/arjuno.jpg',
  '/assets/wonosari.jpg',
  '/assets/hotel.jpg',
  '/assets/sewa.jpg',
  '/assets/peta-statis.png',
  '/assets/peta-resmi-lawang.jpg',
  '/assets/peta-lama-lawang.jpg',
  '/assets/coban.jpg',
  '/assets/krabyakan.jpg',
  '/assets/kuliner.jpg',
  '/assets/purwodadi.jpg',
  '/assets/hatch-maps.css',
  '/assets/hatch-maps.js',
  '/assets/map_helpers.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      // Tambahkan satu per satu: satu aset gagal tidak menggagalkan precache lainnya.
      return Promise.all(
        PRECACHE_URLS.map(function (url) {
          return cache.add(url).catch(function () { /* abaikan aset yang gagal */ });
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var url = new URL(event.request.url);

  // Cross-origin: selalu dari network, jangan di-cache.
  if (url.origin !== self.location.origin) {
    return;
  }
  // Hanya tangani GET.
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
      if (cached) {
        return cached;
      }
      return fetch(event.request).then(function (response) {
        if (response && response.status === 200) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, copy);
          });
        }
        return response;
      }).catch(function () {
        // Offline & tidak ada di cache: untuk navigasi, jatuhkan ke beranda.
        if (event.request.mode === 'navigate') {
          return caches.match('/index.html');
        }
      });
    })
  );
});
