# Category Route Synchronization Report — Phase 4E-B

**Tujuan:** Menyelaraskan status `isLiveRoute` dan sumber tautan kategori antara konfigurasi navigasi global (`src/data/siteConfig.ts`) dan data katalog hub (`src/data/productCatalog.ts`) menggunakan prinsip single source of truth tanpa membuat route detail baru maupun mengaktifkan `gypsum`.

---

## 1. Implementasi Single Source of Truth

- `ProductCategoryMeta` di `src/types/foundation.ts` kini mendefinisikan `navHref` dan `isLiveRoute`.
- `PRODUCT_CATEGORIES` di `src/data/siteConfig.ts` menjadi **single source of truth** status rute kategori:
  - **7 Kategori `isLiveRoute: true`** -> `plafon-pvc`, `aksesoris-plafon`, `wall-panel`, `wall-moulding`, `wpc`, `baja-ringan`, `galvalum` (`navHref` menunjuk langsung ke `/produk/{slug}/`).
  - **1 Kategori `isLiveRoute: false`** -> `gypsum` (tetap **`BLOCKED BY DATA`**; `navHref` diarahkan ke jangkar aman `/produk/#cat-gypsum`).
- `src/data/productCatalog.ts` mengimpor `PRODUCT_CATEGORIES` dan menurunkan `isLiveRoute` via `isCategoryLive(slug)` (`LIVE_CATEGORY_SLUGS`), sehingga daftar rute aktif **tidak lagi diduplikasi** secara manual antar file.

---

## 2. Tabel Status Sinkronisasi Rute

| Slug | Nama Kategori | Status Rute (`isLiveRoute`) | HTTP Preview (`astro preview`) | Status Detail Phase 4E (Tidak Diubah) |
| :--- | :--- | :--- | :--- | :--- |
| `plafon-pvc` | Plafon PVC | `true` | `HTTP 200` | Sesuai audit Phase 4E (Pilot + Series pending) |
| `aksesoris-plafon` | Aksesoris Plafon | `true` | `HTTP 200` | Sesuai audit Phase 4E |
| `wall-panel` | Wall Panel | `true` | `HTTP 200` | Sesuai audit Phase 4E |
| `wall-moulding` | Wall Moulding | `true` | `HTTP 200` | Sesuai audit Phase 4E |
| `wpc` | WPC | `true` | `HTTP 200` | Sesuai audit Phase 4E |
| `gypsum` | Gypsum | **`false`** | **`HTTP 404`** *(Tidak Dibangun)* | **`BLOCKED BY DATA`** |
| `baja-ringan` | Baja Ringan | `true` | `HTTP 200` | Sesuai audit Phase 4E |
| `galvalum` | Galvalum | `true` | `HTTP 200` | Sesuai audit Phase 4E |
