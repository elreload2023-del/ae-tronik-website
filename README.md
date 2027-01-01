# Website AE Tronik

Website profil dan katalog layanan AE Tronik, dibuat dengan HTML, CSS, dan JavaScript statis.

## Sebelum publikasi
1. Buka `script.js`.
2. Ganti `GANTI_DENGAN_NOMOR_WA` dengan nomor WhatsApp resmi format internasional, contoh `6281234567890`.
3. Ganti logo teks AE dengan file logo resmi jika sudah tersedia. Logo resmi dapat diletakkan di folder `assets/`, lalu markup brand di `index.html` disesuaikan.
4. Periksa kembali deskripsi perusahaan dan kategori layanan agar sesuai dengan layanan yang benar-benar tersedia.

## Uji lokal
Buka `index.html` langsung di browser, atau jalankan server lokal:
```bash
python3 -m http.server 8000
```
Lalu buka `http://localhost:8000`.

## Publikasi ke Cloudflare Pages melalui GitHub
1. Buat repository GitHub baru, misalnya `ae-tronik-website`.
2. Upload semua isi folder ini ke root repository.
3. Masuk Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git.
4. Pilih repository tersebut.
5. Framework preset: `None`.
6. Build command: kosongkan.
7. Build output directory: `/` (root).
8. Deploy. Cloudflare akan memberikan subdomain `*.pages.dev`.

## Catatan
- Website ini adalah versi statis; tidak memiliki login agen, transaksi, database, atau pembayaran.
- Katalog saat ini menampilkan kategori tanpa harga, sesuai permintaan.
- Jangan masukkan kredensial server atau API rahasia ke file frontend.
- Penggunaan Cloudflare Pages mengikuti kuota dan ketentuan paket gratis Cloudflare.
