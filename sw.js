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
   - Service worker baru langsung aktif: skipWaiting dipanggil SEGERA di awal install (tidak
     menunggu precache selesai) dan clients.claim saat activate langsung mengambil alih halaman
     yang sedang terbuka; tiap halaman juga memuat ulang dirinya sekali saat pengambilalihan itu
     terjadi (lihat skrip pendaftaran di halaman). Pendaftaran memakai updateViaCache: 'none'
     supaya sw.js selalu diambil segar dari jaringan (bukan cache HTTP), dan halaman mengecek
     update lagi setiap tab kembali terlihat — jadi perubahan tampil otomatis tanpa hapus cache.
   - Navigasi memakai navigation preload bila tersedia; JS/CSS diperbarui di latar belakang
     dengan revalidasi (cache: 'no-cache'), gambar fetch biasa.
   Naikkan nomor versi CACHE_NAME setiap kali isi situs berubah besar, supaya cache lama dibuang saat activate. */
var CACHE_NAME = 'visit-lawang-v122';

var PRECACHE_URLS = [
  './',
  'index.html',
  'assets/background-utama-v285.jpg',
  'assets/background-utama-mobile-v285.jpg',
  'assets/lang.js',
  'assets/search-index.js',
  'assets/data-destinasi.js',
  'assets/data-hiburan.js',
  'assets/data-hotel.js',
  'assets/data-kuliner.js',
  'assets/data-sejarah.js',
  'assets/data-sewa.js',
  'manifest.json',
  'favicon.ico',
  'assets/destinasi.html',
  'assets/kuliner.html',
  'assets/belanja.html',
  'assets/hiburan.html',
  'assets/hiburan-kolam-pancing-bahari.jpg',
  'assets/hiburan-graha-wiyata-outbound.jpg',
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
  'assets/kuneer.jpg',
  'assets/nasi-empok.jpg',
  'assets/arjuno.jpg',
  'assets/wonosari.jpg',
  'assets/penginapan-kartu-utama-v4.jpg',
  'assets/peta-resmi-lawang.jpg',
  'assets/peta-lama-lawang.jpg',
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
  'assets/kuliner-telo-ungu-ketindan-lawang.jpg',
  'assets/kuliner-kue-lopesz-dan-putu.jpg',
  'assets/kuliner-kue-oleh-oleh-prola.jpg',
  'assets/kuliner-pusat-oleh-oleh-mutiara-boga.jpg',
  'assets/kuliner-depot-banyuwangi-1.jpg',
  'assets/kuliner-depot-sari-nikmat-1.jpg',
  'assets/kuliner-kebab-razaak-1.jpg',
  'assets/kuliner-ayam-geprek-bangsus-3.jpg',
  'assets/kuliner-benefit-maps-1.jpg',
  'assets/kuliner-bg-maps-1.jpg',
  'assets/kuliner-bunayya-maps-1.jpg',
  'assets/kuliner-caramel-maps-1.jpg',
  'assets/kuliner-cerutu-cerita-maps-1.jpg',
  'assets/kuliner-de-mooie-maps-1.jpg',
  'assets/kuliner-dig-maps-1.jpg',
  'assets/kuliner-ghobed-maps-1.jpg',
  'assets/kuliner-koes-maps-1.jpg',
  'assets/kuliner-kogu-maps-1.jpg',
  'assets/kuliner-kopi-q-maps-1.jpg',
  'assets/kuliner-koun-o-maps-1.jpg',
  'assets/kuliner-cafe-lanfish-maps-2.jpg',
  'assets/kuliner-lumia-maps-1.jpg',
  'assets/kuliner-marubozzu-maps-1.jpg',
  'assets/kuliner-neojava-maps-1.jpg',
  'assets/kuliner-partner-maps-1.jpg',
  'assets/kuliner-pindan-cafe-maps-2.jpg',
  'assets/kuliner-qohwa-loss-maps-1.jpg',
  'assets/kuliner-ras-maps-1.jpg',
  'assets/kuliner-ruang-rasa-maps-1.jpg',
  'assets/kuliner-seicho-maps-1.jpg',
  'assets/kuliner-shankara-maps-1.jpg',
  'assets/kuliner-sinyo-maps-1.jpg',
  'assets/kuliner-soft-ice-maps-1.jpg',
  'assets/kuliner-tedhan-maps-1.jpg',
  'assets/kuliner-teman-seduh-maps-1.jpg',
  'assets/kuliner-teraskopi-sari-maps-1.jpg',
  'assets/kuliner-xanax-maps-1.jpg',
  'assets/sejarah-stasiun-lawang.jpg',
  'assets/sejarah-kota-peristirahatan-di-kaki-arjuno.jpg',
  'assets/sejarah-pemandian-polaman.jpg',
  'assets/sejarah-prasasti-katiden.jpg',
  'assets/sejarah-hotel-niagara.jpg',
  'assets/sejarah-gereja-santa-maria-tak-bernoda.jpg',
  'assets/sejarah-rsj-dr-radjiman-wediodiningrat.jpg',
  'assets/sejarah-gedung-griya-bina.jpg',
  'assets/sejarah-sdn-lawang-05.jpg',
  'assets/sejarah-sdk-st-fransiskus-lawang.jpg',
  'assets/sejarah-museum-kesehatan-jiwa.jpg',
  'assets/sejarah-taman-makam-pahlawan-lawang.jpg',
  'assets/hotel-hotel-niagara.jpg',
  'assets/hotel-bess-resort-and-waterpark-lawang.jpg',
  'assets/hotel-oyo-517-hotel-arjuna-lawang.jpg',
  'assets/hotel-oak-lawang.jpg',
  'assets/hotel-reddoorz-near-stasiun-lawang.jpg',
  'assets/hotel-reddoorz-near-wisata-paribendo-lawang.jpg',
  'assets/hotel-hotel-sumber-waras-jaya-lawang.jpg',
  'assets/hotel-albirru-homestay-syariah.jpg',
  'assets/acara-musim-pendakian-arjuno-via-lawang.jpg',
  'assets/acara-tea-walk-tur-pabrik.jpg',
  'assets/destinasi-arjuna-geopark-maps-1.jpg',
  'assets/destinasi-goa-mlaten-maps-1.jpg',
  'assets/destinasi-kalireco-maps-1.jpg',
  'assets/destinasi-pari-bendo-camping-ground-maps-1.jpg',
  'assets/destinasi-taman-segitiga-lawang-maps-1.jpg',
  'assets/kuliner-agen-kue-kios-biru-maps-1.jpg',
  'assets/kuliner-masakan-padang-mm-tawang-sari-maps-1.jpg',
  'assets/kuliner-mungil-maps-1.jpg',
  'assets/kuliner-nasi-empok-mak-ten-maps-1.jpg',
  'assets/kuliner-rindu-malang-kue-oleh-oleh.jpg',
  'assets/kuliner-rumah-makan-citra-minang-maps-1.jpg',
  'assets/kuliner-sembarang-cafe-maps-1.jpg',
  'assets/sewa-pondok-petualang-arjuno-maps-1.jpg',
  'assets/kuliner-amarta-jaya-maps-1.jpg',
  'assets/kuliner-baked-by-laa-maps-1.jpg',
  'assets/kuliner-citra-kendedes-maps-1.jpg',
  'assets/kuliner-d-donuts-maps-1.jpg',
  'assets/kuliner-dapoer-ina-maps-1.jpg',
  'assets/kuliner-dea-bakery-maps-1.jpg',
  'assets/kuliner-dewi-sri-maps-1.jpg',
  'assets/kuliner-fiyo-fiyo-maps-1.jpg',
  'assets/kuliner-fresh-one-maps-1.jpg',
  'assets/kuliner-griya-roti-novels-maps-1.jpg',
  'assets/kuliner-holland-bakery-maps-1.jpg',
  'assets/kuliner-lapis-tugu-maps-1.jpg',
  'assets/kuliner-mbak-evi-maps-1.jpg',
  'assets/kuliner-mubarokah-maps-1.jpg',
  'assets/kuliner-nailah-bakery-maps-1.jpg',
  'assets/kuliner-nawasena-maps-1.jpg',
  'assets/kuliner-onde2-hts-baru.jpg',
  'assets/kuliner-pak-jo-maps-1.jpg',
  'assets/kuliner-riska-kue-maps-1.jpg',
  'assets/kuliner-rizky-kue-maps-1.jpg',
  'assets/kuliner-safira-maps-1.jpg',
  'assets/kuliner-sbm-hidayah-maps-1.jpg',
  'assets/kuliner-toko-berkah-maps-1.jpg',
  'assets/kuliner-udin-bakery-maps-1.jpg',
  'assets/kuliner-wardhani-maps-1.jpg',
  'assets/destinasi-alpukat-pameling.jpg',
  'assets/destinasi-coban-supit-urang.jpg',
  'assets/destinasi-polaman-camping.jpg',
  'assets/destinasi-puspa-agraria.jpg',
  'assets/destinasi-wekk.jpg',
  'assets/kuliner-gudang-durian-es-teler-creamy-malang-baru.jpg',
  'assets/kuliner-rizky-kue-baru.jpg',
  'assets/hiburan-kartu-slide-badminton-v297.jpg',
  'assets/hiburan-kartu-slide-billiard-v297.jpg',
  'assets/hiburan-kartu-slide-futsal-v297.jpg',
  'assets/hiburan-kartu-slide-gym-v297.jpg',
  'assets/hiburan-kartu-slide-kolam-renang-v297.jpg',
  'assets/hiburan-kartu-slide-pemancingan-v297.jpg',
  'assets/hiburan-kartu-slide-playground-v297.jpg',
  'assets/hiburan-kartu-slide-rental-ps-v297.jpg',
  'assets/persewaan-kartu-slide-kamera-v297.jpg',
  'assets/persewaan-kartu-slide-mobil-v297.jpg',
  'assets/persewaan-kartu-slide-motor-trail-v297.jpg',
  'assets/persewaan-kartu-slide-tenda-camping-v297.jpg',
  'assets/sejarah-arsip-arjuno-v300.jpg',
  'assets/sejarah-arsip-bangunan-kolonial-v300.jpg',
  'assets/sejarah-arsip-denpom-senja-v300.jpg',
  'assets/sejarah-arsip-denpom-v300.jpg',
  'assets/sejarah-arsip-gereja-jago-v300.jpg',
  'assets/sejarah-arsip-gereja-kolonial-v300.jpg',
  'assets/sejarah-arsip-gereja-lawang-v300.jpg',
  'assets/sejarah-arsip-hotel-montagne-v300.jpg',
  'assets/sejarah-arsip-hotel-niagara-v300.jpg',
  'assets/sejarah-arsip-jembatan-rel-v300.jpg',
  'assets/sejarah-arsip-masjid-lawang-v300.jpg',
  'assets/sejarah-arsip-niagara-depan-v300.jpg',
  'assets/sejarah-arsip-niagara-samping-v300.jpg',
  'assets/sejarah-arsip-niagara-senja-v300.jpg',
  'assets/sejarah-arsip-pasar-lawang-1901-v300.jpg',
  'assets/sejarah-arsip-pintu-1925-v300.jpg',
  'assets/sejarah-arsip-pusat-lawang-v300.jpg',
  'assets/sejarah-arsip-rel-lawang-v300.jpg',
  'assets/sejarah-arsip-rsj-lawang-v300.jpg',
  'assets/sejarah-arsip-societet-lawang-v300.jpg',
  'assets/sejarah-arsip-stasiun-1920-v300.jpg',
  'assets/sejarah-arsip-stasiun-bendera-v300.jpg',
  'assets/sejarah-arsip-stasiun-lawang-v300.jpg',
  'assets/sejarah-arsip-stasiun-senja-v300.jpg',
  'assets/sejarah-arsip-vila-1-v300.jpg',
  'assets/sejarah-arsip-vila-10-v300.jpg',
  'assets/sejarah-arsip-vila-2-v300.jpg',
  'assets/sejarah-arsip-vila-4-v300.jpg',
  'assets/sejarah-arsip-vila-5-v300.jpg',
  'assets/sejarah-arsip-vila-6-v300.jpg',
  'assets/sejarah-arsip-vila-7-v300.jpg',
  'assets/sejarah-arsip-vila-8-v300.jpg',
  'assets/sejarah-arsip-vila-9-v300.jpg',
  'assets/sejarah-kartu-slide-candi-srigading-v296.jpg',
  'assets/sejarah-kartu-slide-griya-bina-v296.jpg',
  'assets/sejarah-kartu-slide-niagara-v296.jpg',
  'assets/sejarah-kartu-slide-stasiun-v296.jpg',
  'assets/sejarah-ringkasan-lawang-v299.jpg',
  'assets/wisata-kartu-slide-arjuno-v297.jpg',
  'assets/wisata-kartu-slide-bess-waterpark-v297.jpg',
  'assets/wisata-kartu-slide-kebun-teh-wonosari-v297.jpg',
  'assets/wisata-kartu-slide-pemandian-polaman-v297.jpg',
  'assets/wisata-kartu-slide-sumber-krabyakan-v298.jpg',
  'assets/pencarian-pintar.js'
];

