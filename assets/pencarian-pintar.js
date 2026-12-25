/* Visit Lawang — pencarian pintar tingkat 1 (tanpa server, tanpa API berbayar).
   Pengunjung boleh mengetik bahasa sehari-hari, misalnya "tempat ngopi hujan",
   "penginapan dekat stasiun", "makanan dekat dengan wisata VNR",
   "makanan termurah", "kafe view bagus", "kuliner rating tertinggi",
   "penginapan ada kolam renang", "kuliner buka malam", atau gabungannya
   seperti "kafe murah view bagus dekat stasiun". Pola pencarian populer
   wisata/kuliner di mana pun juga dipahami — healing/santai, hidden gem,
   instagramable/estetik, piknik, camping, sunrise/sunset, oleh-oleh khas,
   menu khas (bakso/rawon/soto), nongkrong, kerja/WFC, romantis/date,
   gratis, rekomendasi/wajib coba, legendaris, buka sekarang/hari ini,
   ramah kantong, mewah/premium, sepi, outdoor/indoor, parkir luas, wifi,
   live music, tiket masuk, jam buka, acara — beserta sinonim Inggrisnya,
   untuk semua kategori (Wisata, Kuliner & Oleh², Sejarah, Penginapan,
   Hiburan, Persewaan, Acara). Berkas ini hanya MEMAHAMI
   kata-katanya (sinonim Bahasa Indonesia + maksud kategori, urutan, dan
   saringan) lalu mengurutkan 330 entri yang sudah ada di
   assets/search-index.js. Maksud yang datanya belum ada (mis. pecel, sewa
   sound, ramah lansia/difabel, tanggal buka tempat, kecepatan Wi-Fi,
   jadwal acara bertanggal, lokasi pengguna untuk "dekat sini") tidak
   dikarang: hasil dari kata lainnya tetap tampil dengan catatanJujur
   singkat yang mengatakan apa yang belum terdata. "Hidden gem" dipetakan
   ke data rating + jumlah ulasan Google yang sudah ada (rating tinggi,
   ulasan masih sedikit), "sepi" ke ulasan paling sedikit, "legendaris"
   ke deskripsi yang menyebut legendaris/sejak tahun lama, "mewah" ke
   harga terdata tertinggi + resort/bintang, dan "buka sekarang" hanya
   dari jam buka terdata menurut waktu Asia/Jakarta saat pencarian
   dijalankan (jam yang belum pasti ditandai apa adanya). Typo ringan
   satu huruf pada kata panjang (mis. "penginpan", "termurh") dikoreksi
   ke kata aturan/nama tempat yang paling dekat. Kuliner dipisah kelompoknya dari tag/nama/
   deskripsi yang sudah ada: makanan lengkap seporsi berlauk (warung/depot/
   rumah makan/menu utama) BUKAN camilan, kue, onde-onde, kerupuk, topping,
   atau bahan mentah; camilan & oleh-oleh kelompok sendiri; minuman jadi
   siap minum BUKAN kopi bubuk/biji/bahan belum jadi (yang hanya bahan
   ditandai "bahan mentah" dan tidak ikut urutan minuman jadi; yang belum
   jelas, mis. toko kopi tanpa keterangan seduh/bubuk, ditandai apa adanya
   di kelompok terpisah). "Makanan termurah" hanya mengurutkan seporsi
   lengkap, "camilan termurah" hanya camilan, "kopi/minuman termurah"
   hanya minuman jadi, dan "kuliner termurah" tampil berkelompok
   (makanan lengkap, lalu camilan, lalu minuman jadi) dengan label
   kelompok di tiap hasil — pemisahan yang sama berlaku untuk rating,
   paling hits, dekat tempat, view, dan buka malam. Harga yang dipakai
   mengurutkan adalah harga kelompok itu (harga kerupuk/topping/lauk
   tambahan atau kopi bubuk tidak boleh memenangkan urutan makanan
   lengkap/minuman jadi). Bila pertanyaan menyebut "dekat <nama tempat>",
   tempat acuan itu dikenali dari nama entri yang ada, lalu hasil kategori
   yang diminta diurutkan menurut jarak lurus sebenarnya dari titik pin
   tempat acuan (lat/lng entri di indeks, diambil dari data halamannya) —
   terdekat dulu, lengkap dengan perkiraan jaraknya. Entri yang belum punya
   titik pin ditaruh paling bawah tanpa jarak, tidak dikarang.
   Maksud urutan/saringan hanya memakai data entri yang SUDAH ADA di indeks
   (rating + jumlah ulasan Google, info harga/tiket/tarif, jam buka,
   fasilitas terverifikasi, tag, deskripsi — semua disalin dari data-*.js
   halaman menunya): "termurah" mengurutkan yang berinfo harga menurut
   harga per orang / harga menu utamanya (bukan batas bawah kisaran —
   batas bawah bisa lauk tambahan/minuman/aksesori; kisaran tanpa harga
   per orang diurutkan dari nilai tengahnya, lihat hargaUrut di bawah),
   "rating tertinggi/terbaik" dari rating Google tertinggi,
   "paling ramai/hits" dari jumlah ulasan terbanyak. Saringan syarat/
   fasilitas (kolam renang, wifi, parkir, musholla, ramah anak, syariah,
   AC, sarapan, view, gratis, buka malam/24 jam/sekarang, live music,
   rombongan, dll) adalah SARINGAN KERAS: hanya tempat yang datanya
   tercatat memenuhi syarat itu yang ditampilkan — yang belum tercatat
   tidak ikut muncul di bawah (belum tercatat bukan berarti pasti tidak
   ada, dan catatan jujurnya mengatakan itu). Gabungan syarat harus
   terpenuhi semuanya. Bila tidak ada yang tercatat cocok, hasilnya
   kosong dengan pesan jujur, bukan diisi tempat lain. Satu-satunya
   pengecualian: tempat yang namanya disebut sendiri oleh pengunjung
   tetap tampil dengan catatan bahwa syaratnya belum tercatat. Maksud
   urutan (termurah/rating/ramai) tetap urutan: yang belum berdata
   ditaruh di bawah dengan catatan jujur — tidak ada harga, rating,
   jam, atau fasilitas yang dikarang. Hasil yang menampilkan label harga
   membawa disclaimerHarga: harga dari menu/info yang ditampilkan tempat
   itu di Google/sumber publik saat data dicatat, dan beberapa resto tidak
   menampilkan semua menu + harganya di Google, jadi harga bisa berubah
   dan menu lain yang lebih murah/mahal mungkin ada — cek langsung ke
   tempatnya. Pencarian tanpa label harga tidak membawa disclaimer itu.
   Gabungan syarat yang tidak ada yang tercatat memenuhi semuanya (mis.
   "wisata gratis keluarga": gratis ada, ramah anak ada, gabungannya
   kosong) tidak lagi halaman kosong: hasil terdekatnya tampil dipisah
   per syarat berlabel ("gratis masuk saja", "ramah anak saja") dengan
   catatan jujur bahwa belum ada yang memenuhi semuanya sekaligus.
   Frasa "tahun baru/natal/liburan akhir tahun/new year/christmas"
   dipahami sebagai maksud merayakan (hiburan malam, kafe buka malam,
   acara, penginapan — jam tutup terdata paling malam didahulukan),
   bukan kata "baru" yang menangkap nama tempat; jadwal acara khusus
   liburannya belum terdata dan dikatakan apa adanya. Tetapi bila
   pertanyaan sudah menyebut kategori spesifik (penginapan/hotel,
   oleh-oleh, kuliner, wisata, sewa, dll), kata natal/tahun baru itu
   hanya menambah catatan jujur jadwal liburan — hasil dan urutan
   kelompoknya mengikuti kategori yang disebut, tanpa kelompok
   perayaan yang menyisip di depan atau menggelembungkan hasil.
   "Liburan/natal + keluarga/anak" (tanpa kategori spesifik lain)
   menampilkan yang ramah anak lintas menu — Wisata, Hiburan anak,
   lalu Penginapan ramah anak — bukan satu menu saja. Kata
   "hujan/rain" mengutamakan tempat indoor lintas menu (playground
   indoor, kafe, museum/sejarah, karaoke, billiard) walau pertanyaan
   menyebut "wisata", dan yang luar ruang diturunkan urutannya.
   "Stasiun Lawang/stasiun/station" (termasuk "near Lawang station")
   dikenali sebagai titik acuan jarak seperti nama tempat lain.
   Dipakai Beranda (dimuat malas bersama search-index.js saat kotak pencarian
   disentuh) dan halaman hasil (assets/cari.html). Keduanya tetap ringan dan
   jalan offline lewat precache service worker. */
