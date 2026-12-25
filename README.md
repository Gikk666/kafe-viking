# Kedai Kapak Tumpul

Web pemesanan kafe bertema Viking dengan gaya anime. Tugas OOP studi kasus 14: Pemesanan Restoran / Kafe.

**Buka web:** https://gikk666.github.io/kafe-viking/

## Fitur

- Pilih meja lewat perisai di sisi kapal, tiap meja punya pesanan sendiri
- Daftar menu dengan pilihan porsi, level pedas, ukuran, dan suhu
- Bill dengan pajak 10%, diskon paket, kembalian, dan struk
- Laporan penjualan, unduh `.txt`, simpan dan buka data `.json`
- Halaman Belajar OOP: 7 langkah interaktif dengan kode yang menyala, percobaan, dan pertanyaan ringan
- Kru di kapal bisa disapa, dan matanya mengikuti kursor

## Hierarki class

```
Menu (abstract)
 |-- Makanan   hitungHarga() = harga dasar + porsi + level pedas
 |-- Minuman   hitungHarga() = harga dasar + ukuran + es
 |-- Paket     hitungHarga() = jumlah harga isi - diskon
```

## Isi folder

| File | Isi |
| --- | --- |
| `index.html` | Kerangka halaman |
| `style.css` | Warna dan tata letak |
| `js/model.js` | Semua class OOP |
| `js/app.js` | Penghubung class dengan tampilan |
| `js/belajar.js` | Isi dan percobaan halaman Belajar OOP |
| `js/gambar.js` | Gambar kru, kapal, dan makanan |
| `cpp/kedai.cpp` | Versi C++ dengan class, menu, dan harga yang sama |

## Menjalankan versi C++

```
g++ -std=c++17 cpp/kedai.cpp -o kedai
./kedai
```

Dibuat oleh Irgi Riandi, Informatika Universitas Islam Riau. Karakter dan gambar di web ini orisinal.
