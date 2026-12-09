# File Changelog — Phase 4D

Hanya berkas berikut yang dibuat atau dimodifikasi khusus selama pelaksanaan **Phase 4D**:

---

## 1. Kode Sumber & Styling

| Status | Path File | Deskripsi Perubahan |
| :--- | :--- | :--- |
| **CREATED** | `src/data/categoryExpansionData.ts` | Dataset tervalidasi dan skema bertipe ketat untuk 6 kategori siap bangun (`aksesoris-plafon`, `wall-panel`, `wall-moulding`, `wpc`, `baja-ringan`, `galvalum`) |
| **CREATED** | `src/components/catalog/ExpandedCategoryTemplate.astro` | Templat halaman kategori yang dapat digunakan ulang, lengkap dengan JSON-LD (`CollectionPage`, `ItemList`, `BreadcrumbList`, `FAQPage`), Breadcrumb, Hero Bento, Matriks Spesifikasi Cepat, daftar `ProductSeriesCard`, Kategori Terkait, FAQ `<details>`, dan `ProductInquiryBanner` |
| **CREATED** | `src/pages/produk/[category]/index.astro` | Rute statis terparameter `getStaticPaths()` yang menghasilkan tepat 6 halaman kategori tanpa menabrak rute statis `/produk/plafon-pvc/` dan tanpa menghasilkan `/produk/gypsum/` |
| **MODIFIED** | `src/styles/catalog.css` | Menambahkan blok gaya `.ga-spec-matrix-grid` dan `.ga-spec-tile` pada akhir file (baris 401–452) memakai token desain existing; aturan Phase 4C di baris 1–399 tidak diubah |

---

## 2. Dokumentasi Audit & Bukti Pengujian (`docs/implementation/phase-4d/`)

| Status | Path File | Tujuan |
| :--- | :--- | :--- |
| **CREATED** | `PHASE_4D_PREIMPLEMENTATION_REPORT.md` | Hasil inspeksi data aktual 7 kategori sebelum penulisan kode |
| **CREATED** | `CATEGORY_DATA_VALIDATION.md` | Audit rincian aset, penolakan kontak sekunder tidak terverifikasi, dan keputusan `BLOCKED BY DATA` pada `gypsum` |
| **CREATED** | `PHASE_4D_IMPLEMENTATION_REPORT.md` | Laporan ringkas implementasi Phase 4D |
| **CREATED** | `CATEGORY_CONTENT_VALIDATION.md` | Verifikasi 90 jalur gambar `.webp`, pengecekan anti-fabrikasi harga/garansi, dan pemetaan bukti brosur |
| **CREATED** | `CATEGORY_SEO_REPORT.md` | Audit canonical, tag meta, heading, skema JSON-LD, dan status HTTP tautan internal |
| **CREATED** | `ACCESSIBILITY_AUDIT_REPORT.md` | Hasil 12 pemindaian Axe-Core 4.14.1 (`0` pelanggaran) & target sentuh |
| **CREATED** | `PERFORMANCE_REPORT.md` | Analisis ukuran HTML, `0 KB` JS klien baru, dan metrik FCP lab lokal |
| **CREATED** | `RESPONSIVE_VERIFICATION_REPORT.md` | Verifikasi 7 viewport × 6 kategori + QA visual screenshot |
| **CREATED** | `BUILD_VERIFICATION_REPORT.md` | Bukti `astro check`, `astro build`, `vite build`, dan Express `/api/health` |
| **CREATED** | `REGRESSION_TEST_REPORT.md` | Pembuktian tidak rusaknya Phase 4A–4C dan aplikasi Vite/Express lama |
| **CREATED** | `FILE_CHANGELOG.md` | Daftar perubahan file Phase 4D |
| **CREATED** | `KNOWN_ISSUES.md` | Dokumentasi jujur keterbatasan data, rute terblokir, dan item belum diuji |
| **CREATED** | `browser-and-axe-results.json` | Data mentah hasil otomasi Edge 7-viewport + Axe-Core 4.14.1 |
| **CREATED** | `screenshots/*.png` (12 berkas) | Tangkapan layar desktop (`1280×800`) dan mobile (`390×844`) untuk ke-6 kategori |
