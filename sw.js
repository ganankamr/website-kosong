/* Visit Lawang — service worker
   Strategi:
   - Halaman (navigasi / dokumen HTML): network-first — selalu coba ambil versi terbaru dari
     jaringan lebih dulu (dengan revalidasi, jadi tidak kena salinan basi dari cache HTTP),
     dan salinannya disimpan ke cache sebagai cadangan saat offline. Hasilnya pengunjung
     cukup me-refresh SATU kali untuk melihat versi terbaru — tidak perlu menutup semua tab.
     (Strategi lama cache-first untuk halaman membuat refresh selalu disuguhi halaman lama
     dari cache, jadi versi baru baru tampil setelah semua tab ditutup.)
   - Aset same-origin lain (foto, CSS, JS): cache-first sambil diperbarui di latar belakang
     (stale-while-revalidate) — tetap cepat dan bisa offline, dan ikut segar pada muatan berikutnya.
   - Cross-origin (Google Maps embed, badge visitorbadge.io, font Google): network-only, tidak di-cache.
   - Service worker baru langsung aktif (skipWaiting saat install) dan langsung mengambil alih
     halaman yang sedang terbuka (clients.claim saat activate); tiap halaman juga memuat ulang
     dirinya sekali saat pengambilalihan itu terjadi (lihat skrip pendaftaran di halaman).
   Naikkan nomor versi CACHE_NAME setiap kali isi situs berubah besar, supaya cache lama dibuang saat activate. */
var CACHE_NAME = 'visit-lawang-v86';

