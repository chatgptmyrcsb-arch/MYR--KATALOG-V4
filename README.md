# Katalog MYR Furniture (PWA untuk staff)

App katalog design kabinet dapur, wardrobe dan kabinet TV. Mod paparan karusel 3D untuk TV showroom, dan configurator untuk staff di showroom dan di tapak. Boleh install kat telefon macam app, dan boleh dibuka tanpa internet.

## Pasang kali pertama

### A. Terbitkan app (GitHub Pages)

Kali pertama: buat repo `myr-katalog` (Public) dan drag semua isi folder ni ke GitHub ("uploading an existing file").

Lepas tu, bila ada perubahan: double-click **`katalog.bat`**. Dia akan sambung folder ni ke repo (tanya nama akaun sekali je), dan hantar semua perubahan. Web dan app update sendiri dalam 1-2 minit.

Cara manual:


1. Buat repo baru kat GitHub, contoh `myr-katalog`. Repo kena **Public** kalau guna akaun GitHub percuma.
2. Upload semua fail dalam folder ni ke branch `main`. Folder `.github` pun kena masuk sekali.
3. Pergi **Settings → Pages**. Kat bahagian **Source**, pilih **GitHub Actions**.
4. Tunggu tab **Actions** jadi hijau. Link app: `https://NAMA-AKAUN.github.io/myr-katalog/`

### B. Sambung Google (Settings bersama + gambar)

Ikut langkah dalam **PASANG-GOOGLE.md**. Tanpa langkah ni, app tetap jalan, tapi settings cuma disimpan dalam telefon masing-masing dan upload gambar tak boleh.

## App Android (APK) untuk telefon dan TV

Repo ni keluarkan dua benda, macam app CRM:

- **Web (PWA):** `https://NAMA-AKAUN.github.io/myr-katalog/`
- **APK Android:** dibina sendiri oleh GitHub Actions setiap kali folder `android/` berubah, atau bila tekan **Actions → Bina APK → Run workflow**.

Link muat turun APK (tetap, tak berubah):

`https://github.com/NAMA-AKAUN/myr-katalog/releases/download/apk/MYR-Katalog.apk`

APK tu buka web app dari GitHub Pages. Jadi bila web dikemas kini, app dalam telefon dan TV terus dapat versi baru, tak payah install APK semula. APK cuma perlu dibina semula kalau ada perubahan dalam folder `android/`.

**Pasang di telefon Android:** buka link APK dalam Chrome, muat turun, dan tekan fail tu. Kalau keluar amaran, benarkan "Install unknown apps" untuk Chrome.

**Pasang di Android TV / TV box:**

1. Dalam Play Store TV, install app **Downloader**.
2. Buka Downloader, taip link APK, dan tekan Go.
3. Benarkan "Install unknown apps" untuk Downloader bila diminta, kemudian Install.
4. App **Katalog MYR** keluar dalam senarai app TV. Skrin TV tak tidur selagi app dibuka.

Nota keselamatan: fail `android/app/myr.keystore` ialah kunci tandatangan APK. Kalau repo Public, lebih selamat simpan kunci tu sebagai Secret `KEYSTORE_BASE64` (Settings → Secrets → Actions) dan padam fail tu dari repo. Workflow akan guna Secret tu kalau ada. Guna kunci yang sama setiap kali, kalau tidak APK baru tak boleh install atas APK lama.

## Install kat telefon (PWA)

- **Android (Chrome):** buka link app → menu ⋮ → **Install app**.
- **iPhone (Safari):** buka link app → butang Share → **Add to Home Screen**.

## Karusel (skrin utama)

Satu karusel sahaja untuk TV, web, tablet dan phone (`lib/baru.js`). Karusel 3D lama, kad flip dan skrin detail TV lama sudah dibuang (14 Dis). Pilihan `?baru=` dan tanda "Guna karusel baru" dalam Settings juga dibuang.

- Tekan kad: kad membesar jadi panel gambar, kotak material dan graf.
- **QR atas kanan:** ikut design (atau material) yang di tengah. Customer yang imbas hanya dapat design tu (halaman `?lihat`), bukan semua katalog.
- **QR semua katalog** disorok: Settings (PIN) → Paparan TV → **Tunjuk QR**. Tekan Back atau Tutup untuk sorok semula.
- **Video:** upload video di Settings → Gambar & design → **+ Gambar** (had 35MB). Kad yang ada video dapat tanda **▶ Video**. Dalam panel, video duduk selepas gambar; ia main sendiri tanpa bunyi bila dileret ke situ, dan tekan video untuk buka/tutup bunyi. Video baru mungkin perlu beberapa minit sebelum Google Drive siap buat gambar kecilnya. Phone/web: butang **Ubah warna & material** buka configurator; butang Koleksi atau Back balik ke karusel.
- **Phone:** leret kad kiri/kanan, tekan kad untuk gambar penuh, bar bawah untuk Dapur, Wardrobe, TV dan Material. Butang ⚙ untuk Settings.
- **TV / web:** ◀ ▶ tukar design, OK buka, ▼ sekali ke baris gaya, ▼ lagi ke bar kategori, ▲ naik balik, Back tutup.
- **Gerak sendiri:** gambar dalam kad tengah bertukar ikut "Tukar gambar setiap" (semua peranti). Di TV dan web, kalau tiada orang guna 15 saat, kad bergerak ke design seterusnya ikut "Masa berhenti setiap design". Kalau "Tunggu semua gambar" hidup, kad tunggu semua gambarnya habis ditunjuk dulu.
- **Gambar besar dalam panel:** phone leret dengan jari, PC seret dengan mouse atau tekan ‹ › atau ← →, TV tekan ◀ ▶.
- **Panel design** tunjuk terus kotak material: nama, teras papan, kalis banjir atau tidak, graf 4 bar dan 2 kelebihan. Butang **Lapisan material ›** (TV) atau **Lapisan** (phone/web) tukar panel ke senarai lapisan; Back balik ke design.
- **TV tiada butang "Ubah warna & material".** Customer imbas QR dalam panel untuk ubah warna di phone.
- **Back di skrin utama TV:** tekan sekali keluar mesej, tekan lagi dalam 3 saat baru keluar app. App tak muat semula sendiri (versi baru) selagi ada orang guna remote; tunggu 1 minit terbiar.
- **Latar belakang kabur** diambil sekali dari gambar design pertama dan tak bertukar ikut kad (ringan untuk TV). Kad pepejal tanpa bayang; kad sisi digelapkan dengan lapisan hitam nipis.
- **Gambar anatomi material** dalam `lib/img/mat/`: mfc, hpl, nya, 3g, 4g, dan (baru) hdf, ply, 5g, hca, sal. Titik merah pada gambar ikut senarai lapisan dalam `lib/material.js`.
- **Panel material** terus tunjuk graf (Tahan air, Tahan lasak, Pilihan corak, Harga jimat), kelebihan dan senarai lapisan. Di TV, ▲ ▼ skrol panel bila isinya panjang.
- **Baris 📍 pada kad** diambil dari tag projek design (contoh "Siap Jan 2026, Pasir Mas").

## Paparan ikut peranti (auto)

App kesan sendiri jenis peranti. Boleh paksa dalam Settings → Lanjutan → "Jenis peranti".

| Peranti | Apa keluar |
|---|---|
| **TV** | Karusel + QR dengan arahan scan. Tekan gambar: kiri kabinet, kanan keterangan (spesifikasi, kelebihan material, QR). Tekan ▶ atau butang **Ubah warna & material** untuk tukar material, warna dan handle; gambar kiri berubah terus. Back atau **Siap** balik ke keterangan, dan QR bawa pilihan tu ke telefon customer. Pilihan reset bila tukar design, balik ke koleksi atau 90 saat tiada orang guna. Tiada brochure PDF di TV. Remote TV tidak boleh buka Settings. Tekan lama logo MYR 3 saat (tetikus atau skrin sentuh) untuk Sambungan Google, App dan Lanjutan sahaja. Semua setting lain ikut phone dan web. Lagu latar main di TV sahaja. |
| **Phone** | Terus buka katalog (tiada karusel). Tekan material: helaian detail besar keluar dari bawah. |
| **Web (PC / tablet)** | Karusel sebagai pintu masuk, kemudian katalog dua lajur. Tekan material: panel detail besar di tengah. |

