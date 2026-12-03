# Product Taxonomy — Griya Alfath (Evidence-Based)

**Document ID:** P1-PTAX-002  
**Audit Basis:** `public/assets/manifest.json` (45 catalog assets + 2 product assets in `portfolio/`), `docs/PHASE-2-KEYWORD-AND-SEARCH-INTENT-MAP.md`, `docs/PHASE-5-SERVICE-1..4.md`.

---

## 1. Prinsip Taksonomi Produk

1. **Evidence-First Category Rule:** Kategori **hanya** diaktifkan di navigasi dan halaman `/produk/` apabila terdapat bukti aset katalog atau dokumentasi teknis nyata di repositori.
2. **Zero Empty Categories:** Kategori tanpa produk/aset terverifikasi tidak dibuat sebagai halaman kosong, melainkan ditandai *Deferred / Candidate Category* hingga materi katalog dan konfirmasi bisnis tersedia.
3. **Separation of Product vs Service:** Halaman `/produk/[kategori]/` menargetkan *Commercial Investigation / Material Supply Intent* (*jual, spesifikasi, kode motif, merk, grosir/eceran*), terpisah dari `/layanan/[jasa]/` (*Transactional Jasa Pasang*).

---

## 2. Evaluasi Kategori Target Terhadap Bukti Katalog Aktual

| Target Category (Master Prompt) | Target Slug | Bukti Aset di `manifest.json` | Merek / Seri Teramati di Bukti | Status Taksonomi | Keputusan Arsitektur |
|---|---|---|---|---|---|
| **Plafon PVC** | `/produk/plafon-pvc/` | **13 aset katalog** (`001, 002, 004, 005, 007, 009, 010, 011, 014, 017, 018, 019, 025`) + `portfolio/122` (`S-025, XD-9078-2, D9001-2`) | Lamiwood, Sakura, Alfafon, Seri AF/IF (`AF-20001..20124`, `IF-20102C-11`), Mini/Plus | **Verified Evidence** | **ACTIVE — Primary Category** |
| **Aksesoris Plafon** *(Lis PVC, Ornamen, Baut, Wire Mesh)* | `/produk/aksesoris-plafon/` | **8 aset katalog** (`011, 018, 020, 032, 033, 039` + ornamen & lis sambung) | Sakura Ornamen, Kencana Baut SDS & Waferhead, Kencana Jaring Kawat Baja / Wire Mesh, List PVC | **Verified Evidence** | **ACTIVE — Core Category** |
| **Wall Moulding** *(Lis Pigura, Lis Siku, PS Premium)* | `/produk/wall-moulding/` | **6 aset katalog** (`003, 006, 013, 016, 024, 026`) + `portfolio/100` (`JANUR 55 W 5.5 cm`) | JANUR Lis Pigura (6, 8, 12 cm), JANUR Siku (3, 4, 5.5 cm), JANUR PS Premium | **Verified Evidence** | **ACTIVE — Core Category** |
| **Wall Panel & WPC** *(gabungan/relasi)* | `/produk/wall-panel/` & `/produk/wpc/` | **9 aset katalog JANUR WPC/Wall Panel** (`008, 012, 015, 022, 027, 029, 030, 034, 042`) + **2 aset Wallboard 40cm** (`041, 045` + Laminate Seri `017`) | JANUR Wall Panel (`J Series 1-16 & 17-30`, `WP Series 9 & 4`, `9 Nat`, `Sekat Ganda`, `WPC Spec`), Wallboard `DFX-879-8`, `X-527-A-201` | **Verified Evidence** | **ACTIVE — Split cleanly or Cross-link `/produk/wall-panel/` & `/produk/wpc/`** *(lihat Aturan 3 di bawah)* |
| **Gypsum** | `/produk/gypsum/` | **2 aset katalog** (`021, 036`) + dokumen teknis lengkap di `PHASE-5-2` & `PHASE-5-3` | Jayaboard Gypsum (`021, 036` E-catalog). Merek Knauf, Aplus, Ellepant/Elephant, Star Board disebut di `docs/PHASE-2` *(perlu konfirmasi stok)* | **Verified Evidence (Jayaboard)** / Other Brands Need Confirmation | **ACTIVE — Core Category** |
| **Baja Ringan** *(Rangka Atap, Hollow, Kisi-kisi)* | `/produk/baja-ringan/` | **6 aset katalog** (`023, 028, 031, 035, 037, 043`) + `portfolio/092` (`Bukit Truss 75x0.75`) | Kencana (Rangka Atap Baja Ringan, PEB, Roll On Site), Motto (Hollow Kisi-kisi), Bukit Truss | **Verified Evidence** | **ACTIVE — Core Category** |
| **Galvalum & Atap Metal** | `/produk/galvalum/` | **3 aset katalog** (`038, 040, 044`) | Kencana (Genteng Rocky, Genteng Metal, Atap Kencana) | **Verified Evidence** | **ACTIVE — Core Category** |
| **GRC** | `/produk/grc/` | **0 aset gambar di `manifest.json`**, namun ada spesifikasi teknis di `PHASE-5-2` & `PHASE-5-3` (GRC Board/Royal/Kalsiboard 4–8 mm) + `Artikel & Panduan` / blog | GRC Board / Royal Board / Kalsiboard *(konfirmasi merek aktif & perlu foto katalog)* | **Partial Evidence (Docs Only, No Image Asset)** | **CANDIDATE (Activate upon owner confirmation + 1+ catalog photo)** |
| **Material Interior Lainnya** *(Wallboard / Partisi / Cutting Board)* | `/produk/interior-dinding/` | **3 aset katalog** (`001` Cutting Board PVC, `017` Laminate & Wallboard, `041, 045` Wallboard 40cmx295cm) | Wallboard 40cm Series (`DFX-879-8`, `X-527-A-201`), Cutting Board PVC | **Verified Evidence** | **ACTIVE — Consolidate Wallboard & Cutting Board under `/produk/interior-dinding/`** |
| **PVC Marmer** | `/produk/pvc-marmer/` | Tidak ada brosur papan PVC Marble Sheet 122x244cm tersendiri; baru disebut sebagai material backdrop TV di `PHASE-5-4` dan motif marmer plafon PVC (`001, 002, 122`) | Belum ada merek/SKU spesifik PVC Marble Sheet di katalog | **Unverified / Pending Evidence** | **DEFERRED** (Aktifkan hanya jika brosur/SKU PVC Marble Sheet dikonfirmasi & foto ditambahkan) |
| **Vinyl Flooring** | `/produk/vinyl/` | **0 aset, 0 dokumen, 0 artikel** di seluruh repositori | — | **Unverified (No Evidence)** | **REJECTED FOR INITIAL LAUNCH** (Jangan buat kategori kosong!) |
| **SPC Flooring** | `/produk/spc/` | **0 aset, 0 dokumen, 0 artikel** di seluruh repositori | — | **Unverified (No Evidence)** | **REJECTED FOR INITIAL LAUNCH** (Jangan buat kategori kosong!) |
| **Atap UPVC (Alderon)** | `/produk/atap-upvc/` *(opsional tambahan)* | Disebut di `PHASE-2`, `README.md`, `ingest-assets.mjs:96` (`Alderon`), namun **0 gambar ter-ingest** di `manifest.json` | Alderon *(konfirmasi stok & aset)* | **Pending Asset Ingestion** | **CANDIDATE** (Tanyakan di approval gate) |

