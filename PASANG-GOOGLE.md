# Pasang sambungan Google (Settings bersama + gambar)

Sekali je, lebih kurang 10 minit. Guna akaun Google syarikat (contoh akaun Gmail MYR), bukan akaun peribadi staff.

## 1. Buat Google Sheet

1. Buka [sheets.new](https://sheets.new) dengan akaun Google syarikat.
2. Namakan dia **Katalog MYR**.

## 2. Tampal kod

1. Dalam Sheet tu, tekan **Extensions → Apps Script**.
2. Padam semua kod yang ada, kemudian tampal semua isi fail `google/Code.gs`.
3. Cari baris `props.setProperty('PIN', '1234');` dan tukar `1234` kepada PIN pasukan.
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
- **Untuk satu telefon je:** dalam app, buka **Settings → Sambungan** dan tampal URL tu.

Lepas tu, setiap staff kena:

1. Buka **Settings → Sambungan**.
2. Isi **PIN pasukan**, nama sendiri dan no telefon (untuk brochure).
3. Tekan **Uji sambungan**. Kalau keluar "Sambungan OK, PIN betul", dah siap.

## Guna harian

- **Upload gambar projek:** pilih design, tekan butang **+** kat atas gambar, dan pilih gambar (boleh banyak sekali). Gambar dikecilkan sendiri sebelum upload.
- **Tengok gambar:** tekan ikon kamera. Gambar keluar skrin penuh, leret kiri kanan.
- **Padam gambar:** dalam gallery, tekan 🗑 dua kali.
- **Gambar handle:** Settings → Handle → Upload gambar.
- Gambar juga boleh diletak terus dalam folder Google Drive **MYR Katalog Gambar**, ikut susunan `kategori/gaya/design`. Contoh: `dapur/japandi/oak-lurus-tall-unit`. Dalam app, tekan **Settings → Sambungan → Muat semula gambar**.
- Semua perubahan Settings dan upload direkod dalam tab **log** dalam Sheet: siapa buat dan bila.

## Tukar PIN

Buka Apps Script, tukar nombor dalam fungsi `tukarPin`, dan jalan fungsi tu. Lepas tu bagi tahu staff PIN baru. PIN dalam fungsi `setup` pun tukar sama, supaya tak tertukar balik kalau setup dijalan semula.

## Kalau kod `Code.gs` dikemas kini

Tampal kod baru, kemudian **Deploy → Manage deployments → Edit (pensel) → Version: New version → Deploy**. URL kekal sama.