self.addEventListener('install', function (event) {
  // Aktifkan segera: jangan menunggu precache selesai, supaya pengunjung di
  // koneksi lambat yang menutup halaman cepat tetap mendapat versi baru.
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      // Tambahkan satu per satu: satu aset gagal tidak menggagalkan precache lainnya.
      return Promise.all(
        PRECACHE_URLS.map(function (url) {
          return cache.add(url).catch(function () { /* abaikan aset yang gagal */ });
        })
      );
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
      var tasks = [self.clients.claim()];
      // Navigation preload: browser mulai mengambil halaman selagi service
      // worker bangun, jadi network-first tetap cepat.
      if (self.registration.navigationPreload) {
        tasks.push(self.registration.navigationPreload.enable().catch(function () {}));
      }
      return Promise.all(tasks);
    })
  );
});

/* Halaman boleh meminta service worker baru langsung aktif (cadangan bila ada yang menunggu). */
self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

/* Halaman offline: ditampilkan bila pengunjung membuka halaman yang belum
   pernah tersimpan di cache saat tidak ada jaringan. Bilingual (ID + EN)
   karena service worker tidak dapat membaca pilihan bahasa pengguna. */
var OFFLINE_HTML = '<!DOCTYPE html><html lang="id"><head><meta charset="utf-8" />' +
  '<meta name="viewport" content="width=device-width, initial-scale=1" />' +
  '<meta name="color-scheme" content="light dark" />' +
  '<title>Offline — Visit Lawang</title>' +
  '<style>body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;' +
  'background:#f7f4ec;color:#22312a;display:flex;min-height:100vh;align-items:center;' +
  'justify-content:center;padding:24px;box-sizing:border-box}' +
  'main{max-width:520px;text-align:center;background:#fff;border:1px solid #e3ddd0;' +
  'border-radius:16px;padding:32px 24px;box-shadow:0 8px 30px rgba(0,0,0,.08)}' +
  'h1{font-size:1.4rem;margin:0 0 8px;color:#1e4d3a}' +
  'p{margin:8px 0;line-height:1.6}' +
  '.en{color:#5c6b62;font-size:.95rem}' +
  'button{margin-top:16px;padding:12px 22px;font-size:1rem;font-weight:700;' +
  'color:#fff;background:#1e4d3a;border:0;border-radius:999px;cursor:pointer}' +
  'button.ghost{background:transparent;color:#1e4d3a;border:2px solid #1e4d3a;margin-left:8px}' +
  '@media(prefers-color-scheme:dark){body{background:#14201a;color:#e8ece7}' +
  'main{background:#1d2b23;border-color:#33473a}h1{color:#d9a441}' +
  '.en{color:#a9b8ac}button{background:#d9a441;color:#14201a}' +
  'button.ghost{background:transparent;color:#d9a441;border-color:#d9a441}}</style>' +
  '</head><body><main>' +
  '<h1>Kamu sedang offline</h1>' +
  '<p>Halaman ini belum pernah kamu kunjungi saat online, jadi belum tersimpan di perangkatmu. Periksa koneksimu lalu coba lagi — atau kembali ke halaman yang sudah pernah dibuka.</p>' +
  '<p class="en">You are offline. This page has never been visited while online, so it is not saved on your device yet. Check your connection and try again — or go back to a page you have opened before.</p>' +
  '<button type="button" onclick="location.reload()">Coba lagi</button>' +
  '<button type="button" class="ghost" onclick="history.back()">Kembali</button>' +
  '</main></body></html>';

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
      // Pakai hasil navigation preload bila ada; bila tidak, fetch network-first biasa.
      Promise.resolve(event.preloadResponse).catch(function () { return null; }).then(function (preloaded) {
        if (preloaded) {
          return preloaded;
        }
        return fetch(event.request, { cache: 'no-cache' });
      }).then(function (response) {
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
          // Offline & halaman ini belum pernah tersimpan: sajikan pesan
          // offline khusus (bukan Beranda diam-diam), supaya pengunjung
          // tahu halaman itu belum pernah dikunjungi saat online.
          return new Response(OFFLINE_HTML, {
            status: 503,
            headers: {
              'Content-Type': 'text/html; charset=utf-8',
              'Cache-Control': 'no-store'
            }
          });
        });
      })
    );
    return;
  }

  /* Aset lain (foto, CSS, JS): cache-first + perbarui di latar belakang,
     supaya tetap cepat/offline tapi ikut segar pada muatan berikutnya. */
  // JS/CSS: fetch latar direvalidasi (no-cache) supaya kode baru cepat segar;
  // gambar tetap fetch biasa.
  var isCode = event.request.destination === 'script' ||
    event.request.destination === 'style' ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css');
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(event.request, isCode ? { cache: 'no-cache' } : undefined).then(function (response) {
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
