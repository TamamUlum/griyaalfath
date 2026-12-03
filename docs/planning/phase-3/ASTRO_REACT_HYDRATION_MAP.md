# Astro Static vs Selective React Hydration Map

**Document ID:** P3-HYD-009  
**Performance Target:** Initial Homepage JS `< 60 KB gzipped` (turun >80% dari existing `325.28 KB gzipped`), **LCP ≤ 2.5s**, **INP ≤ 200ms**, **CLS ≤ 0.1**.

---

## 1. Hydration Strategy Matrix

| Component / Module | Page Context | Rendering Strategy | Hydration Directive | Estimated JS Weight Impact | Justification |
|---|---|---|---|---|---|
| `BaseLayout`, `DesktopHeader`, `Footer`, `Breadcrumb`, `Pagination` | All Public Pages | **Astro SSG (0 JS)** | None (`Static HTML`) | `0 KB` *(tiny `<script>` ≤1 KB untuk MegaMenu click/Escape jika tanpa React)* | Tidak perlu React untuk navigasi statis & footer |
| `HeroBento`, `BusinessHighlightsBento`, `CategoryBentoGrid`, `ProductCategoryCard`, `ProductCard`, `ProductSpecification`, `ProjectCard`, `BranchCard`, `ArticleCard`, `ArticleHeader`, `ArticleContent`, `RelatedArticles` | Home, Listing, Detail, Blog | **Astro SSG (0 JS)** | None (`Static HTML`) | **`0 KB`** | Semua konten dibuild statis saat `astro build`; LCP hero `<img>` langsung muncul di HTML awal |
| `FAQAccordion` (di `/` & `/faq/`), `ArticleTOC` (mobile fold) | Home, FAQ, Article | **Astro Native `<details>/<summary>`** | None (`0 JS Native HTML`) | `0 KB` | Accordion aksesibel keyboard bawaan browser tanpa perlu React state! |
| `MobileNavigation` + `MobileDrawer` | All Public Pages (`< 1024px`) | **React Island** | `client:media="(max-width: 1023px)"` *(hanya ter-download di mobile/tablet!)* | ~8–12 KB gzip | User desktop `≥1024px` sama sekali tidak mengunduh JS menu mobile! |
| `FloatingWhatsApp` | All Public Pages | **React Island** | `client:idle` | ~6–8 KB gzip | Tidak menghalangi LCP atau TTI saat first paint; dihidrasi setelah browser idle |
| `CostCalculator` | `/` (teaser/widget) & `/kalkulator/` | **React Island** | `client:visible` | ~10–14 KB gzip | Hanya dihidrasi saat pengguna menggulir ke seksi kalkulator |
| `InquiryForm` | `/` (section) & `/kontak/` | **React Island** | `client:visible` | ~10–12 KB gzip | Form validation + API fetch + honeypot + state error/success |
| `CatalogFilterSearch` (`ProductFilter` + `ProductSearch` + `ProductSort` + `ProductGrid`) | `/produk/` & `/produk/[category]/` | **React Island** | `client:load` | ~16–20 KB gzip | Interaksi utama user pada halaman katalog; card awal sudah ada di SSR/SSG fallback |
| `ProductGallery` & `ProductVariantSelector` | `/produk/[cat]/[slug]/` | **React Island** | `client:visible` | ~8–12 KB gzip | Switch gambar brosur/variasi & modal zoom |
| `OperationalGallery` (`GalleryGrid` + `GalleryLightbox`) | `/galeri/` | **React Island** | `client:visible` | ~10–14 KB gzip | Mempertahankan filter kategori + lightbox foto/video yang aksesibel |
| `RFQWizard` (5-Step Form) | `/permintaan-penawaran/` | **React Island** | `client:load` | ~18–24 KB gzip | Form multi-step B2B dengan `sessionStorage` draft & validasi kompleks |
| `AdminLogin` & `AdminDashboard` | `/admin/` (isolated) | **Client React SPA / Island** | `client:only="react"` (`noindex`) | Terisolasi total | Nol byte JS admin terkirim ke halaman SEO publik! |

---

## 2. Budget Summary per Page Template
- **Homepage (`/`):** Hanya memuat `MobileNavigation` (di `<1024px`), `FloatingWhatsApp` (`client:idle`), `CostCalculator` (`client:visible`), & `InquiryForm` (`client:visible`) + React runtime shared chunk ≈ **~45–65 KB gzip total** saat scroll (initial critical JS near **0–15 KB**!).
- **100 Educational Articles (`/{slug}`):** Hanya memuat `MobileNavigation` (mobile) & `FloatingWhatsApp` (`client:idle`) ≈ **0 KB blocking JS** untuk pembacaan artikel (turun dari 325 KB gzip existing!).
- **B2B RFQ (`/permintaan-penawaran/`):** Fokus menghidrasi `RFQWizard` (`client:load`).
