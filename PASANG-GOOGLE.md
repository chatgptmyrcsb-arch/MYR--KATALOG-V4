# Pasang sambungan Google (Settings bersama + gambar)

> ## Dah pasang sebelum ni? Kemas kini 22 Dis 2026 (5 minit, sekali sahaja)
>
> Kod baru perlu untuk **peratus upload sebenar** dan untuk halang dua staff tertindih simpanan.
>
> 1. Buka Google Sheet **Katalog MYR** → **Extensions → Apps Script**.
> 2. Tekan dalam kotak kod, **Ctrl+A**, **Delete**. Tampal semua isi fail `google/Code.gs` yang baru.
> 3. Tekan ikon **Save** (disket). **Jangan tekan Run.** PIN pasukan tidak berubah.
> 4. **Deploy → Manage deployments →** ikon pensel **→ Version: New version → Deploy**.
> 5. Dalam app: **Settings → Sambungan Google → Uji**. Keluar "Sambungan OK, PIN betul" = siap.
>
> URL kekal sama, jadi peranti tak perlu disambung semula. Gambar dan settings tidak hilang. Kalau langkah ini belum dibuat, app tetap boleh simpan dan upload, cuma tunjuk bilangan fail, bukan peratus.
>
> Video dan lagu besar disimpan sebentar dalam folder **MYR Katalog upload sementara**. Bahagian itu dibuang sendiri selepas siap; jangan padam semasa upload.

Sekali je, lebih kurang 10 minit. Guna akaun Google syarikat (contoh akaun Gmail MYR), bukan akaun peribadi staff.

## 1. Buat Google Sheet

1. Buka [sheets.new](https://sheets.new) dengan akaun Google syarikat.
2. Namakan dia **Katalog MYR**.

## 2. Tampal kod

1. Dalam Sheet tu, tekan **Extensions → Apps Script**.
2. Padam semua kod yang ada, kemudian tampal semua isi fail `google/Code.gs`.
3. Cari baris `const PIN_PASUKAN = '1234';` dan tukar `1234` kepada PIN pasukan.
4. Tekan ikon **Save** (disket).

## 3. Jalan setup

1. Kat atas, pilih fungsi **setup**, kemudian tekan **Run**.
2. Google akan minta kebenaran. Tekan **Review permissions**, pilih akaun syarikat, tekan **Advanced → Go to ... (unsafe)**, kemudian **Allow**.
   - Amaran tu biasa, sebab skrip ni buatan sendiri dan bukan dari Google.
3. Lepas siap, folder **MYR Katalog Gambar** akan wujud dalam Google Drive.

## 4. Terbitkan sebagai Web App

1. Tekan **Deploy → New deployment**.
2. Kat ikon gear, pilih **Web app**.
3. Isi macam ni:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Tekan **Deploy** dan salin **Web app URL** (hujung dia `/exec`).

## 5. Sambung dalam app

Ada dua cara:

- **Untuk semua telefon sekali gus (disyorkan):** buka `data.js`, cari `const CONFIG={api:''};`, tampal URL antara tanda petik, dan push ke GitHub.
- **Untuk satu telefon je:** dalam app, buka **Settings → Lanjutan** dan tampal URL tu.

Lepas tu, setiap staff kena:

1. Buka **Settings → Sambungan Google** dan isi **PIN pasukan**.
2. Buka **Settings → Brochure** dan isi nama sendiri dan no telefon.
3. Balik ke **Sambungan Google**, tekan **Uji**. Kalau keluar "Sambungan OK, PIN betul", dah siap.

## Guna harian

- **Upload gambar / video projek:** tekan ✎ sebelah nama design, atau butang **+** kat atas gambar. Boleh pilih banyak sekali. Gambar dikecilkan sendiri; video maksimum 35MB.
- **Tengok gambar:** tekan ikon kamera. Gambar keluar skrin penuh, leret kiri kanan.
- **Padam gambar:** dalam gallery, tekan 🗑, kemudian **Padam**.
- **Gambar handle:** Settings → Material & warna → Handle → Ubah → Upload gambar handle.
- Gambar juga boleh diletak terus dalam folder Google Drive **MYR Katalog Gambar**, ikut susunan `kategori/gaya/design`. Contoh: `dapur/japandi/oak-lurus-tall-unit`. Dalam app, tekan **Settings → App & kemas kini → Muat semula gambar**.
- Semua perubahan Settings dan upload direkod dalam tab **log** dalam Sheet: siapa buat dan bila.

## Tukar PIN

Buka Apps Script, tukar `PIN_PASUKAN` di atas sekali, tekan Save, kemudian pilih fungsi `tukarPin` dan tekan Run. Lepas tu bagi tahu staff PIN baru.

## Kalau kod `Code.gs` dikemas kini

Tampal kod baru, kemudian **Deploy → Manage deployments → Edit (pensel) → Version: New version → Deploy**. URL kekal sama.

## Kemas kini Disember 2026: Bersihkan Drive (sekali sahaja)
**Bersihkan Drive** (Settings → Lanjutan) senaraikan semua video dan lagu dalam Drive, semak fail yang tak boleh main, dan padam fail yang tak digunakan.

1. Buka Google Sheet katalog → **Extensions → Apps Script**.
2. Ganti semua kod dengan isi fail `google/Code.gs` yang baru, kemudian tekan **Save**. Jangan ubah baris `PIN_PASUKAN`.
3. **Deploy → Manage deployments → ✏️ (Edit) → Version: New version → Deploy.** URL kekal sama; peranti tak perlu disambung semula.

Sebelum langkah ni, Bersihkan Drive hanya senaraikan video dalam folder design, tanpa saiz dan tanpa lagu.

### Pilihan: padam terus, bukan ke Trash
Biasanya fail yang dipadam masuk **Trash** Google Drive dan hilang sendiri selepas 30 hari, dan masih guna ruang sampai masa tu. Untuk padam terus dan kosongkan ruang serta-merta:
1. Dalam Apps Script, di sebelah kiri tekan **Services (+)** → pilih **Drive API** → **Add**.
2. Ulang langkah 3 di atas (Deploy versi baru). Google mungkin minta kebenaran sekali lagi: tekan **Allow**.

Bersihkan Drive akan tulis "terus dibuang dari Google Drive" bila ini sudah aktif.

## Kemas kini 19 Dis 2026: lagu latar lebih stabil (sekali sahaja)

`Code.gs` ada tindakan baru `lagu`: bila TV tak dapat main lagu terus dari link Google Drive, TV ambil fail lagu melalui sambungan ni dan simpan satu salinan dalam TV (lagu terus main walaupun Drive lambat).

1. Buka Apps Script, padam semua kod lama, tampal `google/Code.gs` yang baru, tekan **Save**.
2. **Deploy → Manage deployments →** ikon pensel → **Version: New version → Deploy**. URL kekal sama, tak perlu tukar apa-apa dalam app.

Format lagu yang disokong: MP3, M4A, AAC, WAV, OGG, OPUS, FLAC (had 35MB). WMA dan AMR tak boleh dimainkan di TV: tukar ke MP3 atau M4A dulu.