Dalam Settings → Material & warna, tekan nama material untuk ubah material dan warnanya sekali.

**Lagu latar (TV sahaja, bunyi sahaja):** Settings → Muzik → **Upload lagu baru**. Atau letak fail bernama `lagu.mp3` dalam folder app dan hantar dengan `katalog.bat`. Lagu terus main bila app APK dibuka di TV dan ulang tanpa henti. Tiada apa keluar di skrin. Link YouTube tak boleh main senyap, jadi guna MP3.

## Cara app kenal TV

1. **APK baru:** app tanya Android sendiri sama ada peranti tu TV (mod TV atau Android TV / Leanback). Kalau ya, app terus guna paparan TV.
2. **APK lama:** kalau app dibuka dalam APK dan skrin melintang yang besar (bukan telefon), app anggap TV. Tablet yang buka APK secara melintang pun akan jadi TV; tukar di Settings kalau tak mahu.
3. **Nama TV atau TV box:** app kenal terus Android TV, Google TV, Samsung (Tizen), LG (webOS), Sony BRAVIA, Sharp AQUOS, Panasonic VIERA, Hisense VIDAA, Xiaomi Mi Box / Mi TV / TV stick, Chromecast, Fire TV, Astro Ulti Box, unifi TV, Coocaa, Skyworth, Changhong, Devant, dan TV box Android biasa (X96, H96, T95, MXQ, TX3).
4. **Jenama TV popular** (Toshiba, TCL, Philips, Haier, Sharp, Panasonic, Hisense, Sony, Samsung, LG, Xiaomi, Realme, Acer, Polytron, Prism, Nokia, Pensonic, Akira, iSonic): dikira TV bila skrin besar melintang dan bukan tablet.
5. **Lain-lain:** Android tanpa "Mobile" dan tanpa skrin sentuh.
6. **Paksa sendiri (paling pasti):** Settings → Lanjutan → **Jenis peranti** → *TV showroom*. Disimpan dalam TV tu sahaja.

## Mod paparan showroom (TV)

TV guna karusel yang sama (lihat bahagian Karusel). Kalau tiada orang guna selama 15 saat, karusel bergerak sendiri. Masa berhenti dan tukar gambar diubah dalam Settings → Paparan TV → **Laju karusel**. Configurator yang dibiar 3 minit (bukan phone) kembali ke karusel.

Cara pasang di TV showroom:

- **Android TV / TV box:** buka link app dalam Chrome, kemudian **Install app**, dan tekan ikon skrin penuh (kanan atas). Skrin tak akan tidur selagi app dibuka.
- **Smart TV lain:** buka link dalam browser TV. Kalau remote tak jalan, guna tetikus wireless.

## Settings (ikon gear, kanan atas)

Settings dikongsi dengan semua staff. Perlu PIN pasukan. **Tiada butang Simpan:** setiap perubahan disimpan sendiri lebih kurang satu saat selepas berhenti menaip. Baris di atas tunjuk "Menyimpan…" atau "Sudah simpan 14:24".

| Kumpulan | Guna untuk |
|---|---|
| **Gambar & design** | Kad bergambar setiap design. Tekan kad untuk ubah: gambar dan nama di atas, lokasi, tahun, tag dan material dalam **Butiran lagi**. Tekan satu gambar untuk jadikan gambar utama, laras atau padam. Tambah design dan gaya baru. |
| **Material & warna** | Material (dengan warnanya sekali), Handle, dan Item tambahan. |
| **Paparan TV** | Tema (7 pilihan) dan latar cerah / gelap, laju karusel, QR semua katalog. |
| **Muzik** | Lagu latar TV, kuat bunyi. |
| **Brochure** | Nama dan telefon sales (peranti ini sahaja), maklumat syarikat (semua staff). |
| **Sambungan Google** | PIN pasukan, uji sambungan, QR untuk sambung peranti lain. |
| **App & kemas kini** | Versi, semak kemas kini, gambar dalam peranti. |
| **Lanjutan** | Bersihkan Drive (video dan lagu lama), jenis peranti, URL Google, link lawatan 360°, tetapan karusel asal. |

- **Carian:** tekan ikon kanta pembesar, taip contoh `lagu`, `pin` atau nama design.
- **Internet putus:** perubahan disimpan dalam peranti dan dihantar sendiri bila internet ada, walaupun app sudah ditutup.
- **Dua staff serentak:** perubahan digabung. Kalau dua orang ubah tempat yang sama, app tanya guna yang mana.
- **Padam:** app tunjuk apa yang akan dipadam dan tanya dulu.

## Gambar dan video

- Butang ✎ sebelah nama design (skrin utama) terus buka kad design tu dalam Settings.
- Dalam kad design: tekan **+ Gambar**, atau drag fail dari PC ke dalam kad.
- **Peratus upload:** panel di bawah tunjuk peratus dan MB sebenar setiap fail. Boleh tutup Settings semasa upload berjalan. Kalau putus, tekan **Cuba lagi**; ia sambung dari bahagian yang sudah sampai. Perlu `Code.gs` 22 Dis 2026 (lihat PASANG-GOOGLE.md); dengan kod lama, app tunjuk bilangan fail sahaja.
- Gambar bertanda **Utama** keluar dahulu dalam karusel TV. Tukar: tekan gambar → **Jadikan gambar utama**.
- Video maksimum 35MB. Video yang dihantar melalui WhatsApp biasanya dah cukup kecil. Video main sendiri tanpa bunyi bila kad dia di tengah karusel.
- **+ Design baru**: untuk projek sebenar yang tak ada dalam senarai. Pilih "Lukisan ikut design" untuk lukisan dan material asas.

## Tag projek dan QR untuk customer

- **Tag projek:** Settings → Gambar & design → buka design → Butiran lagi → **Tag lain**, asingkan dengan koma, contoh `Siap Jan 2026, Pasir Mas, Shaker Ply`. Tag keluar atas kad TV, bawah nama design, dalam brochure dan halaman customer.
- **QR di TV:** penjuru kanan bawah karusel tunjuk QR design yang di tengah. Customer scan, dan terus buka halaman design tu di telefon dia.
- **QR dalam configurator:** butang QR atas gambar. Tunjuk kat customer untuk scan, atau salin link dan hantar.
- **QR dalam brochure:** keluar sekali di bawah.
- Halaman customer cuma tunjuk gambar, video, tag, material dan contact sales. Tiada Settings, dan tiada butang upload.
- Supaya QR jalan untuk semua customer, masukkan URL Google dalam `data.js` (`CONFIG.api`).

## Swatch warna sebenar

Settings → Material & warna → pilih material → tekan satu warna → **Upload gambar swatch** (dari buku sampel). Warna asas dikira sendiri dari gambar tu, dan pintu dalam lukisan dibalut dengan corak gambar tu. Isi **Kod** kalau nak kod pembekal keluar dalam brochure.

## Brochure

1. Isi nama customer dan ukuran (pilihan).
2. Tick **Ada harga** kalau nak letak harga, kemudian isi jumlah dan nota.
3. Tekan **Jana brochure**, kemudian pilih **Muat turun HTML** atau **Cetak / simpan PDF**.

## Warna, saiz tulisan dan jarak

Nilai asas ada dalam `:root` di `styles.css`. Guna nama ini bila tambah gaya baru:

- Warna teks: `--ink` (utama), `--ink2` (kedua), `--mut` (keterangan), `--redt` (tulisan merah atas latar gelap). `--red` kekal untuk butang dan latar.
- Saiz tulisan paling kecil ialah 12px (TV 13px untuk teks biasa). Ada sedikit 11px dalam CSS lama yang tidak kelihatan pada skrin yang diuji.
- Saiz yang dipakai: 12, 13, 14, 15, 16, 18, 20, 22px dan ke atas.
- Jarak (gap/padding): 2, 4, 8, 12, 16, 24, 32px. Jarak 6 dan 10px masih ada di beberapa tempat.
- Bucu (radius): 4, 8, 14, 22, 999px.

