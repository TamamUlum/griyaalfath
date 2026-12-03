# Plafon PVC Solo — Website Project

## Tentang Proyek

Website company profile untuk **Plafon PVC Solo (Unit Griya Alfath)**, dibangun menggunakan Next.js (SSG/SSR) dengan backend Express.js dan database MongoDB/PostgreSQL.

---

## Struktur Proyek

```
Website/
├── public/
│   └── assets/
│       ├── images/          # Gambar WebP yang sudah dioptimasi
│       │   ├── portfolio/   # Foto proyek & pemasangan
│       │   ├── catalog/     # Gambar katalog produk
│       │   ├── materials/   # Foto bahan material
│       │   ├── products/    # Foto produk (Alderon, dll)
│       │   └── hero/        # Gambar hero section
│       └── manifest.json    # Index semua asset gambar
├── scripts/
│   └── ingest-assets.mjs    # Script konversi & optimasi gambar
├── src/                     # Source code aplikasi (Phase 2+)
├── package.json
├── README.md                # File ini
└── CHANGELOG.md             # Log perubahan
```

---

## Langkah-Langkah Pembuatan Website

### Phase 1: Optimasi & Konversi Asset Lokal

1. **Install dependensi**
   ```bash
   cd "D:\Downloads\Alfath Plafon PVC Solo\Website"
   npm install
   ```

2. **Jalankan script konversi gambar**
   ```bash
   npm run ingest
   ```
   Script ini akan:
   - Scan semua file gambar dari folder `D:\Downloads\Alfath Plafon PVC Solo`
   - Filter & kecualikan foto sensitif (screenshot transfer bank, buku kas, catatan tulisan tangan, formulir) sesuai Instruksi Wajib #5
   - Simpan indeks berkas sensitif yang dikecualikan di `docs/excluded-reference-assets.json` sebagai referensi internal
   - Rename semua file ke format ramah SEO (`plafon-pvc-solo-pemasangan-*`, `katalog-plafon-pvc-*`, dll.)
   - Kategorikan gambar secara semantik (hero, portfolio, catalog, company)
   - Konversi ke format WebP terkompresi (kualitas 75)
   - Buat varian responsif: 640px, 960px, 1280px, 1920px, dan full resolution
   - Generate file `manifest.json` sebagai indeks gambar untuk frontend

3. **Verifikasi hasil**
   - Cek folder `public/assets/images/` untuk gambar yang sudah dikonversi
   - Cek file `public/assets/manifest.json` untuk data indeks gambar publik
   - Cek file `docs/excluded-reference-assets.json` untuk catatan berkas yang dikecualikan

### Phase 2: Setup Frontend Vite + React & Backend Express

1. **Struktur Aplikasi**
   - **Frontend**: Vite + React dengan styling murni **Vanilla CSS** (`src/index.css`)
   - **Backend**: Express.js REST API (`server/index.js`) yang membaca data dari `public/assets/manifest.json`
   - **Runner**: `scripts/dev.mjs` untuk menjalankan frontend (port 5173) dan backend (port 5000) secara serentak

2. **Komponen yang Telah Dibangun**:
   - `Navbar`: Header sticky glassmorphism dengan logo Griya Alfath dan navigasi responsif
   - `Hero`: Area utama dengan headline lokal SEO, trust badges, gambar WebP LCP, dan CTA
   - `Features`: 6 keunggulan material plafon PVC (anti air, anti rayap, tahan api, dll.)
   - `Services`: 6 layanan utama (plafon drop ceiling, wall panel WPC, lis pigura, hollow galvalum, gypsum, grosir)
   - `Catalog`: Galeri interaktif dengan filter tab motif kayu, marmer, WPC, dan lis profil
   - `Portfolio`: Galeri foto riil hasil pemasangan di berbagai wilayah Solo Raya
   - `CostCalculator`: Simulator estimasi biaya transparan dengan rincian material fisik & integrasi WhatsApp
   - `CoverageAreas`: Kartu SEO lokal 7 wilayah Solo Raya (Solo, Sukoharjo, Karanganyar, Klaten, Boyolali, Sragen, Wonogiri)
   - `Testimonials`: Ulasan riil pelanggan dan rating kepuasan
   - `FAQ`: Accordion tanya jawab seputar plafon PVC
   - `ContactSection`: Formulir reservasi survei lokasi gratis dan informasi toko workshop fisik
   - `Footer`: Navigasi komprehensif, legalitas, dan informasi operasional
   - `FloatingWhatsApp`: Tombol melayang cepat untuk konsultasi langsung

3. **Cara Menjalankan Lingkungan Pengembangan**:
   ```bash
   npm run dev
   ```
   Aplikasi dapat diakses di:
   - Frontend: `http://localhost:5173/`
   - Backend API: `http://localhost:5000/`

4. **Build Produksi**:
   ```bash
   npm run build
   ```

---

## Cara Maintenance

### Menambah Gambar Baru

1. Letakkan gambar baru di folder sumber yang sesuai:
   - Foto proyek → `Alfath Foto/` atau `Foto Griya Alfath Plafon PVC Solo/`
   - Katalog → `Catalog/`
   - Material → `Bahan/`
2. Jalankan ulang script konversi:
   ```bash
   npm run ingest
   ```
3. Gambar baru akan otomatis dikonversi ke WebP dan ditambahkan ke manifest

### Update Konten Website

_(Instruksi akan ditambahkan setelah Phase 4-5 selesai)_

### Deployment

_(Instruksi akan ditambahkan setelah semua phase selesai)_

### Backup

- **Database**: Backup rutin MongoDB/PostgreSQL (instruksi Phase 4)
- **Assets**: Simpan folder sumber asli (`D:\Downloads\Alfath Plafon PVC Solo`) sebagai backup gambar original
- **Code**: Gunakan Git untuk version control. Push ke repository remote secara rutin

---

## Kontak Tim

- **Admin Konsultasi**: Mas Otello — 0821-5724-9454
- **Admin Interior**: Mbak Evita — 0821-3451-6288

## Domain

- plafonpvcsolo.com
- griyaalfath.com