---

## 3. Struktur Hubungan Entitas Produk (Category → Subcategory → Brand → Product → Variation)

```text
Category (e.g., Plafon PVC, Wall Panel & WPC, Wall Moulding, Gypsum, Baja Ringan, Galvalum, Aksesoris)
  └── Brand (e.g., Lamiwood, Sakura, Alfafon, JANUR, Jayaboard, Kencana, Motto)
        └── Product Series (e.g., Plafon PVC Seri AF-20001..20080, Wall Panel WPC J-Series 1-16)
              └── Variation / Code (e.g., Kode motif, lebar profil 3cm/4cm/5.5cm/6cm/8cm/12cm, panjang 3m/4m/6m, ketebalan 8mm/9mm)
```

### Aturan Konsolidasi Agar Tidak Kanibal
- `Wall Panel` mencakup **Wallboard PVC 40cm** (`DFX-879-8`, `X-527-A-201`) & panel dinding dekoratif non-WPC, atau menjadi kategori induk `/produk/interior-dinding/` yang menaungi sub-grup *Wall Panel PVC*, *WPC Fluted*, dan *Wall Moulding*.
- Namun karena struktur target mengevaluasi `/produk/wall-panel/`, `/produk/wall-moulding/`, dan `/produk/wpc/` secara eksplisit, ketiganya memiliki bukti aset terpisah yang kuat di `manifest.json`:
  - `/produk/wall-panel/` → Wallboard 40x295cm (`041, 045`), Laminate/Wallboard (`017`), Panel Sekat Ganda (`030`), Panel 9 Nat (`027`).
  - `/produk/wpc/` → JANUR WPC Specification & Fluted Series (`008, 012, 015, 022, 029, 034, 042`).
  - `/produk/wall-moulding/` → JANUR Lis Pigura 6/8/12cm, Siku 3/4/5.5cm, Lis PS Premium (`003, 006, 013, 016, 024, 026`, `portfolio/100`).
- **7 Kategori Utama Siap Aktif di Launch + 1 Kategori Kandidat GRC (jika disetujui):**
  1. `/produk/plafon-pvc/`
  2. `/produk/aksesoris-plafon/`
  3. `/produk/wall-panel/`
  4. `/produk/wall-moulding/`
  5. `/produk/wpc/`
  6. `/produk/gypsum/`
  7. `/produk/baja-ringan/`
  8. `/produk/galvalum/`
  *(+ `/produk/interior-dinding/` dapat berfungsi sebagai hub kategori interior dinding atau alias terstruktur bila disetujui; `/produk/grc/`, `/produk/pvc-marmer/`, `/produk/vinyl/`, `/produk/spc/` **ditahan** sampai bukti produk & aset terverifikasi).*