## Tab Material

Butang **Material** ada di sebelah Kabinet dapur, Wardrobe dan Kabinet TV, di TV, telefon dan web. Tab ni tunjuk material sahaja, tanpa gambar kabinet:

- Lapisan papan yang dipecahkan (explode view), dengan nama setiap lapisan
- Badge air (contohnya "Tahan lembap harian" dan "Tak kalis banjir"; Aluminium: "Kalis air dan banjir")
- Sehingga 6 kelebihan, dan markah Tahan air harian, Tahan lasak, Pilihan corak, Harga jimat

Web, tablet dan telefon (satu skrin, tak perlu scroll halaman):

- Web / tablet melintang: model 3D di kiri; di kanan butang **Material** (tekan untuk senarai pilihan) dan maklumat dalam tab **Kelebihan · Lapisan · Warna**.
- Telefon / tablet menegak: model 3D di atas, tab maklumat di tengah, butang **Material** di bawah (buka senarai dari bawah). Seret model 3D untuk pusing, cubit (2 jari) untuk zum, ketik 2× untuk balik asal. Tukar material guna butang **Material**. Butang Back tutup senarai dulu.
- TV kekal guna deretan kad material di bawah dan remote.

Remote TV:

| Butang | Fungsi |
|---|---|
| ◀ ▶ | Tukar material |
| ▲ ▼ | Tengok setiap lapisan (▲ di atas sekali: pergi ke tab) |
| OK | Rapat / pecah lapisan |
| Back | Buang pilihan lapisan, tekan lagi untuk keluar |

Kandungan material (lapisan, kelebihan, markah) ada di atas `lib/material.js` (`MATS`, `MOIST`, `EXTRA`). Gambar sebenar untuk lapisan boleh ditambah dalam `PH` (contoh `'hpl-2':'https://...'`). Lapisan tanpa gambar tak tunjuk kotak gambar.

### Kongsi keterangan material kepada customer

- Dalam ruang Material, tekan **Kongsi** (phone, tablet, web). Pilih WhatsApp, atau link disalin kalau menu kongsi tiada.
- Di TV, kod QR ada di penjuru kanan atas ruang Material. Customer imbas dengan phone.
- Link nampak macam `…/?material=mel`. Nama dan nombor sales (dari Settings → Brochure) ikut sekali, untuk butang WhatsApp.
- Halaman tu cuma keterangan: kelebihan, bar penilaian, lapisan, profil pintu, contoh warna dan material lain. Tiada 3D, tiada harga.
- Dari halaman design customer (`?lihat=…`), tekan material, kemudian **Baca keterangan penuh**.
- Teks kelebihan boleh diubah di Settings → Material & warna. Kalau teks lama masih keluar, semak di situ.

## Fail dalam repo

| Fail | Guna untuk |
|---|---|
| `index.html`, `styles.css`, `app.js` | Rupa dan fungsi app |
| `data.js` | Nilai asal: gaya, design, material, warna, handle, item. Juga `CONFIG.api` (URL Google). |
| `lib/tetapan.js` | Settings, simpan sendiri, upload, Bersihkan Drive |
| `lib/muat.js` | Peratus muat turun (360, 3D) dan kad kemas kini app |
| `lib/gerak.js` | Animasi ringan (sentuhan, garis, fokus) |
| `lib/qrcode.js` | Library QR (MIT) |
| `lib/material.js` | Tab Material: data material dan paparan lapisan |
| `draw.js` | Lukisan kabinet yang berubah ikut material, warna dan handle |
| `android/` | Projek app Android (APK) yang buka web app |
| `google/Code.gs` | Kod untuk Google Apps Script (Settings bersama + gambar Drive) |
| `.github/workflows/pages.yml` | Terbit web setiap kali ada push |
| `.github/workflows/build-apk.yml` | Bina APK dan letak dalam Releases |
| `manifest.webmanifest`, `sw.js`, `icons/` | Bahagian PWA (install dan offline) |

### Gambar Material
- `lib/img/mat/` gambar anatomi (pecahan lapisan) setiap material. Tukar fail dengan nama sama untuk kemas kini.
- `lib/img/prof/` gambar profil pintu (`nama.webp` besar, `nama-s.webp` kecil).
- Kedudukan titik merah pada gambar diset dalam `lib/material.js` (dua nombor terakhir setiap lapisan, 0–1).

### Model 3D Material
- `lib/mat3d.js` bina model 3D setiap material ikut gambar anatomi (pelan asal). Guna `lib/three.min.js` (three.js r149, lesen MIT dalam `lib/three-LICENSE.txt`), dimuat hanya bila tab Material dibuka.
- Kalau peranti tiada WebGL, tab Material tunjuk gambar anatomi dalam `lib/img/mat/` sebagai ganti.
- Kad bawah ialah dek bertindih: kad pilihan besar di depan, kad lain bertindih di belakang dan berpusing tanpa hujung.
- Pilih profil atau warna: model 3D rapat jadi satu panel dan warna kemasan bertukar perlahan ke pilihan. Warna dalam `COLS` (lib/material.js) ialah contoh sahaja, bukan senarai stok.
- Shaker HDF: teras HDF HMR hijau satu keping dengan poket Shaker, lapisan cat putih dan primer (terpotong serong bila pecah supaya nampak teras), dan engsel tersembunyi.
- Shaker Aluminium: 4 batang bingkai aluminium potong serong, siku L dengan skru di 4 bucu, jalur getah EPDM, panel tengah ACP beralur, dan engsel.
- Dek kad besar bila sedang pilih (anak panah kiri/kanan, tetikus di atas dek). Tekan OK atau klik kad: dek turun dan mengecil supaya model 3D jadi tumpuan.
- Fokus semua butang (menu atas, configurator, detail TV, Settings, Material) guna gaya "kanta kaca cecair": butang membesar macam di bawah kanta cembung. Saiz ikut butang: kecil lebih besar, kad besar sikit sahaja. Kodnya di hujung app.js (kelas .lz).
- Settings di TV: Sambungan Google, App dan Lanjutan sahaja (tekan lama logo). Tambah material, gambar, detail, upload lagu dan nama sales hanya dari telefon, tablet atau web.
- Kalau tiada sentuhan/butang: 4 saat model pecah semula (explode), kemudian 6 saat (bar merah pada kad) baru gerak ke material seterusnya, dan berulang setiap 6 saat. Masa diubah di `AUTO_WAIT` dan `AUTO_EACH`.
- Dek material kini kipas melengkung: kad potret bergambar penuh, kad tengah ada kanta kaca. Kad berjarak (tidak bertindih), lengkung landai; jarak dan lengkung dalam `place()` lib/material.js (R, TH, push), saiz kad `--cw` dalam styles.css.

### Carousel utama
- Kad tengah jadi kaca cembung (rim terang, pantulan, gambar sedikit membesar) bila dipilih dengan anak panah atau remote, termasuk bila fokus turun ke panel material atau pil gaya. Hilang bila guna tetikus/sentuh.
- Panel material (kiri bawah): material pintu design di tengah. ▼ dari kad untuk fokus, OK buka lapisan dalaman di tab Material.
- Panel QR (kanan bawah) dan panel material guna gaya kaca cembung. QR dikira sejurus selepas kad berhenti, dan disimpan, supaya pusingan lebih ringan.

### Settings
- Susunan sekarang: lihat bahagian **Settings (ikon gear, kanan atas)** di atas.

