# Technical SEO & Structured Data Report — Phase 4D

**Domain Kanonis:** `https://griyaalfath.com`
**Sumber Pengujian:** Inspeksi DOM terender & JSON-LD pada build `dist-astro/` (`docs/implementation/phase-4d/browser-and-axe-results.json`).

---

## 1. Tag Metadata & Kanonis per Kategori

Seluruh 6 kategori menghasilkan elemen `<html lang="id">`, tepat satu `<h1>`, tag `<title>` unik, `<meta name="description">`, serta `<link rel="canonical">` menunjuk ke URL trailing-slash resmi:

| Kategori | `<link rel="canonical">` | Panjang Title & Deskripsi | Urutan Heading | Skema JSON-LD (`@graph`) |
| :--- | :--- | :--- | :--- | :--- |
| `aksesoris-plafon` | `https://griyaalfath.com/produk/aksesoris-plafon/` | Terisi unik | `H1=1`, 0 skip | `CollectionPage, ItemList, BreadcrumbList, FAQPage` |
| `wall-panel` | `https://griyaalfath.com/produk/wall-panel/` | Terisi unik | `H1=1`, 0 skip | `CollectionPage, ItemList, BreadcrumbList, FAQPage` |
| `wall-moulding` | `https://griyaalfath.com/produk/wall-moulding/` | Terisi unik | `H1=1`, 0 skip | `CollectionPage, ItemList, BreadcrumbList, FAQPage` |
| `wpc` | `https://griyaalfath.com/produk/wpc/` | Terisi unik | `H1=1`, 0 skip | `CollectionPage, ItemList, BreadcrumbList, FAQPage` |
| `baja-ringan` | `https://griyaalfath.com/produk/baja-ringan/` | Terisi unik | `H1=1`, 0 skip | `CollectionPage, ItemList, BreadcrumbList, FAQPage` |
| `galvalum` | `https://griyaalfath.com/produk/galvalum/` | Terisi unik | `H1=1`, 0 skip | `CollectionPage, ItemList, BreadcrumbList, FAQPage` |

---

## 2. Integritas Structured Data (Anti-Spam & Akurasi)

- Tidak memakai schema `Product`/`Offer` dengan harga palsu, status `InStock` tebakan, ataupun `AggregateRating` tanpa ulasan riil.
- Setiap entri `ItemList` menautkan jangkar unik (`#aksesoris-list-ornamen-pvc`, `#wallpanel-janur-sekat-ganda`, dst.) sesuai ID kartu yang benar-benar tampil di HTML.
- Setiap entri `FAQPage` sesuai 1:1 dengan teks `<details>/<summary>` yang terlihat di halaman (`3` pertanyaan per kategori).

---

## 3. Audit Tautan Internal & Rute Terblokir

- Seluruh tautan silang antar-kategori yang ditambahkan dalam badan halaman Phase 4D (blok *Kategori Terkait* dan CTA *Kembali ke Semua Kategori* -> `/produk/`) mengarah ke rute statis yang mengembalikan status **HTTP 200**.
- Rute `/produk/gypsum/` dipastikan menghasilkan status **HTTP 404** (tidak dibangun) dan **tidak** ditautkan oleh badan halaman kategori Phase 4D mana pun.
- Catatan cakupan: Tautan pada komponen navigasi global Phase 4A (`Header` MegaMenu & `Footer`) ke rute fase mendatang (`/brand/`, `/layanan/`, `/artikel/`, `/tentang-kami/`, `/kontak/`, dan `/produk/gypsum/`) serta kartu hub `/produk/` Phase 4C sengaja dibiarkan tidak diubah sesuai pembatasan cakupan Phase 4D.

---

## 4. Uji yang Belum Dijalankan (`NOT TESTED`)

- **Google Rich Results Test (Live Crawler)** dan **Google Search Console Indexing**: `NOT TESTED` (memerlukan URL publik setelah deployment hosting).