var PRECACHE_URLS = [
  './',
  'index.html',
  'assets/lang.js',
  'assets/search-index.js',
  'manifest.json',
  'assets/destinasi.html',
  'assets/kuliner.html',
  'assets/belanja.html',
  'assets/hiburan.html',
  'assets/sejarah.html',
  'assets/acara.html',
  'assets/hotel.html',
  'assets/sewa.html',
  'assets/peta.html',
  'assets/info.html',
  'assets/cari.html',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-512.png',
  'assets/hero.jpg',
  'assets/kuneer.jpg',
  'assets/nasi-empok.jpg',
  'assets/arjuno.jpg',
  'assets/wonosari.jpg',
  'assets/hotel.jpg',
  'assets/olahraga.jpg',
  'assets/sewa.jpg',
  'assets/peta-statis.png',
  'assets/peta-resmi-lawang.jpg',
  'assets/peta-lama-lawang.jpg',
  'assets/coban.jpg',
  'assets/krabyakan.jpg',
  'assets/destinasi-lincing.jpg',
  'assets/destinasi-budug-asu.jpg',
  'assets/destinasi-gunung-medon.jpg',
  'assets/destinasi-sumber-polaman.jpg',
  'assets/destinasi-parebendo.jpg',
  'assets/destinasi-asril-park.jpg',
  'assets/destinasi-vnr.jpg',
  'assets/destinasi-candi-srigading.jpg',
  'assets/destinasi-bangunan-kolonial.jpg',
  'assets/destinasi-la-gros.jpg',
  'assets/destinasi-paralayang-sidoluhur.jpg',
  'assets/destinasi-sumber-krabyakan.jpg',
  'assets/destinasi-bess-resort.jpg',
  'assets/destinasi-latar-bale.jpg',
  'assets/destinasi-petik-madu-2.jpg',
  'assets/destinasi-tlogo-land.jpg',
  'assets/kuliner.jpg',
  'assets/kuliner-onde2-hts.jpg',
  'assets/kuliner-janur-kuning.jpg',
  'assets/kuliner-depot-sari-rasa.jpg',
  'assets/kuliner-warung-asih.jpg',
  'assets/kuliner-rumah-makan-padang-minang-saiyo.jpg',
  'assets/kuliner-rumah-makan-padang-takana-juo.jpg',
  'assets/kuliner-ampera-goyang-lidah.jpg',
  'assets/kuliner-r-m-masakan-padang-lawang.jpg',
  'assets/kuliner-warung-sate-gule-kambing-bu-tutik.jpg',
  'assets/kuliner-warung-lawas-bu-koes.jpg',
  'assets/kuliner-rumah-bakso-malang.jpg',
  'assets/kuliner-bakso-senggol-lawang.jpg',
  'assets/kuliner-bakso-solo-mie-ayam-lawang.jpg',
  'assets/kuliner-warung-bunda-nasi-goreng-jawa.jpg',
  'assets/kuliner-gudang-durian-es-teler-creamy-malang.jpg',
  'assets/kuliner-telo-ungu-ketindan-lawang.jpg',
  'assets/kuliner-kue-lopesz-dan-putu.jpg',
  'assets/kuliner-kue-oleh-oleh-prola.jpg',
  'assets/kuliner-rindu-malang-kue-oleh-oleh.jpg',
  'assets/kuliner-pusat-oleh-oleh-mutiara-boga.jpg',
  'assets/kuliner-hidangan-bakso-malang.jpg',
  'assets/kuliner-hidangan-teh-wonosari.jpg',
  'assets/kuliner-onde2-hts-2.jpg',
  'assets/kuliner-depot-sari-rasa-2.jpg',
  'assets/kuliner-depot-sari-rasa-3.jpg',
  'assets/kuliner-warung-asih-2.jpg',
  'assets/kuliner-warung-asih-3.jpg',
  'assets/kuliner-rumah-makan-padang-minang-saiyo-2.jpg',
  'assets/kuliner-rumah-makan-padang-minang-saiyo-3.jpg',
  'assets/kuliner-rumah-makan-padang-takana-juo-2.jpg',
  'assets/kuliner-rumah-makan-padang-takana-juo-3.jpg',
  'assets/kuliner-ampera-goyang-lidah-2.jpg',
  'assets/kuliner-ampera-goyang-lidah-3.jpg',
  'assets/kuliner-r-m-masakan-padang-lawang-2.jpg',
  'assets/kuliner-r-m-masakan-padang-lawang-3.jpg',
  'assets/kuliner-rumah-bakso-malang-2.jpg',
  'assets/kuliner-bakso-senggol-lawang-2.jpg',
  'assets/kuliner-gudang-durian-es-teler-creamy-malang-2.jpg',
  'assets/kuliner-pusat-oleh-oleh-mutiara-boga-2.jpg',
  'assets/kuliner-hidangan-bakso-malang-2.jpg',
  'assets/kuliner-hidangan-bakso-malang-3.jpg',
  'assets/kuliner-hidangan-teh-wonosari-2.jpg',
  'assets/kuliner-hidangan-teh-wonosari-3.jpg',
  'assets/kuliner-depot-banyuwangi-1.jpg',
  'assets/kuliner-depot-banyuwangi-2.jpg',
  'assets/kuliner-depot-banyuwangi-3.jpg',
  'assets/kuliner-depot-sari-nikmat-1.jpg',
  'assets/kuliner-depot-sari-nikmat-2.jpg',
  'assets/kuliner-depot-sari-nikmat-3.jpg',
  'assets/kuliner-kebab-razaak-1.jpg',
  'assets/kuliner-kebab-razaak-2.jpg',
  'assets/kuliner-kebab-razaak-3.jpg',
  'assets/kuliner-ayam-geprek-bangsus-3.jpg',
  'assets/kuliner-benefit-maps-1.jpg',
  'assets/kuliner-benefit-maps-2.jpg',
  'assets/kuliner-benefit-maps-3.jpg',
  'assets/kuliner-bg-maps-1.jpg',
  'assets/kuliner-bg-maps-2.jpg',
  'assets/kuliner-bg-maps-3.jpg',
  'assets/kuliner-bg-maps-4.jpg',
  'assets/kuliner-bg-maps-5.jpg',
  'assets/kuliner-bunayya-maps-1.jpg',
  'assets/kuliner-bunayya-maps-2.jpg',
  'assets/kuliner-bunayya-maps-3.jpg',
  'assets/kuliner-bunayya-maps-4.jpg',
  'assets/kuliner-caramel-maps-1.jpg',
  'assets/kuliner-caramel-maps-2.jpg',
  'assets/kuliner-caramel-maps-3.jpg',
  'assets/kuliner-caramel-maps-4.jpg',
  'assets/kuliner-caramel-maps-5.jpg',
  'assets/kuliner-cerutu-cerita-maps-1.jpg',
  'assets/kuliner-cerutu-cerita-maps-2.jpg',
  'assets/kuliner-cerutu-cerita-maps-3.jpg',
  'assets/kuliner-cerutu-cerita-maps-4.jpg',
  'assets/kuliner-cerutu-cerita-maps-5.jpg',
  'assets/kuliner-de-mooie-maps-1.jpg',
  'assets/kuliner-de-mooie-maps-2.jpg',
  'assets/kuliner-de-mooie-maps-3.jpg',
  'assets/kuliner-de-mooie-maps-4.jpg',
  'assets/kuliner-de-mooie-maps-5.jpg',
  'assets/kuliner-dig-maps-1.jpg',
  'assets/kuliner-dig-maps-2.jpg',
  'assets/kuliner-dig-maps-3.jpg',
  'assets/kuliner-dig-maps-4.jpg',
  'assets/kuliner-ghobed-maps-1.jpg',
  'assets/kuliner-ghobed-maps-2.jpg',
  'assets/kuliner-ghobed-maps-3.jpg',
  'assets/kuliner-ghobed-maps-4.jpg',
  'assets/kuliner-koes-maps-1.jpg',
  'assets/kuliner-koes-maps-2.jpg',
  'assets/kuliner-koes-maps-3.jpg',
  'assets/kuliner-koes-maps-4.jpg',
  'assets/kuliner-kogu-maps-1.jpg',
  'assets/kuliner-kogu-maps-2.jpg',
  'assets/kuliner-kogu-maps-3.jpg',
  'assets/kuliner-kogu-maps-4.jpg',
  'assets/kuliner-kogu-maps-5.jpg',
  'assets/kuliner-kopi-q-maps-1.jpg',
  'assets/kuliner-kopi-q-maps-2.jpg',
  'assets/kuliner-kopi-q-maps-3.jpg',
  'assets/kuliner-kopi-q-maps-4.jpg',
  'assets/kuliner-koun-o-maps-1.jpg',
  'assets/kuliner-koun-o-maps-2.jpg',
  'assets/kuliner-koun-o-maps-3.jpg',
  'assets/kuliner-cafe-lanfish-maps-1.jpg',
  'assets/kuliner-cafe-lanfish-maps-2.jpg',
  'assets/kuliner-cafe-lanfish-maps-3.jpg',
  'assets/kuliner-cafe-lanfish-maps-4.jpg',
  'assets/kuliner-cafe-lanfish-maps-5.jpg',
  'assets/kuliner-lumia-maps-1.jpg',
  'assets/kuliner-lumia-maps-2.jpg',
  'assets/kuliner-lumia-maps-3.jpg',
  'assets/kuliner-lumia-maps-4.jpg',
  'assets/kuliner-lumia-maps-5.jpg',
  'assets/kuliner-marubozzu-maps-1.jpg',
  'assets/kuliner-marubozzu-maps-2.jpg',
  'assets/kuliner-marubozzu-maps-3.jpg',
  'assets/kuliner-marubozzu-maps-4.jpg',
  'assets/kuliner-marubozzu-maps-5.jpg',
  'assets/kuliner-neojava-maps-1.jpg',
  'assets/kuliner-neojava-maps-2.jpg',
  'assets/kuliner-neojava-maps-3.jpg',
  'assets/kuliner-partner-maps-1.jpg',
  'assets/kuliner-partner-maps-2.jpg',
  'assets/kuliner-partner-maps-3.jpg',
  'assets/kuliner-partner-maps-4.jpg',
  'assets/kuliner-pindan-cafe-maps-1.jpg',
  'assets/kuliner-pindan-cafe-maps-2.jpg',
  'assets/kuliner-pindan-cafe-maps-3.jpg',
  'assets/kuliner-pindan-cafe-maps-4.jpg',
  'assets/kuliner-pindan-cafe-maps-6.jpg',
  'assets/kuliner-qohwa-loss-maps-1.jpg',
  'assets/kuliner-qohwa-loss-maps-2.jpg',
  'assets/kuliner-qohwa-loss-maps-3.jpg',
  'assets/kuliner-ras-maps-1.jpg',
  'assets/kuliner-ras-maps-2.jpg',
  'assets/kuliner-ras-maps-3.jpg',
  'assets/kuliner-ras-maps-4.jpg',
  'assets/kuliner-ras-maps-5.jpg',
  'assets/kuliner-ruang-rasa-maps-1.jpg',
  'assets/kuliner-ruang-rasa-maps-2.jpg',
  'assets/kuliner-ruang-rasa-maps-3.jpg',
  'assets/kuliner-ruang-rasa-maps-4.jpg',
  'assets/kuliner-seicho-maps-1.jpg',
  'assets/kuliner-seicho-maps-2.jpg',
  'assets/kuliner-seicho-maps-3.jpg',
  'assets/kuliner-seicho-maps-4.jpg',
  'assets/kuliner-seicho-maps-5.jpg',
  'assets/kuliner-shankara-maps-1.jpg',
  'assets/kuliner-shankara-maps-2.jpg',
  'assets/kuliner-shankara-maps-3.jpg',
  'assets/kuliner-shankara-maps-4.jpg',
  'assets/kuliner-shankara-maps-5.jpg',
  'assets/kuliner-sinyo-maps-1.jpg',
  'assets/kuliner-sinyo-maps-2.jpg',
  'assets/kuliner-sinyo-maps-3.jpg',
  'assets/kuliner-sinyo-maps-4.jpg',
  'assets/kuliner-soft-ice-maps-1.jpg',
  'assets/kuliner-soft-ice-maps-2.jpg',
  'assets/kuliner-soft-ice-maps-3.jpg',
  'assets/kuliner-soft-ice-maps-4.jpg',
  'assets/kuliner-tedhan-maps-1.jpg',
  'assets/kuliner-tedhan-maps-2.jpg',
  'assets/kuliner-tedhan-maps-3.jpg',
  'assets/kuliner-tedhan-maps-4.jpg',
  'assets/kuliner-tedhan-maps-5.jpg',
  'assets/kuliner-teman-seduh-maps-1.jpg',
  'assets/kuliner-teman-seduh-maps-2.jpg',
  'assets/kuliner-teman-seduh-maps-3.jpg',
  'assets/kuliner-teman-seduh-maps-4.jpg',
  'assets/kuliner-teraskopi-sari-maps-1.jpg',
  'assets/kuliner-teraskopi-sari-maps-2.jpg',
  'assets/kuliner-teraskopi-sari-maps-3.jpg',
  'assets/kuliner-teraskopi-sari-maps-4.jpg',
  'assets/kuliner-teraskopi-sari-maps-5.jpg',
  'assets/kuliner-xanax-maps-1.jpg',
  'assets/kuliner-xanax-maps-2.jpg',
  'assets/kuliner-xanax-maps-3.jpg',
  'assets/kuliner-xanax-maps-4.jpg',
  'assets/kuliner-xanax-maps-5.jpg',
  'assets/kuliner-rizky-kue-1.jpg',
  'assets/kuliner-rizky-kue-2.jpg',
  'assets/kuliner-rizky-kue-3.jpg',
  'assets/sejarah-stasiun-lawang.jpg',
  'assets/sejarah-kota-peristirahatan-di-kaki-arjuno.jpg',
  'assets/sejarah-pemandian-polaman.jpg',
  'assets/sejarah-prasasti-katiden.jpg',
  'assets/sejarah-hotel-niagara.jpg',
  'assets/sejarah-gereja-santa-maria-tak-bernoda.jpg',
  'assets/sejarah-rsj-dr-radjiman-wediodiningrat.jpg',
  'assets/sejarah-gedung-griya-bina.jpg',
  'assets/sejarah-gpib-jemaat-pelangi-kasih.jpg',
  'assets/sejarah-sdn-lawang-05.jpg',
  'assets/sejarah-sdk-st-fransiskus-lawang.jpg',
  'assets/sejarah-gereja-jalan-suci-lawang.jpg',
  'assets/sejarah-museum-kesehatan-jiwa.jpg',
  'assets/sejarah-taman-makam-asri-abadi.jpg',
  'assets/sejarah-taman-makam-pahlawan-lawang.jpg',
  'assets/hotel-hotel-niagara.jpg',
  'assets/hotel-bess-resort-and-waterpark-lawang.jpg',
  'assets/hotel-oyo-517-hotel-arjuna-lawang.jpg',
  'assets/hotel-oak-lawang.jpg',
  'assets/hotel-reddoorz-near-stasiun-lawang.jpg',
  'assets/hotel-reddoorz-near-wisata-paribendo-lawang.jpg',
  'assets/hotel-hotel-sumber-waras-jaya-lawang.jpg',
  'assets/hotel-albirru-homestay-syariah.jpg',
  'assets/purwodadi.jpg',
  'assets/hatch-maps.css',
  'assets/hatch-maps.js',
  'assets/map_helpers.js'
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

/* Halaman boleh meminta service worker baru langsung aktif (cadangan bila ada yang menunggu). */
self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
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

  var isPage = event.request.mode === 'navigate' ||
    event.request.destination === 'document' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('/');

  if (isPage) {
    /* Network-first untuk halaman: refresh selalu mengambil HTML terbaru dari jaringan
       (cache: 'no-cache' memaksa revalidasi ke server, bukan salinan basi cache HTTP).
       Cache hanya dipakai bila jaringan gagal (offline). */
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' }).then(function (response) {
        if (response && response.status === 200) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, copy);
          });
        }
        return response;
      }).catch(function () {
        return caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
          if (cached) {
            return cached;
          }
          // Offline & halaman ini belum pernah tersimpan: jatuhkan ke beranda.
          return caches.match('index.html');
        });
      })
    );
    return;
  }

  /* Aset lain (foto, CSS, JS): cache-first + perbarui di latar belakang,
     supaya tetap cepat/offline tapi ikut segar pada muatan berikutnya. */
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(event.request).then(function (response) {
        if (response && response.status === 200) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, copy);
          });
        }
        return response;
      }).catch(function () {
        return cached;
      });
      if (cached) {
        try { event.waitUntil(network); } catch (e) { /* abaikan */ }
        return cached;
      }
      return network;
    })
  );
});