### Laju buka (semua platform)
- `sw.js` hidang app terus dari simpanan peranti (tidak tunggu internet). Buka kali kedua dan seterusnya: lebih kurang 0.1 saat.
- Bila katalog diterbitkan, GitHub tukar nama simpanan dalam `sw.js`. Versi baru dimuat turun di belakang tabir dan app muat semula sendiri bila selamat: dalam 8 saat pertama selepas buka, atau bila skrin utama sedang rehat.
- Fon Inter dimuat tanpa menyekat paparan pertama. Gambar Google Drive dan fon disimpan berasingan dan tidak dibuang bila versi bertukar.
- Tanpa internet app tetap boleh dibuka (termasuk pautan QR yang pernah dibuka).
- Pil gaya (bawah): 4 sahaja, gelung tanpa hujung (selepas gaya terakhir terus ke yang pertama). Remote: → pada pil terakhir gelongsor satu gaya; anak panah ‹ › untuk tetikus/sentuh. Pil aktif kaca cembung merah, yang lain kaca gelap. Bilangan per halaman: `SSN` dalam app.js.
- Fokus remote/kekunci: cincin putih tebal + cahaya di luar kaca (kelas .lz, kad tengah karusel, kad dek material, profil/warna). Kaca biasa kekal halus, jadi fokus jelas. Pil merah = gaya aktif; cincin putih = tempat fokus sekarang. Bila fokus turun ke panel/pil, kad tengah malap sedikit.
- Panel material (kiri) dan QR (kanan) duduk sama aras: dasar, jarak tepi dan tinggi disamakan (`panEq` dalam app.js), di atas baris pil.
- Bar kategori dalam halaman Material dipin tepat di tempat bar skrin utama (`pinCats` dalam lib/material.js), jadi tidak bergerak bila Material dibuka.
- Bar kategori: tab aktif = kaca cembung lut sinar (tulisan putih); tab yang difokus = kaca cembung putih (tulisan hitam) dengan cincin putih.
- Material 3D: pilih warna atau profil → model rapat, kamera dekat (lebih besar), label dan anak panah pudar, dek turun. 4 saat tanpa tekan apa-apa → kembali ke paparan pecah asal dengan label. Kadar zum: `1.35` dalam `frame()` lib/material.js.
- Kawasan kosong dek kad tidak lagi menghalang klik pada butang warna/profil.
- Pulih sendiri: `sw.js` muat turun fail versi baru dengan alamat unik (`?v=`) supaya semua fail sepadan. Kalau skrip gagal semasa buka, `index.html` buang simpanan app dan muat semula sekali.
- Material: dek kad kini "rak sampel" — satu baris lurus, jubin tepi gambar material sahaja, jubin tengah besar dengan nama di bawah (`#mx-cap`). Kipas lama masih ada: buang kelas `strip` dalam lib/material.js untuk guna semula.
- D-pad Material ikut susun atur skrin: dek (◀ ▶ tukar material) · ▲ ke warna & profil (kanan) · ◀ dari item pertama ke lapisan (kiri) · ▶ dari lapisan balik ke warna · ▼ balik ke dek · ▲ dari atas ke menu · Back balik ke dek, kemudian keluar.
- 3D HPL ikut anatomi HPL Blockboard: HPL atas, gam, teras 7 jalur kayu solid (cincin kayu di hujung, garis gam di antara), HPL pengimbang, tepi ABS. Lapisan MDF/crossband dibuang.
- 3D warna lebih tepat: tanpa tone mapping ACES (warna tak pudar/berubah), lapisan pelindung melamine hampir jernih, tepi ABS ikut warna pilihan, kaca ikut warna sebenar.
- 3D profil lebih jelas: cahaya utama serong dari kiri atas + bayang lembut, jadi alur Shaker, Bead, Reeded, X-panel dan Raised nampak timbul.
- TV (skrin rendah ≤600px): halaman Material kini papar detail penuh di sebelah 3D — kelebihan ✓ (3 teratas), bar penilaian (Tahan air, Tahan lasak, Pilihan corak, Harga jimat), penerangan setiap lapisan (1 baris), profil dan contoh warna; semua muat di atas Rak sampel.
- Settings > Material > Ubah kini sambung ke halaman 3D Material (tab Material & "Lihat lapisan dalaman") dan panel Material di karusel: nama, kalis banjir, kelebihan, bar penilaian ikut Settings. Bahagian baru "Paparan 3D Material": Teras / papan dan Lapisan 3D ("Tajuk: penerangan", satu baris satu lapisan). Kosong = teks asal. Material dipadankan ikut kunci atau nama sama (cth. Kaca 4G).
- Contoh warna di halaman 3D Material kini ikut Settings > Warna, guna palet yang dipilih dalam Ubah material (Palet warna). Nama, warna asas, tanda Kayu dan gambar swatch dipakai; maksimum 8 warna (TV: satu baris).
- Settings > Warna direka semula: palet sebagai tab (dengan titik warna + bilangan), grid petak warna besar, tekan satu warna untuk ubah nama/kod/warna/corak kayu/gambar swatch dalam panel bawah; padam minta pengesahan.
- Material > Ubah: "Warna yang ada untuk material ni" — cip tekan buka/tutup setiap warna palet. Dipakai di konfigurator, TV dan 3D. Shaker Aluminium asal: tiada woodgrain.
- 3D Material: gambar swatch yang di-upload dalam Settings > Warna dibalut terus ke permukaan model 3D (warna asas dipakai sementara gambar dimuat atau jika gagal).
- Tab **Settings** (ikon gear) di bar kategori atas selepas Material — telefon, tablet dan web sahaja (TV: tekan lama logo sahaja). Peranti tanpa PIN: dialog "Masuk Settings" minta PIN pasukan, disemak dengan Google (action `check`). PIN betul disimpan dalam peranti, lepas tu terus masuk tanpa PIN. Semua jalan masuk Settings (gear, sync, pensel ubah) melalui pintu PIN yang sama.
- Gambar karusel lebih tajam: saiz gambar Drive ikut saiz kad sebenar × ketumpatan skrin (1000–2400 px, dulu tetap 1000).
- Settings → Design → gambar → **Laras**: seret untuk pilih bahagian gambar, zum 100–250%, atau "Tunjuk penuh (tak potong)". Bingkai sama bentuk dengan kad karusel. Disimpan dalam `pos` (dikongsi dengan semua peranti) dan dipakai di karusel, TV dan konfigurator.
- Material asal kini ada **Kaca 3G**, **Kaca 4G** dan **Kaca 5G** berasingan dalam Settings → Material (dulu satu "Kaca 3G / 4G / 5G"). Kalau staff dah buat material sendiri dengan nama sama (cth. Kaca 4G), yang asal tak ditambah supaya tiada dua.
- 3D: gambar swatch dimuat dari lh3.googleusercontent.com dulu, kemudian drive.google.com/thumbnail; kalau kedua-dua gagal, warna asas dipakai. Upload gambar warna kini tandakan Settings belum disimpan.
- Karusel pulih sendiri: kalau animasi kembali dari kad tersekat lebih 2.5 saat, app tutup paparan besar dan kembali ke karusel. Saiz kad dikira semula selepas kembali, dan auto-pusing sambung semula ~6 saat selepas kembali.
- Karusel auto: pusing sendiri walaupun peranti setkan 'kurangkan animasi' (Windows Animation effects OFF / Android Remove animations). Lepas disentuh, auto sambung semula ~8 saat kemudian. Nilai 'Masa berhenti' yang pelik diganti 3.5 saat.
- Gambar simpan dalam peranti: TV/web download semua gambar kad di belakang tabir (satu demi satu) dan buka dari peranti selepas itu, walaupun tanpa internet. Gambar yang dibuang dari galeri dipadam dari peranti. Status di Settings: 'Gambar dalam peranti x/y'.
- TV susun A: kad diturunkan dan dikecilkan (kad tepi ~58% kad tengah), jalur info di bawah kad: Material | nama design (2 baris) | QR. Tiada lagi bertindih.
- Pil gaya kekal nampak semasa karusel jalan sendiri; gaya gambar di tengah menyala merah.
- Lagu (lagu.mp3) dan video tidak lagi melalui simpanan app (sw.js): main terus sambil muat turun, sesuai untuk fail besar.
- TV: jalur info direndahkan (label kecil Material dan baris 'Tekan OK' dibuang) supaya kad tengah lebih besar.
- Lagu: link kongsi Google Drive (file/d/.../view) ditukar sendiri jadi link terus fail.
- Lagu upload disimpan di Google Drive: MYR Katalog Gambar → lagu. Bila lagu ditukar dan Simpan ditekan, lagu lama dalam folder tu dipadam sendiri (masuk Sampah Drive).
- Susun C2 (web, tablet, TV): nama design, detail, material + graf rating dalam gambar kad tengah; tag lokasi/tarikh jadi tulisan bersih di kiri atas; bar kemajuan di atas kanan kad; QR "Imbas" di kiri bawah.
- Pil gaya separuh atas tepi bawah gambar, sentiasa di depan; pil gaya semasa bercahaya merah lembut.
- Tablet menegak: kad lebar 90% dengan pil di tepi bawahnya, QR di bawah.
- Settings → TV: Masa berhenti (2–30 s), Tukar gambar dalam satu kad (2–15 s), Tunggu semua gambar dalam kad habis. Setting ni untuk semua peranti (disync).
- Tulisan dalam gambar (nama, detail, material, graf, tag) dikecilkan supaya gambar lebih nampak.
- Tag tarikh · tempat · material kini satu baris kecil di atas tajuk dalam kad tengah; tag di atas-kiri gambar dibuang (web/tablet/TV).
- Lagu dari link Google Drive: guna link muat turun terus (lepas amaran fail besar), cuba link kedua kalau gagal, dan TV tunjuk mesej kalau lagu tetap tak boleh main.
- Tulisan dalam gambar dikecilkan lagi (tajuk, detail, tag, material).
- Gradient gelap di bawah tulisan kini ikut panjang tulisan (kiri bawah sahaja), dengan bayang halus pada tulisan supaya jelas atas gambar terang.
- Mod TV ringan: di TV hanya kad dekat tengah muat gambar, gambar kad 1000px, tiada blur kaca dan bayang besar. Memori gambar turun dari ~370MB ke puluhan MB supaya karusel tak lag.
- Kanta kaca cembung di skrin karusel: fokus remote/keyboard jadi kanta yang meluncur (tulisan nampak membesar), kekal saiz sama bila berhenti, hilang lepas 5 saat; kanta merah meluncur seiring kad berpusing; menu atas pilihan putih padu; gambar dalam kad bertukar dengan zoom lembut.
- Tab Material (web, tablet, telefon): pilih material guna butang + senarai, maklumat dalam tab Kelebihan / Lapisan / Warna. Web: 3D kiri, pilihan kanan. TV tak berubah.
- Skrin design di telefon: butang kamera dibuang; butang + (tambah gambar) dan QR kini di sebelah ✎. Tekan gambar untuk buka paparan penuh dengan keterangan (tag, nama, gaya · detail, material dan markah). Leret terus ke gambar design seterusnya; tutup paparan dan skrin pergi ke design yang terakhir dilihat.
- Paparan gambar penuh (tekan gambar) kini di telefon, tablet dan web. Ia hanya bergerak bila anda leret (atau tekan ‹ › di web); gambar di halaman belakang berhenti bertukar semasa paparan dibuka, dan kekal pada gambar sama bila skrin dipusing. TV dan karusel utama masih bergerak sendiri.
- Telefon: nama design panjang dipendekkan supaya ✎, + dan QR kekal sebaris.
- TV, butang Back: satu tekan = satu langkah (Ubah pilihan → keterangan → koleksi). TV lambat tak lagi terkeluar app. Di skrin utama, tekan Back dua kali untuk keluar (mesej keluar selepas tekan pertama).
- Pil gaya di karusel: pusing ikut jalan paling dekat (gaya sebelah pusing sikit sahaja), tiada lagi satu pusingan penuh.
- Kanta cembung: luncuran lebih licin (tiada lukis semula peta setiap frame, guna transform sahaja), dan kini juga di paparan detail TV (kekal nampak, tak hilang bila idle).
- Kanta cembung kini untuk semua fokus remote/keyboard di TV, web dan tablet: karusel, detail TV, configurator web, skrin Material (kad, lapisan, warna, profil), Settings dan dialog. Kaca fokus lama (.lz) kini hanya di telefon. Di karusel kanta hilang lepas 5 saat; di skrin lain kekal selagi guna remote/keyboard, hilang bila guna tetikus/sentuh. Kotak tulisan (input) guna kaca rata supaya tulisan tak herot.
- **3D Material interaktif (17 Dis):** pilih warna atau profil → model rapat dan terus duduk di **tengah** (label sembunyi). Seret (jari/tetikus) = pusing model; cubit 2 jari atau roda tetikus = zum (0.7×–3×); ketik 2× / klik 2× = balik asal. Papan kekunci: `+` `-` zum, `0` asal, Shift + anak panah pusing. Lepas pengguna pusing/zum, model tunggu 12 saat (`USER_WAIT`) baru balik ke paparan pecah asal. Leret untuk tukar material di phone dibuang (guna butang Material). Kod: `UV` / `resetView` dalam lib/material.js, `VW` dalam lib/mat3d.js.
- **TV 3D Material dibaiki (17 Dis):**
  1. WebGL dibuka dengan tetapan ringan dulu di TV, dan cuba 3 tahap sebelum guna gambar (`mkR` dalam lib/mat3d.js).
  2. Fail 3D gagal dimuat → mod gambar, kemudian cuba semula sendiri setiap 20 saat / bila internet kembali. `three.min.js` disimpan dalam simpanan `myr-lib` (tak dimuat turun semula setiap versi; tukar nama simpanan dalam sw.js kalau three.js dikemas kini).
  3. Label kecil "Mod gambar" bila 3D tak jalan ("peranti ni tak sokong 3D" atau "cuba muat 3D semula…").
  4. GPU TV hilang konteks: model dibina semula sendiri; kalau tak pulih dalam 4 saat, renderer dibuang dan dicuba semula.
  5. TV: bayang biasa (lebih ringan), tiada bayang pada tetapan paling ringan.
  6. Mod gambar kini tetap papar Contoh warna dan boleh dipilih guna remote (gambar tak bertukar warna).
  7. Petunjuk remote bawah ikut apa yang ada untuk material tu. Mod gambar: OK di dek tunjuk lapisan.
  8. QR Material di TV dipindah ke bawah kanan (tak tutup menu atas lagi).
  9. Kanta fokus atas butang warna/profil guna kaca rata (nama tak herot); profil difokus membesar 1.1× sahaja.
  10. **Tahan OK** di TV = Mod pusing: ◀ ▶ pusing, ▲ ▼ zum, OK / Back siap. Balik sendiri lepas 12 saat tiada tekan.

