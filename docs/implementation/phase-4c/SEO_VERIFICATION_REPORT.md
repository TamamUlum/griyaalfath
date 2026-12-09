# SEO VERIFICATION REPORT — PHASE 4C

**Rute Diaudit:** `/produk/` (`dist-astro/produk/index.html`) dan `/produk/plafon-pvc/` (`dist-astro/produk/plafon-pvc/index.html`)
**Sumber Uji DOM:** [browser-and-axe-results.json](./browser-and-axe-results.json)

---

## 1. Audit Metadata & On-Page SEO Kedua Rute

| Elemen | `/produk/` Teramati | `/produk/plafon-pvc/` Teramati | Status |
| --- | --- | --- | --- |
| `<html lang>` | `id` | `id` | **PASS** |
| `<title>` Unik | `Katalog Material Plafon PVC, Wall Panel, WPC & Rangka \| Griya Alfath` | `Katalog Plafon PVC (Alfafon, Sakura, Lamiwood & Seri AF) \| Griya Alfath` | **PASS** |
| `<meta name="description">` | Unik & spesifik katalog 8 kategori | Unik & spesifik seri Plafon PVC terverifikasi | **PASS** |
| `<meta name="robots">` | `index, follow` | `index, follow` | **PASS** |
| `<link rel="canonical">` | `https://griyaalfath.com/produk/` | `https://griyaalfath.com/produk/plafon-pvc/` | **PASS** |
| Breadcrumb DOM | `["Beranda", "Produk"]` | `["Beranda", "Produk", "Plafon PVC"]` | **PASS** |
| Heading `<h1>` & Order | `h1Count: 1`, `headingSkip: false` (seluruh 7 viewport) | `h1Count: 1`, `headingSkip: false` (seluruh 7 viewport) | **PASS** |
| Crawlability & Links | Tautan `<a href>` semantik menuju `/produk/plafon-pvc/` dan `#daftar-kategori` | Tautan kembali ke `/produk/` + anchor `#daftar-seri-plafon` + prefilled WhatsApp | **PASS** |
| Images (`alt` & `width`/`height`) | `0` gambar tanpa dimensi, `0` broken image | `0` gambar tanpa dimensi, `0` broken image | **PASS** |

---

## 2. Audit Structured Data (`application/ld+json`)

- **`/produk/` (`@graph`):** `["CollectionPage", "ItemList", "BreadcrumbList"]` — `ItemList` memuat ke-8 nama kategori terverifikasi dengan URL hanya untuk kategori yang sudah aktif (`/produk/plafon-pvc/`).
- **`/produk/plafon-pvc/` (`@graph`):** `["CollectionPage", "ItemList", "BreadcrumbList", "FAQPage"]` — `FAQPage` sinkron 1:1 dengan 4 elemen `<details>` terlihat; **tidak** mengeluarkan schema `Product` dengan `offers.price`, `InStock`, atau `aggregateRating` fiktif.
- **Google Rich Results Test Live URL:** **NOT TESTED** *(halaman belum di-deploy ke server live `https://griyaalfath.com`)*.
