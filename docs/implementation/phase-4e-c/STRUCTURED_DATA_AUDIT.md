# Structured Data (JSON-LD) Audit — Phase 4E-C

**Cakupan Audit:** Pemeriksaan sintaksis (`JSON.parse` pada HTML aktual `dist-astro/`) dan konsistensi semantik antara konten terender dengan `@graph` JSON-LD di seluruh `9` halaman statis.

---

## 1. Hasil Verifikasi Sintaksis & Semantik per Halaman

| Route | Tipe `@graph` | JSON Valid | `ItemList` (Declared / Actual / With URL) | `BreadcrumbList` Sesuai DOM | `FAQPage` (Schema vs `<details>`) | Properti Terlarang (`Offer/Price/Rating/InStock`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | `Organization`, `WebSite`, `FAQPage` | **PASS** | — | — *(tidak perlu di `/`)* | `4` / `4` (cocok 1:1) | **`0`** |
| `/produk/` | `CollectionPage`, `ItemList`, `BreadcrumbList` | **PASS** | `8` / `8` / `7` *(Gypsum tanpa `url`)* | `1:Beranda -> 2:Produk` (cocok) | — | **`0`** |
| `/produk/plafon-pvc/` | `CollectionPage`, `ItemList`, `BreadcrumbList`, `FAQPage` | **PASS** | `7` / `7` / `7` (`#anchor`) | `1:Beranda -> 2:Produk -> 3:Plafon PVC` | `4` / `4` (cocok 1:1) | **`0`** |
| `/produk/aksesoris-plafon/` | `CollectionPage`, `ItemList`, `BreadcrumbList`, `FAQPage` | **PASS** | `4` / `4` / `4` (`#anchor`) | `1 -> 2 -> 3:Aksesoris Plafon` | `3` / `3` (cocok 1:1) | **`0`** |
| `/produk/wall-panel/` | `CollectionPage`, `ItemList`, `BreadcrumbList`, `FAQPage` | **PASS** | `3` / `3` / `3` (`#anchor`) | `1 -> 2 -> 3:Wall Panel` | `3` / `3` (cocok 1:1) | **`0`** |
| `/produk/wall-moulding/` | `CollectionPage`, `ItemList`, `BreadcrumbList`, `FAQPage` | **PASS** | `3` / `3` / `3` (`#anchor`) | `1 -> 2 -> 3:Wall Moulding` | `3` / `3` (cocok 1:1) | **`0`** |
| `/produk/wpc/` | `CollectionPage`, `ItemList`, `BreadcrumbList`, `FAQPage` | **PASS** | `3` / `3` / `3` (`#anchor`) | `1 -> 2 -> 3:WPC` | `3` / `3` (cocok 1:1) | **`0`** |
| `/produk/baja-ringan/` | `CollectionPage`, `ItemList`, `BreadcrumbList`, `FAQPage` | **PASS** | `4` / `4` / `4` (`#anchor`) | `1 -> 2 -> 3:Baja Ringan` | `3` / `3` (cocok 1:1) | **`0`** |
| `/produk/galvalum/` | `CollectionPage`, `ItemList`, `BreadcrumbList`, `FAQPage` | **PASS** | `3` / `3` / `3` (`#anchor`) | `1 -> 2 -> 3:Galvalum` | `3` / `3` (cocok 1:1) | **`0`** |

---

## 2. Catatan Semantik & Peluang Perbaikan (`LOW / MEDIUM`)

1. **`Organization` & `WebSite` Hanya Ada di `/`:** Sesuai rancangan awal `STRUCTURED_DATA_MAPPING.md#L12`, entitas global `Organization` (`#organization`) dan `WebSite` seharusnya tersedia atau direferensikan di seluruh halaman publik, namun di implementasi `BaseLayout.astro` belum memancarkan `Organization`/`WebSite` secara global sehingga sub-halaman `/produk/*` berdiri sendiri tanpa `isPartOf: { '@id': '...#website' }` atau `publisher: { '@id': '...#organization' }`.
2. **`CollectionPage` Tidak Menautkan `mainEntity` ke `ItemList`:** Pada `/produk/` dan seluruh `7` halaman kategori, `CollectionPage` dan `ItemList` berada sejajar di `@graph` tanpa relasi `CollectionPage.mainEntity -> { '@id': '...#items' }`. Secara sintaksis valid, namun penautan eksplisit memperkuat kejelasan entitas utama halaman.
3. **Entri `Gypsum` Tanpa `url` di `ItemList` `/produk/`:** Di `/produk/`, item ke-6 (`Gypsum`) diterbitkan sebagai `ListItem` dengan `position: 6, name: 'Gypsum'` tanpa properti `url` (demi menghindari URL `404` `/produk/gypsum/`). Pendekatan aman sementara adalah tetap menampilkan kartu `Gypsum` di HTML namun mengeluarkan hanya 7 kategori ber-URL aktif pada `ItemList` JSON-LD bila mengejar standar ketat *Rich Results Carousel*.
4. **Kepatuhan Anti-Halusinasi (`PASS`):** Tidak ditemukan `Offer`, `price`, `InStock`, `AggregateRating`, ataupun `Review` di halaman mana pun. Seluruh `FAQPage` cocok tepat dengan pertanyaan & jawaban yang tampak di DOM (`<details>`/`<summary>`).