## Cadangan B — fokus & pilihan sekata (TV, web, telefon)
- Satu peraturan di semua peranti: **Fokus = putih** (latar putih tulisan hitam, atau cincin putih). **Dipilih = merah** (garis merah bawah tab, titik merah bawah pil, cincin merah pada profil/warna). Kesan kaca (kanta) tidak dipakai lagi di karusel dan halaman Material.
- TV: karusel (tab kategori atas → kad → gaya), halaman Material jadi baris berlabel (Material, Profil pintu, Contoh warna, Lapisan; ▲▼ tukar baris, ◀▶ pilih). Bar atas Material ikut kedudukan karusel tepat.
- Web/tablet (≥761px): susun atur karusel sama dengan TV — tab kategori di atas tengah, label di bawah logo ("KABINET DAPUR · 21 REKAAN · SEMUA GAYA"), label GAYA atas pil, nombor 1/21 di bawah pil. Anak panah: ▲ tab, ▼ gaya. Halaman Material guna bar atas yang sama, tab Kelebihan/Lapisan/Warna bergaris merah.
- Telefon: tab bawah kekal (bar merah kecil atas ikon dipilih), cip gaya titik merah, tab Material atas bergaris merah.
- Detail: butang "Ubah warna & material" tak lagi terkeluar tulisan di skrin sempit.

