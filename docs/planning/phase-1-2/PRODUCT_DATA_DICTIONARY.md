# Product Data Dictionary — Griya Alfath

**Document ID:** P1-PDD-003  
**Purpose:** Mendefinisikan skema data produk yang ketat, bertipe jelas (TypeScript / SQL / JSON ready), tanpa mengarang harga, stok, atau spesifikasi yang tidak tersedia.

---

## 1. Entity Relationship Overview

- **ProductCategory** `1 ──< Product`
- **ProductBrand** `1 ──< Product`
- **Product** `1 ──< ProductVariation` (kode motif, profil ukuran, panjang/ketebalan)
- **Product** `* ──* Product` (`relatedProducts` — mis. Plafon PVC ↔ Lis Pigura ↔ Hollow Galvalum ↔ Baut SDS)
- **Product** `* ──* Service` (The *Product-to-Service Bridge*: produk mereferensikan jasa pasang relevan)

---

## 2. Entity Definitions

### 2.1 `ProductCategory`
| Field | Type | Required | Description & Validation Rules | Example |
|---|---|---|---|---|
| `id` | `string` (UUID / slug ID) | Yes | Primary identifier | `"cat-plafon-pvc"` |
| `name` | `string` | Yes | Nama tampil kategori Bahasa Indonesia | `"Plafon PVC"` |
| `slug` | `string` (kebab-case) | Yes | URL segment di bawah `/produk/{slug}/` | `"plafon-pvc"` |
| `parentSlug` | `string \| null` | No | Untuk subkategori jika ada | `null` |
| `shortDescription` | `string` (≤ 160 chars) | Yes | Ringkasan kategori untuk kartu & meta | `"Papan plafon polimer tahan air..."` |
| `introContent` | `string` (Markdown) | Yes | Penjelasan kategori komersial + teknis | — |
| `heroImage` | `MediaRef` | Yes | Gambar kategori terverifikasi | `"/assets/images/catalog/..."` |
| `displayOrder` | `number` | Yes | Urutan tampilan katalog | `1` |
| `isActive` | `boolean` | Yes | Hanya `true` jika ≥ 1 produk terverifikasi | `true` |
| `seo` | `SeoMeta` | Yes | Title, description, canonical, schema type | — |

### 2.2 `ProductBrand`
| Field | Type | Required | Description & Validation Rules |
|---|---|---|---|
| `id` | `string` | Yes | Identifier merek (e.g., `lamiwood`, `sakura`, `alfafon`, `janur`, `jayaboard`, `kencana`, `motto`) |
| `name` | `string` | Yes | Nama resmi merek sesuai brosur katalog |
| `slug` | `string` | Yes | Slug URL filter/brand |
| `logo` | `MediaRef \| null` | No | Null jika belum ada logo bersih |
| `verificationStatus` | `FactStatus` | Yes | `Verified` / `Needs Confirmation` |

