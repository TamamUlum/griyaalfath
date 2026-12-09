# Pre-Implementation Inspection Report — Phase 4E-B

**Tanggal Inspeksi:** 2026-12-09  
**Workspace:** `E:\Alfath Plafon PVC Solo\Draft Web\Website`  
**Git Branch & HEAD:** `master` @ `b6f0c160729c56b2c16c8536493d1553cdc61516`  
**Snapshot Backup Terverifikasi:** `E:\Alfath Plafon PVC Solo\Draft Web\Website-backup-phase4a-20261203` (`True`)

---

## 1. Status Aktual Rute & Sumber Data Katalog

Berdasarkan pemeriksaan langsung terhadap `dist-astro/`, `src/data/productCatalog.ts`, `src/data/categoryExpansionData.ts`, dan `src/pages/produk/`:

| Kategori | Route Aktual (`dist-astro/`) | Status Build Saat Ini | `isLiveRoute` di `productCatalog.ts` | Keputusan Target Phase 4E-B |
| :--- | :--- | :--- | :--- | :--- |
| Plafon PVC | `/produk/plafon-pvc/index.html` | **ACTIVE** (Phase 4C) | `true` | Pertahankan `isLiveRoute: true` |
| Aksesoris Plafon | `/produk/aksesoris-plafon/index.html` | **ACTIVE** (Phase 4D) | `false` *(Out of Sync)* | Set `isLiveRoute: true` |
| Wall Panel | `/produk/wall-panel/index.html` | **ACTIVE** (Phase 4D) | `false` *(Out of Sync)* | Set `isLiveRoute: true` |
| Wall Moulding | `/produk/wall-moulding/index.html` | **ACTIVE** (Phase 4D) | `false` *(Out of Sync)* | Set `isLiveRoute: true` |
| WPC | `/produk/wpc/index.html` | **ACTIVE** (Phase 4D) | `false` *(Out of Sync)* | Set `isLiveRoute: true` |
| Gypsum | *(Tidak dibangun)* | **BLOCKED BY DATA** (`404`) | `false` | Pertahankan `isLiveRoute: false`, **jangan** buat route `/produk/gypsum/` |
| Baja Ringan | `/produk/baja-ringan/index.html` | **ACTIVE** (Phase 4D) | `false` *(Out of Sync)* | Set `isLiveRoute: true` |
| Galvalum | `/produk/galvalum/index.html` | **ACTIVE** (Phase 4D) | `false` *(Out of Sync)* | Set `isLiveRoute: true` |

### Duplikasi Data yang Ditemukan
1. Daftar kategori terdefinisi di **dua tempat berbeda**:
   - `PRODUCT_CATEGORIES` pada `src/data/siteConfig.ts` (digunakan oleh `DesktopHeader` MegaMenu, `MobileDrawer`, dan `Footer`).
   - `CATALOG_CATEGORIES` pada `src/data/productCatalog.ts` (digunakan oleh `/produk/index.astro`, `CategoryCard.astro`, dan `ItemList` JSON-LD).
2. `FOOTER_COLUMNS.materialLinks` di `src/data/siteConfig.ts#L151` memakai `.slice(0, 6)`, sehingga **menyertakan `/produk/gypsum/` (`404`)** namun **menghilangkan `/produk/baja-ringan/` dan `/produk/galvalum/`** yang sudah aktif.

---

## 2. Temuan Tautan Internal `404` pada Build `dist-astro/`

Hasil pemindaian `audit-links-4eb.mjs` terhadap seluruh `9` halaman HTML Astro saat ini menemukan **7 target link internal yang mengarah ke `404`** pada seluruh halaman (berasal dari `siteConfig.ts`, `DesktopHeader.astro`, dan `MobileDrawer.tsx`):

| Target URL `404` | Sumber Komponen / Data | Analisis Konteks & Rencana Sinkronisasi |
| :--- | :--- | :--- |
| `/produk/gypsum/` | `siteConfig.ts` (`PRODUCT_CATEGORIES` -> MegaMenu, `MobileDrawer`, `Footer`) | Kategori `BLOCKED BY DATA`. Alihkan tautan di navigasi menjadi penanda aman ke kartu `#cat-gypsum` di `/produk/` (`/produk/#cat-gypsum`) atau konsultasi WA tanpa menerbitkan URL `/produk/gypsum/`. |
| `/brand/` | `siteConfig.ts#L109` (`MAIN_NAV_ITEMS` -> `Brand`) | Belum diimplementasikan (dan dilarang dibuat pada Phase 4E-B). Arahkan menu **Merek & Seri** ke seksi audit merek aktif `/produk/#seri-terdata` (`HTTP 200`). |
| `/layanan/` & `/layanan/pasang-plafon-pvc/` | `siteConfig.ts#L114, L123, L157` (`MAIN_NAV_ITEMS`, `FOOTER_COLUMNS`) | Halaman terpisah layanan belum dibuat. Arahkan navigasi layanan pendukung ke seksi terverifikasi `/#layanan-pemasangan` (`HTTP 200`). |
| `/kontak/` | `siteConfig.ts#L128, L146, L160`, `DesktopHeader.astro#L120`, `MobileDrawer.tsx#L159` | Halaman kontak terpisah belum dibuat. Arahkan tombol penawaran & navigasi kontak ke `/#konsultasi-whatsapp` (`HTTP 200`) atau tautan WhatsApp resmi. |
| `/artikel/` | `siteConfig.ts#L136, L158` | Migrasi 100 artikel JSON ke Astro belum masuk cakupan fase ini. Gantikan sementara pada navigasi header/footer dengan tautan ke bagian terverifikasi `/#faq` (*Panduan & FAQ*) dan dokumentasikan di `NAVIGATION_AUDIT.md`. |
| `/tentang-kami/` | `siteConfig.ts#L141, L159` | Halaman profil terpisah belum dibuat. Arahkan ke seksi positioning supplier/distributor `/#keunggulan-layanan` (`HTTP 200`) dan dokumentasikan statusnya. |

---

## 3. Kondisi Sitemap & Robots Saat Ini

- `public/robots.txt` dan `public/sitemap.xml` (`615` baris) berisi URL warisan domain lama `https://plafonpvcsolo.com/...` yang dipakai oleh build Vite legacy (`dist/`).
- Build Astro (`dist-astro/`) saat ini **belum** menghasilkan `sitemap.xml` khusus `https://griyaalfath.com` sehingga menyalin `sitemap.xml` domain lama ke `dist-astro/`.
- Solusi aman tanpa merusak `public/` legacy: sediakan endpoint statis Astro `src/pages/sitemap.xml.ts` yang membangkitkan `dist-astro/sitemap.xml` khusus untuk `9` rute hidup `https://griyaalfath.com` (dihasilkan secara dinamis dari kategori dengan `isLiveRoute === true`, sehingga `/produk/gypsum/` dijamin tidak pernah masuk sitemap).
