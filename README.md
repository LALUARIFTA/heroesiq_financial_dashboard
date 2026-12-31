# HeroesIQ Financial Dashboard

Dibuat oleh [Lalu Arif Trasna Ashari](https://github.com/LALUARIFTA) · [Portofolio](https://porto.laluarif.site/)

Template frontend dashboard keuangan berbasis HTML, Tailwind CSS, dan JavaScript. Tampilan dan interaksi demo berjalan di browser, tanpa backend atau framework aplikasi.

## Preview

**[Buka demo HeroesIQ](https://laluarifta.github.io/heroesiq_financial_dashboard/)** — pilih **Activity** untuk melihat riwayat transaksi contoh.

[![Preview HeroesIQ Financial Dashboard](docs/images/dashboard-preview.png)](https://laluarifta.github.io/heroesiq_financial_dashboard/)

## Menjalankan lokal

Butuh Node.js 22 atau lebih baru dan npm.

```sh
npm ci
npm run build
```

Hasil website ada di `dist/`. Untuk melihatnya, jalankan server statis dari folder tersebut, misalnya dengan Python:

```sh
python -m http.server 8080 --directory dist
```

Buka http://localhost:8080. Jalankan ulang build setelah mengubah source.

## Struktur

- `src/index.html`: halaman dashboard.
- `src/assets/css/`: stylesheet sumber.
- `src/assets/js/app.js`: data demo dan interaksi dashboard.
- `tailwind.config.cjs`: token warna, font, dan konfigurasi Tailwind.
- `scripts/`: proses build frontend.
- `dist/`: hasil build; dibuat otomatis, bukan source yang diedit.
- `.github/workflows/deploy.yml`: build dan publikasi GitHub Pages.

Ubah merek, teks, dan metadata di HTML; ubah data awal dan perilaku di JavaScript. Gunakan path aset relatif agar website tetap berjalan pada URL subfolder GitHub Pages. Font dan gambar eksternal tetap membutuhkan koneksi internet.

## Publikasi di GitHub Pages

1. Buat repository GitHub, lalu push seluruh source dan `package-lock.json`. Jangan push `node_modules/` atau `dist/`.
2. Buka **Settings → Pages → Build and deployment → Source**, pilih **GitHub Actions**.
3. Push ke branch `main` atau jalankan workflow **Deploy GitHub Pages** lewat tab **Actions**.
4. Tunggu workflow berhasil. URL publik ditampilkan di deployment `github-pages`, biasanya `https://USERNAME.github.io/NAMA-REPOSITORY/`.

Jika memakai branch utama berbeda, sesuaikan `branches` pada workflow. Mengunggah source saja belum membuat website publik; aktifkan Pages dan pastikan workflow berhasil.

## Batasan demo dan keamanan

- Angka, dompet, transaksi, pesan advisor, dan kontrol keamanan adalah simulasi, bukan koneksi bank atau data pasar langsung.
- Perubahan tersimpan di `localStorage` browser masing-masing; pengunjung tidak berbagi database dan data dapat hilang saat penyimpanan browser dihapus.
- PIN dan tampilan security bukan autentikasi atau enkripsi. Jangan masukkan informasi keuangan, nomor kartu, PIN, atau data pribadi sungguhan.
- Layanan multiuser sungguhan membutuhkan backend, autentikasi, otorisasi, validasi server, dan penyimpanan aman sebelum digunakan untuk data nyata.
- Pastikan hak penggunaan gambar/font dan tambahkan lisensi pilihan Anda sebelum mendistribusikan template.
