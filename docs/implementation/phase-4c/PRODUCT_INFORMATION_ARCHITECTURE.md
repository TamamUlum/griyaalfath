# PRODUCT INFORMATION ARCHITECTURE — PHASE 4C

**Target Model File:** `src/types/catalog.ts` & `src/data/productCatalog.ts`

---

## 1. Struktur Model Data Katalog (`strict TypeScript`)

Architecture memisahkan dengan jelas antara:
1. **`CatalogCategoryRecord` (Tingkat Kategori):** `id`, `name`, `slug`, `href`, `isLiveRoute`, `groupLabel`, `priority`, `shortDescription`, `verifiedBrandsNote`, `assetCountInInventory`, `image` (`CatalogImageRef` dengan properti `fit: 'contain' | 'cover'`), `whatsappHref`, dan `sourceReferences`.
2. **`CatalogSeriesRecord` (Tingkat Seri / Sampel dalam Kategori):** `id`, `name`, `slug`, `categorySlug`, `entityKind` (`'brand-series' | 'code-series' | 'field-sample'`), `brandLabel`, `brandVerification` (`VerificationStatus`), `summary`, `description`, `images[]`, `attributes[]` (`CatalogAttribute` dengan provenance `source` per atribut), `priceDisplay`, `stockNotice`, dan `whatsappHref`.
3. **`RelatedCategoryNote`:** Relasi horizontal berbasis kebutuhan teknis pemasangan (mis. Plafon PVC -> Aksesoris Plafon, Rangka Hollow/Baja Ringan, & Wall Panel/Moulding).

---

## 2. Arsitektur Komponen UI Katalog (`src/components/catalog/`)

| Komponen | Tanggung Jawab Tunggal | Runtime JS |
| --- | --- | --- |
| `CategoryCard.astro` | Merender kartu direktori kategori pada `/produk/` dengan status rute (`Aktif` vs `Rencana Fase Berikutnya`), foto proporsional (`contain`/`cover`), catatan merek terdata, dan CTA rute atau WhatsApp. | `0 KB` |
| `ProductSeriesCard.astro` | Merender unit seri/sampel di `/produk/plafon-pvc/` dengan badge verifikasi merek/kode, galeri foto utama + thumbnail sekunder, daftar `<dl>` atribut faktual, serta status harga/stok netral + prefilled WhatsApp link. | `0 KB` |
| `ProductInquiryBanner.astro` | Band CTA konsisten di bagian bawah halaman katalog menuju WhatsApp resmi (`0821-5724-9454`) atau kembali ke direktori kategori. | `0 KB` |

Integrasi memakai `BaseLayout.astro` dan `Breadcrumb.astro` dari Phase 4A tanpa membuat duplikasi komponen layout atau duplikasi footer/header.