(function () {
  'use strict';

  /* Contoh pertanyaan yang ditampilkan sebagai petunjuk di bawah kotak cari. */
  var CONTOH = [
    'makanan termurah',
    'penginapan termurah',
    'wisata view bagus',
    'kuliner rating tertinggi',
    'penginapan ada kolam renang',
    'kuliner buka malam',
    'makanan dekat dengan wisata VNR',
    'sewa motor 24 jam'
  ];

  /* Kata pengisi yang tidak membedakan tempat satu dari yang lain.
     "lawang" dibuang karena semua entri memang di Lawang (nama persis seperti
     "Stasiun Lawang" tetap ketemu lewat pencocokan frasa nama di bawah). */
  var BUANG = {};
  ('yang di ke dari untuk buat ada cari carikan tolong dong ya kak min bang mbak ' +
   'tempat lokasi daerah sekitarnya saran info tentang dengan dan atau ini itu masuk ' +
   'apa mana saja juga bisa mau ingin pengen hendak lagi kalau kalo saat ketika pas saya sini aku ' +
   'lawang malang jawa timur kabupaten kecamatan berapa sekarang khas fasilitas punya memiliki terdapat dilengkapi menyediakan ' +
   'the a an in at on of for to with from and or but also plus facilities facility included including available please find show looking want need there any has have that ' +
   'place places thing things around friendly me where when what which how').split(' ').forEach(function (w) { BUANG[w] = 1; });

  /* Maksud kategori + sinonim (termasuk padanan KBBI/bahasa sehari-hari:
     kue = camilan = cake = kudapan = snack = jajan = jajanan, makan =
     santap, minum = haus/dahaga, tidur = menginap = istirahat, murah =
     hemat = terjangkau, dekat = sekitar, bagus = terbaik = oke, sewa =
     rental, wisata = liburan = rekreasi = tamasya, kopi = ngopi, renang =
     berenang, anak = keluarga, malam = larut, view = pemandangan).
     Sinonim TIDAK mencampur kelompok kuliner yang sudah dipisah: "makan/
     santap" tetap makanan seporsi lengkap, "kuliner" tetap umum
     berkelompok, kue/cake/kudapan/snack/jajan tetap camilan, kopi/ngopi
     tetap minuman jadi, dan kopi bubuk tetap bahan mentah. Jenis
     hotel = penginapan = villa = homestay satu kelompok penginapan.
     Sinonim Inggris berlaku di kedua mode bahasa (cake = snack = pastry =
     dessert = treat, food = meal = dish, drink = beverage, cheap =
     affordable = budget, near = nearby = close to, best = top-rated,
     rent = rental = hire, stay = lodging = accommodation, trip = tour =
     vacation, coffee = cafe, swim = pool, family = kids, night = late,
     view = scenery), tetap tanpa mencampur kelompok kuliner di atas.
     Tiap aturan: kata pemicu -> istilah yang dicari
     di data entri, poin kategori menu, tag yang didahulukan, dan catatan
     pemahaman yang ditampilkan ke pengunjung (ID/EN). */
  var ATURAN = [
    { kata: ['ngopi', 'kopi', 'coffee', 'kafe', 'cafe', 'warkop', 'seduh', 'ngafe', 'coffeeshop'],
      istilah: ['kopi', 'kafe', 'kedai kopi'], menu: { 'Kuliner & Oleh²': 18 },
      tag: ['Kafe', 'Kopi', 'Kedai Kopi'], kelompok: 'minuman',
      paham: ['“ngopi/kopi” → minuman jadi siap minum (kopi bubuk/bahan dipisah)', '“coffee” → ready-to-drink coffee (ground coffee/ingredients separate)'] },
    { kata: ['kopibubuk', 'bubuk', 'bijikopi', 'mentah', 'kemasan'],
      istilah: ['kopi bubuk', 'biji kopi', 'bubuk'], menu: { 'Kuliner & Oleh²': 48 },
      kelompok: 'bahan',
      paham: ['“kopi bubuk/bahan mentah” → bahan belum jadi saja', 'ground coffee/raw ingredients → unprepared ingredients only'] },
    { kata: ['hujan', 'gerimis', 'mendung', 'berteduh', 'teduh', 'kehujanan', 'indoor', 'indoors', 'rain', 'rainy'],
      istilah: ['dalam ruangan', 'indoor'], menu: { 'Kuliner & Oleh²': 10, 'Hiburan': 8, 'Sejarah': 8 },
      tag: ['Kafe', 'Kopi', 'Indoor', 'Playground Anak', 'Karaoke Keluarga', 'Rental PS & Game', 'Billiard', 'Gym & Fitness', 'Museum'],
      hujan: true,
      paham: ['“hujan” → tempat indoor lintas menu didahulukan (playground indoor, kafe, museum, karaoke, billiard); yang luar ruang diturunkan',
              '“rain” → indoor places across categories first (indoor playgrounds, cafés, museum, karaoke, billiards); outdoor places pushed down'] },
    { kata: ['cerah', 'sunny', 'terang'],
      istilah: [], menu: { 'Wisata': 10 }, tag: ['Pemandangan', 'Spot Foto'],
      paham: ['“cerah” → wisata luar ruang didahulukan', '“cerah” → outdoor sights first'] },
    { kata: ['penginapan', 'hotel', 'villa', 'vila', 'homestay', 'losmen', 'indekos', 'kos', 'guesthouse', 'resort', 'motel', 'inn', 'hostel',
             'nginap', 'menginap', 'inap', 'tidur', 'istirahat', 'bermalam', 'akomodasi', 'staycation', 'stay', 'lodging', 'accommodation'],
      istilah: ['hotel', 'villa', 'homestay', 'guest house', 'losmen', 'indekos'], istilahBobot: 0.35,
      menu: { 'Penginapan': 48 },
      paham: ['“hotel/penginapan/villa/homestay” → kategori Penginapan', '“hotel/lodging/villa/homestay” → Penginapan (places to stay) category'] },
    { kata: ['kuliner', 'kulineran', 'culinary', 'cuisine'],
      istilah: ['makanan', 'warung', 'rumah makan', 'depot', 'restoran'], istilahBobot: 0.4,
      menu: { 'Kuliner & Oleh²': 48 }, kulinerUmum: true,
      paham: ['“kuliner” → berkelompok: makanan lengkap, camilan & oleh-oleh, minuman jadi', '“kuliner” → grouped: full meals, snacks & souvenirs, ready-to-drink drinks'] },
    { kata: ['makanan', 'makan', 'santap', 'menyantap', 'bersantap', 'hidangan', 'masakan', 'lauk', 'lapar', 'laper', 'food', 'meal', 'meals', 'dish', 'dishes', 'eat', 'hungry', 'lunch', 'dinner', 'supper', 'seporsi', 'warung', 'depot', 'resto', 'restoran', 'restaurant', 'eatery', 'warteg', 'angkringan', 'pujasera'],
      istilah: ['warung', 'rumah makan', 'depot', 'restoran', 'nasi'], istilahBobot: 0.4,
      menu: { 'Kuliner & Oleh²': 48 }, kelompok: 'lengkap',
      paham: ['“makanan” → seporsi lengkap berlauk saja (camilan/kerupuk/topping/minuman/bahan dipisah)', '“food” → full one-portion meals only (snacks/crackers/toppings/drinks/ingredients separate)'] },
    { kata: ['camilan', 'cemilan', 'kue', 'cake', 'kudapan', 'panganan', 'jajan', 'jajanan', 'snack', 'snacks', 'pastry', 'pastries', 'dessert', 'desserts', 'treat', 'treats', 'sweets', 'kerupuk', 'krupuk', 'topping', 'toppings'],
      istilah: ['kue', 'oleh-oleh', 'jajan pasar', 'onde'], istilahBobot: 0.4,
      menu: { 'Kuliner & Oleh²': 48 }, kelompok: 'camilan',
      tag: ['Toko Kue', 'Toko Roti', 'Oleh-oleh', 'Jajan Pasar'],
      paham: ['“camilan/jajan” → camilan, kue & oleh-oleh saja', '“snacks” → snacks, cakes & souvenirs only'] },
    { kata: ['minum', 'minuman', 'haus', 'dahaga', 'drink', 'drinks', 'beverage', 'beverages', 'thirsty'],
      istilah: ['es', 'kopi', 'teh'], istilahBobot: 0.4, menu: { 'Kuliner & Oleh²': 48 },
      kelompok: 'minuman',
      paham: ['“minuman” → minuman jadi siap minum saja (bahan belum jadi dipisah)', '“drinks” → ready-to-drink drinks only (unprepared ingredients separate)'] },
    { kata: ['wisata', 'berwisata', 'liburan', 'libur', 'jalanjalan', 'destinasi', 'rekreasi', 'tamasya', 'pelesir', 'tourism', 'trip', 'tour', 'travel', 'journey', 'getaway', 'vacation', 'holiday', 'sightseeing', 'destination', 'attraction', 'attractions'],
      istilah: [], menu: { 'Wisata': 48, 'Hiburan': 8 },
      paham: ['kategori Wisata', 'Wisata (sights) category'] },
    { kata: ['sejarah', 'kolonial', 'kuno', 'lawas', 'antik', 'peninggalan', 'heritage', 'history', 'historical', 'colonial'],
      istilah: ['kolonial', 'sejarah'], istilahBobot: 0.5, menu: { 'Sejarah': 48 },
      paham: ['kategori Sejarah', 'Sejarah (history) category'] },
    { kata: ['hiburan', 'main', 'bermain', 'olahraga', 'berolahraga', 'sport', 'sports', 'permainan', 'entertainment', 'play', 'fun'],
      istilah: ['playground', 'karaoke', 'billiard'], istilahBobot: 0.35, menu: { 'Hiburan': 48 },
      paham: ['kategori Hiburan & Olahraga', 'Hiburan & Olahraga (fun & sport) category'] },
    { kata: ['sewa', 'persewaan', 'menyewa', 'disewakan', 'rent', 'rental', 'rentals', 'hire', 'hiring'],
      istilah: [], menu: { 'Persewaan': 48 },
      paham: ['kategori Persewaan', 'Persewaan (rentals) category'] },
    { kata: ['ps', 'playstation', 'game', 'gim', 'gaming'],
      istilah: ['rental ps', 'ps3', 'ps4', 'game'], menu: { 'Hiburan': 48, 'Persewaan': -40 }, spesifik: true,
      tag: ['Rental PS & Game'],
      paham: ['“PS” → rental PS & game', '“PS” → PlayStation rentals'] },
    { kata: ['oleholeh', 'oleholehkhas', 'souvenir', 'souvenirs', 'suvenir', 'cenderamata', 'gift', 'gifts'],
      istilah: ['oleh-oleh', 'khas'], istilahBobot: 1.1, menu: { 'Kuliner & Oleh²': 20 }, kelompok: 'camilan',
      tag: ['Oleh-oleh', 'Toko Kue', 'Toko Roti'],
      paham: ['“oleh-oleh” → kelompok camilan & oleh-oleh: toko oleh-oleh, kue & roti', 'souvenirs → snacks & souvenirs group: gift, cake & bread shops'] },
    { kata: ['termurah', 'cheapest', 'palingmurah'],
      istilah: [], urut: 'harga', urutKuat: 40, murah: true,
      paham: ['“termurah” → diurutkan menurut harga per orang / menu utama terdata (kisaran tanpa per-orang: nilai tengahnya)', '“cheapest” → sorted by recorded per-person / main-item price (a range without a per-person price: its midpoint)'] },
    { kata: ['murah', 'hemat', 'terjangkau', 'ekonomis', 'miring', 'pelajar', 'backpacker', 'cheap', 'budget', 'affordable', 'inexpensive'],
      istilah: ['murah', 'terjangkau', 'hemat'], murah: true, urut: 'harga', urutKuat: 20,
      paham: ['“murah” → harga per orang / menu utama terdata termurah dulu, lalu warung/depot & pilihan hemat', '“cheap” → lowest recorded per-person / main-item prices first, then warung/depot & budget options'] },
    { kata: ['harga', 'tarif', 'biaya', 'ongkos', 'banderol', 'price', 'prices', 'pricelist'],
      istilah: [], urut: 'harga', urutKuat: 25,
      paham: ['“harga” → diurutkan menurut harga per orang / menu utama terdata (kisaran tanpa per-orang: nilai tengahnya)', '“price” → sorted by recorded per-person / main-item price (a range without a per-person price: its midpoint)'] },
    { kata: ['rating', 'tertinggi', 'bintang', 'ulasan', 'review', 'reviews'],
      istilah: [], urut: 'rating', urutKuat: 35,
      paham: ['“rating tertinggi” → diurutkan dari rating Google tertinggi yang terdata', 'highest rating → sorted by highest recorded Google rating'] },
    { kata: ['terbaik', 'terbagus', 'unggul', 'teratas', 'best', 'top', 'toprated', 'finest'],
      istilah: [], urut: 'rating', urutKuat: 30,
      paham: ['“terbaik” → diurutkan dari rating Google tertinggi yang terdata', '“best” → sorted by highest recorded Google rating'] },
    { kata: ['bagus', 'baik', 'oke', 'ok', 'mantap', 'enak', 'lezat', 'nikmat', 'sedap', 'nagih', 'rekomendasi', 'recommended', 'good', 'great', 'delicious', 'tasty', 'yummy'],
      istilah: [], urut: 'rating', urutKuat: 15, bagus: true,
      paham: ['“bagus/enak” → diurutkan dari rating Google tertinggi yang terdata', '“good/tasty” → sorted by highest recorded Google rating'] },
    { kata: ['ramai', 'hits', 'viral', 'terkenal', 'populer', 'favorit', 'laris', 'antre', 'antri', 'digemari', 'kekinian', 'popular', 'famous', 'trending', 'crowded', 'favorite', 'favourite'],
      istilah: [], urut: 'ramai', urutKuat: 35,
      paham: ['“paling ramai/terkenal” → diurutkan dari jumlah ulasan Google terbanyak yang terdata', 'most popular → sorted by highest recorded Google review count'] },
    { kata: ['view', 'views', 'pemandangan', 'panorama', 'lanskap', 'landscape', 'vista', 'scenery', 'viewpoint'],
      istilah: ['pemandangan', 'panorama', 'view'], istilahBobot: 0.6,
      menu: { 'Wisata': 20, 'Kuliner & Oleh²': 8, 'Penginapan': 8 }, saringan: 'view',
      tag: ['Pemandangan', 'Spot Foto'],
      paham: ['“view” → hanya yang terdata punya pemandangan/spot foto yang ditampilkan', 'view → only places recorded with a view/photo spot are shown'] },
    { kata: ['sawah'],
      istilah: ['sawah'], istilahBobot: 0.7, saringan: 'view', viewKata: 'sawah',
      menu: { 'Wisata': 6 }, tag: ['Pemandangan'],
      paham: ['“view sawah” → hanya yang menyebut sawah/pemandangan yang ditampilkan', 'rice-field view → only places mentioning sawah/views are shown'] },
    { kata: ['parkir', 'parking', 'parkiran'],
      istilah: ['parkir'], istilahBobot: 0.6, saringan: 'parkir',
      paham: ['“parkir” → hanya yang fasilitas parkirnya terdata yang ditampilkan', 'parking → only places with recorded parking are shown'] },
    { kata: ['musholla', 'mushola', 'musala', 'mushalla', 'langgar', 'surau'],
      istilah: ['mushola'], istilahBobot: 0.6, saringan: 'musholla',
      paham: ['“musholla” → hanya yang fasilitas mushollanya terdata yang ditampilkan', 'musholla → only places with a recorded prayer room are shown'] },
    { kata: ['ac'],
      istilah: [], saringan: 'ac',
      paham: ['“AC” → hanya yang fasilitas AC-nya terdata yang ditampilkan', 'AC → only places with recorded air conditioning are shown'] },
    { kata: ['sarapan', 'breakfast'],
      istilah: ['sarapan'], istilahBobot: 0.6, saringan: 'sarapan', menu: { 'Penginapan': 8, 'Kuliner & Oleh²': 8 }, kelompok: 'lengkap',
      paham: ['“sarapan” → hanya yang terdata menyediakan sarapan yang ditampilkan', 'breakfast → only places recorded as serving breakfast are shown'] },
    { kata: ['keluarga', 'anak', 'bocah', 'balita', 'kecil', 'toddler', 'family', 'kids', 'kid', 'children', 'child'],
      istilah: ['keluarga', 'anak'], keluarga: true, saringan: 'ramahAnak',
      menu: { 'Wisata': 12, 'Hiburan': 12, 'Penginapan': 12 },
      tag: ['Ramah Anak', 'Ramah anak', 'Playground Anak', 'Area Bermain Anak', 'Kolam Anak', 'Karaoke Keluarga'],
      paham: ['“keluarga/anak” → hanya yang ramah anak terdata yang ditampilkan', 'family/kids → only recorded child-friendly places are shown'] },
    { kata: ['rombongan', 'grup', 'group', 'komunitas', 'berkelompok'],
      istilah: ['rombongan'], tag: ['Untuk Rombongan'], saringan: 'rombongan',
      paham: ['“rombongan” → hanya yang terdata menerima rombongan yang ditampilkan', 'groups → only places recorded as accepting groups are shown'] },
    { kata: ['wifi', 'internet'],
      istilah: ['wi-fi'], istilahBobot: 0.6, tag: ['Wi-Fi'], saringan: 'wifi',
      paham: ['“wifi” → hanya yang fasilitas Wi-Fi-nya terdata yang ditampilkan', 'wifi → only places with recorded Wi-Fi are shown'] },
    { kata: ['nugas', 'wfc', 'laptop', 'kerja', 'bekerja', 'work', 'working'],
      istilah: ['wi-fi', 'kafe', 'kopi'], istilahBobot: 0.6, menu: { 'Kuliner & Oleh²': 26 },
      tag: ['Wi-Fi', 'Kafe'], kelompok: 'minuman', saringan: 'wifi',
      paham: ['“nugas/kerja/WFC” → hanya kafe yang Wi-Fi-nya terdata yang ditampilkan', 'working/WFC → only cafés with recorded Wi-Fi are shown'] },
    { kata: ['gratis', 'free', 'cumacuma'],
      istilah: ['gratis'], tag: ['Gratis'], saringan: 'gratis',
      menu: { 'Wisata': 16, 'Sejarah': 16 },
      paham: ['“gratis” → hanya yang bertanda Gratis / masuk gratis terdata yang ditampilkan (parkir/Wi-Fi gratis tidak dihitung)', 'free → only places recorded as free entry are shown (free parking/Wi-Fi does not count)'] },
    { kata: ['syariah', 'sharia', 'islami'],
      istilah: ['syariah'], menu: { 'Penginapan': 12 }, saringan: 'syariah',
      paham: ['“syariah” → hanya penginapan syariah yang terdata yang ditampilkan', 'sharia → only recorded sharia stays are shown'] },
    { kata: ['renang', 'berenang', 'kolam', 'pemandian', 'swim', 'swimming', 'pool'],
      istilah: ['kolam renang', 'pemandian'], menu: { 'Wisata': 8, 'Hiburan': 8 }, kolam: true,
      saringan: 'kolam',
      tag: ['Kolam Renang', 'Pemandian', 'Waterpark', 'Klub Renang'],
      paham: ['“kolam renang” → hanya yang terdata punya kolam renang/pemandian yang ditampilkan', 'swimming pool → only places recorded with a pool/spring bath are shown'] },
    { kata: ['camping', 'kemah', 'berkemah', 'camp', 'glamping'],
      istilah: ['camping', 'kemah'], menu: { 'Wisata': 12, 'Persewaan': 8 },
      tag: ['Camping', 'Camping Ground', 'Sewa Tenda', 'Alat Camping & Pendakian'],
      paham: ['“camping” → camping ground & sewa alat kemah', 'camping → campgrounds & gear rental'] },
    { kata: ['mendaki', 'pendakian', 'gunung', 'muncak', 'trekking', 'hiking', 'summit', 'puncak', 'mountain'],
      istilah: ['pendakian', 'gunung', 'puncak'], menu: { 'Wisata': 20 },
      tag: ['Pendakian', 'Gunung'],
      paham: ['“mendaki” → jalur pendakian & gunung', 'hiking → trails & mountains'] },
    { kata: ['sunrise', 'terbit', 'fajar'],
      istilah: ['sunrise', 'matahari terbit'], istilahBobot: 3, menu: { 'Wisata': 20, 'Kuliner & Oleh²': 8 }, saringan: 'view',
      tag: ['Pemandangan', 'Spot Foto'],
      paham: ['“sunrise” → hanya spot pandang pagi hari terdata yang ditampilkan; yang menyebut sunrise di deskripsinya paling atas', 'sunrise → only recorded morning viewpoints are shown; places mentioning sunrise in their description first'] },
    { kata: ['senja', 'sunset', 'sore', 'petang', 'tenggelam'],
      istilah: ['senja', 'sunset'], istilahBobot: 2, menu: { 'Wisata': 20, 'Kuliner & Oleh²': 8 }, saringan: 'view',
      tag: ['Pemandangan', 'Spot Foto'],
      paham: ['“senja/sunset” → hanya yang terdata punya pemandangan/spot foto yang ditampilkan', 'sunset → only places recorded with a view/photo spot are shown'] },
    { kata: ['malam', 'larut', 'begadang', 'night', 'late', 'latenight', 'midnight', 'nightlife'],
      istilah: ['malam', '24 jam'], tag: ['Buka 24 Jam', 'Hiburan Malam'], saringan: 'bukaMalam',
      paham: ['“buka malam” → hanya yang jam buka terdatanya sampai malam / 24 jam yang ditampilkan', 'open at night → only places whose recorded hours run late / 24 hours are shown'] },
    { kata: ['tahunbaru', 'natal', 'nataru', 'christmas', 'merayakan', 'rayakan', 'perayaan', 'celebrate', 'celebrating', 'celebration'],
      istilah: ['hiburan malam', 'karaoke', 'kafe', 'acara', 'perayaan', 'hotel'], istilahBobot: 0.8,
      menu: { 'Hiburan': 34, 'Acara': 30, 'Kuliner & Oleh²': 26, 'Penginapan': 16 },
      tag: ['Hiburan Malam', 'Karaoke Keluarga', 'Karaoke', 'Billiard', 'Musik Live', 'Kafe', 'Buka 24 Jam', 'Acara'],
      tahunBaru: true,
      catatan: ['Jadwal acara khusus Natal/tahun baru belum terdata di situs; yang tampil hiburan malam, kafe buka malam, acara, dan penginapan yang terdata — jam khusus liburan cek langsung ke tempatnya.',
                'No dated Christmas/New Year event schedule is recorded on this site yet; recorded nightlife, late-opening cafés, events, and places to stay are shown — check holiday hours directly with the place.'],
      paham: ['“tahun baru/natal” → hiburan malam, kafe buka malam, acara & penginapan didahulukan (jam tutup terdata paling malam di atas)',
              '“new year/christmas” → nightlife, late-opening cafés, events & places to stay first (latest recorded closing time on top)'] },
    { kata: ['buka', 'jam', 'jambuka', 'operasional', 'open', 'opening', 'hours'],
      istilah: [], saringan: 'jamBuka',
      paham: ['“jam buka” → hanya yang jam bukanya terdata yang ditampilkan, beserta jamnya', 'opening hours → only places with recorded hours are shown, with their hours'] },
    { kata: ['foto', 'berfoto', 'spotfoto', 'instagram', 'selfie', 'photo', 'photogenic', 'fotogenik'],
      istilah: ['spot foto', 'foto'], menu: { 'Wisata': 20, 'Kuliner & Oleh²': 8 }, saringan: 'view',
      tag: ['Spot Foto', 'Pemandangan'],
      paham: ['“foto” → hanya spot foto & pemandangan terdata yang ditampilkan', 'photo → only recorded photo spots & views are shown'] },
    { kata: ['sejuk', 'adem', 'dingin', 'segar', 'asri', 'rindang', 'cool', 'fresh'],
      istilah: ['sejuk', 'adem', 'segar', 'rindang', 'asri'], menu: { 'Wisata': 8 },
      tag: ['Kebun Teh', 'Sumber Air', 'Pemandian'],
      paham: ['“sejuk” → kebun teh & sumber air didahulukan', 'cool air → tea gardens & springs first'] },
    { kata: ['motor', 'trail', 'motorbike'],
      istilah: ['motor', 'trail'], menu: { 'Persewaan': 20 }, spesifik: true,
      tag: ['Sewa Motor', 'Sewa Motor & Trail'],
      paham: ['persewaan motor/trail didahulukan', 'motorbike/trail rentals first'] },
    { kata: ['mobil', 'car'],
      istilah: ['mobil', 'rent car'], menu: { 'Persewaan': 20 }, spesifik: true,
      tag: ['Sewa Mobil', 'Travel & Antar-Jemput'],
      paham: ['persewaan mobil didahulukan', 'car rentals first'] },
    { kata: ['kamera', 'camera'],
      istilah: ['kamera'], menu: { 'Persewaan': 20 }, spesifik: true,
      tag: ['Kamera'],
      paham: ['persewaan kamera didahulukan', 'camera rentals first'] },
    { kata: ['tenda', 'tent', 'carrier', 'sleepingbag'],
      istilah: ['tenda', 'alat camping', 'peralatan gunung'], menu: { 'Persewaan': 20, 'Wisata': 10 }, spesifik: true,
      tag: ['Sewa Tenda', 'Alat Camping & Pendakian', 'Peralatan Gunung', 'Camping Ground'],
      paham: ['sewa tenda/alat camping & camping ground didahulukan', 'tent/gear rentals & campgrounds first'] },
    { kata: ['sound', 'soundsystem', 'speaker'],
      istilah: [], menu: { 'Persewaan': 20 }, spesifik: true,
      catatan: ['Sewa sound system belum terdata di situs ini.', 'Sound-system rental is not recorded on this site yet.'],
      paham: ['sewa sound system', 'sound-system rental'] },
    { kata: ['grill', 'bbq', 'barbeque', 'barbecue'],
      istilah: ['grill', 'alat pesta'], menu: { 'Persewaan': 20 }, spesifik: true,
      tag: ['Alat Pesta & Grill'],
      paham: ['sewa alat grill/pesta didahulukan', 'grill/party gear rentals first'] },
    { kata: ['kendaraan', 'vehicle'],
      istilah: ['motor', 'mobil'], istilahBobot: 0.5, menu: { 'Persewaan': 14 },
      paham: ['persewaan kendaraan didahulukan', 'vehicle rentals first'] },
    { kata: ['bakso', 'sate', 'mie', 'padang', 'ayam', 'nasi', 'kebab', 'lalapan', 'geprek', 'rawon', 'soto', 'pecel', 'empok', 'tahucampur'],
      istilah: [], menu: { 'Kuliner & Oleh²': 14 }, spesifik: true, kelompok: 'lengkap',
      paham: ['menu utama seporsi lengkap di kategori Kuliner & Oleh²', 'full one-portion main dishes in the Kuliner & Oleh² category'] },
    { kata: ['roti', 'bread', 'donat', 'donuts', 'doughnut', 'onde', 'ondeonde', 'bakery', 'pia', 'pastel'],
      istilah: [], menu: { 'Kuliner & Oleh²': 14 }, spesifik: true, kelompok: 'camilan',
      paham: ['kelompok camilan & oleh-oleh di kategori Kuliner & Oleh²', 'snacks & souvenirs group in the Kuliner & Oleh² category'] },
    { kata: ['durian', 'teh', 'tea', 'es', 'ice'],
      istilah: [], menu: { 'Kuliner & Oleh²': 14 }, spesifik: true, kelompok: 'minuman',
      paham: ['kelompok minuman jadi di kategori Kuliner & Oleh²', 'ready-to-drink group in the Kuliner & Oleh² category'] },
    { kata: ['karaoke', 'nyanyi', 'bernyanyi', 'singing'],
      istilah: ['karaoke'], menu: { 'Hiburan': 20, 'Kuliner & Oleh²': 10 }, spesifik: true,
      tag: ['Karaoke Keluarga', 'Karaoke'],
      paham: ['karaoke yang terdata didahulukan', 'recorded karaoke places first'] },
    { kata: ['futsal', 'minisoccer'],
      istilah: ['futsal', 'mini soccer'], menu: { 'Hiburan': 20 }, spesifik: true,
      tag: ['Futsal', 'Mini Soccer'],
      paham: ['lapangan futsal/mini soccer yang terdata didahulukan', 'recorded futsal/mini-soccer fields first'] },
    { kata: ['sepakbola', 'soccer', 'football'],
      istilah: ['sepak bola'], menu: { 'Hiburan': 20 }, spesifik: true,
      tag: ['Sepak Bola', 'Stadion'],
      paham: ['lapangan sepak bola yang terdata didahulukan', 'recorded football fields first'] },
    { kata: ['billiard', 'biliar', 'badminton', 'bulutangkis', 'gym', 'fitness', 'yoga', 'senam', 'zumba', 'basket', 'voli', 'tenis'],
      istilah: [], menu: { 'Hiburan': 16 }, spesifik: true,
      paham: ['kategori Hiburan & Olahraga', 'Hiburan & Olahraga (fun & sport) category'] },
    { kata: ['mancing', 'memancing', 'pancing', 'pemancingan', 'fishing'],
      istilah: ['pemancingan', 'kolam pancing'], menu: { 'Hiburan': 16 },
      tag: ['Pemancingan', 'Kolam Pancing'],
      paham: ['“mancing” → kolam pemancingan', 'fishing → fishing ponds'] },
    { kata: ['pasar', 'market'],
      istilah: ['pasar'], tag: ['Pasar Tradisional'],
      paham: ['pasar tradisional didahulukan', 'traditional markets first'] },
    { kata: ['stasiun', 'kereta', 'sepur', 'station', 'train', 'railway'],
      istilah: ['stasiun'], tag: ['Dekat Stasiun'],
      paham: ['yang menyebut stasiun didahulukan', 'places mentioning the station first'] },
    { kata: ['romantis', 'pacaran', 'berdua', 'date', 'dating', 'pasangan', 'couple', 'romantic'],
      istilah: ['romantis'], menu: { 'Kuliner & Oleh²': 8, 'Wisata': 8 },
      tag: ['Kafe', 'Pemandangan'],
      paham: ['kafe & spot pandang didahulukan', 'cafés & viewpoints first'] },
    { kata: ['belajar', 'edukasi', 'education', 'pengetahuan'],
      istilah: ['edukasi'], menu: { 'Wisata': 10, 'Sejarah': 8 }, tag: ['Edukasi'],
      paham: ['yang ada edukasinya didahulukan', 'places with an educational side first'] },
    { kata: ['religi', 'ibadah', 'ziarah', 'makam', 'rohani'],
      istilah: ['religi', 'ziarah'], menu: { 'Sejarah': 10 },
      tag: ['Religi', 'Ziarah', 'Taman Makam'],
      paham: ['tempat religi & ziarah didahulukan', 'religious & pilgrimage places first'] },
    { kata: ['24jam'],
      istilah: ['24 jam'], tag: ['Buka 24 Jam'], saringan: 'buka24',
      paham: ['“24 jam” → hanya yang terdata buka 24 jam yang ditampilkan', '“24 jam” → only places recorded as open 24 hours are shown'] },
    { kata: ['belanja', 'berbelanja', 'shopping', 'toko', 'shop', 'shops', 'store', 'swalayan'],
      istilah: ['toko'], menu: { 'Kuliner & Oleh²': 10 },
      paham: ['toko & oleh-oleh didahulukan', 'shops & souvenirs first'] },
    /* ---- Maksud populer umum (pola pencarian wisata/kuliner di mana pun) ---- */
    { kata: ['healing', 'santai', 'bersantai', 'tenang', 'rileks', 'menenangkan', 'relax', 'relaxing', 'chill'],
      istilah: ['sejuk', 'adem', 'rindang', 'asri', 'kebun teh', 'sumber air', 'air terjun'], istilahBobot: 0.6,
      menu: { 'Wisata': 16, 'Kuliner & Oleh²': 6 }, saringan: 'healing',
      tag: ['Kebun Teh', 'Sumber Air', 'Pemandian', 'Taman', 'Pemandangan', 'Air Terjun', 'Gazebo'],
      paham: ['“healing/santai” → hanya wisata alam sejuk terdata (kebun teh, sumber air, taman, pemandangan) yang ditampilkan', 'healing/relaxing → only recorded cool nature spots (tea gardens, springs, parks, viewpoints) are shown'] },
    { kata: ['hiddengem', 'hidden', 'nyempil', 'tersembunyi'],
      istilah: [], urut: 'tersembunyi', urutKuat: 35,
      menu: { 'Wisata': 20, 'Kuliner & Oleh²': 20 },
      paham: ['“hidden gem” → rating Google tinggi tapi jumlah ulasan masih sedikit didahulukan', 'hidden gem → high Google rating with still-few reviews first'] },
    { kata: ['aesthetic', 'estetik', 'aestetik', 'instagramable', 'instagrammable', 'instagenic'],
      istilah: ['spot foto', 'foto'], menu: { 'Wisata': 20, 'Kuliner & Oleh²': 8 }, saringan: 'view',
      tag: ['Spot Foto', 'Pemandangan'],
      catatan: ['Belum ada label aesthetic/instagramable di data; yang ditampilkan hanya spot foto & pemandangan yang terdata.',
                'No aesthetic/instagrammable label in the data yet; only recorded photo spots & views are shown.'],
      paham: ['“aesthetic/instagramable” → spot foto & pemandangan terdata', 'aesthetic/instagrammable → recorded photo spots & views'] },
    { kata: ['piknik', 'picnic'],
      istilah: ['taman', 'gazebo', 'kebun teh', 'halaman rumput', 'pemandian'], istilahBobot: 0.6,
      menu: { 'Wisata': 24 }, saringan: 'piknik',
      tag: ['Taman', 'Gazebo', 'Kebun Teh', 'Pemandian', 'Camping Ground'],
      paham: ['“piknik” → hanya taman, gazebo, kebun teh & pemandian yang terdata yang ditampilkan', 'picnic → only recorded parks, gazebos, tea gardens & spring baths are shown'] },
    { kata: ['nongkrong', 'nongki', 'tongkrongan', 'hangout', 'hangouts'],
      istilah: ['nongkrong', 'kafe', 'kopi'], menu: { 'Kuliner & Oleh²': 18 },
      tag: ['Kafe', 'Kopi', 'Kedai Kopi'], kelompok: 'minuman',
      paham: ['“nongkrong” → kafe/kedai kopi didahulukan', 'hangout → cafés/coffee shops first'] },
    { kata: ['makanankhas'],
      istilah: ['bakso', 'rawon', 'soto', 'nasi empok', 'khas'], istilahBobot: 0.8,
      menu: { 'Kuliner & Oleh²': 20 }, kelompok: 'lengkap',
      paham: ['“makanan khas” → menu seporsi lengkap yang menyebut bakso/rawon/soto/nasi empok/khas di datanya', 'signature dishes → full meals mentioning bakso/rawon/soto/nasi empok/khas in their data'] },
    { kata: ['wajibcoba'],
      istilah: [], urut: 'rating', urutKuat: 30,
      paham: ['“wajib coba” → diurutkan dari rating Google tertinggi yang terdata', 'must try → sorted by highest recorded Google rating'] },
    { kata: ['legendaris', 'legendary'],
      istilah: ['legendaris', 'sejak'], istilahBobot: 1, urut: 'legendaris', urutKuat: 35,
      paham: ['“legendaris” → yang deskripsinya menyebut legendaris/sejak tahun lama didahulukan, lalu ulasan terbanyak', 'legendary → places whose description says legendary/since long ago first, then most reviews'] },
    { kata: ['barubuka', 'terbaru', 'newest'],
      istilah: [],
      catatan: ['Tanggal buka tempat belum terdata di situs, jadi urutan hasil ini bukan yang terbaru.',
                'Opening dates are not recorded on this site, so this order is not newest-first.'],
      paham: ['“baru buka/terbaru” → tanggal buka belum terdata', 'newly opened → opening dates not recorded yet'] },
    { kata: ['bukasekarang'],
      istilah: [], saringan: 'bukaSekarang',
      paham: ['“buka sekarang” → hanya yang menurut jam buka terdatanya sedang buka (waktu Asia/Jakarta) yang ditampilkan', 'open now → only places open according to their recorded hours (Asia/Jakarta time) are shown'] },
    { kata: ['bukahariini', 'today'],
      istilah: [], saringan: 'bukaHariIni',
      paham: ['“buka hari ini” → hanya yang jam terdatanya mencakup hari ini yang ditampilkan', 'open today → only places whose recorded hours cover today are shown'] },
    { kata: ['mingguini'],
      istilah: [],
      catatan: ['Jadwal bertanggal minggu ini belum terdata di situs; yang tampil kegiatan rutin/musiman yang terdata.',
                'No dated schedule for this week is recorded on this site; recorded routine/seasonal activities are shown.'],
      paham: ['“minggu ini” → jadwal bertanggal belum terdata', 'this week → no dated schedule recorded yet'] },
    { kata: ['dekatsini'],
      istilah: [],
      catatan: ['Pencarian ini tidak memakai lokasi kamu. Coba sebut tempat acuan, mis. “makanan dekat Stasiun Lawang” atau “kafe dekat Kebun Teh Wonosari”.',
                'This search does not use your location. Try naming a reference place, e.g. “food near Stasiun Lawang”.'],
      paham: ['“dekat sini” → lokasi pengguna tidak dipakai; sebut tempat acuan', 'near me → your location is not used; name a reference place'] },
    { kata: ['mewah', 'premium', 'luxury', 'luxurious', 'eksklusif', 'exclusive', 'berkelas'],
      istilah: ['resort', 'bintang', 'private'], istilahBobot: 0.8,
      menu: { 'Penginapan': 16 }, urut: 'mahal', urutKuat: 30,
      tag: ['Resort', 'Hotel Bintang 4'],
      paham: ['“mewah/premium” → harga terdata tertinggi didahulukan, resort/bintang ditandai', 'luxury/premium → highest recorded prices first, resorts/star hotels marked'] },
    { kata: ['sepi', 'quiet', 'uncrowded'],
      istilah: [], urut: 'sepi', urutKuat: 35,
      paham: ['“sepi” → jumlah ulasan Google paling sedikit didahulukan (belum tentu sepi di lokasi)', 'quiet → fewest Google reviews first (not a guarantee it is quiet on site)'] },
    { kata: ['outdoor', 'outdoors'],
      istilah: ['taman', 'lapangan', 'camping', 'pemandangan', 'kebun teh'], istilahBobot: 0.5,
      menu: { 'Wisata': 16, 'Hiburan': 16 },
      tag: ['Pendakian', 'Bukit', 'Pemandangan', 'Camping', 'Camping Ground', 'Pemandian', 'Kolam Renang',
            'Lapangan', 'Waterpark', 'Air Terjun', 'Sumber Air', 'Spot Foto', 'Gunung', 'Kebun Teh',
            'Tea Walk', 'Sepak Bola', 'Outbound', 'Paralayang', 'Taman', 'Gazebo'],
      paham: ['“outdoor” → tempat luar ruang yang terdata didahulukan', 'outdoor → recorded outdoor places first'] },
    { kata: ['lansia', 'elderly', 'senior', 'seniors'],
      istilah: [],
      catatan: ['Fasilitas ramah lansia belum terdata di situs; hasil di bawah dari kata pencarian lainnya.',
                'Elderly-friendly facilities are not recorded on this site; results below come from your other words.'],
      paham: ['“lansia” → fasilitas ramah lansia belum terdata', 'elderly → elderly-friendly facilities not recorded yet'] },
    { kata: ['difabel', 'disabilitas', 'aksesibel', 'accessible', 'wheelchair', 'kursiroda', 'disability', 'disabled'],
      istilah: [],
      catatan: ['Akses difabel/kursi roda belum terdata di situs; hasil di bawah dari kata pencarian lainnya.',
                'Wheelchair/disability access is not recorded on this site; results below come from your other words.'],
      paham: ['“difabel/aksesibel” → akses difabel belum terdata', 'accessible → disability access not recorded yet'] },
    { kata: ['parkirluas'],
      istilah: ['parkir luas'], istilahBobot: 1, saringan: 'parkirLuas',
      paham: ['“parkir luas” → hanya yang parkir luasnya terdata yang ditampilkan', 'spacious parking → only places with recorded spacious parking are shown'] },
    { kata: ['wifikencang'],
      istilah: ['wi-fi'], tag: ['Wi-Fi'], saringan: 'wifi',
      catatan: ['Kecepatan Wi-Fi belum terdata; yang ditampilkan hanya yang fasilitas Wi-Fi-nya terdata.',
                'Wi-Fi speed is not recorded; only places with recorded Wi-Fi are shown.'],
      paham: ['“wifi kencang” → hanya Wi-Fi terdata yang ditampilkan, kecepatannya belum terdata', 'fast wifi → only recorded Wi-Fi is shown, speed not recorded'] },
    { kata: ['livemusic', 'akustik', 'acoustic', 'musik', 'music'],
      istilah: ['musik live'], saringan: 'liveMusic',
      tag: ['Musik Live'],
      paham: ['“live music” → hanya yang fasilitas musik live-nya terdata yang ditampilkan', 'live music → only places with recorded live music are shown'] },
    { kata: ['bangunantua'],
      istilah: ['kolonial', 'bangunan kolonial'], menu: { 'Sejarah': 30, 'Wisata': 10 },
      tag: ['Era Kolonial', 'Kawasan Bersejarah'],
      paham: ['“bangunan tua” → bangunan/kawasan kolonial yang terdata didahulukan', 'old buildings → recorded colonial buildings/areas first'] },
    { kata: ['tiketmasuk', 'tiket', 'ticket', 'tickets', 'admission'],
      istilah: [], urut: 'harga', urutKuat: 30,
      menu: { 'Wisata': 20, 'Sejarah': 20 },
      paham: ['“tiket masuk” → wisata & sejarah diurutkan menurut harga tiket terdata', 'entrance ticket → sights & history sorted by recorded ticket price'] },
    { kata: ['acara', 'event', 'events', 'festival', 'agenda', 'kegiatan'],
      istilah: ['acara'], menu: { 'Acara': 48 },
      paham: ['kategori Acara', 'Acara (events) category'] }
  ];

  /* Tag luar ruang yang diturunkan urutannya saat pengunjung menyebut hujan. */
  var LUAR_RUANG = {};
  ['Pendakian', 'Bukit', 'Pemandangan', 'Camping', 'Camping Ground', 'Pemandian',
   'Kolam Renang', 'Lapangan', 'Waterpark', 'Air Terjun', 'Sumber Air', 'Spot Foto',
   'Gunung', 'Kebun Teh', 'Tea Walk', 'Sepak Bola', 'Outbound', 'Paralayang', 'Taman', 'Lapangan']
    .forEach(function (t) { LUAR_RUANG[t.toLowerCase()] = 1; });

  /* Tag penanda pilihan hemat (untuk kata "murah" — hanya urutan, bukan klaim harga). */
  var HEMAT = {};
  ['Warung', 'Depot', 'Hotel Budget', 'Losmen', 'Indekos', 'Gratis']
    .forEach(function (t) { HEMAT[t.toLowerCase()] = 1; });

  function bahasaInggris() {
    try { return localStorage.getItem('visit-lawang-lang') === 'en'; } catch (e) { return false; }
  }

  /* Normalisasi untuk pencocokan: huruf kecil, tanda baca jadi spasi,
     tanda hubung dibuang ("oleh-oleh" = "oleholeh", "wi-fi" = "wifi"). */
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/-/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }

  /* Batang kata sederhana: "berenang" -> "renang", "makanan" -> "makan",
     "bermain" -> "main", "memancing" -> "mancing". Hanya untuk mencocokkan,
     kata aslinya tetap ikut dicari. */
  function batang(w) {
    var s = w;
    if (s.length > 5 && /nya$/.test(s)) s = s.slice(0, -3);
    var awalan = ['meng', 'meny', 'ber', 'ter', 'per', 'peng', 'pen', 'pem', 'me', 'pe', 'di', 'se', 'ke'];
    for (var i = 0; i < awalan.length; i++) {
      if (s.indexOf(awalan[i]) === 0 && s.length - awalan[i].length >= 4 && 'aiueo'.indexOf(s[awalan[i].length]) === -1) { s = s.slice(awalan[i].length); break; }
    }
    if (s.length > 5 && /(kan|an)$/.test(s)) s = s.replace(/(kan|an)$/, '');
    return s;
  }

  function aturanUntuk(kata) {
    for (var i = 0; i < ATURAN.length; i++) {
      if (ATURAN[i].kata.indexOf(kata) !== -1) return ATURAN[i];
    }
    return null;
  }

  /* Pecah pertanyaan jadi: istilah pencarian berbobot, poin menu, tag
     didahulukan, kata yang dikecualikan ("tanpa X"), dan catatan pemahaman. */
  /* Frasa dua kata yang maknanya satu (ID + EN): digabung sebelum dipecah.
     Dipakai pahami() dan cariAcuan(), supaya "lodging close to the
     station" dan "penginapan dekat stasiun" sama-sama dikenali acuannya. */
  function frasaSinonim(q) {
    return norm(q).replace(/\b(liburan|perayaan|malam) (akhir )?tahun baru\b/g, 'tahunbaru')
                 .replace(/\bliburan akhir tahun\b/g, 'tahunbaru')
                 .replace(/\bakhir tahun\b/g, 'tahunbaru')
                 .replace(/\btahun baru\b/g, 'tahunbaru')
                 .replace(/\bnew years?( eve| day)?\b/g, 'tahunbaru')
                 .replace(/\bchristmas( eve| day)?\b/g, 'natal')
                 .replace(/\blawang station\b/g, 'stasiun lawang')
                 .replace(/\bstation lawang\b/g, 'stasiun lawang')
                 .replace(/\bstasiun kereta( api)?\b/g, 'stasiun')
                 .replace(/\bhidden gems?\b/g, 'hiddengem')
                 .replace(/\bpermata tersembunyi\b/g, 'hiddengem')
                 .replace(/\bspot foto\b/g, 'spotfoto')
                 .replace(/\bwork(ing)? from cafe\b/g, 'wfc')
                 .replace(/\bkerja (di|dari) kafe\b/g, 'wfc')
                 .replace(/\b(family|kid|child) friendly\b/g, 'keluarga')
                 .replace(/\bramah anak\b/g, 'anak')
                 .replace(/\bdate night\b/g, 'romantis')
                 .replace(/\bcamping ground\b/g, 'camping')
                 .replace(/\bmini soccer\b/g, 'minisoccer')
                 .replace(/\bsepak bola\b/g, 'sepakbola')
                 .replace(/\btahu campur\b/g, 'tahucampur')
                 .replace(/\b(nasi )?pecel( lele)?\b/g, 'pecel')
                 .replace(/\b(makanan|menu) khas\b/g, 'makanankhas')
                 .replace(/\boleh oleh khas\b/g, 'oleholehkhas')
                 .replace(/\bsouvenir khas\b/g, 'oleholehkhas')
                 .replace(/\bsouvenir shop\b/g, 'oleholeh')
                 .replace(/\bgift shop\b/g, 'oleholeh')
                 .replace(/\b(tidak|nggak|gak|ga) (terlalu )?ramai\b/g, 'sepi')
                 .replace(/\b(not|less) crowded\b/g, 'sepi')
                 .replace(/\bwajib (coba|dicoba|mampir|dikunjungi)\b/g, 'wajibcoba')
                 .replace(/\bmust (try|visit|see)\b/g, 'wajibcoba')
                 .replace(/\bbaru (buka|dibuka)\b/g, 'barubuka')
                 .replace(/\b(newly|just) opened\b/g, 'barubuka')
                 .replace(/\bpaling baru\b/g, 'barubuka')
                 .replace(/\bbuka sekarang\b/g, 'bukasekarang')
                 .replace(/\bmasih buka\b/g, 'bukasekarang')
                 .replace(/\bopen now\b/g, 'bukasekarang')
                 .replace(/\bbuka hari ini\b/g, 'bukahariini')
                 .replace(/\bopen today\b/g, 'bukahariini')
                 .replace(/\bhari ini\b/g, 'bukahariini')
                 .replace(/\bminggu ini\b/g, 'mingguini')
                 .replace(/\bthis week\b/g, 'mingguini')
                 .replace(/\b(dekat|terdekat dari|sekitar) (sini|saya|aku)\b/g, 'dekatsini')
                 .replace(/\b(near|around) me\b/g, 'dekatsini')
                 .replace(/\bparkir(an)? luas\b/g, 'parkirluas')
                 .replace(/\b(spacious|ample|big|large) parking\b/g, 'parkirluas')
                 .replace(/\bwifi (kencang|cepat|ngebut)\b/g, 'wifikencang')
                 .replace(/\bfast wifi\b/g, 'wifikencang')
                 .replace(/\b(live music|musik live|live musik|musik langsung)\b/g, 'livemusic')
                 .replace(/\bsound system\b/g, 'soundsystem')
                 .replace(/\b(bangunan|gedung|rumah) (tua|kuno)\b/g, 'bangunantua')
                 .replace(/\b(old|historic|heritage) building\b/g, 'bangunantua')
                 .replace(/\bharga tiket\b/g, 'tiketmasuk')
                 .replace(/\btiket (masuk|wisata)\b/g, 'tiketmasuk')
                 .replace(/\b(entrance|entry|admission) (ticket|fee)\b/g, 'tiketmasuk')
                 .replace(/\bjam (buka|operasional)\b/g, 'jambuka')
                 .replace(/\bopening hours\b/g, 'jambuka')
                 .replace(/\b(di )?luar ruang(an)?\b/g, 'outdoor')
                 .replace(/\bopen air\b/g, 'outdoor')
                 .replace(/\b(di )?dalam ruangan\b/g, 'indoor')
                 .replace(/\bmusim hujan\b/g, 'hujan')
                 .replace(/\brainy day\b/g, 'hujan')
                 .replace(/\bsejak dulu\b/g, 'legendaris')
                 .replace(/\borang tua\b/g, 'lansia')
                 .replace(/\bkursi roda\b/g, 'kursiroda')
                 .replace(/\balat pesta\b/g, 'grill')
                 .replace(/\bsleeping bag\b/g, 'sleepingbag')
                 .replace(/\bbudget friendly\b/g, 'murah')
                 .replace(/\bclose to\b/g, 'dekat')
                 .replace(/\bnext to\b/g, 'dekat')
                 .replace(/\btop rated\b/g, 'terbaik')
                 .replace(/\bhighest rated\b/g, 'rating')
                 .replace(/\bmain course\b/g, 'makanan')
                 .replace(/\blow cost\b/g, 'murah')
                 .replace(/\bmost (affordable|cheap|budget)\b/g, 'termurah')
                 .replace(/\bmost (popular|famous)\b/g, 'hits')
                 .replace(/\bopen late\b/g, 'malam')
                 .replace(/\ball night\b/g, 'malam')
                 .replace(/\b24 hours?\b/g, '24jam')
                 .replace(/\btrain station\b/g, 'stasiun')
                 .replace(/\bstation\b/g, 'stasiun')
                 .replace(/\bpaling (murah|hemat|terjangkau|ekonomis)\b/g, 'termurah')
                 .replace(/\bpaling (bagus|baik|enak|lezat)\b/g, 'terbaik')
                 .replace(/\bpaling (ramai|hits|viral|terkenal|populer|favorit)\b/g, 'hits')
                 .replace(/\bpaling dekat\b/g, 'terdekat')
                 .replace(/\btidak jauh\b/g, 'dekat')
                 .replace(/\bmakanan ringan\b/g, 'camilan')
                 .replace(/\bpencuci mulut\b/g, 'camilan')
                 .replace(/\bkue (kering|basah)\b/g, 'kue')
                 .replace(/\bkopi kemasan\b/g, 'kopibubuk')
                 .replace(/\bkedai kopi\b/g, 'kopi')
                 .replace(/\bcoffee shop\b/g, 'kopi')
                 .replace(/\bminuman dingin\b/g, 'minuman')
                 .replace(/\bmakan pagi\b/g, 'sarapan')
                 .replace(/\btempat ibadah\b/g, 'musholla')
                 .replace(/\bpendingin ruangan\b/g, 'ac')
                 .replace(/\bcuma cuma\b/g, 'cumacuma')
                 .replace(/\btanpa bayar\b/g, 'gratis')
                 .replace(/\bramah kantong\b/g, 'murah')
                 .replace(/\bharga bersahabat\b/g, 'murah')
                 .replace(/\bdaftar harga\b/g, 'harga')
                 .replace(/\btempo dulu\b/g, 'sejarah')
                 .replace(/\bcagar budaya\b/g, 'sejarah')
                 .replace(/\bcendera mata\b/g, 'cenderamata')
                 .replace(/\bkereta api\b/g, 'kereta')
                 .replace(/\bsepeda motor\b/g, 'motor')
                 .replace(/\btengah malam\b/g, 'malam')
                 .replace(/\bdini hari\b/g, 'malam')
                 .replace(/\bnaik gunung\b/g, 'mendaki')
                 .replace(/\boleh oleh\b/g, 'oleholeh')
                 .replace(/\bkopi bubuk\b/g, 'kopibubuk')
                 .replace(/\bbubuk kopi\b/g, 'kopibubuk')
                 .replace(/\bbiji kopi\b/g, 'kopibubuk')
                 .replace(/\bkopi biji\b/g, 'kopibubuk')
                 .replace(/\bkopi mentah\b/g, 'kopibubuk')
                 .replace(/\bbahan mentah\b/g, 'kopibubuk')
                 .replace(/\bmakanan lengkap\b/g, 'makanan')
                 .replace(/\bminuman jadi\b/g, 'minuman')
                 .replace(/\bsiap minum\b/g, 'minuman')
                 .replace(/\bonde onde\b/g, 'ondeonde')
                 .replace(/\bjalan jalan\b/g, 'jalanjalan')
                 .replace(/\bbuah tangan\b/g, 'oleholeh')
                 .replace(/\bkantong pelajar\b/g, 'murah')
                 .replace(/\bmatahari terbit\b/g, 'sunrise')
                 .replace(/\bmatahari tenggelam\b/g, 'senja')
                 .replace(/\bkolam (pancing|pemancingan)\b/g, 'pemancingan')
                 .replace(/\bprayer room\b/g, 'musholla')
                 .replace(/\bair (conditioning|conditioner)\b/g, 'ac')
                 .replace(/\baircon\b/g, 'ac')
                 .replace(/\b(wifi gratis|gratis wifi|free wifi)\b/g, 'wifi')
                 .replace(/\b(parkir gratis|gratis parkir|free parking)\b/g, 'parkir')
                 .replace(/\bswimming pool\b/g, 'kolam renang')
                 .replace(/\bguest house\b/g, 'guesthouse')
                 .replace(/\brumah makan\b/g, 'rumahmakan')
                 .replace(/\b24 jam\b/g, '24jam');
  }

  /* Aturan maksud kategori/aktivitas spesifik, dikenali dari kata pemicu
     pertamanya di ATURAN. Bila pertanyaan sudah menyebut salah satunya,
     kata natal/tahun baru tidak lagi menyisipkan kelompok perayaan
     (hiburan malam/kafe/acara/penginapan) di depan kategori yang
     diminta — ia hanya menambah catatan jujur jadwal liburan. Kata
     penjelas murni (termurah, rating, gratis, wifi, kolam renang, buka
     malam, dll) tidak termasuk: "termurah natal" tetap maksud
     merayakan yang diurutkan harganya. */
  var KEPALA_KATEGORI = {};
  ('ngopi kopibubuk hujan cerah penginapan kuliner makanan camilan minuman wisata ' +
   'sejarah hiburan sewa ps oleholeh sarapan nugas camping mendaki sunrise senja foto ' +
   'sejuk motor mobil kamera tenda sound grill kendaraan bakso roti durian karaoke ' +
   'futsal sepakbola billiard mancing pasar romantis belajar religi belanja healing ' +
   'hiddengem aesthetic piknik nongkrong makanankhas mewah outdoor bangunantua ' +
   'tiketmasuk acara').split(' ').forEach(function (w) { KEPALA_KATEGORI[w] = 1; });
  /* Kata liburan umum (bukan nama kategori Wisata): "liburan keluarga"
     maksudnya liburan bersama keluarga lintas menu, sedangkan "wisata
     keluarga" memang meminta kategori Wisata saja. */
  var LIBURAN_UMUM = {};
  ('liburan libur jalanjalan rekreasi tamasya pelesir trip travel journey getaway ' +
   'vacation holiday').split(' ').forEach(function (w) { LIBURAN_UMUM[w] = 1; });

  function pahami(q) {
    var en = bahasaInggris();
    var frasa = frasaSinonim(q);
    var mentah = frasa ? frasa.split(' ') : [];
    var istilah = {};      /* istilah -> bobot terbesar */
    var menuPoin = {};     /* nama menu -> poin */
    var tagUnggul = {};    /* tag huruf kecil -> poin */
    var kecuali = [];      /* kata setelah "tanpa/bukan/jangan" */
    var paham = [];
    var kataIsi = [];      /* kata bermakna dari pengunjung (untuk cek tak ketemu) */
    var hujan = false, murah = false, adaSpesifik = false, tahunBaru = false;
    var urut = null, urutKuat = -1;   /* maksud urutan: 'harga'|'rating'|'ramai' */
    var saringan = [];                /* maksud saringan: view/wifi/parkir/... */
    var adaKolam = false, adaBagus = false, viewKata = null, kataSpesifik = [], istilahSpesifik = [];
    var kelompokSet = {}, kulinerUmum = false; /* kelompok kuliner yang disebut: lengkap/camilan/minuman/bahan */
    var catatan = []; /* catatan jujur singkat (maksud yang datanya belum ada) */
    var patokanBerikut = false; /* kata setelah "dekat/sekitar/near" = patokan lokasi */
    var aturanDipakai = [];

    function tambahIstilah(t, bobot) {
      var k = norm(t);
      if (k && (!istilah[k] || istilah[k] < bobot)) istilah[k] = bobot;
    }
    function tambahPaham(p) {
      var teks = en ? p[1] : p[0];
      if (paham.indexOf(teks) === -1 && paham.length < 6) paham.push(teks);
    }

    /* Pindai dulu maksud keseluruhannya, karena urutan kata bebas:
       "natal untuk penginapan" sama artinya dengan "penginapan untuk
       natal". Kata yang dikecualikan ("tanpa ..."), kata pengisi, dan
       kata patokan sesudah "dekat/near" tidak dihitung sebagai maksud
       kategori yang diminta. */
    var adaKataTahunBaru = false, adaKategoriSpesifik = false;
    var adaKeluarga = false, adaLiburanUmum = false;
    (function () {
      var kecualiBerikut = 0, patokan = false;
      mentah.forEach(function (w) {
        if (kecualiBerikut > 0) { kecualiBerikut--; return; }
        if (w === 'tanpa' || w === 'bukan' || w === 'jangan' || w === 'without' || w === 'no') {
          kecualiBerikut = 1; return;
        }
        if (w === 'dekat' || w === 'deket' || w === 'dekatnya' || w === 'sekitar' || w === 'sekitaran' || w === 'terdekat' || w === 'sebelah' || w === 'samping' || w === 'berdekatan' || w === 'near' || w === 'nearby' || w === 'close') { patokan = true; return; }
        if (w === 'paling' || BUANG[w]) { patokan = false; return; }
        var b = batang(w);
        var aturan = aturanUntuk(w) || (b !== w ? aturanUntuk(b) : null);
        if (!patokan && aturan) {
          if (aturan.tahunBaru) adaKataTahunBaru = true;
          else if (LIBURAN_UMUM[w] || LIBURAN_UMUM[b]) adaLiburanUmum = true;
          else if (aturan.keluarga) adaKeluarga = true;
          else if (KEPALA_KATEGORI[aturan.kata[0]]) adaKategoriSpesifik = true;
        }
        patokan = false;
      });
    })();
    /* "Liburan/natal + keluarga/anak" tanpa kategori spesifik lain:
       ramah anak lintas menu (Wisata, Hiburan anak, Penginapan ramah
       anak), bukan Wisata saja gara-gara kata "liburan" dan bukan
       Hiburan saja gara-gara kata "natal". */
    var keluargaLintas = adaKeluarga && (adaLiburanUmum || adaKataTahunBaru) && !adaKategoriSpesifik;
    /* Kategori spesifik sudah disebut (atau maksudnya keluarga lintas
       menu): natal/tahun baru cukup jadi catatan jujur jadwal liburan,
       tanpa poin menu/istilah/tag perayaan dan tanpa bonus jam tutup. */
    var tahunBaruCatatanSaja = adaKataTahunBaru && (adaKategoriSpesifik || keluargaLintas);

    for (var i = 0; i < mentah.length; i++) {
      var w = mentah[i];
      if (w === 'tanpa' || w === 'bukan' || w === 'jangan' || w === 'without' || w === 'no') {
        /* Kata yang dikecualikan dinormalkan ke istilah data situs, supaya
           "without pool" sama artinya dengan "tanpa kolam renang". */
        var petaKecuali = { pool: 'kolam renang', swimming: 'kolam renang', parking: 'parkir',
          breakfast: 'sarapan', prayer: 'mushol', livemusic: 'musik live', music: 'musik live' };
        if ((mentah[i + 1] === 'kolam' && mentah[i + 2] === 'renang') ||
            (mentah[i + 1] === 'swimming' && mentah[i + 2] === 'pool')) {
          kecuali.push('kolam renang'); i += 2;
        } else if (mentah[i + 1]) {
          kecuali.push(petaKecuali[mentah[i + 1]] || mentah[i + 1]); i++;
        }
        continue;
      }
      if (w === 'dekat' || w === 'deket' || w === 'dekatnya' || w === 'sekitar' || w === 'sekitaran' || w === 'terdekat' || w === 'sebelah' || w === 'samping' || w === 'berdekatan' || w === 'near' || w === 'nearby' || w === 'close') { patokanBerikut = true; continue; }
      if (w === 'paling') continue; /* penegas superlatif: maksudnya ada di kata sesudahnya */
      if (BUANG[w]) { patokanBerikut = false; continue; }
      var bobot = patokanBerikut ? 2.2 : 1;
      var adaPatokan = patokanBerikut;
      if (patokanBerikut) {
        tambahPaham(['“dekat ' + w + '” → yang menyebut ' + w + ' didahulukan',
                     '“near ' + w + '” → places mentioning ' + w + ' first']);
      }
      patokanBerikut = false;
      kataIsi.push(w);
      var b = batang(w);
      var aturan = aturanUntuk(w) || (b !== w ? aturanUntuk(b) : null);
      /* Kata liburan umum pada maksud keluarga lintas menu dan kata
         natal/tahun baru yang hanya jadi catatan tidak ikut dicari
         sebagai istilah, supaya tidak menarik kelompok lain masuk. */
      var liburanUmumKata = keluargaLintas && (LIBURAN_UMUM[w] || LIBURAN_UMUM[b]);
      var tahunBaruSajaKata = !!(aturan && aturan.tahunBaru && tahunBaruCatatanSaja);
      if (!liburanUmumKata && !tahunBaruSajaKata) {
        tambahIstilah(w, bobot);
        if (b !== w) tambahIstilah(b, bobot * 0.8);
      }
      if (aturan && aturanDipakai.indexOf(aturan) !== -1) aturan = null;
      if (aturan) {
        aturanDipakai.push(aturan);
        if (liburanUmumKata) continue; /* poin kategori Wisata tidak dipakai; urutan kelompok diatur di bawah */
        if (tahunBaruSajaKata) {
          if (!adaPatokan) tambahPaham(keluargaLintas ? [
            '“natal/tahun baru” → jadwal liburan belum terdata; hasil ramah anak lintas menu, tanpa kelompok perayaan tambahan',
            '“christmas/new year” → holiday schedule not recorded yet; child-friendly results across categories, with no extra celebration groups'] : [
            '“natal/tahun baru” → jadwal liburan belum terdata; hasil mengikuti kategori yang disebut, tanpa kelompok perayaan tambahan',
            '“christmas/new year” → holiday schedule not recorded yet; results follow the category you named, with no extra celebration groups']);
          var teksCatatanSaja = en
            ? 'No dated Christmas/New Year event schedule is recorded on this site yet; ' +
              (keluargaLintas ? 'child-friendly places across categories are shown' : 'results follow the category you named') +
              ' — check holiday hours directly with the place.'
            : 'Jadwal acara khusus Natal/tahun baru belum terdata di situs; ' +
              (keluargaLintas ? 'yang tampil tempat ramah anak lintas menu' : 'yang tampil mengikuti kategori yang kamu sebut') +
              ' — jam khusus liburan cek langsung ke tempatnya.';
          if (catatan.indexOf(teksCatatanSaja) === -1) catatan.push(teksCatatanSaja);
          continue;
        }
        var ib = (aturan.istilahBobot || 0.55) * bobot;
        (aturan.istilah || []).forEach(function (t) { tambahIstilah(t, ib); });
        if (aturan.menu) {
          for (var m in aturan.menu) {
            menuPoin[m] = (menuPoin[m] || 0) + aturan.menu[m];
          }
        }
        (aturan.tag || []).forEach(function (t) { tagUnggul[t.toLowerCase()] = 14; });
        if (aturan.spesifik) {
          adaSpesifik = true; kataSpesifik.push(w);
          (aturan.istilah || []).forEach(function (t) {
            if (istilahSpesifik.indexOf(t) === -1) istilahSpesifik.push(t);
          });
        }
        if (aturan.kelompok) kelompokSet[aturan.kelompok] = 1;
        if (aturan.kulinerUmum) kulinerUmum = true;
        if (aturan.hujan) hujan = true;
        if (aturan.tahunBaru) tahunBaru = true;
        if (aturan.murah) murah = true;
        if (aturan.kolam) adaKolam = true;
        if (aturan.bagus) adaBagus = true;
        if (aturan.viewKata) viewKata = aturan.viewKata;
        if (aturan.saringan && saringan.indexOf(aturan.saringan) === -1) saringan.push(aturan.saringan);
        /* Maksud urutan terkuat yang menang ("termurah" > "rating" >
           "terbaik" > "harga" > "murah" > "bagus"); seri: yang disebut dulu. */
        if (aturan.urut && (aturan.urutKuat || 0) > urutKuat) {
          urut = aturan.urut; urutKuat = aturan.urutKuat || 0;
        }
        if (aturan.paham && !adaPatokan) tambahPaham(aturan.paham);
        if (aturan.catatan) {
          var teksCatatan = en ? aturan.catatan[1] : aturan.catatan[0];
          if (catatan.indexOf(teksCatatan) === -1) catatan.push(teksCatatan);
        }
      }
    }
    if (keluargaLintas) {
      /* Urutan kelompoknya Wisata, Hiburan anak, lalu Penginapan ramah
         anak; poinnya hanya penentu urutan itu (ketiga menu tetap ikut
         saringan ramah anak di cariInti lewat tanda keluargaLintas). */
      menuPoin['Wisata'] = Math.max(menuPoin['Wisata'] || 0, 14);
      menuPoin['Hiburan'] = 13;
      menuPoin['Penginapan'] = 12;
      var pahamLintas = en
        ? '“holiday/christmas + family” → child-friendly places across categories: Wisata, kids’ Hiburan & child-friendly Penginapan'
        : '“liburan/natal + keluarga” → ramah anak lintas menu: Wisata, Hiburan anak & Penginapan ramah anak';
      if (paham.indexOf(pahamLintas) === -1) {
        paham.unshift(pahamLintas);
        if (paham.length > 6) paham.pop();
      }
    }
    /* "kafe view bagus": "bagus" menempel ke view, bukan minta urutan rating. */
    if (adaBagus && saringan.indexOf('view') !== -1) {
      if (urut === 'rating' && urutKuat <= 15) { urut = null; urutKuat = -1; }
      paham = paham.filter(function (t) { return !/bagus\/enak|good\/tasty/i.test(t); });
    }
    /* "kolam renang" adalah saringan keras di semua kategori (penginapan,
       wisata, hiburan, kafe, ...): hanya yang terdata punya kolam yang
       tampil. Lihat aturan renang di ATURAN. */
    /* "buka malam"/"24 jam": catatan jam-buka umum tidak perlu dobel. */
    if (saringan.indexOf('bukaMalam') !== -1 || saringan.indexOf('buka24') !== -1) {
      saringan = saringan.filter(function (s) { return s !== 'jamBuka'; });
      paham = paham.filter(function (t) { return !/jam buka” →|opening hours →/i.test(t); });
    }
    /* Kelompok kuliner yang diminta: satu kelompok disebut -> kelompok itu
       saja yang diurutkan/ditampilkan sebagai kelompok utama. Dua kelompok
       atau lebih disebut ("makanan dan minuman", "kafe ada makanan"), atau
       kata umum "kuliner" -> tampil berkelompok dengan label, tidak
       dicampur jadi satu urutan. "Kopi bubuk" sudah digabung jadi satu
       kata di atas, jadi tidak ikut terhitung minuman jadi. */
    var kelompokDisebut = Object.keys(kelompokSet);
    var kelompokKuliner = null;
    if (kelompokDisebut.length === 1 && !kulinerUmum) kelompokKuliner = kelompokDisebut[0];
    else if (kelompokDisebut.length > 1) kulinerUmum = true;
    return {
      frasa: norm(q), istilah: istilah, menuPoin: menuPoin, tagUnggul: tagUnggul,
      kecuali: kecuali, paham: paham, kataIsi: kataIsi, hujan: hujan, murah: murah, tahunBaru: tahunBaru,
      keluargaLintas: keluargaLintas,
      adaSpesifik: adaSpesifik, urut: urut, saringan: saringan, viewKata: viewKata, kataSpesifik: kataSpesifik,
      istilahSpesifik: istilahSpesifik,
      kelompokKuliner: kelompokKuliner, kulinerUmum: kulinerUmum, catatan: catatan
    };
  }

  var ISTILAH_UTUH = { station: 1, es: 1, ps: 1, kos: 1, air: 1, teh: 1, mie: 1 };
  function istilahCocok(teks, t) {
    if (!ISTILAH_UTUH[t] && t.length > 2) return teks.indexOf(t) !== -1;
    var dari = 0, idx;
    while ((idx = teks.indexOf(t, dari)) !== -1) {
      var sebelum = idx === 0 ? ' ' : teks[idx - 1];
      var sesudah = idx + t.length >= teks.length ? ' ' : teks[idx + t.length];
      if (sebelum === ' ' && sesudah === ' ') return true;
      dari = idx + 1;
    }
    return false;
  }

  /* Skor satu entri: [nama, lokasi, deskripsi, tag "a|b", foto, lat, lng,
     rating, jumlah ulasan, harga terendah terdata, teks harga, jam buka,
     fasilitas "a|b"]. Fasilitas ikut dicari seperti tag. */
  function skorEntri(it, menu, p) {
    var nama = norm(it[0]), lokasi = norm(it[1]), desc = norm(it[2]);
    var tagList = String(it[3] || '').split('|').concat(String(it[12] || '').split('|'))
      .map(function (t) { return t.trim().toLowerCase(); }).filter(Boolean);
    var tagTeks = norm(tagList.join(' '));
    var i;
    for (i = 0; i < p.kecuali.length; i++) {
      if (nama.indexOf(p.kecuali[i]) !== -1 || tagTeks.indexOf(p.kecuali[i]) !== -1) return null;
      /* "tanpa kolam renang": fasilitas kolam apa pun (Kolam, Kolam outdoor,
         Waterpark, ...) ikut dikecualikan, bukan hanya yang bertuliskan
         persis "kolam renang". */
      if (p.kecuali[i] === 'kolam renang' &&
          /kolam renang|kolam outdoor|kolam anak|waterpark|beach pool|pemandian|(^| )kolam( |$)/.test(tagTeks)) return null;
    }
    var skorIstilah = 0;
    for (var t in p.istilah) {
      var bobot = p.istilah[t];
      if (istilahCocok(nama, t)) skorIstilah += 34 * bobot;
      else if (istilahCocok(tagTeks, t)) skorIstilah += 22 * bobot;
      else if (istilahCocok(lokasi, t)) skorIstilah += 12 * bobot;
      else if (istilahCocok(desc, t)) skorIstilah += 7 * bobot;
    }
    var skorTag = 0;
    tagList.forEach(function (t) {
      if (p.tagUnggul[t]) skorTag += p.tagUnggul[t];
      if (p.murah && HEMAT[t]) skorTag += 12;
    });
    if (skorTag > 36) skorTag = 36;
    if (skorTag < -40) skorTag = -40;
    var skor = skorIstilah + skorTag + (p.menuPoin[menu] || 0);
    if (p.hujan) {
      /* Hujan: indoor lintas menu di atas, luar ruang di bawah — cukup
         kuat untuk mengalahkan poin kategori "wisata" sekalipun, supaya
         "wisata anak saat hujan" tidak lagi dipimpin tempat outdoor.
         Bukti indoor hanya dari tag terdata / kata indoor di datanya;
         playground di fasilitas wisata outdoor (mis. waterpark) tidak
         dihitung indoor. */
      var indoor = /(^|\|)(indoor|playground anak|karaoke keluarga|karaoke|billiard|biliar|rental ps[^|]*|gym[^|]*|museum|kafe|kedai kopi)(\||$)/.test(tagList.join('|')) ||
        /\bindoor\b|dalam ruangan/.test(nama + ' ' + desc);
      var luar = tagList.filter(function (t) { return LUAR_RUANG[t]; }).length;
      if (indoor) skor += 38;
      skor -= Math.min(54, luar * 18);
    }
    if (p.tahunBaru) {
      /* Merayakan tahun baru/natal: yang jam tutup terdatanya paling
         malam didahulukan di kelompoknya (kafe buka malam, karaoke
         sampai dini hari); tanpa jam terdata tidak dikarang. */
      var tutup = jamTutup(it);
      if (tutup !== null) skor += tutup >= 24 ? 30 : tutup >= 23 ? 24 : tutup >= 22 ? 18 : tutup >= 21 ? 12 : 0;
    }
    /* Nama persis / semua kata ada di nama: selalu di atas. */
    if (p.frasa && nama === p.frasa) skor += 600;
    else if (p.frasa && nama.indexOf(p.frasa) !== -1) skor += 260;
    else if (p.kataIsi.length > 1 && p.kataIsi.every(function (w) { return nama.indexOf(w) !== -1; })) skor += 150;
    return { skor: skor, cocok: skorIstilah > 0 || skorTag > 0 };
  }

  /* ---------- "dekat <nama tempat>": kenali tempat acuannya ----------
     Kata penanda jarak + nama tempat sesudahnya, misalnya "makanan dekat
     dengan wisata VNR" (acuan: entri VnR), "penginapan dekat stasiun"
     (acuan: Stasiun Lawang), "kuliner terdekat dari Hotel Niagara".
     Nama acuan dicocokkan ke nama 330 entri yang ada — persis dulu, lalu
     awal nama, lalu nama yang memuat frasa itu — sesudah kata penjelas
     kategori di depannya ("wisata VNR", "destinasi Kebun Teh Wonosari")
     dilewati. Frasa yang terlalu umum ("dekat hotel", "dekat villa")
     tidak dianggap acuan, dan pertanyaan yang persis nama satu entri
     (mis. "RedDoorz near Stasiun Lawang") tidak pernah dibelokkan jadi
     pencarian jarak. Sisa pertanyaan di luar segmen acuan ("makanan",
     "penginapan yang murah") tetap dipahami seperti biasa, jadi kategori
     yang diminta tidak tercampur kategori tempat acuannya. */
  var PENANDA_JARAK = { dekat: 1, deket: 1, dekatnya: 1, sekitar: 1, sekitaran: 1, terdekat: 1, sebelah: 1, samping: 1, berdekatan: 1, near: 1, nearby: 1, close: 1 };
  var PENJELAS_ACUAN = {};
  ('wisata destinasi tempat lokasi daerah kawasan area kuliner makanan makan penginapan ' +
   'sejarah hiburan persewaan sewa rekreasi objek').split(' ').forEach(function (w) { PENJELAS_ACUAN[w] = 1; });

  function titikPin(it) {
    return (typeof it[5] === 'number' && typeof it[6] === 'number' && isFinite(it[5]) && isFinite(it[6]))
      ? [it[5], it[6]] : null;
  }

  /* Jarak lurus (haversine) antar dua titik pin, dalam meter. Ini jarak
     garis lurus di peta, bukan jarak jalan — labelnya selalu "±" dan
     catatan pemahamannya menyebut jarak lurus perkiraan. */
  function jarakMeter(a, b) {
    var R = 6371000, rad = Math.PI / 180;
    var dLat = (b[0] - a[0]) * rad, dLng = (b[1] - a[1]) * rad;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  /* "±170 m" / "±1,2 km" (EN: "±1.2 km"); tanpa titik pin: catatan jujur. */
  function formatJarak(meter, en) {
    if (meter == null || !isFinite(meter)) {
      return en ? 'distance unknown — no pin point in the site data yet'
                : 'jarak belum diketahui — titik pin belum ada di data situs';
    }
    if (meter < 1000) return '±' + Math.max(10, Math.round(meter / 10) * 10) + ' m';
    var km = meter / 1000;
    var teks = km >= 20 ? String(Math.round(km)) : km.toFixed(1);
    if (!en) teks = teks.replace('.', ',');
    return '±' + teks + ' km';
  }

  /* ---------- Maksud urutan & saringan dari data yang sudah ada ----------
     Semua hanya membaca field entri di indeks (rating/jumlah ulasan Google,
     info harga, jam buka, fasilitas, tag, deskripsi). Yang datanya belum
     ada tidak dikarang: ia ditaruh di bawah + keterangan jujur. */
  function formatRupiah(n) {
    return 'Rp' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }
  function formatAngka(n, en) {
    var s = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, en ? ',' : '.');
    return s;
  }
  /* Harga untuk URUTAN "termurah" + label jelasnya, diturunkan dari teks
     info harga entri itu sendiri (it[10]); it[9] di indeks adalah angka
     terendah yang disebut di teks itu, dan angka itu TIDAK dipakai apa
     adanya karena batas bawah kisaran sering bukan harga utama — contoh
     Janur Kuning: kisaran GoFood Rp3.750–47.500 (batas bawahnya bukan
     menu utama), menu utamanya Rp33.750–40.000 dan ±Rp25.000/orang.
     Aturannya, berlaku kuliner/penginapan/persewaan/wisata/hiburan:
     1. Ada harga per orang ("±Rp25.000/orang", "Rp10.000/orang") -> pakai
        itu, labelnya apa adanya ("±Rp25.000/orang").
     2. Hanya ada kisaran ("±Rp10.000–15.000") tanpa per-orang dan tanpa
        harga menu eksplisit sebelumnya -> urutkan dari NILAI TENGAH
        kisaran, labelnya kisaran itu apa adanya.
     3. Selain itu harga utama = harga pertama yang disebut di teksnya
        (menu/barang utama lazimnya disebut pertama; angka terendah di
        it[9] bisa aksesori, mis. kompor Rp10.000 di persewaan tenda
        Rp40.000, atau paket besar di daftar menu onde-onde).
     Gratis (it[9] === 0) tetap 0. Tanpa info harga: null, ditaruh bawah. */
  function hargaUrut(it) {
    if (it[9] === null || it[9] === undefined) return null;
    var teks = String(it[10] || '');
    if (it[9] === 0) return { nilai: 0, jenis: 'gratis', label: null };
    function angka(s, ribu) {
      var n = parseInt(String(s).replace(/\./g, ''), 10);
      return ribu ? n * 1000 : n;
    }
    function akhiran(s) { return s ? s.replace(/\s+/g, '') : ''; }
    var perOrang = teks.match(/(±)?\s*Rp\s*([\d.]+)\s*(ribu|rb)?\s*(?:\/\s*orang|per\s+orang)(\s*\/\s*[a-z]+)?/i);
    if (perOrang) {
      var nilaiOrang = angka(perOrang[2], perOrang[3]);
      return {
        nilai: nilaiOrang, jenis: 'perOrang',
        label: (perOrang[1] ? '±' : '') + formatRupiah(nilaiOrang) + '/orang' + akhiran(perOrang[4])
      };
    }
    var kisaran = teks.match(/(±)?\s*Rp\s*([\d.]+)\s*(ribu|rb)?\s*[–—-]\s*(?:Rp\s*)?([\d.]+)\s*(ribu|rb)?(\s*\/\s*[a-z]+)?/i);
    if (kisaran && !/Rp\s*[\d.]+/.test(teks.slice(0, kisaran.index))) {
      var bawah = angka(kisaran[2], kisaran[3]);
      var atas = angka(kisaran[4], kisaran[5]);
      if (atas < bawah) { var tukar = bawah; bawah = atas; atas = tukar; }
      return {
        nilai: (bawah + atas) / 2, jenis: 'kisaran',
        label: (kisaran[1] ? '±' : '') + formatRupiah(bawah) + '–' +
          formatRupiah(atas).replace(/^Rp/, '') + akhiran(kisaran[6])
      };
    }
    var utama = teks.match(/(±)?\s*Rp\s*([\d.]+)\s*(ribu|rb)?(\s*\/\s*[a-z]+)?/i);
    if (utama) {
      var nilaiUtama = angka(utama[2], utama[3]);
      return {
        nilai: nilaiUtama, jenis: 'utama',
        label: (utama[1] ? '±' : '') + formatRupiah(nilaiUtama) + akhiran(utama[4])
      };
    }
    return { nilai: it[9], jenis: 'utama', label: formatRupiah(it[9]) };
  }
  /* Satuan di label harga untuk mode English ("±Rp25.000/person"). */
  function labelHargaEn(label) {
    return String(label)
      .replace(/\/orang/g, '/person').replace(/\/hari/g, '/day')
      .replace(/\/malam/g, '/night').replace(/\/sesi/g, '/session')
      .replace(/\/jam/g, '/hour').replace(/\/bln/g, '/month');
  }
  /* ---------- Kelompok kuliner satu entri ----------
     Diturunkan HANYA dari nama, deskripsi, tag, dan teks harga yang sudah
     ada di indeks — fakta/harga entri tidak diubah. Kelompoknya:
     'lengkap' makanan seporsi lengkap berlauk (warung/depot/rumah makan/
     restoran/menu utama seperti bakso, mie ayam, sate, nasi),
     'camilan' camilan, kue, roti, onde-onde, jajan pasar & oleh-oleh
     (kerupuk/topping adalah pelengkap, masuk kelompok ini, bukan seporsi
     lengkap), 'minuman' minuman jadi siap minum (kafe/kedai kopi/es),
     'bahan' bahan mentah belum jadi (kopi bubuk/biji/kemasan),
     'pasar' pasar (tempat belanja, bukan satu menu), dan 'ragu' bila
     datanya belum cukup jelas (mis. "toko kopi" tanpa keterangan diseduh
     atau dijual bubuk, atau entri tanpa tag/jenis) — yang ragu ditandai
     jujur dan tidak ikut urutan kelompok utama. Satu entri boleh masuk
     lebih dari satu kelompok bila datanya memang begitu (warung es & kue:
     camilan + minuman; pusat oleh-oleh yang juga kedai kopi), dengan satu
     kelompok utama untuk pengelompokan tampilan. Kafe bertag "Makanan"
     tidak otomatis makanan lengkap: tanpa tag rumah makan/restoran, kafe
     adalah kelompok minuman jadi. Depot/warung yang datanya onde-onde
     atau es & kue juga bukan makanan lengkap. */
  var URUT_KELOMPOK = ['lengkap', 'camilan', 'minuman', 'pasar', 'bahan', 'ragu'];
  var JUDUL_KELOMPOK = {
    lengkap: ['Makanan lengkap', 'Full meals'],
    camilan: ['Camilan & oleh-oleh', 'Snacks & souvenirs'],
    minuman: ['Minuman jadi', 'Ready-to-drink drinks'],
    bahan: ['Bahan mentah', 'Raw ingredients'],
    pasar: ['Pasar', 'Markets'],
    ragu: ['Belum jelas kelompoknya', 'Group not yet clear']
  };
  function kelompokEntri(it) {
    var nama = String(it[0] || '').toLowerCase();
    var desc = String(it[2] || '').toLowerCase();
    var tags = String(it[3] || '').split('|').map(function (t) { return t.trim().toLowerCase(); }).filter(Boolean);
    function tagAda() {
      for (var i = 0; i < arguments.length; i++) if (tags.indexOf(arguments[i]) !== -1) return true;
      return false;
    }
    var hay = nama + ' ' + desc + ' ' + tags.join(' ') + ' ' + String(it[10] || '').toLowerCase();
    var pasar = tagAda('pasar tradisional');
    var bahan = /kopi bubuk|bubuk kopi|biji kopi|kopi biji|green bean|roasted bean|bahan mentah|kopi mentah|grosir kopi|toko bahan|bahan kue/.test(hay);
    var kafeTag = tagAda('kafe', 'kedai kopi');
    var minumanKuat = kafeTag || tagAda('es', 'es krim') ||
      /espresso|manual brew|es kopi|kedai kopi|kafe|cafe|nongkrong|siap minum|es teler|es teh/.test(nama + ' ' + desc);
    /* Tag "Kopi" saja tidak membuat penjual kopi bubuk jadi minuman jadi. */
    var minuman = minumanKuat || (tagAda('kopi') && !bahan);
    var camilan = tagAda('toko kue', 'toko roti', 'oleh-oleh', 'jajan pasar', 'kue') ||
      /onde|toko kue|toko roti|bakery|pusat oleh|oleh-oleh|kue basah|jajan pasar|donat/.test(nama + ' ' + desc);
    var lengkap = tagAda('rumah makan', 'restoran', 'masakan jawa', 'masakan padang',
        'bakso', 'mie ayam', 'sate', 'tahu campur', 'kebab') ||
      ((tagAda('warung', 'depot') || /rumah makan|warung makan|masakan padang/.test(desc)) && !kafeTag);
    /* Depot onde-onde / warung es & kue / toko kue: camilan, bukan seporsi
       lengkap, walau tag-nya depot/warung. Rumah makan/restoran tetap
       lengkap walau juga menjual kue/oleh-oleh. */
    if (camilan && !tagAda('rumah makan', 'restoran', 'masakan jawa', 'masakan padang',
        'bakso', 'mie ayam', 'sate', 'tahu campur', 'kebab')) lengkap = false;
    if (kafeTag && !tagAda('rumah makan', 'restoran')) lengkap = false;
    /* Pasar yang deskripsinya menyebut toko kue/roti di dekatnya bukan
       camilan; hanya sentra jajan pasar yang juga kelompok camilan. */
    if (pasar && !tagAda('jajan pasar')) camilan = false;
    var tokoKopiRagu = /toko kopi/.test(nama + ' ' + desc) && !bahan &&
      !/espresso|manual brew|nongkrong|kafe|cafe|diseduh|siap minum/.test(desc) && !tagAda('kafe');
    var semua = [];
    if (lengkap) semua.push('lengkap');
    if (camilan) semua.push('camilan');
    if (minuman) semua.push('minuman');
    if (pasar) semua.push('pasar');
    if (bahan) semua.push('bahan');
    var utama, alasanRagu = null, raguUntuk = [];
    if (pasar) utama = 'pasar';
    else if (bahan && !minumanKuat && !lengkap && !camilan) utama = 'bahan';
    else if (tokoKopiRagu) {
      utama = 'ragu'; raguUntuk = ['minuman', 'bahan'];
      alasanRagu = ['toko kopi — belum jelas minuman jadi atau kopi bubuk/bahan dari data yang ada',
                    'coffee shop — not yet clear from the data whether it serves drinks or sells ground coffee/ingredients'];
    } else if (camilan && (tagAda('oleh-oleh', 'toko kue', 'toko roti', 'kue') || /onde/.test(nama + ' ' + desc))) utama = 'camilan';
    else if (minuman && kafeTag) utama = 'minuman';
    else if (lengkap) utama = 'lengkap';
    else if (camilan) utama = 'camilan';
    else if (minuman) utama = 'minuman';
    else if (bahan) utama = 'bahan';
    else {
      utama = 'ragu'; raguUntuk = ['lengkap'];
      alasanRagu = ['jenisnya belum terdata, jadi kelompoknya belum bisa dipastikan',
                    'its type is not recorded yet, so its group cannot be confirmed'];
    }
    if (utama === 'ragu') semua = ['ragu'];
    else if (semua.indexOf(utama) === -1) semua.push(utama);
    semua.sort(function (a, b) { return URUT_KELOMPOK.indexOf(a) - URUT_KELOMPOK.indexOf(b); });
    return { utama: utama, semua: semua, alasanRagu: alasanRagu, raguUntuk: raguUntuk };
  }
  /* Harga untuk mengurutkan SATU kelompok: harga segmen menu kelompok itu
     di teks info harga entri. Harga kerupuk/topping/lauk tambahan tidak
     dipakai untuk makanan lengkap, harga kopi bubuk/biji tidak dipakai
     untuk minuman jadi, dan sebaliknya harga seporsi tidak dipakai untuk
     camilan. Bila entri menjual keduanya, harga kelompok yang diminta
     yang dipakai; bila harga terdatanya hanya kelompok lain, hasilnya
     nilai null + alasan jujur (entri tetap tampil, di bawah yang berdata,
     tanpa harga karangan). Teks harga polos tanpa nama menu ("±Rp10.000")
     dianggap harga kelompok utama entri itu seperti sebelumnya. */
  function hargaKelompok(it, kelompok) {
    var dasar = hargaUrut(it);
    if (!dasar || !kelompok || kelompok === 'pasar') return dasar;
    var singkat = {
      lengkap: ['makanan lengkap', 'a full meal'], camilan: ['camilan & oleh-oleh', 'snacks & souvenirs'],
      minuman: ['minuman jadi', 'a ready-to-drink drink'], bahan: ['bahan mentah', 'raw ingredients'],
      pelengkap: ['kerupuk/topping/pelengkap', 'crackers/toppings/extras']
    };
    if (dasar.jenis === 'perOrang') {
      if (kelompok === 'lengkap') return dasar;
      return { nilai: null, label: null, jenis: 'lain',
        alasan: ['harga terdata adalah harga makanan lengkap, bukan harga ' + singkat[kelompok][0] + ' — tidak dipakai mengurutkan kelompok ini',
                 'the recorded price is for a full meal, not ' + singkat[kelompok][1] + ' price — not used to sort this group'] };
    }
    var segmen = String(it[10] || '').split(/[·;]/).map(function (s) { return s.trim(); }).filter(Boolean);
    function jenisSegmen(s) {
      var t = s.toLowerCase();
      if (/kopi bubuk|bubuk kopi|biji kopi|kopi biji|kemasan|mentah|bahan/.test(t)) return 'bahan';
      if (/kerupuk|krupuk|topping|tambahan|ekstra|extra|sambal|saus/.test(t)) return 'pelengkap';
      if (/onde|kue|roti|donat|pastel|tahu petis|pia|bakpao|jajan/.test(t)) return 'camilan';
      if (/es kopi|kopi|es teh|teh|jus|minuman|es teler|mochacino|latte|espresso/.test(t)) return 'minuman';
      if (/nasi|rawon|soto|ayam|bakso|mie|sate|lalapan|geprek|kebab|tahu campur|gado|capjay|porsi|menu utama|\/orang/.test(t)) return 'lengkap';
      return null;
    }
    function hargaSegmen(s) {
      var kisaran = s.match(/(±)?\s*Rp\s*([\d.]+)\s*(ribu|rb)?\s*[–—-]\s*(?:Rp\s*)?([\d.]+)\s*(ribu|rb)?/i);
      function angka(x, ribu) { var n = parseInt(String(x).replace(/\./g, ''), 10); return ribu ? n * 1000 : n; }
      if (kisaran) {
        var bawah = angka(kisaran[2], kisaran[3]), atas = angka(kisaran[4], kisaran[5]);
        if (atas < bawah) { var tukar = bawah; bawah = atas; atas = tukar; }
        return { nilai: (bawah + atas) / 2, jenis: 'kisaran',
          label: (kisaran[1] ? '±' : '') + formatRupiah(bawah) + '–' + formatRupiah(atas).replace(/^Rp/, '') };
      }
      var satu = s.match(/(±)?\s*Rp\s*([\d.]+)\s*(ribu|rb)?(\s*\/\s*[a-z]+)?/i);
      if (!satu) return null;
      var nilai = angka(satu[2], satu[3]);
      return { nilai: nilai, jenis: 'utama',
        label: (satu[1] ? '±' : '') + formatRupiah(nilai) + (satu[4] ? satu[4].replace(/\s+/g, '') : '') };
    }
    var adaJenisLain = null;
    for (var i = 0; i < segmen.length; i++) {
      var jenis = jenisSegmen(segmen[i]);
      var harga = hargaSegmen(segmen[i]);
      if (!harga) continue;
      if (jenis === kelompok || (kelompok === 'camilan' && jenis === 'pelengkap')) return harga;
      if (jenis && !adaJenisLain) adaJenisLain = jenis;
    }
    if (!adaJenisLain) return dasar; /* harga polos tanpa nama menu */
    var namaLain = singkat[adaJenisLain];
    return { nilai: null, label: null, jenis: 'lain',
      alasan: ['harga terdata hanya untuk ' + namaLain[0] + ', bukan ' + singkat[kelompok][0] + ' — tidak dipakai mengurutkan kelompok ini',
               'the recorded price is only for ' + namaLain[1] + ', not ' + singkat[kelompok][1] + ' — not used to sort this group'] };
  }
  /* Jam tutup terakhir yang terbaca dari teks jam buka terdata ("07.00–17.00",
     "Senin–Sabtu 07.00–20.00 · Minggu 08.00–20.00"); null bila tidak terbaca. */
  function jamTutup(it) {
    var jam = String(it[11] || '');
    if (/24\s*jam|sepanjang hari/i.test(jam)) return 24;
    var cocok = jam.match(/(\d{1,2})[.:](\d{2})/g);
    if (!cocok || cocok.length < 2) return null;
    var tutup = null;
    cocok.forEach(function (t, i) {
      if (i % 2 === 1) { /* jam kedua tiap rentang = jam tutup */
        var h = parseInt(t, 10);
        if (h <= 4) h += 24; /* tutup lewat tengah malam */
        if (tutup === null || h > tutup) tutup = h;
      }
    });
    return tutup;
  }
  function buka24(it) {
    return /(^|\|)Buka 24 Jam(\||$)/.test(String(it[3] || '')) || /24\s*jam/i.test(String(it[11] || ''));
  }
  /* Waktu sekarang di Lawang (Asia/Jakarta), untuk maksud "buka sekarang/
     hari ini". Jam buka hanya dibaca dari teks jam terdata entri itu;
     teks yang belum pasti ("perlu konfirmasi", "sumber berbeda", "belum
     terverifikasi") hasilnya 'tidakpasti', bukan dikarang buka/tutup. */
  function waktuLawang() {
    try {
      var bagian = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Jakarta', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }).formatToParts(new Date());
      var hariNama = '', jam = 0, menit = 0;
      bagian.forEach(function (b) {
        if (b.type === 'weekday') hariNama = b.value;
        if (b.type === 'hour') jam = parseInt(b.value, 10) % 24;
        if (b.type === 'minute') menit = parseInt(b.value, 10);
      });
      var petaHari = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      if (petaHari[hariNama] !== undefined) return { hari: petaHari[hariNama], menit: jam * 60 + menit };
    } catch (e) { /* lanjut ke waktu perangkat */ }
    var sekarang = new Date();
    return { hari: sekarang.getDay(), menit: sekarang.getHours() * 60 + sekarang.getMinutes() };
  }
  var HARI_ID = { minggu: 0, senin: 1, selasa: 2, rabu: 3, kamis: 4, jumat: 5, sabtu: 6 };
  function statusJam(it, mode) {
    var jam = String(it[11] || '').trim();
    var tag24 = /(^|\|)Buka 24 Jam(\||$)/.test(String(it[3] || ''));
    if (tag24 || /sepanjang hari/i.test(jam) || /^(buka )?24 jam/i.test(jam)) return 'buka';
    if (!jam) return null;
    if (/hampir 24 jam/i.test(jam)) return 'tidakpasti';
    var istirahat = jam.match(/tutup\s+(\d{1,2})[.:](\d{2}).*buka lagi\s+(\d{1,2})[.:](\d{2})/i);
    if (istirahat && mode === 'sekarang') {
      var wIst = waktuLawang();
      var tutupIst = parseInt(istirahat[1], 10) * 60 + parseInt(istirahat[2], 10);
      var bukaIst = parseInt(istirahat[3], 10) * 60 + parseInt(istirahat[4], 10);
      return (wIst.menit >= tutupIst && wIst.menit < bukaIst) ? 'tutup' : 'tidakpasti';
    }
    var w = waktuLawang();
    var tidakPasti = false, tutupPasti = false, adaSegmenHariLain = false;
    var segmen = jam.split(/[·;]/).map(function (x) { return x.trim(); }).filter(Boolean);
    for (var i = 0; i < segmen.length; i++) {
      var seg = segmen[i].toLowerCase();
      var ragu = /perlu (konfirmasi|verifikasi)|belum terverifikasi|sumber berbeda|tidak tercantum|belum terdata|belum konsisten/.test(seg);
      var tutupHari = seg.match(/(senin|selasa|rabu|kamis|jumat|sabtu|minggu)\s+tutup/);
      if (tutupHari && HARI_ID[tutupHari[1]] === w.hari) return 'tutup';
      /* Hari yang dicakup segmen ini: rentang hari, satu hari, "setiap
         hari", atau tanpa keterangan hari (dianggap harian seperti
         lazimnya listing; teks jamnya tetap ditampilkan apa adanya). */
      var cakupHari = null;
      var rentangHari = seg.match(/(senin|selasa|rabu|kamis|jumat|sabtu|minggu)\s*[–—-]\s*(senin|selasa|rabu|kamis|jumat|sabtu|minggu)/);
      if (rentangHari) {
        cakupHari = [];
        var sampaiHari = HARI_ID[rentangHari[2]], h = HARI_ID[rentangHari[1]];
        for (var k = 0; k < 7; k++) { cakupHari.push(h); if (h === sampaiHari) break; h = (h + 1) % 7; }
      } else if (/setiap hari/.test(seg)) {
        cakupHari = [0, 1, 2, 3, 4, 5, 6];
      } else {
        var satuHari = seg.match(/\b(senin|selasa|rabu|kamis|jumat|sabtu|minggu)\b/);
        if (satuHari && !tutupHari) cakupHari = [HARI_ID[satuHari[1]]];
      }
      var hariIni = !cakupHari || cakupHari.indexOf(w.hari) !== -1;
      var rentangJam = seg.match(/(\d{1,2})[.:](\d{2})\s*[–—-]\s*(\d{1,2})[.:](\d{2})/);
      var mulaiJam = seg.match(/(?:mulai|buka lagi|buka)\s+(\d{1,2})[.:](\d{2})/);
      var sampaiJam = seg.match(/sampai\s+(\d{1,2})[.:](\d{2})/);
      if (!rentangJam && !mulaiJam && !sampaiJam) {
        if (ragu) tidakPasti = true;
        continue;
      }
      if (!hariIni) { adaSegmenHariLain = true; if (ragu) tidakPasti = true; continue; }
      if (mode === 'hariIni') {
        if (ragu) tidakPasti = true; else return 'buka';
        continue;
      }
      if (rentangJam) {
        var bukaMenit = parseInt(rentangJam[1], 10) * 60 + parseInt(rentangJam[2], 10);
        var tutupMenit = parseInt(rentangJam[3], 10) * 60 + parseInt(rentangJam[4], 10);
        var dalam = tutupMenit > bukaMenit
          ? (w.menit >= bukaMenit && w.menit < tutupMenit)
          : (w.menit >= bukaMenit || w.menit < tutupMenit); /* tutup lewat tengah malam */
        if (dalam) { if (ragu) tidakPasti = true; else return 'buka'; }
        else if (ragu) tidakPasti = true; else tutupPasti = true;
      } else if (mulaiJam) {
        var mulaiMenit = parseInt(mulaiJam[1], 10) * 60 + parseInt(mulaiJam[2], 10);
        if (w.menit >= mulaiMenit) { if (ragu) tidakPasti = true; else return 'buka'; }
        else if (ragu) tidakPasti = true; else tutupPasti = true;
      } else if (sampaiJam) {
        var sampaiMenit = parseInt(sampaiJam[1], 10) * 60 + parseInt(sampaiJam[2], 10);
        if (sampaiMenit === 0) sampaiMenit = 24 * 60;
        if (w.menit < sampaiMenit) { if (ragu) tidakPasti = true; else return 'buka'; }
        else if (ragu) tidakPasti = true; else tutupPasti = true;
      }
    }
    if (tutupPasti) return 'tutup';
    if (tidakPasti) return 'tidakpasti';
    if (adaSegmenHariLain) return 'tutup'; /* jam terdata hanya untuk hari lain */
    return 'tidakpasti';
  }
  /* Bukti "legendaris" dari deskripsi entri itu sendiri: kata legendaris,
     atau "sejak" tahun lama (<= 1999) / era kolonial. "Sejak 2025" atau
     "sejak subuh" bukan bukti. */
  function buktiLegendaris(it) {
    var teks = String(it[2] || '').toLowerCase();
    if (/legendaris/.test(teks)) return true;
    if (/sejak\s+(era|masa|zaman)/.test(teks)) return true;
    var tahun = teks.match(/sejak\s+(?:medio\s+)?(\d{4})/);
    return !!(tahun && parseInt(tahun[1], 10) <= 1999);
  }

  /* Nama syarat saringan untuk pengunjung (ID/EN). */
  var LABEL_SARINGAN = {
    kolam: ['kolam renang', 'a swimming pool'], wifi: ['Wi-Fi', 'Wi-Fi'],
    parkir: ['parkir', 'parking'], parkirLuas: ['parkir luas', 'spacious parking'],
    musholla: ['musholla', 'a prayer room (musholla)'], ac: ['AC', 'air conditioning (AC)'],
    sarapan: ['sarapan', 'breakfast'], ramahAnak: ['ramah anak', 'child-friendly'],
    syariah: ['syariah', 'sharia compliance'], view: ['pemandangan/view', 'a view'],
    gratis: ['gratis masuk', 'free entry'], bukaMalam: ['buka sampai malam', 'late-night opening hours'],
    buka24: ['buka 24 jam', '24-hour opening'],
    bukaSekarang: ['sedang buka sekarang menurut jam terdata', 'being open now according to recorded hours'],
    bukaHariIni: ['buka hari ini menurut jam terdata', 'being open today according to recorded hours'],
    jamBuka: ['jam buka terdata', 'recorded opening hours'],
    healing: ['suasana sejuk/santai yang terdata', 'a recorded cool/relaxing setting'],
    piknik: ['tempat piknik yang terdata', 'a recorded picnic spot'],
    liveMusic: ['live music', 'live music'], rombongan: ['menerima rombongan', 'group visits']
  };

  /* Saringan yang cocok untuk satu entri + label fasilitas/tag yang jadi
     buktinya (ditampilkan apa adanya, dari data entri itu sendiri). */
  function saringanCocok(it, p) {
    if (!p.saringan.length) return { cocok: true, label: [] };
    var fas = String(it[12] || '').split('|').map(function (t) { return t.trim(); }).filter(Boolean);
    var tag = String(it[3] || '').split('|').map(function (t) { return t.trim(); }).filter(Boolean);
    var namaDesc = (it[0] + ' ' + it[2]).toLowerCase();
    var label = [], semuaCocok = true;
    function cariDi(daftar, pola) {
      return daftar.filter(function (t) { return pola.test(t); });
    }
    p.saringan.forEach(function (s) {
      var bukti = [];
      if (s === 'view') {
        bukti = cariDi(tag, /pemandangan|spot foto/i).concat(cariDi(fas, /rooftop/i));
        if (!bukti.length && /view|pemandangan|panorama|sawah|sunset|senja|rooftop/.test(namaDesc)) bukti = ['pemandangan disebut di deskripsinya'];
        if (p.viewKata && namaDesc.indexOf(p.viewKata) === -1 && !cariDi(tag, /pemandangan/i).length) bukti = [];
      } else if (s === 'wifi') bukti = cariDi(fas.concat(tag), /wi-?fi/i);
      else if (s === 'parkir') bukti = cariDi(fas.concat(tag), /parkir/i);
      else if (s === 'musholla') bukti = cariDi(fas.concat(tag), /mushol/i);
      else if (s === 'ac') bukti = cariDi(fas.concat(tag), /^ac$/i);
      else if (s === 'sarapan') bukti = cariDi(fas.concat(tag), /sarapan/i);
      else if (s === 'kolam') bukti = cariDi(fas.concat(tag), /kolam renang|kolam outdoor|kolam anak|waterpark|beach pool|^kolam$|pemandian|kolam mandi|mini waterboom|klub renang|les renang/i);
      else if (s === 'liveMusic') bukti = cariDi(fas.concat(tag), /musik live/i);
      else if (s === 'rombongan') bukti = cariDi(tag.concat(fas), /untuk rombongan/i);
      else if (s === 'ramahAnak') {
        bukti = cariDi(fas.concat(tag), /ramah anak|playground|area bermain anak|kolam anak|karaoke keluarga|taman bermain/i);
        if (!bukti.length && /ramah anak|untuk keluarga|anak-anak|bermain anak|area bermain/.test(namaDesc)) bukti = ['ramah anak disebut di deskripsinya'];
      }
      else if (s === 'syariah') {
        bukti = cariDi(tag, /syariah/i);
        if (!bukti.length && /syariah/i.test(it[0])) bukti = ['syariah'];
      } else if (s === 'gratis') {
        if (cariDi(tag, /^gratis$/i).length) bukti = ['Gratis'];
        else if (it[9] === 0) bukti = ['masuk gratis terdata'];
      }
      else if (s === 'parkirLuas') bukti = cariDi(fas.concat(tag), /parkir luas/i);
      else if (s === 'healing') {
        bukti = cariDi(tag, /kebun teh|sumber air|pemandian|^taman$|pemandangan|air terjun|gazebo/i);
        if (!bukti.length && /sejuk|adem|rindang|asri/.test(namaDesc)) bukti = ['sejuk/asri disebut di deskripsinya'];
      }
      else if (s === 'piknik') {
        bukti = cariDi(tag.concat(fas), /^taman$|gazebo|kebun teh|pemandian|camping ground|halaman rumput/i);
      }
      else if (s === 'bukaSekarang') { if (statusJam(it, 'sekarang') === 'buka') bukti = ['buka sekarang']; }
      else if (s === 'bukaHariIni') { if (statusJam(it, 'hariIni') === 'buka') bukti = ['buka hari ini']; }
      else if (s === 'buka24') { if (buka24(it)) bukti = ['Buka 24 Jam']; }
      else if (s === 'bukaMalam') {
        if (buka24(it)) bukti = ['Buka 24 Jam'];
        else if (jamTutup(it) !== null && jamTutup(it) >= 21) bukti = ['buka sampai malam'];
        else if (cariDi(tag, /hiburan malam/i).length) bukti = ['Hiburan Malam'];
      } else if (s === 'jamBuka') {
        if (it[11] && /(\d{1,2}[.:]\d{2}|24\s*jam|sepanjang hari)/i.test(it[11])) bukti = ['jam buka terdata'];
      }
      if (bukti.length) {
        if (s !== 'bukaMalam' && s !== 'buka24' && s !== 'jamBuka' && s !== 'bukaSekarang' && s !== 'bukaHariIni' && s !== 'healing' && s !== 'piknik') label = label.concat(bukti);
      } else semuaCocok = false;
    });
    return { cocok: semuaCocok, label: label };
  }
  /* Keterangan jujur per hasil, hanya yang relevan dengan maksud pertanyaan:
     harga/rating/jam dari data entri itu, atau catatan belum terdata. */
  function keteranganHit(it, p, en, sar, kelInfo) {
    var ket = [];
    /* Kelompok kuliner cukup jadi judul kelompok singkat di atas daftar
       hasil ("Kuliner & Oleh² — Makanan lengkap"); label kelompok tidak
       diulang di tiap hasil supaya daftarnya ringkas dan mudah dibaca. */
    if (p.urut === 'harga' || p.urut === 'mahal' || p.murah) {
      var harga = kelInfo ? kelInfo.harga : hargaUrut(it);
      if (harga && harga.nilai !== null && harga.nilai !== undefined) {
        /* Labelnya harga yang benar-benar dipakai mengurutkan (per orang /
           menu utama / kisaran apa adanya), bukan "mulai <batas bawah>".
           Teks info harga aslinya tetap menyusul sebagai konteks, tanpa
           mengulang label yang sama di awalnya. */
        var teks = String(it[10] || '');
        /* Harga kuliner biasa tidak dilabeli "/orang" — label itu hanya
           untuk paket hemat per orang (makanan + minuman). Teks konteks
           harga aslinya dibersihkan juga supaya tidak muncul lagi di
           belakang label; nilai urut termurahnya tidak berubah. */
        if (kelInfo && kelInfo.kel && !kelInfo.paketHemat) {
          teks = teks.replace(/\s*\/\s*orang\b/gi, '').replace(/\bper\s+orang\b/gi, '')
            .replace(/\s{2,}/g, ' ');
        }
        var label = harga.label ? (en ? labelHargaEn(harga.label) : harga.label) : null;
        if (label && teks.indexOf(harga.label) === 0) {
          teks = teks.slice(harga.label.length).replace(/^[\s·—-]+/, '');
        }
        if (teks.length > 90) teks = teks.slice(0, 90).trim() + '…';
        ket.push((harga.jenis === 'gratis'
          ? (en ? 'Recorded price: free' : 'Harga terdata: gratis')
          : (en ? 'Recorded price: ' : 'Harga terdata: ') + label +
            (harga.jenis === 'kisaran'
              ? (en ? ' (sorted by the range midpoint)' : ' (diurutkan dari nilai tengah kisaran)')
              : '')) +
          (teks ? ' — ' + teks : ''));
      } else if (harga && harga.alasan) {
        ket.push(harga.alasan[en ? 1 : 0]);
      } else if (p.urut === 'harga') {
        ket.push(en ? 'no recorded price yet' : 'info harga belum terdata');
      }
    }
    if (p.urut === 'rating' || p.urut === 'ramai' || p.urut === 'tersembunyi' ||
        p.urut === 'legendaris' || p.urut === 'sepi') {
      if (it[7] !== null && it[7] !== undefined) {
        ket.push('★ ' + Number(it[7]).toFixed(1).replace('.', en ? '.' : ',') +
          (it[8] ? ' · ' + formatAngka(it[8], en) + (en ? ' Google reviews' : ' ulasan Google') : ' (Google)'));
      } else {
        ket.push(en ? 'no recorded Google rating yet' : 'rating Google belum terdata');
      }
    }
    if (p.urut === 'legendaris' && buktiLegendaris(it)) {
      ket.push(en ? 'Legendary/long-standing, mentioned in its description'
                  : 'Legendaris/lawas, disebut di deskripsinya');
    }
    if ((p.saringan.indexOf('bukaSekarang') !== -1 || p.saringan.indexOf('bukaHariIni') !== -1) &&
        !/(^|\|)Acara(\||$)/.test(String(it[3] || ''))) {
      var modeJam = p.saringan.indexOf('bukaSekarang') !== -1 ? 'sekarang' : 'hariIni';
      var status = statusJam(it, modeJam);
      if (status === 'buka') {
        ket.push(modeJam === 'sekarang'
          ? (en ? 'Open now according to recorded hours' : 'Buka sekarang menurut jam terdata') +
            (it[11] ? ': ' + it[11] : '')
          : (en ? 'Open today according to recorded hours' : 'Buka hari ini menurut jam terdata') +
            (it[11] ? ': ' + it[11] : ''));
      } else if (status === 'tutup') {
        ket.push((en ? 'Closed according to recorded hours: ' : 'Menurut jam terdata sedang tutup: ') + it[11]);
      } else if (status === 'tidakpasti') {
        ket.push((en ? 'Opening hours not yet certain in the data: ' : 'Jam buka belum pasti terdata: ') + it[11]);
      } else {
        ket.push(en ? 'opening hours not recorded yet' : 'jam buka belum terdata');
      }
    } else if (p.saringan.indexOf('bukaMalam') !== -1 || p.saringan.indexOf('buka24') !== -1 || p.saringan.indexOf('jamBuka') !== -1) {
      if (buka24(it)) ket.push(en ? 'Open 24 hours (recorded)' : 'Buka 24 jam (terdata)');
      else if (it[11]) ket.push((en ? 'Recorded hours: ' : 'Jam buka terdata: ') + it[11]);
      else ket.push(en ? 'opening hours not recorded yet' : 'jam buka belum terdata');
    } else if (p.tahunBaru && (buka24(it) || it[11])) {
      /* Tahun baru/natal: jam buka terdata adalah keterangan kuncinya. */
      ket.push(buka24(it)
        ? (en ? 'Open 24 hours (recorded)' : 'Buka 24 jam (terdata)')
        : (en ? 'Recorded hours: ' : 'Jam buka terdata: ') + it[11]);
    }
    if (sar && sar.label.length) {
      var unik = sar.label.filter(function (t, i) { return sar.label.indexOf(t) === i; });
      ket.push((en ? 'Recorded: ' : 'Terdata: ') + unik.join(' · '));
    }
    /* Tempat yang namanya disebut pengunjung tetap tampil walau syaratnya
       belum tercatat (saringan keras mengecualikan yang lain); katakan
       apa adanya di hasilnya. Syarat jam sudah dijelaskan keterangan jam
       di atas, jadi tidak diulang. */
    if (sar && p.saringan.length && !sar.cocok &&
        p.saringan.some(function (x) {
          return ['bukaSekarang', 'bukaHariIni', 'bukaMalam', 'buka24', 'jamBuka'].indexOf(x) === -1;
        })) {
      ket.push(en ? 'The requested facility is not recorded for this place in the site data yet'
                  : 'Fasilitas yang diminta belum tercatat di data situs untuk tempat ini');
    }
    return ket;
  }
  /* Pembanding maksud urutan: yang berdata dulu (harga per orang/menu
     utama terendah — lihat hargaUrut, bukan batas bawah kisaran — /
     rating tertinggi / ulasan terbanyak), yang belum berdata paling bawah. */
  function bandingUrut(p) {
    if (!p.urut) return null;
    if (p.urut === 'tersembunyi') {
      /* Hidden gem dari data yang ada: rating tinggi (>= 4,5) dengan
         ulasan cukup bukti tapi belum ramai (10–300) paling atas; rating
         tinggi berulasan < 10 sesudahnya (bukti masih tipis); lalu
         sisanya menurut rating; tanpa rating paling bawah. */
      function kelas(it) {
        if (it[7] === null || it[7] === undefined || it[8] === null || it[8] === undefined) return 3;
        if (it[7] >= 4.5 && it[8] >= 10 && it[8] <= 300) return 0;
        if (it[7] >= 4.5 && it[8] < 10) return 1;
        return 2;
      }
      return function (a, b) {
        var ka = kelas(a.item), kb = kelas(b.item);
        if (ka !== kb) return ka - kb;
        if ((b.item[7] || 0) !== (a.item[7] || 0)) return (b.item[7] || 0) - (a.item[7] || 0);
        if ((a.item[8] || 0) !== (b.item[8] || 0)) return (a.item[8] || 0) - (b.item[8] || 0);
        return b.skor - a.skor || a.urut - b.urut;
      };
    }
    if (p.urut === 'legendaris') {
      return function (a, b) {
        var ba = buktiLegendaris(a.item) ? 0 : 1, bb = buktiLegendaris(b.item) ? 0 : 1;
        if (ba !== bb) return ba - bb;
        if ((b.item[8] || 0) !== (a.item[8] || 0)) return (b.item[8] || 0) - (a.item[8] || 0);
        return b.skor - a.skor || a.urut - b.urut;
      };
    }
    if (p.urut === 'sepi') {
      /* Sepi didekati dari jumlah ulasan Google paling sedikit; yang
         belum punya ulasan terdata ditaruh bawah (belum tentu sepi). */
      return function (a, b) {
        var adaA = a.item[8] !== null && a.item[8] !== undefined;
        var adaB = b.item[8] !== null && b.item[8] !== undefined;
        if (adaA && !adaB) return -1;
        if (!adaA && adaB) return 1;
        if (adaA && adaB && a.item[8] !== b.item[8]) return a.item[8] - b.item[8];
        return b.skor - a.skor || a.urut - b.urut;
      };
    }
    var idx = p.urut === 'rating' ? 7 : 8;
    var naik = p.urut === 'harga';
    var hargaMode = naik || p.urut === 'mahal';
    return function (a, b) {
      /* Harga kelompok yang diminta (dihitung saat hasil dibuat), bukan
         harga segmen kelompok lain di entri yang sama. "mahal" (mewah/
         premium) urutannya kebalikan "termurah". */
      var va = hargaMode ? (a.hargaNilai !== undefined ? a.hargaNilai : (hargaUrut(a.item) || {}).nilai) : a.item[idx];
      var vb = hargaMode ? (b.hargaNilai !== undefined ? b.hargaNilai : (hargaUrut(b.item) || {}).nilai) : b.item[idx];
      if (va === undefined) va = null;
      if (vb === undefined) vb = null;
      var adaA = va !== null && va !== undefined, adaB = vb !== null && vb !== undefined;
      if (adaA && !adaB) return -1;
      if (!adaA && adaB) return 1;
      if (adaA && adaB && va !== vb) return naik ? va - vb : vb - va;
      /* Seri rating: ulasan lebih banyak dulu; seri harga/ramai: relevansi. */
      if (p.urut === 'rating' && (a.item[8] || 0) !== (b.item[8] || 0)) return (b.item[8] || 0) - (a.item[8] || 0);
      return b.skor - a.skor || a.urut - b.urut;
    };
  }
  /* Catatan jujur berapa hasil yang benar-benar berdata untuk maksud itu. */
  function catatanData(hits, p, en) {
    var catatan = [];
    if (!hits.length) return catatan;
    function hitung(fn) { return hits.filter(fn).length; }
    if (p.urut === 'harga' || p.urut === 'mahal') {
      var nHarga = hitung(function (h) {
        return h.hargaNilai !== undefined
          ? h.hargaNilai !== null
          : (h.item[9] !== null && h.item[9] !== undefined);
      });
      catatan.push(en
        ? nHarga + ' of ' + hits.length + ' results have a recorded price; the rest are listed below without an invented price'
        : nHarga + ' dari ' + hits.length + ' hasil punya info harga terdata; sisanya di bawah tanpa harga karangan');
    }
    if (p.urut === 'rating' || p.urut === 'ramai' || p.urut === 'tersembunyi' ||
        p.urut === 'legendaris' || p.urut === 'sepi') {
      var nRating = hitung(function (h) { return h.item[7] !== null && h.item[7] !== undefined; });
      catatan.push(en
        ? nRating + ' of ' + hits.length + ' results have a recorded Google rating; the rest are listed below'
        : nRating + ' dari ' + hits.length + ' hasil punya rating Google terdata; sisanya di bawah');
    }
    if (p.saringan.length) {
      var nSar = hitung(function (h) { return h.sarCocok; });
      catatan.push(en
        ? 'only the ' + nSar + ' results recorded as matching are shown; places not recorded as matching are not listed (not recorded ≠ not available)'
        : 'hanya ' + nSar + ' hasil yang terdata cocok yang ditampilkan; yang belum tercatat cocok tidak ikut muncul (belum terdata bukan berarti tidak ada)');
    }
    return catatan;
  }

  /* Disclaimer harga: hanya bila label harga benar-benar tampil di hasil
     (maksud harga/termurah/murah dan minimal satu hasil berinfo harga
     terdata — sama persis dengan syarat label "Harga terdata:" di
     keteranganHit). Pencarian nama biasa / tanpa harga tidak dibebani.
     Alasannya jujur: beberapa resto tidak menampilkan semua menu dan
     harganya di Google mereka, jadi urutan termurah hanya seakurat menu
     yang mereka tampilkan saat data dicatat. */
  function disclaimerHarga(groups, p, en) {
    if (!(p.urut === 'harga' || p.urut === 'mahal' || p.murah)) return null;
    var adaHargaTampil = groups.some(function (g) {
      return g.hits.some(function (h) {
        return h.hargaNilai !== null && h.hargaNilai !== undefined;
      });
    });
    if (!adaHargaTampil) return null;
    return en
      ? 'Price note: based on the menu/info shown on Google/public sources when recorded. Some places don’t show their full menu and prices there, so prices may have changed — please check directly with the place.'
      : 'Catatan harga: berdasarkan menu/info yang ditampilkan di Google/sumber publik saat dicatat. Beberapa tempat tidak menampilkan semua menu dan harganya di sana, jadi harga bisa berubah — cek langsung ke tempatnya ya.';
  }

  /* Paket hemat per orang yang memang dijual tempatnya: teks datanya
     menyebut paket berisi makanan + minuman (mis. "paket Rp25.000 per
     menu: nasi + es teh"). Hanya paket seperti ini yang boleh berlabel
     "/orang"; perkiraan belanja makan biasa tampil polos. */
  function paketHematPerOrang(it) {
    var t = (String(it[10] || '') + ' ' + String(it[2] || '')).toLowerCase();
    if (!/paket/.test(t)) return false;
    var adaMakanan = /(makanan|nasi|menu|ayam|bakso|mie|soto|rawon)/.test(t);
    var adaMinuman = /(minuman|es teh|teh|kopi|jus|es jeruk|air mineral)/.test(t);
    if (adaMakanan && adaMinuman) return true;
    return /paket hemat/.test(t) && /(\/\s*orang|per\s+orang|per\s+menu)/.test(t);
  }

  /* Info kelompok + harga kelompok untuk satu hasil. Menu selain kuliner
     tidak punya kelompok; harganya seperti sebelumnya (tiket wisata
     per orang tetap berlabel "/orang" karena memang satuan tiketnya). */
  function infoKelompokHit(it, menu, p, tampilLabel) {
    if (menu !== 'Kuliner & Oleh²') {
      var hargaLain = hargaUrut(it);
      return { kel: null, harga: hargaLain, hargaNilai: hargaLain ? hargaLain.nilai : null, tampilLabel: false, paketHemat: false };
    }
    var kel = kelompokEntri(it);
    var kelompokHarga = (p.kelompokKuliner && kel.semua.indexOf(p.kelompokKuliner) !== -1)
      ? p.kelompokKuliner : kel.utama;
    var harga = hargaKelompok(it, kelompokHarga);
    var paket = paketHematPerOrang(it);
    /* "/orang" pada label harga kuliner dibuang kecuali paket hemat di
       atas ("±Rp25.000/orang" menjadi "±Rp25.000"); nilai yang dipakai
       mengurutkan termurah tetap sama seperti sebelumnya. */
    if (harga && harga.label && !paket && /\/\s*orang\b/i.test(harga.label)) {
      harga = { nilai: harga.nilai, jenis: harga.jenis,
                label: harga.label.replace(/\s*\/\s*orang\b/gi, '') };
    }
    return { kel: kel, harga: harga, hargaNilai: harga ? harga.nilai : null, tampilLabel: !!tampilLabel, paketHemat: paket };
  }
  /* Ember tampilan satu entri kuliner: kelompok yang diminta bila entri
     memang menjualnya; bahan mentah dan yang belum jelas tampil di ember
     terpisah berlabel (tidak ikut urutan kelompok utama) untuk pertanyaan
     minuman/makanan/bahan; kelompok lain tidak ikut sama sekali (null).
     Pertanyaan umum "kuliner ..." diemberkan menurut kelompok utamanya.
     Nama persis selalu tampil di ember kelompok utamanya sendiri. */
  function emberKelompok(kel, p, persis) {
    if (persis) return kel.utama;
    if (p.kelompokKuliner) {
      if (kel.semua.indexOf(p.kelompokKuliner) !== -1) return p.kelompokKuliner;
      if (kel.utama === 'bahan' && p.kelompokKuliner === 'minuman') return 'bahan';
      if (kel.utama === 'ragu' && (kel.raguUntuk || []).indexOf(p.kelompokKuliner) !== -1) return 'ragu';
      return null;
    }
    if (p.kulinerUmum) return kel.utama;
    return kel.utama;
  }
  function urutEmber(p) {
    if (p.kelompokKuliner) {
      var urut = [p.kelompokKuliner];
      if (p.kelompokKuliner === 'minuman') urut.push('bahan');
      if (p.kelompokKuliner !== 'camilan') urut.push('ragu');
      /* Nama persis kelompok lain tetap tampil sesudahnya. */
      URUT_KELOMPOK.forEach(function (k) { if (urut.indexOf(k) === -1) urut.push(k); });
      return urut;
    }
    return URUT_KELOMPOK.slice();
  }
  function judulEmber(menu, ember, p, en) {
    var judul = menu + ' — ' + JUDUL_KELOMPOK[ember][en ? 1 : 0];
    if (p.kelompokKuliner && ember !== p.kelompokKuliner && (p.urut || p.saringan.length || p.modeJarak)) {
      if (ember === 'bahan' && p.kelompokKuliner === 'minuman') {
        judul += en ? ' (not in the ready-to-drink ranking)' : ' (tidak ikut urutan minuman jadi)';
      } else if (ember === 'ragu') {
        judul += en ? ' (not in the main ranking)' : ' (tidak ikut urutan utama)';
      }
    }
    return judul;
  }
  /* Pisah hasil kuliner yang sudah terurut jadi subkelompok berlabel,
     urutan di dalam tiap kelompok dipertahankan (harga/rating/jarak). */
  function pisahEmber(hits, menu, page, urutMenu, poin, p, en) {
    var perEmber = {};
    hits.forEach(function (h) {
      if (!perEmber[h.ember]) perEmber[h.ember] = [];
      perEmber[h.ember].push(h);
    });
    var hasil = [];
    urutEmber(p).forEach(function (ember, i) {
      if (!perEmber[ember] || !perEmber[ember].length) return;
      hasil.push({
        menu: judulEmber(menu, ember, p, en), menuAsal: menu, subKelompok: ember,
        page: page, hits: perEmber[ember], urut: urutMenu + i / 100, poin: poin,
        persis: perEmber[ember].some(function (h) { return h.persis; }),
        namaKuat: perEmber[ember].some(function (h) { return h.namaKuat; })
      });
    });
    return hasil;
  }
  /* Catatan jujur pemisahan kelompok: berapa entri kelompok lain yang
     tidak ikut, dan bila kata spesifik (kerupuk/topping/kopi bubuk) belum
     ada entri yang menyebutnya di data. */
  function catatanKelompok(IDX, p, en, terbuang) {
    var catatan = [];
    if (p.kelompokKuliner && terbuang > 0) {
      var saran = {
        lengkap: ['cari “camilan” atau “kopi” untuk kelompok itu',
                  'try “camilan” or “kopi” for those groups'],
        camilan: ['cari “makanan” atau “kopi” untuk kelompok itu',
                  'try “makanan” or “kopi” for those groups'],
        minuman: ['cari “makanan” atau “camilan” untuk kelompok itu',
                  'try “makanan” or “camilan” for those groups'],
        bahan: ['cari “kopi” untuk minuman jadi siap minum',
                'try “kopi” for ready-to-drink coffee']
      }[p.kelompokKuliner];
      catatan.push(en
        ? terbuang + ' entries from other groups are not in this ranking; ' + saran[1]
        : terbuang + ' entri kelompok lain tidak ikut urutan ini; ' + saran[0]);
    }
    var kuliner = null;
    IDX.forEach(function (g) { if (g.menu === 'Kuliner & Oleh²') kuliner = g; });
    if (kuliner) {
      ['kerupuk', 'krupuk', 'topping'].forEach(function (w) {
        if (p.kataIsi.indexOf(w) === -1) return;
        var ada = kuliner.items.some(function (it) {
          return (it[0] + ' ' + it[2] + ' ' + String(it[3] || '') + ' ' + String(it[10] || '')).toLowerCase().indexOf(w) !== -1;
        });
        if (!ada) {
          catatan.push(en
            ? 'no entry mentioning “' + w + '” is recorded yet; the snacks group below is the closest recorded group'
            : 'belum ada entri yang menyebut “' + w + '” di data; kelompok camilan di bawah adalah kelompok terdata terdekat');
        }
      });
      if (p.kataIsi.indexOf('kopibubuk') !== -1) {
        var adaBahan = kuliner.items.some(function (it) {
          return kelompokEntri(it).semua.indexOf('bahan') !== -1;
        });
        if (!adaBahan) {
          catatan.push(en
            ? 'no ground-coffee/bean/raw-ingredient entry is recorded yet; anything shown is labelled as not yet clear, not as a ready-to-drink drink'
            : 'belum ada entri kopi bubuk/biji/bahan mentah yang terdata; yang tampil ditandai belum jelas, bukan sebagai minuman jadi');
        }
      }
    }
    return catatan;
  }

  function cariAcuan(IDX, q) {
    var frasaUtuh = frasaSinonim(q);
    var token = frasaUtuh ? frasaUtuh.split(' ') : [];
    var i, j;
    /* Nama persis satu entri: pencarian nama, bukan pencarian jarak. */
    for (i = 0; i < IDX.length; i++) {
      for (j = 0; j < IDX[i].items.length; j++) {
        if (norm(IDX[i].items[j][0]) === frasaUtuh) return null;
      }
    }
    var penanda = -1;
    for (i = 0; i < token.length; i++) {
      if (PENANDA_JARAK[token[i]]) { penanda = i; break; }
    }
    if (penanda === -1) return null;
    var mulai = penanda + 1;
    while (mulai < token.length && (token[mulai] === 'dengan' || token[mulai] === 'dari' || token[mulai] === 'ke' || token[mulai] === 'di' || token[mulai] === 'to' || token[mulai] === 'the' || token[mulai] === 'a' || token[mulai] === 'an')) mulai++;
    /* Kata pengisi di depan nama acuan dilewati ("near Lawang station",
       "dekat daerah stasiun"): acuannya kata sesudahnya. */
    while (mulai + 1 < token.length && BUANG[token[mulai]]) mulai++;
    /* Lewati kata penjelas kategori di depan nama acuan ("wisata VNR"). */
    var dilewati = 0;
    while (dilewati < 2 && mulai + 1 < token.length && PENJELAS_ACUAN[token[mulai]]) { mulai++; dilewati++; }
    if (mulai >= token.length) return null;

    var terbaik = null;
    var maksPanjang = Math.min(token.length - mulai, 6);
    for (var panjang = 1; panjang <= maksPanjang; panjang++) {
      var frasa = token.slice(mulai, mulai + panjang).join(' ');
      /* Frasa yang isinya hanya kata pengisi/penjelas bukan nama tempat. */
      if (token.slice(mulai, mulai + panjang).every(function (w) { return BUANG[w] || PENJELAS_ACUAN[w]; })) continue;
      var cocokFrasa = [];
      IDX.forEach(function (g, gi) {
        g.items.forEach(function (it, ii) {
          var nama = norm(it[0]);
          var mutu = nama === frasa ? 3
            : nama.indexOf(frasa + ' ') === 0 ? 2
            : (' ' + nama + ' ').indexOf(' ' + frasa + ' ') !== -1 ? 1 : 0;
          if (mutu) cocokFrasa.push({ item: it, menu: g.menu, page: g.page, mutu: mutu, panjang: panjang, urutMenu: gi, urut: ii });
        });
      });
      if (!cocokFrasa.length) continue;
      var mutuTerbaik = Math.max.apply(null, cocokFrasa.map(function (c) { return c.mutu; }));
      var selevel = cocokFrasa.filter(function (c) { return c.mutu === mutuTerbaik; });
      /* Frasa umum yang cocok ke banyak tempat ("hotel", "villa",
         "guest house") terlalu ambigu untuk dijadikan acuan jarak. */
      if (mutuTerbaik < 3 && selevel.length > 4) continue;
      selevel.forEach(function (c) {
        var pin = titikPin(c.item);
        var calon = {
          item: c.item, menu: c.menu, page: c.page, nama: c.item[0],
          lat: pin ? pin[0] : null, lng: pin ? pin[1] : null,
          mutu: c.mutu, panjang: c.panjang, urutMenu: c.urutMenu, urut: c.urut,
          kataNama: norm(c.item[0]).split(' ').length
        };
        if (!terbaik ||
            calon.mutu > terbaik.mutu ||
            (calon.mutu === terbaik.mutu && calon.panjang > terbaik.panjang) ||
            (calon.mutu === terbaik.mutu && calon.panjang === terbaik.panjang && calon.lat !== null && terbaik.lat === null) ||
            (calon.mutu === terbaik.mutu && calon.panjang === terbaik.panjang && (calon.lat !== null) === (terbaik.lat !== null) && calon.kataNama < terbaik.kataNama) ||
            (calon.mutu === terbaik.mutu && calon.panjang === terbaik.panjang && (calon.lat !== null) === (terbaik.lat !== null) && calon.kataNama === terbaik.kataNama && calon.urutMenu < terbaik.urutMenu)) {
          terbaik = calon;
        }
      });
    }
    if (!terbaik) return null;
    terbaik.sisa = token.slice(0, penanda).concat(token.slice(mulai + terbaik.panjang)).join(' ');
    return terbaik;
  }

  /* Typo ringan satu huruf pada kata panjang dikoreksi ke kata yang
     dikenal (kata aturan, kata pengisi, atau kata di nama tempat),
     mis. "penginpan" -> "penginapan", "termurh" -> "termurah",
     "wonosri" -> "wonosari". Hanya kata >= 6 huruf yang belum dikenal
     dan hanya bila ada tepat satu calon berjarak satu huruf (atau tukar
     dua huruf bersebelahan); kata nyata yang mirip ("mudah") tidak
     dikoreksi. Pertanyaan aslinya tidak diubah untuk tautan tujuan. */
  var KATA_NYATA = { mudah: 1, susah: 1, cepat: 1, lambat: 1, besar: 1, dengan: 1, jangan: 1, bukan: 1, tanpa: 1 };
  function jarakSatu(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0, j = 0, beda = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      beda++;
      if (beda > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else {
        /* tukar dua huruf bersebelahan dihitung satu typo */
        if (a[i] === b[j + 1] && a[i + 1] === b[j]) { i += 2; j += 2; }
        else { i++; j++; }
      }
    }
    if (i < a.length || j < b.length) beda++;
    return beda <= 1;
  }
  function koreksiTypo(IDX, q) {
    var token = norm(q).split(' ').filter(Boolean);
    if (!token.length) return q;
    var kenal = {};
    ATURAN.forEach(function (r) { r.kata.forEach(function (w) { kenal[w] = 1; }); });
    for (var b in BUANG) kenal[b] = 1;
    ['dekat', 'sekitar', 'terdekat', 'sebelah', 'samping', 'berdekatan', 'nearby',
     'tanpa', 'bukan', 'jangan', 'paling'].forEach(function (w) { kenal[w] = 1; });
    IDX.forEach(function (g) {
      g.items.forEach(function (it) {
        norm(it[0]).split(' ').forEach(function (w) { if (w) kenal[w] = 1; });
      });
    });
    var berubah = false;
    var hasil = token.map(function (w) {
      if (w.length < 6 || kenal[w] || KATA_NYATA[w] || aturanUntuk(batang(w))) return w;
      var calon = [];
      for (var k in kenal) {
        if (k.length >= 5 && jarakSatu(w, k)) calon.push(k);
      }
      if (calon.length === 1) { berubah = true; return calon[0]; }
      return w;
    });
    return berubah ? hasil.join(' ') : q;
  }

  /* Catatan jujur singkat yang benar-benar ditampilkan (satu-dua kalimat,
     bukan blok penjelasan): dari aturan yang datanya belum ada, ditambah
     kasus khusus yang baru ketahuan sesudah hasil dibuat. */
  function catatanJujurUntuk(IDX, p, groups, en) {
    var catatan = (p.catatan || []).slice();
    function tambah(id, enTeks) {
      var teks = en ? enTeks : id;
      if (catatan.indexOf(teks) === -1) catatan.push(teks);
    }
    if (p.kataIsi.indexOf('pecel') !== -1) {
      var adaPecel = IDX.some(function (g) {
        return g.items.some(function (it) {
          return (it[0] + ' ' + it[2] + ' ' + String(it[3] || '')).toLowerCase().indexOf('pecel') !== -1;
        });
      });
      if (!adaPecel) tambah(
        'Belum ada entri yang menyebut “pecel” di data; coba “makanan” untuk seporsi lengkap yang terdata.',
        'No entry mentioning “pecel” is recorded yet; try “food” for recorded full meals.');
    }
    if (p.saringan.length) {
      /* Syarat/fasilitas adalah saringan keras: jelaskan kenapa daftarnya
         pendek/kosong, supaya tidak dikira tempat lain ikut disembunyikan
         tanpa alasan. */
      var syarat = p.saringan.map(function (x) {
        return (LABEL_SARINGAN[x] || [x, x])[en ? 1 : 0];
      }).join(en ? ' + ' : ' + ');
      var adaTakCocok = groups.some(function (g) {
        return g.hits.some(function (h) { return !h.sarCocok; });
      });
      if (!groups.length) {
        tambah(
          'Tidak ada tempat yang tercatat punya ' + syarat + ' di data situs untuk pencarian ini, jadi tidak ada hasil yang ditampilkan. Tempat yang fasilitasnya belum tercatat tidak ikut muncul — belum tercatat bukan berarti pasti tidak ada. Coba longgarkan syaratnya, misalnya cari kategorinya saja.',
          'No place is recorded as having ' + syarat + ' in the site data for this search, so no results are shown. Places whose facilities are not recorded yet are not listed — not recorded does not necessarily mean unavailable. Try loosening the requirement, e.g. search the category alone.');
      } else {
        tambah(
          'Hanya tempat yang tercatat punya ' + syarat + ' di data situs yang ditampilkan; yang belum tercatat tidak ikut muncul (belum tercatat bukan berarti pasti tidak ada).' +
            (adaTakCocok ? ' Tempat yang namanya kamu sebut tetap ditampilkan dengan catatan.' : ''),
          'Only places recorded as having ' + syarat + ' in the site data are shown; places not recorded yet are not listed (not recorded does not necessarily mean unavailable).' +
            (adaTakCocok ? ' A place you named is still shown, with a note.' : ''));
      }
    }
    var kataAcara = ['acara', 'event', 'events', 'festival', 'agenda', 'kegiatan']
      .some(function (w) { return p.kataIsi.indexOf(w) !== -1; });
    if (kataAcara && (p.kataIsi.indexOf('bukahariini') !== -1 || p.kataIsi.indexOf('bukasekarang') !== -1 ||
                      p.kataIsi.indexOf('today') !== -1)) {
      tambah(
        'Data Acara belum punya jadwal bertanggal; yang tampil kegiatan rutin/musiman yang terdata.',
        'Event data has no dated schedule yet; recorded routine/seasonal activities are shown.');
    }
    return catatan.length ? catatan.join(' ') : null;
  }

  /* Cari di seluruh indeks. Hasil terkelompok per menu (urutan menu menurut
     hasil terbaiknya), tiap kelompok terurut relevansi. Tiap hasil membawa
     qParam: kata yang aman dikirim ke halaman menu tujuan — pertanyaan asli
     bila halaman itu memang bisa menyaringnya, kalau tidak nama tempatnya,
     supaya kartu tujuan tidak ikut tersaring hilang.
     Bila ada tempat acuan bertitik pin ("dekat <tempat>"), hasil kategori
     yang diminta diurutkan menurut jarak lurus dari acuan itu (terdekat
     dulu, entri tanpa titik pin paling bawah tanpa jarak) dan tiap hasil
     membawa jarak (meter, atau null) + nama acuan untuk labelnya; halaman
     hasil membatasi tampilan awalnya ke 10 terdekat + tombol tampilkan
     semua. Tanpa kategori yang jelas, semua tempat tampil sebagai satu
     daftar terdekat campuran (tiap hasil membawa menu + halamannya). */
  function cariInti(IDX, q, opsi) {
    var en = bahasaInggris();
    if (IDX && !opsi) q = koreksiTypo(IDX, q);
    var acuan = opsi ? (opsi.acuan || null) : (IDX ? cariAcuan(IDX, q) : null);
    var p = (opsi && opsi.p) ? opsi.p : pahami(acuan ? acuan.sisa : q);
    var kosong = { groups: [], total: 0, paham: p.paham, kataIsi: p.kataIsi,
                   catatanJujur: IDX ? catatanJujurUntuk(IDX, p, [], en) : null,
                   _p: p, _acuan: acuan, _kataGagal: [] };
    if (!IDX) return kosong;
    if (!p.kataIsi.length && !(acuan && acuan.lat !== null)) {
      /* Hanya menyebut acuan tanpa titik pin ("dekat Pasar Lawang"):
         tampilkan tempat acuannya sendiri, bukan halaman kosong. */
      if (acuan && acuan.lat === null) p = pahami(acuan.nama);
      else return kosong;
    }

    /* Kata isi yang tidak ketemu di mana pun (dan bukan kata bermaksud
       kategori/sinonim) menandakan pertanyaan spesifik yang gagal: hasil
       kategori saja tidak boleh menutupi kegagalan itu. */
    var kataGagal = p.kataIsi.filter(function (w) {
      if (aturanUntuk(w) || aturanUntuk(batang(w))) return false;
      for (var i = 0; i < IDX.length; i++) {
        for (var j = 0; j < IDX[i].items.length; j++) {
          var it = IDX[i].items[j];
          if (norm(it[0] + ' ' + it[1] + ' ' + it[2] + ' ' + String(it[3] || '').split('|').join(' ') + ' ' + String(it[12] || '').split('|').join(' ')).indexOf(w) !== -1) return false;
        }
      }
      return true;
    });
    var bolehKategoriSaja = kataGagal.length === 0 && !p.adaSpesifik;
    /* Maksud urutan/saringan ("termurah", "rating tertinggi", "ada parkir"):
       seluruh isi kategori yang diminta ikut tampil supaya yang berdata bisa
       diurutkan/didahulukan dan yang belum berdata jujur di bawah — bukan
       hanya yang kebetulan menyebut kata itu di deskripsinya. */
    var adaMaksud = !!(p.urut || p.saringan.length) && kataGagal.length === 0;
    var maksPoinSemua = 0;
    IDX.forEach(function (g) { maksPoinSemua = Math.max(maksPoinSemua, p.menuPoin[g.menu] || 0); });
    function menuIkutMaksud(menu) {
      if (!adaMaksud || p.adaSpesifik) return false;
      /* Hujan: maksud saringannya (mis. ramah anak) berlaku lintas menu
         yang disebut/diarahkan hujan, bukan hanya kategori terkuat —
         playground indoor & karaoke keluarga harus bisa mengalahkan
         wisata outdoor pada "wisata anak saat hujan". */
      if (p.hujan) return (p.menuPoin[menu] || 0) > 0;
      /* Liburan/natal + keluarga: saringan ramah anak berlaku di Wisata,
         Hiburan, dan Penginapan sekaligus, walau poin urutan kelompoknya
         sengaja dibuat berjenjang. */
      if (p.keluargaLintas) return menu === 'Wisata' || menu === 'Hiburan' || menu === 'Penginapan';
      var poin = p.menuPoin[menu] || 0;
      if (maksPoinSemua >= 40) return poin >= 40;
      if (maksPoinSemua >= 12) return poin === maksPoinSemua;
      return true; /* tanpa kategori: semua menu, mis. "paling hits" */
    }
    /* Kata spesifik ("sewa kamera", "harga sewa motor", "bakso termurah"):
       hasil harus benar-benar menyebut kata/istilah spesifik itu di nama,
       tag, fasilitas, atau deskripsinya — kata umum seperti "sewa" saja
       tidak boleh menarik semua persewaan ke pertanyaan sewa kamera,
       dan sewa sound yang belum terdata hasilnya kosong + catatan. */
    function cocokSpesifik(it) {
      if (!p.kataSpesifik.length) return true;
      if (norm(it[0]) === norm(q)) return true;
      var hay = norm(it[0] + ' ' + it[2] + ' ' + String(it[3] || '').split('|').join(' ') +
                     ' ' + String(it[12] || '').split('|').join(' '));
      return p.kataSpesifik.concat(p.istilahSpesifik || []).some(function (w) {
        var k = norm(w);
        return hay.indexOf(k) !== -1 || hay.indexOf(batang(k)) !== -1;
      });
    }

    /* ---------- Mode jarak: "dekat <tempat acuan>" ---------- */
    if (acuan && acuan.lat !== null) {
      p.modeJarak = true;
      /* Kategori yang diminta: menu berpoin kategori penuh (>= 40, mis.
         "makanan" -> Kuliner, "penginapan" -> Penginapan); kalau tidak ada,
         menu berpoin maksud terkuat ("ngopi" -> Kuliner, "renang" ->
         Wisata + Hiburan). Tanpa maksud kategori sama sekali: campuran
         semua menu. */
      var maksPoin = 0, menuTarget = [];
      IDX.forEach(function (g) {
        var poin = p.menuPoin[g.menu] || 0;
        if (poin > maksPoin) maksPoin = poin;
      });
      if (p.keluargaLintas) {
        /* Liburan/natal + keluarga dekat suatu tempat: ketiga menu ramah
           anaknya tetap ikut, diurutkan jarak di kelompoknya masing-masing. */
        menuTarget = ['Wisata', 'Hiburan', 'Penginapan'];
      } else if (maksPoin >= 40) {
        menuTarget = IDX.filter(function (g) { return (p.menuPoin[g.menu] || 0) >= 40; }).map(function (g) { return g.menu; });
      } else if (maksPoin >= 12) {
        menuTarget = IDX.filter(function (g) { return (p.menuPoin[g.menu] || 0) === maksPoin; }).map(function (g) { return g.menu; });
      }
      var campuran = !menuTarget.length;
      function urutJarak(a, b) {
        /* Saringan keras sudah membuang yang tidak tercatat cocok; sisa
           pengecualian tempat bernama ditaruh sesudah yang cocok, di
           dalamnya tetap urut jarak. Maksud urutan harga/rating tidak
           mengalahkan jarak — datanya ditampilkan di tiap hasil. */
        if (p.saringan.length && a.sarCocok !== b.sarCocok) return a.sarCocok ? -1 : 1;
        if (a.jarak === null && b.jarak === null) return b.skor - a.skor || a.urut - b.urut;
        if (a.jarak === null) return 1;  /* tanpa titik pin: paling bawah */
        if (b.jarak === null) return -1;
        return a.jarak - b.jarak || b.skor - a.skor || a.urut - b.urut;
      }
      var namaAcuanNorm = norm(acuan.nama);
      var titikAcuan = [acuan.lat, acuan.lng];
      var kataNamaJarak = p.kataIsi.filter(function (w) {
        return !aturanUntuk(w) && !aturanUntuk(batang(w));
      });
      var groupsJarak = [], totalJarak = 0, adaTanpaPin = false, terbuangJarak = 0;
      var hitsCampuran = [];
      IDX.forEach(function (g, gi) {
        if (!campuran && menuTarget.indexOf(g.menu) === -1) return;
        var hits = [];
        g.items.forEach(function (it, ii) {
          if (norm(it[0]) === namaAcuanNorm) return; /* tempat acuannya sendiri bukan hasil */
          var s = skorEntri(it, g.menu, p);
          if (!s || !cocokSpesifik(it)) return;
          if (campuran) {
            /* Tanpa kata isi lain: semua tempat. Ada kata sifat ("murah
               dekat VNR"): hanya yang cocok kata itu. */
            if (p.kataIsi.length && !s.cocok) return;
          } else {
            if (!s.cocok && !(bolehKategoriSaja && (p.menuPoin[g.menu] || 0) >= 40) && !menuIkutMaksud(g.menu)) return;
            if (s.skor < 10 && !menuIkutMaksud(g.menu)) return;
          }
          /* Kelompok kuliner dipisah juga di mode jarak: "makanan dekat
             VNR" hanya seporsi lengkap terdekat (kafe/oleh-oleh tidak
             ikut), "kuliner dekat VNR" berkelompok berlabel. */
          var kelInfoJ = infoKelompokHit(it, g.menu, p, true);
          var emberJ = null;
          if (kelInfoJ.kel && !campuran && (p.kelompokKuliner || p.kulinerUmum)) {
            emberJ = emberKelompok(kelInfoJ.kel, p, false);
            if (!emberJ) { terbuangJarak++; return; }
          }
          var sar = saringanCocok(it, p);
          /* Saringan keras juga di mode jarak: "penginapan kolam renang
             dekat stasiun" hanya penginapan berkolam terdata, diurutkan
             jarak. Tempat yang namanya disebut sendiri tetap tampil. */
          var namaKuatJarak = kataNamaJarak.length > 0 && kataNamaJarak.every(function (w) {
            return norm(it[0]).indexOf(w) !== -1;
          });
          if (p.saringan.length && !sar.cocok && !namaKuatJarak) return;
          var pin = titikPin(it);
          var jarak = pin ? jarakMeter(titikAcuan, pin) : null;
          if (jarak === null) adaTanpaPin = true;
          hits.push({
            item: it, menu: g.menu, page: g.page, skor: s.skor, urut: ii, qParam: it[0], jarak: jarak,
            sarCocok: sar.cocok, keterangan: keteranganHit(it, p, en, sar, kelInfoJ),
            hargaNilai: kelInfoJ.hargaNilai, ember: emberJ,
            kelompok: kelInfoJ.kel ? kelInfoJ.kel.utama : null
          });
        });
        if (campuran) { hitsCampuran = hitsCampuran.concat(hits); return; }
        if (hits.length) {
          hits.sort(urutJarak);
          totalJarak += hits.length;
          if (g.menu === 'Kuliner & Oleh²' && (p.kelompokKuliner || p.kulinerUmum)) {
            pisahEmber(hits, g.menu, g.page, gi, p.menuPoin[g.menu] || 0, p, en)
              .forEach(function (sub) { groupsJarak.push(sub); });
          } else {
            groupsJarak.push({ menu: g.menu, page: g.page, hits: hits, urut: gi, poin: p.menuPoin[g.menu] || 0 });
          }
        }
      });
      if (campuran) {
        hitsCampuran.sort(urutJarak);
        totalJarak = hitsCampuran.length;
        if (hitsCampuran.length) {
          groupsJarak.push({
            menu: en ? 'Nearest to ' + acuan.nama : 'Terdekat dari ' + acuan.nama,
            page: null, hits: hitsCampuran, urut: 0, poin: 0, campuran: true
          });
        }
      } else {
        groupsJarak.sort(function (a, b) { return b.poin - a.poin || a.urut - b.urut; });
      }
      var pahamJarak = [en
        ? '“near ' + acuan.nama + '” → ' + (campuran ? 'all places' : menuTarget.join(' & ')) +
          ' sorted nearest first from ' + acuan.nama + ' (approximate straight-line distance from its pin point)'
        : '“dekat ' + acuan.nama + '” → ' + (campuran ? 'semua tempat' : menuTarget.join(' & ')) +
          ' diurutkan dari yang terdekat ke ' + acuan.nama + ' (jarak lurus perkiraan dari titik pinnya)'];
      p.paham.forEach(function (t) {
        if (pahamJarak.length < 6 && pahamJarak.indexOf(t) === -1) pahamJarak.push(t);
      });
      if (p.urut) {
        pahamJarak.push(en
          ? 'distance stays the main order; recorded price/rating is shown on each result'
          : 'urutan jarak tetap yang utama; harga/rating terdata ditampilkan di tiap hasil');
      }
      if (p.saringan.length) {
        var semuaHitsJarak = groupsJarak.reduce(function (a, g) { return a.concat(g.hits); }, []);
        catatanData(semuaHitsJarak, { saringan: p.saringan }, en).forEach(function (t) { pahamJarak.push(t); });
      }
      if (adaTanpaPin) {
        pahamJarak.push(en
          ? 'places without a pin point in the site data are listed last, without a distance'
          : 'yang titik pinnya belum ada di data situs ditaruh paling bawah, tanpa jarak');
      }
      catatanKelompok(IDX, p, en, terbuangJarak).forEach(function (t) { pahamJarak.push(t); });
      return {
        groups: groupsJarak, total: totalJarak, paham: pahamJarak,
        kataIsi: p.kataIsi, kataGagal: kataGagal,
        disclaimerHarga: disclaimerHarga(groupsJarak, p, en),
        catatanJujur: catatanJujurUntuk(IDX, p, groupsJarak, en),
        modeJarak: true, acuan: { nama: acuan.nama, menu: acuan.menu }, batasAwal: 10,
        _p: p, _acuan: acuan, _kataGagal: kataGagal
      };
    }

    var groups = [], total = 0, terbuang = 0;
    var banding = bandingUrut(p);
    /* Label kelompok tampil bila pertanyaan soal kuliner/kelompoknya atau
       ada maksud urutan/saringan; pengelompokan tampilan untuk kelompok
       spesifik selalu, untuk "kuliner" umum bila ada maksudnya. */
    /* Kata nama: kata isi yang bukan kata maksud/aturan (mis. "onde2",
       "asril park" pada "onde2 buka sekarang"). Entri yang namanya memuat
       semua kata itu adalah tempat yang memang dicari pengunjung, jadi
       tetap di atas walau ada saringan/urutan maksud. */
    var kataNama = p.kataIsi.filter(function (w) {
      return !aturanUntuk(w) && !aturanUntuk(batang(w));
    });
    var tampilLabelKelompok = !!(p.kelompokKuliner || p.kulinerUmum || adaMaksud);
    var pisahKuliner = !!(p.kelompokKuliner || (p.kulinerUmum && adaMaksud));
    IDX.forEach(function (g, gi) {
      /* Kategori disebut + maksud urutan/saringan: fokus ke kategori itu
         saja ("wisata termurah", "kafe 24 jam" tidak dicampuri menu lain). */
      if (adaMaksud && !p.hujan && !p.keluargaLintas && maksPoinSemua >= 12 && (p.menuPoin[g.menu] || 0) < maksPoinSemua &&
          !g.items.some(function (it) { return norm(it[0]) === norm(q); })) return;
      var hits = [];
      g.items.forEach(function (it, ii) {
        var s = skorEntri(it, g.menu, p);
        if (!s || !cocokSpesifik(it)) return;
        if (!s.cocok && !(bolehKategoriSaja && !p.tahunBaru && p.menuPoin[g.menu] >= 40) && !menuIkutMaksud(g.menu)) return;
        if (s.skor < 10 && !menuIkutMaksud(g.menu)) return;
        var hay = norm(it[0] + ' ' + it[1] + ' ' + it[2] + ' ' + String(it[3] || '').split('|').join(' '));
        var qAman = p.kataIsi.every(function (w) { return hay.indexOf(w) !== -1; });
        var sar = saringanCocok(it, p);
        var persis = norm(it[0]) === norm(q);
        var namaKuat = kataNama.length > 0 && kataNama.every(function (w) {
          return norm(it[0]).indexOf(w) !== -1;
        });
        /* Tahun baru/natal diarahkan ke hiburan malam, kafe buka malam,
           acara, dan penginapan: menu lain (persewaan 24 jam, wisata,
           sejarah) tidak ikut hanya karena tag/jamnya, kecuali kategori
           itu memang disebut sendiri ("wisata tahun baru") atau namanya
           disebut pengunjung. */
        if (p.tahunBaru && !persis && !namaKuat &&
            ['Hiburan', 'Acara', 'Kuliner & Oleh²', 'Penginapan'].indexOf(g.menu) === -1 &&
            (p.menuPoin[g.menu] || 0) < 40) return;
        /* SARINGAN KERAS syarat/fasilitas: bila pertanyaan menyebut syarat
           tertentu (kolam renang, wifi, parkir, musholla, ramah anak,
           syariah, AC, sarapan, view, buka malam, dll — ID maupun EN),
           hanya tempat yang datanya tercatat memenuhi SEMUA syarat itu
           yang ditampilkan. Yang tanpa fasilitas itu tidak ikut muncul
           di bawah. Pengecualian hanya tempat yang namanya disebut
           sendiri oleh pengunjung (persis/namaKuat): tetap tampil dengan
           catatan jujur di keterangannya. */
        if (p.saringan.length && !sar.cocok && !persis && !namaKuat) return;
        /* Pemisahan kelompok kuliner: "makanan termurah" hanya seporsi
           lengkap yang diurutkan, camilan/kerupuk/topping/minuman/bahan
           tidak ikut; bahan mentah & yang belum jelas tampil terpisah
           berlabel untuk pertanyaan minuman/makanan. */
        var kelInfo = infoKelompokHit(it, g.menu, p, tampilLabelKelompok && !persis);
        var ember = null;
        if (kelInfo.kel && pisahKuliner) {
          ember = emberKelompok(kelInfo.kel, p, persis);
          if (!ember) { terbuang++; return; }
        }
        hits.push({
          item: it, skor: s.skor, urut: ii, qParam: qAman ? String(q).trim() : it[0],
          persis: persis, namaKuat: namaKuat, sarCocok: sar.cocok,
          keterangan: keteranganHit(it, p, en, sar, kelInfo),
          hargaNilai: kelInfo.hargaNilai, ember: ember,
          kelompok: kelInfo.kel ? kelInfo.kel.utama : null
        });
      });
      if (hits.length) {
        hits.sort(function (a, b) {
          if (a.persis !== b.persis) return a.persis ? -1 : 1; /* nama persis selalu atas */
          if (a.namaKuat !== b.namaKuat) return a.namaKuat ? -1 : 1; /* nama yang disebut pengunjung sesudahnya */
          if (p.saringan.length && a.sarCocok !== b.sarCocok) return a.sarCocok ? -1 : 1; /* pengecualian bernama sesudah yang cocok */
          if (banding) return banding(a, b);
          return b.skor - a.skor || a.urut - b.urut;
        });
        total += hits.length;
        if (g.menu === 'Kuliner & Oleh²' && pisahKuliner) {
          pisahEmber(hits, g.menu, g.page, gi, p.menuPoin[g.menu] || 0, p, en)
            .forEach(function (sub) { groups.push(sub); });
        } else {
          groups.push({
            menu: g.menu, page: g.page, hits: hits, urut: gi, poin: p.menuPoin[g.menu] || 0,
            persis: hits.some(function (h) { return h.persis; }),
            namaKuat: hits.some(function (h) { return h.namaKuat; })
          });
        }
      }
    });
    /* Nama persis satu entri selalu paling atas; sesudah itu menu yang
       memang disebut pengunjung (mis. "kuliner ..."), baru menurut hasil
       terbaik tiap menu (menurut kunci urutan bila ada maksud urutan). */
    groups.sort(function (a, b) {
      var d = (b.persis ? 1 : 0) - (a.persis ? 1 : 0) ||
              (b.namaKuat ? 1 : 0) - (a.namaKuat ? 1 : 0);
      if (d) return d;
      /* Hujan/tahun baru: kelompok dengan hasil terbaik di atas (indoor /
         buka paling malam), bukan kategori yang kebetulan disebut —
         "wisata anak saat hujan" dipimpin Hiburan indoor, bukan Wisata. */
      if ((p.hujan || p.tahunBaru) && !(a.menuAsal && a.menuAsal === b.menuAsal)) {
        return b.hits[0].skor - a.hits[0].skor || b.poin - a.poin || a.urut - b.urut;
      }
      d = b.poin - a.poin;
      if (d) return d;
      /* Subkelompok kuliner urutannya tetap makanan lengkap, camilan,
         minuman jadi, pasar, bahan, belum jelas — harga camilan yang
         lebih murah tidak boleh melompati kelompok makanan lengkap di
         pertanyaan "kuliner termurah". */
      if (a.menuAsal && a.menuAsal === b.menuAsal) return a.urut - b.urut;
      if (banding && !a.persis && !b.persis) return banding(a.hits[0], b.hits[0]) || a.urut - b.urut;
      return b.hits[0].skor - a.hits[0].skor || a.urut - b.urut;
    });
    var pahamAkhir = p.paham.slice();
    if (adaMaksud && groups.length) {
      var semuaHits = groups.reduce(function (a, g) { return a.concat(g.hits); }, []);
      /* Catatan berdata dihitung dari kelompok utama yang diurutkan;
         ember bahan/belum-jelas tidak ikut penyebutnya. */
      var hitsCatatan = p.kelompokKuliner
        ? semuaHits.filter(function (h) { return !h.ember || h.ember === p.kelompokKuliner; })
        : semuaHits;
      catatanData(hitsCatatan, p, en).forEach(function (t) {
        if (pahamAkhir.indexOf(t) === -1) pahamAkhir.push(t);
      });
    }
    if (groups.length) {
      catatanKelompok(IDX, p, en, adaMaksud ? terbuang : 0).forEach(function (t) {
        if (pahamAkhir.indexOf(t) === -1) pahamAkhir.push(t);
      });
    }
    if (acuan && acuan.lat === null) {
      /* Acuan dikenali tapi belum punya titik pin di data situs: jarak
         tidak bisa dihitung dan tidak dikarang — katakan apa adanya. */
      pahamAkhir = [en
        ? '“near ' + acuan.nama + '” → ' + acuan.nama + ' has no pin point in the site data yet, so distances cannot be calculated; results are sorted by relevance'
        : '“dekat ' + acuan.nama + '” → titik pin ' + acuan.nama + ' belum ada di data situs, jadi urutan jarak tidak bisa dihitung; hasil diurutkan menurut relevansi']
        .concat(pahamAkhir).slice(0, 8);
    }
    return {
      groups: groups, total: total, paham: pahamAkhir, kataIsi: p.kataIsi, kataGagal: kataGagal,
      disclaimerHarga: disclaimerHarga(groups, p, en),
      catatanJujur: catatanJujurUntuk(IDX, p, groups, en),
      _p: p, _acuan: acuan, _kataGagal: kataGagal
    };
  }

  /* Gabungan syarat kosong -> hasil terdekat per syarat. Saringan keras
     tetap keras untuk gabungannya: tidak ada tempat yang ditampilkan
     seolah memenuhi semuanya. Tapi halaman kosong juga tidak membantu
     bila tiap syaratnya sendiri-sendiri ada hasilnya ("wisata gratis
     keluarga": gratis 4, ramah anak 6, gabungannya 0) — tampilkan
     keduanya terpisah berlabel syaratnya, dengan catatan jujur bahwa
     belum ada yang tercatat memenuhi semuanya sekaligus. Satu syarat
     saja yang kosong tetap kosong + catatan (mis. sewa sound), dan kata
     spesifik yang tidak ketemu tidak ditutupi hasil terdekat ini. */
  function cari(IDX, q) {
    var hasil = cariInti(IDX, q, null);
    var p = hasil._p;
    if (!IDX || hasil.total > 0 || !p || !p.saringan || p.saringan.length < 2 ||
        (hasil._kataGagal && hasil._kataGagal.length)) return hasil;
    var en = bahasaInggris();
    var groups = [], total = 0, disclaimer = null, pahamSub = null, terlihat = {};
    p.saringan.forEach(function (s) {
      var p2 = {};
      for (var k in p) p2[k] = p[k];
      p2.saringan = [s];
      p2.paham = (p.paham || []).slice();
      var sub = cariInti(IDX, q, { p: p2, acuan: hasil._acuan || null });
      if (!sub.total) return;
      if (!pahamSub) pahamSub = sub.paham;
      if (!disclaimer) disclaimer = sub.disclaimerHarga;
      var label = (LABEL_SARINGAN[s] || [s, s])[en ? 1 : 0];
      sub.groups.forEach(function (g) {
        var hits = g.hits.filter(function (h) {
          var kunci = (h.menu || g.menuAsal || g.menu) + '|' + h.item[0];
          if (terlihat[kunci]) return false;
          terlihat[kunci] = 1;
          return true;
        });
        if (!hits.length) return;
        var g2 = {};
        for (var kk in g) g2[kk] = g[kk];
        g2.hits = hits;
        g2.menu = g.menu + ' (' + (en ? label + ' only' : label + ' saja') + ')';
        groups.push(g2);
        total += hits.length;
      });
    });
    if (!groups.length) return hasil;
    var syarat = p.saringan.map(function (x) {
      return (LABEL_SARINGAN[x] || [x, x])[en ? 1 : 0];
    }).join(' + ');
    var catatan = (p.catatan && p.catatan.length ? p.catatan.join(' ') + ' ' : '') + (en
      ? 'No place is recorded as meeting all of these at once (' + syarat + ') in the site data, so the nearest results are shown separately per requirement — each group only meets the requirement in its label. Not recorded does not necessarily mean unavailable.'
      : 'Belum ada tempat yang tercatat memenuhi semuanya sekaligus (' + syarat + ') di data situs, jadi yang ditampilkan hasil terdekatnya, dipisah per syarat — tiap kelompok hanya memenuhi syarat pada labelnya. Belum tercatat bukan berarti pasti tidak ada.');
    var paham = (hasil.modeJarak && pahamSub ? pahamSub : hasil.paham || []).slice();
    paham.push(en
      ? 'combined requirements empty → nearest results shown separately per requirement'
      : 'gabungan syarat kosong → hasil terdekat ditampilkan terpisah per syarat');
    return {
      groups: groups, total: total, paham: paham.slice(0, 8),
      kataIsi: hasil.kataIsi, kataGagal: hasil.kataGagal,
      disclaimerHarga: disclaimer, catatanJujur: catatan,
      modeJarak: hasil.modeJarak || false, acuan: hasil.acuan, batasAwal: hasil.batasAwal,
      _p: p, _acuan: hasil._acuan, _kataGagal: hasil._kataGagal
    };
  }

  window.VL_PENCARIAN_PINTAR = { cari: cari, pahami: pahami, contoh: CONTOH, formatJarak: formatJarak, kelompokEntri: kelompokEntri };
})();