## Kemas kini UI (Disember 2026)
- **3D**: tidak lagi hilang sekejap semasa tekan & pusing (punca: nama kelas `mxgrab` bertembung dengan gaya pemegang sheet; kini `mxdrag`).
- **Phone – karusel**: bar bawah kekal di bawah, gaya TV (teks, garis merah = dipilih, putih = fokus).
- **Phone – Material**: jalur material di atas bar bawah; tekan 3D → 3D besar, yang lain turun; tarik/tekan pemegang putih untuk kembali.
- **Konfigurator**: langkah bertab (Gaya, Design, Material, Warna, Handle, Profil, Aksesori, Brochure) + bar "Seterusnya ›" di bawah.
- **Settings**: tab bergaris merah, bar "Simpan / Buang" muncul bila ada perubahan, senarai Design ringkas, **+ Gaya** untuk tambah gaya baru, tab **Peranti ini** (URL/PIN dalam "Lanjutan").


## Lawatan kilang 360° dalam app (Disember 2026)
- Tab "Kilang 360°" kini buka paparan 360° sendiri (tak lagi iframe). Versi TV siap dulu.
- Skrin 1: senarai 8 bahagian (◀ ▶ pilih, OK mula berjalan). Skrin 2: pandangan orang pertama
  (◀ ▶ pusing, ▲ maju, ▼ undur, OK info, Back senarai). Panduan butang menyala bila ditekan dan hilang sendiri lepas 4 saat. Peta dibuang (boleh hidupkan semula: map:1 dalam TOURS, lib/kilang.js).
- Tak disentuh 30 saat: lawatan main sendiri.
- Gambar 360° sebenar kilang dah dimasukkan: kilang/1.jpg … 8.jpg (jalur 4096x1024) + gambar kecil t1…t8.jpg. Cara tukar: kilang/BACA-SAYA.txt.
- Teks stesen: senarai STN_K / STN_S dalam lib/kilang.js.
- Tiada WebGL: guna gambar rata yang bergerak.
- Tab "Showroom 360°" (Disember 2026): 19 ruang showroom, gambar dalam showroom/ (lihat showroom/BACA-SAYA.txt).
  Guna paparan dan butang yang sama macam kilang, tanpa peta. Nama ruang: senarai STN_S dalam lib/kilang.js.
- Phone & web (Disember 2026): skrin berjalan ada butang "‹ Senarai" dan "✕" di atas. Phone: bar bawah besar
  (‹ sebelum · i · seterusnya ›), seret untuk pusing. Web: semua 8 kad kelihatan, petunjuk tetikus (Klik/Seret/Esc),
  gerak tetikus munculkan semula panduan, roda tetikus skrol kad showroom.
- 360 View (Disember 2026): bar atas ada satu tab "360 View"; pilih Kilang / Showroom dalam bar tajuk (TV: tekan ▲).
- Baiki: workflow GitHub Pages kini salin folder kilang/ dan showroom/ (sebelum ni gambar 360 tak sampai ke laman web).
- Baiki: gambar kad yang gagal dimuat kini tukar ke gambar contoh (tak lagi kosong).

## Kemas kini 19 Dis 2026: Back, keluar app, lagu

- **Back remote**: setiap tekan = satu langkah ke belakang (detail → karusel, 360 jalan → senarai → karusel). Di karusel, Back buka dialog **"Keluar dari Katalog MYR?"** (Tidak / Keluar). Fokus mula di **Tidak**, jadi tak terkeluar tak sengaja.
- **Home di TV**: app tutup terus (buka semula mula dari karusel). Perlu APK baru (dibina sendiri lepas push).
- **Lagu latar**: sokong MP3, M4A, AAC, WAV, OGG, OPUS, FLAC. WMA / AMR ditolak dengan pesanan "tukar ke MP3". Kalau link Drive tak main, TV cuba link kedua, kemudian ambil fail melalui Code.gs dan simpan satu salinan dalam TV. Perlu deploy semula Code.gs sekali (lihat PASANG-GOOGLE.md).
- **360 gaya FPS**: tahan ▲ terus jalan stesen demi stesen, tahan ◀ ▶ pusing licin, pandangan lebar paras mata, skrin bersih semasa bergerak. Tak tekan: pusing perlahan. Phone: tahan butang ›. Web: tahan kekunci anak panah.
- **360 toleh kepala**: tekan ◀ / ▶ sekali = kepala menoleh (~40°); tekan lagi arah sama = badan ikut pusing (tiada bunyi); arah bertentangan = pandang depan semula.
- **Nama ruang macam game**: tiada tulisan tetap semasa berjalan. Nama ruang keluar besar di atas bila sampai tempat baru, hilang sendiri lepas ~3 saat.

## Kemas kini 20 Dis 2026: tema karusel, kad besar, lokasi & tahun siap

- **Settings → Paparan TV → Tema karusel**
  - **Asal (kad):** kad bergerak kiri kanan.
    - **Saiz kad Biasa / Besar.** Besar = kad melintang dengan maklumat di tepi gambar (gaya, nama, semua material sesuai, lokasi · tahun siap), dan pill gaya jadi kecil.
    - Gelangsar **Saiz kad besar** (60–100%) untuk kecilkan kad kalau terlalu besar.
  - **Banner besar:** gambar penuh skrin bergerak perlahan, label *Siap tahun · gaya · lokasi*, nama besar, *Material sesuai*, dan butang **Lihat detail**.
    - Lihat detail membuka halaman design yang sama (gambar, Lapisan material, Lihat 3D).
    - ◀ ▶ tukar design, OK buka detail, ▲ kategori, ▼ gaya, Back kembali.
  - Pilihan tema untuk TV dan web. Telefon kekal tema asal.
  - Masa berhenti setiap design dan masa tukar gambar dalam satu design **sama untuk kedua-dua tema**.
  - Simpan = semua TV dapat tema yang sama.
- **Settings → Design → (buka design):** kotak berasingan **Lokasi rumah pelanggan** dan **Tahun siap**, dan **Tag lain** (pilihan).
  - Kosongkan kalau tiada; bahagian itu tak keluar.
  - Lokasi dan tahun keluar di kad, banner, detail, halaman design dan brochure.

## Kemas kini 22 Dis 2026: lebih ringan, lebih laju buka, lencana Google

- **Lebih ringan (terutama TV box):** animasi Google Review dulu berjalan tanpa henti di semua kad (89 animasi serentak). Sekarang:
  - kad ulasan hanya beranimasi bila ia di tengah;
  - gelombang dikurangkan dari 5 ke 3;
  - di TV: tiada gelombang, bintang tak berpusing, tiada kabur kaca dan gumpalan warna dalam paparan QR besar. Tinggal satu kilauan perlahan pada lencana.
- **Lebih laju buka:**
  - gambar kad dimuat turun hanya untuk kad yang dekat dengan tengah (±3), bukan semua 20+ gambar sekali gus;
  - paparan QR Google Review dibina hanya bila mula-mula dibuka;
  - QR atas kanan dilukis sejurus lepas skrin keluar;
  - lagu TV mula 2.5 saat lepas app buka, supaya karusel dan gambar muat dulu.
- **Lencana "Nilaikan kami di Google":**
  - TV: lebih kecil (176×50) dan duduk rapat bawah logo;
  - web dan tablet: sentiasa 12px bawah baris "Kabinet dapur · 21 rekaan", tak lagi tindih;
  - phone: tiada lencana dan tiada kad Google Review.
- **katalog.bat:** nota update diambil terus dari versi app (APPV dalam app.js), dan tetingkap tutup sendiri 8 saat lepas berjaya.
- **Bug gesek kad (phone & tablet) dibetulkan:** sejak 20 Dis, gesek atas kad karusel tak bertukar langsung (kod baru langkau gesek bila jari atas butang, sedangkan setiap kad ialah butang). Sekarang hanya butang lain (anak panah banner) dilangkau; kad boleh digesek dan ditekan macam biasa, termasuk kad Google Review.
- **Sentuhan phone & tablet:**
  - Ubah: bar langkah (1 Gaya, 2 Design…) kini melekat di bawah gambar bila skrol. Dulu ia masuk belakang gambar dan tak boleh ditekan;
  - Ubah: swipe gambar = gambar seterusnya / sebelum;
  - panel design (phone): tekan gambar = buka gambar penuh. ✕ atau Back balik ke panel;
  - Material: swipe maklumat = tukar tab Kelebihan / Lapisan / Warna;
  - kawasan tekan baris gaya, label lapisan 3D, tab Material dan butang Gambar / Lukisan dibesarkan (rupa sama).

