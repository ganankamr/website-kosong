/* Visit Lawang — service worker
   Strategi:
   - Halaman & aset same-origin: cache-first, fallback ke network (lalu simpan salinannya ke cache).
   - Cross-origin (Google Maps embed, badge visitorbadge.io, font Google): network-only, tidak di-cache.
   Naikkan nomor versi CACHE_NAME setiap kali isi situs berubah besar, supaya cache lama dibuang saat activate. */
var CACHE_NAME = 'visit-lawang-v17';

var PRECACHE_URLS = [
  './',
  'index.html',
  'manifest.json',
  'assets/destinasi.html',
  'assets/kuliner.html',
  'assets/sejarah.html',
  'assets/acara.html',
  'assets/hotel.html',
  'assets/sewa.html',
  'assets/peta.html',
  'assets/info.html',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-512.png',
  'assets/hero.jpg',
  'assets/kuneer.jpg',
  'assets/nasi-empok.jpg',
  'assets/arjuno.jpg',
  'assets/wonosari.jpg',
  'assets/hotel.jpg',
  'assets/sewa.jpg',
  'assets/peta-statis.png',
  'assets/peta-resmi-lawang.jpg',
  'assets/peta-lama-lawang.jpg',
  'assets/coban.jpg',
  'assets/krabyakan.jpg',
  'assets/destinasi-lincing.jpg',
  'assets/destinasi-budug-asu.jpg',
  'assets/destinasi-gunung-medon.jpg',
  'assets/destinasi-supit-urang.jpg',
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
  'assets/destinasi-taman-segitiga.jpg',
  'assets/destinasi-kalireco-2.jpg',
  'assets/kuliner.jpg',
  'assets/kuliner-onde2-hts.jpg',
  'assets/kuliner-mungil.jpg',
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
  'assets/kuliner-shankara-coffee.jpg',
  'assets/kuliner-partner-coffee-lawang.jpg',
  'assets/kuliner-benefit-coffee-lawang-malang.jpg',
  'assets/kuliner-lumia-coffee-and-eatery.jpg',
  'assets/kuliner-de-mooie-koffie.jpg',
  'assets/kuliner-kogu-lawang.jpg',
  'assets/kuliner-soft-ice-brother-s.jpg',
  'assets/kuliner-gudang-durian-es-teler-creamy-malang.jpg',
  'assets/kuliner-telo-ungu-ketindan-lawang.jpg',
  'assets/kuliner-agen-kue-kios-biru.jpg',
  'assets/kuliner-kue-lopesz-dan-putu.jpg',
  'assets/kuliner-kue-oleh-oleh-prola.jpg',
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
  'assets/kuliner-partner-coffee-lawang-2.jpg',
  'assets/kuliner-partner-coffee-lawang-3.jpg',
  'assets/kuliner-benefit-coffee-lawang-malang-2.jpg',
  'assets/kuliner-benefit-coffee-lawang-malang-3.jpg',
  'assets/kuliner-lumia-coffee-and-eatery-2.jpg',
  'assets/kuliner-kogu-lawang-2.jpg',
  'assets/kuliner-soft-ice-brother-s-2.jpg',
  'assets/kuliner-soft-ice-brother-s-3.jpg',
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
  'assets/kuliner-kedai-kopi-teman-seduh-2.jpg',
  'assets/kuliner-kedai-kopi-teman-seduh-3.jpg',
  'assets/kuliner-rizky-kue-1.jpg',
  'assets/kuliner-rizky-kue-2.jpg',
  'assets/kuliner-rizky-kue-3.jpg',
  'assets/kuliner-dapoer-ina-cake-lawang-1.jpg',
  'assets/kuliner-dapoer-ina-cake-lawang-2.jpg',
  'assets/kuliner-dapoer-ina-cake-lawang-3.jpg',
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
  'assets/sewa-tkd-rent-car.jpg',
  'assets/sewa-viza-rent-car-and-tour.jpg',
  'assets/sewa-wanagiri-trans-rent-car-and-tour.jpg',
  'assets/sewa-ells-rent-car.jpg',
  'assets/sewa-njr-trans.jpg',
  'assets/sewa-valent-rent-car.jpg',
  'assets/sewa-aditya-travel.jpg',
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
          return caches.match('index.html');
        }
      });
    })
  );
});
