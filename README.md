# Anyaman Nusantara — Website Katalog Produk

Website statis sederhana bertema **katalog produk kerajinan anyaman** (bambu, rotan, pandan, eceng gondok). Dibuat untuk tugas UAS Cloud Computing — deployment ke GitHub Pages.

## Struktur halaman
- `index.html` — Beranda
- `profil.html` — Profil (cerita usaha & nilai)
- `katalog.html` — Informasi Utama (katalog produk + filter kategori)
- `kontak.html` — Kontak (formulir statis + info kontak)

## Struktur folder
```
anyaman-nusantara/
├── index.html
├── profil.html
├── katalog.html
├── kontak.html
├── css/
│   └── style.css
├── js/
│   ├── products.js   # data produk (edit di sini untuk ubah katalog)
│   └── script.js      # nav mobile, filter, animasi, form
├── README.md
└── petunjuk-penggunaan.txt
```

## Teknologi
HTML5, CSS3 murni, dan JavaScript murni (vanilla) — tanpa framework, tanpa proses build, tanpa dependency berbayar. Font diambil dari Google Fonts (gratis, via CDN).

## Menjalankan secara lokal
Cukup buka `index.html` langsung di browser, atau jalankan server statis sederhana:
```bash
python -m http.server 8000
# lalu buka http://localhost:8000
```

## Mengubah isi katalog
Edit array `PRODUCTS` di `js/products.js`. Setiap produk punya field `nama`, `kategori`, `harga`, `bahan`, `deskripsi`, dan `icon` (pilih dari ikon yang tersedia di `js/script.js`, bagian `ICONS`). Tidak perlu mengubah HTML — halaman katalog dan beranda otomatis merender ulang.

## Deployment
Lihat langkah-langkah lengkap deployment ke GitHub Pages di `petunjuk-penggunaan.txt`.