## Kemas kini 22 Dis 2026 (2): Settings baru, peratus sebenar, animasi lebih ringan

- **Settings disusun semula** kepada 8 kumpulan dengan carian. Tiada fungsi dibuang; tab lama Media kini di Lanjutan → **Bersihkan Drive**, tab Peranti ini kini di Sambungan Google dan Lanjutan.
- **Simpan sendiri** dan gabung perubahan dua staff (`lib/tetapan.js`). Perubahan yang belum sampai disimpan dalam peranti (`myr-draf`).
- **Lagu:** lagu lama yang diupload hanya dipadam selepas lagu baru siap disimpan. "Tetapan karusel asal" tidak menyentuh lagu.
- **Bersihkan Drive:** hanya cadang padam fail yang tidak digunakan. Fail yang gagal dimainkan atau semasa tiada internet tidak dicadang.
- **Peratus sebenar:** upload (bait yang Google sudah terima), muat turun 360 dan 3D (nombor besar di tengah), dan kemas kini app (kad kecil di bawah; di TV, di sudut kanan). Kalau saiz tidak diketahui, app tunjuk bilangan fail. Lagu latar main sambil dimuat turun, jadi tiada peratus.
- **Kemas kini app lebih selamat:** kalau internet putus separuh jalan, versi lama yang lengkap terus dipakai. Saiz fail ditulis oleh `.github/workflows/pages.yml` setiap kali diterbitkan.
- **Notis lagu TV:** keluar hanya bila lagu asal memang sedang main sebagai ganti, sekali sahaja untuk setiap lagu.
- **Animasi:** 14 animasi diringankan (guna `transform` dan `opacity` sahaja), supaya lebih lancar di TV box, tablet dan phone lama.

## Kemas kini 22 Dis 2026 (3): 360 lebih natural, lencana Google berterusan

- **Kurang fish eye:** sudut mata tetap 54° (skrin melintang) dan 60° (skrin menegak); dulu 72–86°. Ubah di `FV` dalam `lib/kilang.js`. Web: roda tetikus untuk zum.
- **Jalan:** laju naik perlahan, tetap, kemudian brek lembut. Tahan ▲ = terus jalan tanpa berhenti di stesen. Goyang badan sikit sahaja dan ufuk kekal rata. Laju: `LAJU`.
- **Ruang berbentuk silinder** (`geo`): pintu dan tiang kekal lurus semasa berjalan.
- **Pusing dan seret:** mula dan berhenti lembut; lepas jari, pandangan meluncur sikit.
- **Bunyi tapak kaki dibuang.**
- **Lencana "Nilaikan kami di Google":** riak dan bintang bergerak berterusan, dan berehat bila tertutup skrin lain.

## Kemas kini 23 Dis 2026: tema paparan, latar cerah, anatomi dan 3D dalam kad

- **7 tema paparan** (TV, tablet, web; phone kekal kad): Karusel asal, Kad rata, Pentas besar, Penuh skrin, Menu nama, Kad bertindan, Kipas. Hanya tema yang dipilih berjalan. Tablet menegak guna Kad rata.
- **Pilih tema dari phone / tablet / web:** Settings → Paparan TV → Tema paparan. Setiap tema ada contoh kecil yang bergerak; tekan **Guna**. Terpakai untuk semua TV, tablet dan web.
- **Pilih tema dari remote TV:** di karusel, tahan ▲ 2 saat (atau Settings → Paparan TV → Pilih tema di skrin). ▲ ▼ tukar tema dan skrin sebenar terus bertukar, ◀ ▶ gelap / cerah, OK guna, Back batal. Pilihan ini untuk TV itu sahaja dan tak perlu PIN. Bila staff tukar tema dari phone, TV ikut yang baru.
- **Latar Gelap / Cerah** untuk semua tema, kecuali Penuh skrin.
- **Semua dalam kad yang sama:** gambar → **Lapisan** (anatomi bernombor) → **Lihat 3D** → Back undur satu langkah. Tak lagi keluar ke skrin Material.
  - Anatomi: ▲ ▼ atau tekan nombor untuk tengok satu lapisan.
  - 3D: baris Lapisan, Profil pintu (Shaker HDF / Ply 7, Nyatoh 2) dan Contoh warna. OK = Rapatkan / Pecahkan. Phone dan tablet: seret untuk pusing, cubit untuk zum.
- **Cara kad dibuka ikut tema.** Latar dan butang luar berhenti dan disorok semasa kad terbuka. Butang dalam kad sentiasa nampak.
- **Karusel TV lebih lancar:** kad jauh tak lagi bergerak, gambar ikut saiz kad sebenar.
- **Bug dibetulkan:** model 3D terhenti bila warna ditukar (`lib/mat3d.js`).
- Fail baru: `lib/tema.js`, `lib/kad3d.js`.

## Kemas kini 23 Dis 2026 (2): Google Review lebih ringan, 4 gaya

- **4 gaya buka kod QR:** Kad kembar, Baris MYR Furniture (latar kabur), Buka penutup, Jalur logo MYR.
- **Bergilir (asal):** setiap kad ulasan dalam karusel guna gaya berbeza, dan lencana bawah logo bertukar gaya setiap kali ditekan.
- **Settings → Paparan TV → Google Review:** pilih Bergilir atau satu gaya sahaja. **Cuba** buka paparan sebenar sebelum pilih. Untuk TV, tablet dan web.
- Animasi pada kad main sekali bila kad sampai di tengah, lepas tu diam. Gelombang, habuk bintang, kaca kabur dan cahaya berlari dibuang.
- Di TV, kad QR sekarang muat penuh (dulu atas dan bawah terpotong). Butang **Tulis ulasan di Google** hanya di phone, tablet dan web.
- Karusel berhenti bergerak semasa kod QR terbuka.

## Kemas kini 23 Dis 2026 (3): iklan ukiran dalam kad Google Review

- **Gaya kelima "Iklan ukiran":** iklan 16 saat bermain dalam kad ulasan: logo MYR, ukur, 3D, QC, pasang, QC, warranty, kemudian soalan ulasan dengan bintang ukiran.
- Dalam mod Bergilir, gaya ini kad ulasan **pertama** setiap kategori. Settings → Paparan TV → Google Review → Iklan ukiran → **Guna** kalau nak semua kad.
- Main hanya bila kad di tengah. Berhenti bila QR, Settings atau skrin lain dibuka. Karusel tunggu iklan habis sekali sebelum bergerak.
- Fail baru: `lib/ukir.js` dan folder `lib/img/ukir` (gambar daripada showroom dan profil pintu MYR, logo `logo.svg`). Tempoh setiap babak: senarai `B` dalam `lib/ukir.js`.
- Huruf Libre Caslon, lesen SIL OFL dalam `lib/img/ukir/huruf-LICENSE.txt`.
- **Bug dibetulkan:** tema Penuh skrin tunjuk nombor design lama semasa kad ulasan.

## Kemas kini 23 Dis 2026 (4): TV lebih lancar

- Lencana kecil "Nilaikan kami di Google" dibuang di **TV sahaja** (`badge()` dalam `lib/review.js`). Web dan tablet kekal dan terus bergerak.
- Ruang lencana dalam tema Pentas besar, Menu nama dan Kad bertindan di TV diguna untuk gambar kecil, senarai dan maklumat.

## Kemas kini 24 Dis 2026: logo MYR ikut musim, kad Gambar / Anatomi / 3D

