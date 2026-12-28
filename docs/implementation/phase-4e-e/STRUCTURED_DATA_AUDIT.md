# STRUCTURED DATA (JSON-LD) AUDIT — PHASE 4E-E (GATE 1)

**Sumber Audit:** Output HTML aktual `dist-astro/*.html`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/pages/produk/index.astro`, `src/pages/produk/plafon-pvc/index.astro`, `src/components/catalog/ExpandedCategoryTemplate.astro`, serta acuan desain `docs/planning/phase-1-2/STRUCTURED_DATA_MAPPING.md`.

---

## 1. Kondisi JSON-LD Saat Ini per Halaman

| Rute | `@graph` Saat Ini | Kepatuhan Anti-Halusinasi (`Offer`/`Price`/`Rating`) | Kesesuaian Konten DOM | Gap Arsitektural |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `Organization` (`#organization`), `WebSite` (`#website`), `FAQPage` (`#faq`) | **PASS** (0 klaim harga/rating palsu) | `FAQPage` `4/4` cocok 1:1 dengan `<details>` | `Organization` belum mencantumkan `alternateName` (`Plafon PVC Solo`) & `areaServed` terverifikasi; hanya terbit di `/`. |
| `/produk/` | `CollectionPage` (`#collection`), `ItemList` (`#categories`), `BreadcrumbList` (`#breadcrumb`) | **PASS** | `BreadcrumbList` `2/2` cocok; `ItemList` `8` item | 1) Tidak ada `Organization` & `WebSite` global; 2) `CollectionPage` belum menautkan `mainEntity` ke `#categories` atau `isPartOf` ke `#website`; 3) Item ke-6 (`Gypsum`) di `ItemList` tidak punya properti `url` (tidak seragam dengan 7 kategori aktif). |
| `/produk/plafon-pvc/` | `CollectionPage` (`#collection`), `ItemList` (`#items`), `BreadcrumbList` (`#breadcrumb`), `FAQPage` (`#faq`) | **PASS** | `ItemList` `7/7` (`#anchor`), `BreadcrumbList` `3/3`, `FAQPage` `4/4` | 1) Tidak ada `Organization`/`WebSite` global; 2) `CollectionPage` tidak menautkan `mainEntity: { '@id': '...#items' }` atau `isPartOf: { '@id': '...#website' }`. |
| 6 Kategori Phase 4D (`/produk/{slug}/`) | `CollectionPage` (`#collection`), `ItemList` (`#items`), `BreadcrumbList` (`#breadcrumb`), `FAQPage` (`#faq`) | **PASS** | `ItemList` `3–4` (`#anchor`), `BreadcrumbList` `3/3`, `FAQPage` `3/3` | Sama dengan `/produk/plafon-pvc/`: belum terhubung ke `Organization`/`WebSite` global dan belum ada `mainEntity` / `isPartOf`. |

---

## 2. Detail Analisis Masalah & Solusi yang Direkomendasikan

### A. Global `Organization` & `WebSite` JSON-LD (Di `BaseLayout.astro`)
Menurut `STRUCTURED_DATA_MAPPING.md#L12`, entitas `Organization` (`https://griyaalfath.com/#organization`) dan `WebSite` (`https://griyaalfath.com/#website`) seharusnya tersedia secara konsisten di halaman publik, atau minimal hadir pada global layout agar seluruh halaman `/produk/*` terhubung melalui `isPartOf: { "@id": "https://griyaalfath.com/#website" }` dan `publisher: { "@id": "https://griyaalfath.com/#organization" }`.
- **Atribut Terverifikasi untuk `Organization`:**
  - `@type`: `"Organization"` *(aman & akurat tanpa klaim alamat lengkap/jam buka yang belum difinalisasi pada Phase 4A/4B)*
  - `@id`: `"https://griyaalfath.com/#organization"`
  - `name`: `"Griya Alfath"`
  - `alternateName`: `"Plafon PVC Solo"` *(BF-002)*
  - `description`: `"Supplier & Distributor Material Plafon dan Interior"` *(BF-003)*
  - `url`: `"https://griyaalfath.com/"`
  - `logo`: `"https://griyaalfath.com/assets/images/logo/logo-griya-alfath.webp"`
  - `telephone`: `"+6282157249454"`
  - `areaServed`: `"Solo Raya"` *(hanya jika konsisten dengan copy footer/header; hindari merinci kota kalau belum terverifikasi di seluruh halaman, atau pakai `Solo Raya` yang tampil nyata di footer & teks HQ Delanggu)*.
- **Pencegahan Duplikasi:** Karena `Organization` dan `WebSite` dipindahkan ke `BaseLayout.astro` (atau di-emit bila `includeGlobalSchema !== false` / halaman tidak `noindex`), maka `Organization` dan `WebSite` **dihapus dari `src/pages/index.astro`** sehingga di `/` hanya memancarkan `FAQPage` di slot `head` (atau tergabung rapi tanpa node `#organization`/`#website` ganda).

### B. Relasi `CollectionPage` -> `mainEntity` & `isPartOf`
Pada `/produk/` dan 7 halaman kategori:
- `CollectionPage` ditambahkan:
  - `isPartOf: { "@id": "https://griyaalfath.com/#website" }`
  - `about: { "@id": "https://griyaalfath.com/#organization" }`
  - `mainEntity: { "@id": "<canonical>#categories" }` *(untuk `/produk/`)* atau `{ "@id": "<canonical>#items" }` *(untuk halaman kategori)*.
- Untuk `7` halaman kategori, setiap `ListItem` di `#items` sudah menunjuk fragment valid `#${record.slug}` yang ada di DOM (`id={record.slug}` di `ProductSeriesCard.astro`). Ini konsisten dan jujur karena belum ada route halaman detail/series terpisah.

### C. Perlakuan `Gypsum` pada `ItemList` di `/produk/`
Saat ini `/produk/index.astro` mengeluarkan `ItemList` berisi 8 item di mana item #6 (`Gypsum`) adalah `{ "@type": "ListItem", "position": 6, "name": "Gypsum" }` tanpa `url`.
- **Evaluasi:** Meskipun valid secara `JSON.parse`, mencampur `ListItem` ber-`url` dan tanpa `url` dalam satu `ItemList` kategori tidak ideal secara semantik *CollectionPage Carousel* dan mencampur kategori rute aktif vs kategori `blocked_by_data` (`noindex`).
- **Rekomendasi Gate 2:**
  - Di **UI HTML DOM**, kartu `Gypsum` **tetap ditampilkan** di `/produk/` dengan status konsultasi WA (`blocked_by_data`, tanpa link `/produk/gypsum/`) sesuai keputusan Phase 4E-B.
  - Di **JSON-LD `ItemList` `/produk/`**, sertakan hanya **`7` kategori aktif yang memiliki URL kanonis terindeks** (`position` 1–7 menggunakan `ACTIVE_CATEGORIES`), sehingga 100% item `ItemList` adalah rute hidup tanpa entri tanpa-URL.

### D. Kepatuhan Schema Halaman Masa Depan (Phase 4F)
Tetap ditegakkan: **Tidak boleh** ada `Product` schema dengan `Offer`, `price`, `availability: InStock`, `aggregateRating`, atau `review` palsu selama data harga/stok real-time dan ulasan terverifikasi belum tersedia.
