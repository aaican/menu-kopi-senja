# Kopi Senja ☕🌇

Aplikasi menu kedai kopi fiktif yang menampilkan **3 rekomendasi minuman berdasarkan cuaca**.

## Cara kerja

1. Saat dibuka, aplikasi meminta izin lokasi lalu mengambil cuaca saat ini dari
   [Open-Meteo](https://open-meteo.com/) (gratis, tanpa API key).
2. Kode cuaca WMO + suhu dipetakan ke salah satu kondisi:
   **Panas Terik, Cerah, Berawan, Hujan, Badai Petir, Dingin Menggigit**.
3. Setiap menu punya skor kecocokan 0–5 per kondisi; 3 skor tertinggi ditampilkan.
4. Tombol **🎲 Kocok ulang** memberi kombinasi lain, tetap dari menu yang cocok.
5. Kalau izin lokasi ditolak atau sedang offline, cuaca bisa dipilih manual.

## Fitur tambahan

- **Rekomendasi ikut waktu**: jam perangkat menentukan Pagi / Siang / Senja / Malam.
  Menu favorit di waktu itu dapat +1 skor (bisa diganti manual).
- **Filter Panas / Dingin**: kalau filter bertentangan dengan cuaca (misal minuman panas saat
  terik), rekomendasi tetap muncul dengan label "Kurang cocok dengan cuaca".
- **Mode gelap**: mengikuti pengaturan perangkat, bisa diganti, dan diingat browser.
- **Keranjang pesanan**: tambah dari kartu atau daftar menu, atur jumlah, lihat total.
  Tersimpan di `localStorage` browser saja, tanpa server atau pembayaran.

## Menjalankan secara lokal

Tidak perlu build. Buka `index.html` langsung di browser, atau jalankan server lokal
(geolocation di beberapa browser butuh `localhost`/HTTPS):

```bash
npm start      # http://localhost:3000
```

## Tes

```bash
npm test
```

## Struktur

```
index.html          Halaman utama
css/style.css       Tampilan (warna header ikut cuaca, mode gelap, keranjang)
js/menu.js          Data menu + logika rekomendasi (dipakai juga oleh tes)
js/app.js           Ambil cuaca, render rekomendasi, filter, tema & keranjang
tests/menu.test.js  Tes logika (node:test)
```

Semua nama menu, deskripsi, dan harga adalah karangan.
