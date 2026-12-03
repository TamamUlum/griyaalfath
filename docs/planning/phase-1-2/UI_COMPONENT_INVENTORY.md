# UI Component Inventory — Griya Alfath (Target Astro + React Islands)

**Document ID:** P1-UIC-009  
**Architecture Principle:** Astro `.astro` components secara default untuk semua elemen presentasional (0 KB client JS); React `.tsx` islands (`client:load` / `client:visible`) **hanya** untuk komponen yang membutuhkan state interaktif kompleks.

---

## 1. Global & Navigation Components

| Component | Runtime Type | Responsibility | Key Props / Accessibility |
|---|---|---|---|
| `BaseLayout.astro` | Astro (0 JS) | HTML shell, Skip Link (`#main-content`), Fonts, SEO meta, Schema JSON-LD, Header, Footer, FloatingWA | `title, description, canonical, ogImage, schemaGraph` |
| `Header.astro` + `MobileNav.tsx` | Astro + React (`client:idle`) | Logo Griya Alfath, Dropdown `Produk` (kategori aktif), link `Layanan`, `Proyek`, `Galeri`, `Cabang`, `Tentang Kami`, `Blog`, `Kontak`, dan CTA `Penawaran B2B / RFQ` | Native `<nav>`, `aria-expanded`, `aria-controls`, Focus trap & `Escape` di mobile drawer |
| `Footer.astro` | Astro (0 JS) | Brand summary, 4 kolom link berbasis URL rute asli (bukan `#hash`!), daftar cabang terverifikasi, legal links (`/kebijakan-privasi/`, `/syarat-ketentuan/`), copyright | Hierarki heading benar (`h2`), tidak ada broken anchor di sub-halaman |
| `Breadcrumb.astro` | Astro (0 JS) | Navigasi hirarki halaman + JSON-LD `BreadcrumbList` otomatis | `<nav aria-label="Breadcrumb">`, `<ol>` |
| `FloatingWhatsApp.tsx` | React (`client:idle`) | Selector multi-admin kontekstual (Retail/Estimasi, Survei, B2B/Material) | `role="dialog"`, `aria-expanded`, `Escape` + outside click close, nomor terverifikasi (`6282157249454`, bukan dummy) |

---

## 2. Bento & Homepage Section Components

| Component | Runtime Type | Bento Composition Role |
|---|---|---|
| `HeroBento.astro` | Astro (0 JS) | Bento Hero Split (kiri: headline Distributor, subheadline B2C+B2B, dual CTA `Jelajahi Produk` & `Konsultasi & Penawaran`; kanan: visual interior bersih `fetchpriority="high"` + mini highlights tile) |
| `BusinessHighlightsBento.astro` | Astro (0 JS) | Grid Bento 4-kolom/asimetris keunggulan model distributor (Material SNI, Retail & Grosir, Dukungan Proyek B2B, Jaringan Distribusi Solo Raya) |
| `CategoryBentoGrid.astro` | Astro (0 JS) | Grid Bento asimetris 7-8 kategori produk aktif (`/produk/*`) dengan tile utama span 2x untuk Plafon PVC |
| `B2BProcurementBento.astro` | Astro (0 JS) | Blok gelap (`#202C35`) menargetkan kontraktor, developer, toko bangunan & reseller menuju `/permintaan-penawaran/` |
| `DistributionNetworkBento.astro` | Astro (0 JS) | Peta sebaran Solo Raya & kartu cabang terverifikasi (Delanggu HQ + cabang terkonfirmasi) |

---

## 3. Product Catalog & Discovery Components

| Component | Runtime Type | Responsibility & Interactivity |
|---|---|---|
| `ProductCard.astro` | Astro (0 JS) | Thumbnail bersih (`4:3`/`1:1` + `object-contain` option untuk brosur motif), Brand badge, Nama, Short Spec/Unit, Detail link (`/produk/...`) + Contextual WA CTA |
| `CatalogFilterSearch.tsx` | React (`client:load`) | Search input, filter kategori, filter merek, filter segmen (`B2C/B2B`), sorting relevan, serta URL query sync (`?kategori=...&q=...`) pada `/produk/` |
| `ProductGallery.tsx` | React (`client:visible`) | Galeri produk desktop (kiri) + switcher thumbnail gambar variasi + lightbox zoom aksesibel |
| `ProductSpecTable.astro` | Astro (0 JS) | Tabel spesifikasi faktual (dimensi, ketebalan, merek, satuan), otomatis menyembunyikan field `null` tanpa mengarang data |
| `RelatedProducts.astro` | Astro (0 JS) | Grid produk pelengkap/terkait + *Service Bridge* ke layanan pemasangan |

---

## 4. Service, Project, Gallery, Blog & Interactive Tools

| Component | Runtime Type | Responsibility & Interactivity |
|---|---|---|
| `ProjectShowcaseGrid.astro` | Astro (0 JS) | Kartu proyek instalasi lapangan untuk `/proyek/` & homepage (lokasi, jenis pekerjaan, foto lapangan asli tanpa overlay flyer) |
| `OperationalGallery.tsx` | React (`client:visible`) | Fitur galeri `/galeri/` mempertahankan **filter kategori aktivitas** (Gudang, Pengiriman, Instalasi, Sampel), **modal lightbox** aksesibel (`Escape`, focus trap, prev/next), serta dukungan foto & video apabila aset tersedia |
| `CostCalculator.tsx` | React (`client:visible`) | Upgrade `CostCalculator.jsx`: dual mode (*Hitung Kebutuhan Bahan* vs *Estimasi Paket Pasang*), native `<fieldset>`/`<label>` radio accessibility, validasi input positif, link WA terverifikasi |
| `RFQWizard.tsx` | React (`client:load`) | Form 5 tahap B2B `/permintaan-penawaran/` dengan `sessionStorage` draft, validasi per-step, honeypot/anti-spam, loading/error/success + Reference ID |
| `InquiryForm.tsx` | React (`client:visible`) | Form konsultasi & jadwal survei B2C (`/kontak/` & seksi beranda) terhubung ke endpoint API persisten + fallback WA terverifikasi |
| `ArticleCard.astro` | Astro (0 JS) | Kartu artikel standar (bukan paksaan bento aneh) untuk `/blog/` & beranda |
| `ArticleToc.astro` & `ArticleContent.astro` | Astro (0 JS) | Render HTML statis saat build dari Markdown 100 artikel (menggantikan 901 KB JS `blogData.js` di browser!) + sanitized href policy |
| `FAQAccordion.astro` / `.tsx` | Astro `<details>` native (0 JS!) | Gunakan elemen native HTML `<details>/<summary>` + CSS transition yang otomatis aksesibel keyboard & screen reader tanpa JS! |
| `Pagination.astro` | Astro (0 JS) | Paginasi URL berbasis `<a href>` (min target `44×44px`, `aria-current="page"`) untuk `/blog/` (9 post/page) dan `/produk/` |