- **Logo atas kiri hidup dan ikut musim** (`lib/logo.js`): 18 musim, antaranya salji, tengkujuh, banjir, puasa, Raya Puasa, Raya Haji, Raya Cina, Deepavali, Merdeka dan cuti sekolah. Logo bertukar bentuk ke ikon musim dan balik semula.
- **7 gaya bergilir rawak:** Lukis tangan, Tekstur hidup, Kabinet 3D, Pintu buka, Neon, Kaca warna, Jeli. Blok mainan, TV rosak dan Piksel ditutup sebab berat, boleh dibuka dalam Settings.
- **Settings → Paparan TV** (`lib/musim.js`): suis logo hidup, logo banjir dan setiap gaya, tarikh musim setiap tahun, cuti sekolah.
- **Tarikh musim disemak sendiri:** GitHub ambil Google Calendar Malaysia setiap kali terbit dan sekali sebulan (`.github/musim.py` tulis `musim.json`), app baca sebulan sekali dan simpan dalam peranti. Kalau tak dapat, app guna jadual kiraan sendiri sampai 2045. Tarikh Google yang lari lebih 3 hari dari kiraan tidak dipakai. Tarikh yang ditukar dalam Settings sentiasa menang.
- **Cuti sekolah tak boleh dikira:** 2027 dah ada (Kumpulan A). Tahun lain masukkan dalam Settings bila KPM keluarkan takwim.
- **Kad besar ada 3 tab: Gambar | Anatomi | 3D** (`lib/kad3d.js` ditulis semula). Boleh tukar material terus dalam Anatomi dan 3D.
- **Remote TV:** ◀ ▶ tukar pilihan, ▲ ▼ tukar baris, OK masuk zum. Dalam 3D: ◀ ▶ pusing, ▲ ▼ zum, OK rapat atau pecah, Back keluar.
- **Bila kad dibuka, semua di belakang berhenti** termasuk logo. Buka Anatomi, gambar berhenti. Buka 3D, Anatomi berhenti. Tutup kad, semua sambung dari tempat berhenti.
- **Lencana "Nilaikan kami di Google" dibuang** di semua peranti. Kad Google Review dan kod QR kekal.
- **Bug dibetulkan:** model 3D pintu tertutup dulu nampak ke tepi, sekarang di tengah (`lib/mat3d.js`).

## Kemas kini 24 Dis 2026 (2): logo tanpa kotak

- Kotak hitam belakang logo di latar cerah dibuang. Logo sekarang ada garis hitam nipis sendiri di latar cerah dan tema Penuh skrin, supaya huruf putih tak tenggelam (`garis` dalam `lib/logo.js`).
- Logo kecil sikit dan duduk tepat di tengah antara dinding kiri dan tulisan Kabinet dapur, di semua saiz skrin (`logoTengah` dalam `lib/baru.js`, saiz `#nkmyr` dalam `styles.css`).

## Kemas kini 24 Dis 2026 (3): 11 gaya logo dan tulisan ikut musim

- **11 gaya bergilir rawak:** Blok jatuh, Krayon, Tukar kulit, Komik, Lukis tangan, Tekstur hidup, Kabinet 3D, Pintu buka, Neon, Kaca warna, Jeli. Sembilan gaya lain tertutup, boleh dibuka dalam Settings → Paparan TV. Pilihan gaya yang disimpan sebelum versi ini tidak dipakai lagi.
- **Tulisan kecil bawah logo** ikut musim (`UCAP` dalam `lib/mtv.js`).
- **Setiap musim diselang dengan logo hari biasa** yang bawa 4 ayat MYR ikut turutan (`BIJAK` dalam `lib/mtv.js`). Kalau tiada musim, logo hari biasa sahaja yang jalan.
- **Hari baru:** Hari Malaysia, Agong, Sultan Kelantan, Nuzul Al-Quran, Maal Hijrah, Israk Mikraj, Hari Pekerja, Guru, Polis, Jururawat, Wanita, Ibu dan Bapa.
- **Logo banjir** keluar hanya bila dibuka dalam Settings.
- **Tarikh dibetulkan** (`CUACA` dan `SEK` dalam `lib/logo.js`): Pesta Wau 16 hingga 31 Mei, hujan 27 Okt hingga 31 Jan, panas Mac hingga Mei, durian 20 Jun hingga 31 Ogos, cuti akhir tahun 2026 bermula 4 Dis.
- Israk Mikraj, Nuzul Al-Quran dan Maal Hijrah ikut tarikh mula puasa dan Raya Haji, jadi berubah sekali bila Google atau Settings betulkan tarikh itu.

## Kemas kini 25 Dis 2026: logo cair terus

- Logo dilukis masuk sekali sahaja bila app dibuka. Lepas tu bersambung tanpa putus: kabinet MYR dalam suasana musim, cair jadi benda musim, terus cair jadi logo biasa, kemudian musim seterusnya. Bentuk, warna, bahan, tulisan dan hiasan luar bertukar serentak (`class Logo` dalam `lib/logo.js`).
- Bila gaya bertukar, dua gaya larut pada bentuk yang sama, jadi tiada potong.
- Neon berkelip menyala hanya masa mula, bukan setiap giliran.
- **Bug dibetulkan:** logo dalam app dulu tersangkut pada gaya Lukis tangan sahaja selagi pilihan gaya dalam Settings tak pernah diubah (24 Dis 2 dan 3). Sekarang semua gaya yang dibuka bergilir.

## Kemas kini 25 Dis 2026 (2): morph logo dibuat semula

- **Morph ikut mokap pusingan 2:** empat kabinet kekal pejal, melentur dan bertindih sekejap, terus jadi benda musim dalam 1 saat. Hiasan luar keluar dulu supaya latar bersih masa bertukar.
- **Lebih licin dan tajam:** dulu 12 gambar sesaat. Sekarang sekurang-kurangnya 30 kalau peranti mampu, dan sampai 60 kalau kuat. Kalau TV berat, app turunkan ketajaman logo sendiri.
- **Gaya baru: K. Pasang kabinet.** Jadi 12 gaya bergilir. Kalau gaya pernah dipilih sendiri dalam Settings, tandakan K di situ.
- **Tulisan bawah logo** lebih nipis dan kemas.
- **Logo hari biasa** rupa baru: pintu dan laci terbuka satu-satu, kemudian jadi peti ais, dapur, sinki dan ketuhar.

## Kemas kini 25 Dis 2026 (3): 15 gaya, 15 cara morph

- **Setiap gaya ada cara bertukar sendiri** (`lib/cara.js`, mesti dimuat sebelum `lib/mtv.js`): blok melompat, krayon conteng, kulit dikupas, titik komik, pensel lukis semula, melambai macam bendera, kabinet 3D berpusing, pintu terbuka, neon arus elektrik, pasang kabinet, kaca berpusing, jeli kenyal, kertas lipat, logam cair dan benang songket.
- **Setiap gaya bergerak cara sendiri** masa duduk (melompat, beralun, bergoyang, berdenyut dan lain-lain).
- **Gaya baru: S. Kertas lipat, T. Logam cair, U. Songket.** Jadi 15 gaya bergilir. Kalau gaya pernah dipilih sendiri dalam Settings, tandakan S, T dan U di situ.
- **Logo hari biasa** tunjuk logo MYR sebenar dulu (kabinet merah, panel putih dan garis perspektif), kemudian baru pintu dan laci terbuka.
- Atas latar cerah, garis hitam nipis keliling logo dibuat sekali pada gambar siap, supaya tepi kekal tajam masa morph.

## Kemas kini 30 Dis 2026: TV lebih lancar

- **Logo dilukis dalam pekerja sendiri (Web Worker) di TV** (`lib/logo-kerja.js`, dipanggil dari `mulaKerja` dalam `lib/baru.js`). Dulu logo dan kad berkongsi satu pekerja, jadi kad tersekat setiap kali logo dilukis. Rupa logo sama, sebab fail lukisan yang sama dipakai.
- **TV lama yang tak sokong, atau pekerja gagal:** app guna cara lama secara automatik.
- **Kad TV bertukar dalam 0.3 saat** (dulu 0.55 hingga 0.7 saat). Ubah di hujung `styles.css`.
- Phone, tablet dan PC tak berubah.
