# Structured Data (JSON-LD) Mapping — `griyaalfath.com`

**Document ID:** P2-SDM-009  
**Integrity Rule:** Setiap nilai dalam JSON-LD **wajib** sesuai dengan konten terlihat (*visible content*) di halaman dan berstatus `Verified` / `Approved for Publication`. **Dilarang keras** mengeluarkan `aggregateRating`, `review`, `offers.price`, atau `availability` palsu.

---

## 1. Schema Mapping per Page Template

| Template / Route | Required Schema.org Types | Key Properties & Grounding Rules |
|---|---|---|
| **Global (All Public Pages)** | `Organization` + `WebSite` | `@id`: `https://griyaalfath.com/#organization`, `name`: `"Griya Alfath"`, `alternateName`: `"Plafon PVC Solo"`, `url`: `https://griyaalfath.com/`, `logo`: absolute URL `.webp`/`.png`, `telephone`: `"+6282157249454"`, `areaServed`: 7 Kab/Kota Solo Raya. `WebSite` mencakup `SearchAction` hanya jika URL pencarian `/produk/?q={search_term_string}` aktif. |
| **Homepage (`/`)** | `Organization` + `WebSite` + `FAQPage` (jika FAQ terlihat di /) | Hapus harga lama `150k-250k` yang bentrok di `index.html:91`; sinkronkan isi `FAQPage` 1:1 dengan FAQ terverifikasi yang tampil di halaman. |
| **Product Category (`/produk/[cat]/`)** | `CollectionPage` + `ItemList` + `BreadcrumbList` | Daftar URL produk aktif di kategori tersebut (`position`, `url`, `name`). |
| **Product Detail (`/produk/[cat]/[slug]/`)** | `Product` + `BreadcrumbList` | `name`, `image` (absolute URL array), `description`, `brand` (`Brand` entity bila terverifikasi), `sku` (hanya jika `sku !== null`). **NO `aggregateRating`, NO fabricated `Offer.price` atau `InStock`** bila harga & stok diset `Tanya Harga / Konfirmasi Stok`! |
| **Service Pages (`/layanan/[slug]/`)** | `Service` + `BreadcrumbList` + (`FAQPage` opsional jika FAQ ada di halaman) | `serviceType`, `provider` referencing `#organization`, `areaServed`: Solo Raya. |
| **Branch Pages (`/cabang/[branch]/`)** | `HomeAndConstructionBusiness` / `LocalBusiness` + `BreadcrumbList` | **Hanya** dikeluarkan untuk cabang berstatus `Verified` (`delanggu` HQ saat ini: alamat lengkap, `geo` `-7.6276, 110.6954`, `openingHoursSpecification` Senin–Sabtu 08:00–17:00). Cabang yang belum lengkap alamat/jamnya (`tlobong`, `kartasura`, `wonogiri`) menunggu konfirmasi sebelum schema diterbitkan! |
| **Articles (`/{slug}`)** | `Article` + `BreadcrumbList` | `headline`, `description`, `image` (absolute URL bersih), `datePublished`, `dateModified`, `author` (`Organization` *"Tim Teknis Griya Alfath"*), `publisher` (`#organization`), `mainEntityOfPage`. |
| **Projects (`/proyek/`) & Gallery (`/galeri/`)** | `CollectionPage` / `ImageGallery` + `BreadcrumbList` | Menggambarkan koleksi dokumentasi instalasi / operasional. |
| **B2B RFQ (`/permintaan-penawaran/`) & Calculator (`/kalkulator/`)** | `WebPage` + `BreadcrumbList` | Mendeskripsikan fungsi estimasi / procurement B2B. |

---

## 2. Schema Validation Gate
- Setiap build Phase 6 & Phase 10 wajib memvalidasi output `<script type="application/ld+json">` pada seluruh template dengan parser JSON strict + validator Schema.org tanpa warning property kosong (`""` atau `null`).
- Pastikan tidak ada lagi `@id: https://plafonpvcsolo.com/#business` tersisa pasca migrasi domain.