### 2.3 `Product`
| Field | Type | Required | Nullable Policy (Anti-Hallucination Rule) |
|---|---|---|---|
| `id` | `string` | Yes | ID unik internal produk |
| `name` | `string` | Yes | Nama komersial produk berbasis katalog nyata |
| `slug` | `string` | Yes | Unik di bawah `/produk/{categorySlug}/{slug}/` atau `/produk/{slug}/` |
| `sku` | `string \| null` | No | **Wajib `null` jika belum ada kode SKU/seri pabrik terverifikasi** (contoh seri terverifikasi: `AF-20001..20080`, `DFX-879-8`, `X-527-A-201`, `JANUR-55W`). |
| `brandId` | `string \| null` | No | Referensi ke `ProductBrand.id`; `null` jika seri generik tanpa merek di brosur. |
| `categoryId` | `string` | Yes | Referensi wajib ke `ProductCategory.id`. |
| `summary` | `string` | Yes | Ringkasan manfaat material & penggunaan (*1-2 kalimat*). |
| `description` | `string` (Markdown) | Yes | Deskripsi material, aplikasi ruangan, dan keunggulan faktual. |
| `primaryImage` | `MediaRef` | Yes | Path WebP terverifikasi + `width`, `height`, `srcset`, `alt`. |
| `galleryImages` | `MediaRef[]` | Yes | Minimal 1 gambar dari `manifest.json`; tanpa gambar stok eksternal. |
| `specifications` | `SpecItem[]` | Yes | Pasangan `{ key, value, verificationStatus }` — hanya diisi fakta terverifikasi (mis. ketebalan `8 mm` jika tertera/dikonfirmasi). |
| `dimensions` | `DimensionSpec \| null` | No | `{ widthCm, lengthMOptions, thicknessMm, unit }`; field tak diketahui diisi `null`. |
| `colorOrPattern` | `string[]` | No | Mis. `["Serat Kayu", "Marmer", "Putih Minimalis"]` bila terlihat di brosur. |
| `unit` | `enum` | Yes | `"lembar" \| "batang" \| "dus" \| "box" \| "roll" \| "m2" \| "unit"` |
| `wholesaleMinOrder` | `string \| null` | No | Minimal pembelian grosir/partai (hanya jika dikonfirmasi bisnis; default `null`). |
| `priceDisplay` | `PriceInfo \| null` | No | `{ amount, currency: "IDR", unitLabel, isStartingFrom, disclaimer }`. **Wajib `null` ("Hubungi untuk Penawaran / Cek Harga Hari Ini") jika harga material belum dikonfirmasi!** |
| `availabilityStatus` | `enum` | Yes | `"check_with_sales" \| "in_stock" \| "by_order"` — default `"check_with_sales"` (jangan mengarang `in_stock` tanpa bukti gudang real-time!). |
| `supportedSegments` | `("B2C" \| "B2B")[]` | Yes | Penanda relevansi retail & proyek/grosir. |
| `relatedProductIds` | `string[]` | No | ID produk pelengkap / substitusi. |
| `relatedServiceSlug` | `string \| null` | No | Jembatan ke jasa pasang terkait (`/layanan/...`). |
| `brochureAssetUrl` | `string \| null` | No | Link unduh PDF resmi jika kelak tersedia. |
| `seo` | `SeoMeta` | Yes | Meta title, description, JSON-LD `Product` metadata. |
| `verificationStatus` | `FactStatus` | Yes | `Verified` / `Needs Confirmation` / `Approved for Publication` |

### 2.4 `ProductVariation`
| Field | Type | Description |
|---|---|---|
| `id` | `string` | ID variasi |
| `productId` | `string` | Foreign key ke `Product.id` |
| `variantCode` | `string \| null` | Kode motif/ukuran (mis. `AF-20001`, `3 cm`, `4 cm`, `5.5 cm`, `4 Meter`, `6 Meter`) |
| `label` | `string` | Nama variasi tampil di UI |
| `attributeType` | `enum` | `"motif" \| "warna" \| "panjang" \| "ketebalan" \| "ukuran_profil"` |
| `swatchImage` | `MediaRef \| null` | Gambar motif khusus variasi jika tersedia |

### 2.5 `MediaRef` & `SeoMeta`
- `MediaRef`: `{ src: string, srcset?: string, width: number, height: number, alt: string, caption?: string }`
- `SeoMeta`: `{ title: string, description: string, canonicalPath: string, noindex?: boolean, ogImage?: string }`

---

## 3. Aturan Render UI Ketika Data Opsional Kosong (`null`)
1. Jika `priceDisplay === null`: Tampilkan label netral **"Tanya Harga Terkini (Ecer & Grosir)"**, bukan `Rp 0` atau angka tebakan.
2. Jika `availabilityStatus === "check_with_sales"`: Tampilkan **"Konfirmasi Ketersediaan Stok"** menuju tombol WA/RFQ, bukan badge palsu *"Stok Tersedia 999 dus"*.
3. Jika `sku === null` atau `dimensions === null`: Jangan render baris kosong `"SKU: -"`; sembunyikan atribut yang belum terverifikasi.
4. Pada Schema.org `Product`: Jangan keluarkan properti `offers.price`, `aggregateRating`, atau `review` apabila tidak ada data harga tetap & ulasan terverifikasi yang tampil di halaman.
