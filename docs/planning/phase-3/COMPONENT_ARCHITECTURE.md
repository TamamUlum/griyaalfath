# Component Architecture — Griya Alfath (Astro SSG + Selective React Islands)

**Document ID:** P3-CAR-007  
**Target Directory Structure (Planned for Phase 4):**
```text
src/
├── styles/
│   ├── tokens.css           # Design tokens (colors, type, spacing, z-index)
│   ├── base.css             # Reset, typography, focus-visible, reduced-motion
│   ├── bento.css            # 12/6/1-col Bento grid & span primitives
│   └── components.css       # Shared static UI primitives
├── data/
│   ├── siteConfig.ts        # Canonical domain, verified WA/branch facts (guarded)
│   ├── categories.ts        # 8 Active Product Categories
│   ├── brands.ts            # Verified Brands (Lamiwood, Sakura, Alfafon, JANUR, Jayaboard, Kencana, Motto)
│   ├── products.ts          # 48 Curated Catalog Items (strict null for unverified SKU/price/stock)
│   ├── services.ts          # 7 Supporting Services
│   ├── projects.ts          # Clean field installation portfolio items
│   ├── gallery.ts           # Operational & warehouse media items
│   ├── branches.ts          # Branch hubs (only Verified/Approved published)
│   └── articles/            # 100 SEO Markdown/JSON files loaded only at SSG build time!
├── layouts/
│   ├── BaseLayout.astro     # Public HTML shell + SEO Head + Header + Footer + FloatingWA
│   ├── ArticleLayout.astro  # Specialized reading width + TOC + Article JSON-LD
│   └── AdminLayout.astro    # Isolated noindex shell for /admin/ (zero shared public bloat)
└── components/
    ├── foundation/          # Container, Section, Stack, Grid, BentoCard, Button, IconButton, Badge, Typography, Breadcrumb, Pagination
    ├── navigation/          # DesktopHeader, MegaMenu, MobileNavigation, MobileDrawer, Footer, FloatingWhatsApp
    ├── product/             # ProductCard, ProductCategoryCard, ProductGrid, ProductFilter, ProductSearch, ProductSort, ProductGallery, ProductSpecification, ProductVariantSelector, ProductInquiryCTA
    ├── conversion/          # InquiryForm, RFQWizard, RFQProgress, RFQSummary, CostCalculator, WhatsAppCTA
    ├── content/             # ArticleCard, ArticleHeader, ArticleTOC, RelatedArticles, ProjectCard, GalleryGrid, GalleryLightbox, BranchCard, BranchInformation
    └── system/              # LoadingState, EmptyState, ErrorState, NotFoundState, ConfirmationDialog
```

---

## 1. Architectural Boundaries & Principles
1. **Static-by-Default (Zero JS Overhead):** Sekitar ~80% komponen UI ditulis sebagai `.astro` murni sehingga Astro tidak mengirim JavaScript apa pun untuk teks statis, kartu kategori, spesifikasi, footer, breadcrumb, maupun isi 100 artikel.
2. **Data Access Layer at Build Time Only:** `products.ts` dan `articles/` hanya dibaca di server/build Astro (`getStaticPaths`), memutus total masalah existing di mana 901 KB `blogData.js` terkirim ke setiap browser.
3. **Island Isolation:** React hanya digunakan pada batas terkecil (*leaf interactive islands*). Komponen non-interaktif tidak pernah diimpor di dalam boundary `client:*` secara berlebihan.
4. **Shared TypeScript Contracts:** Props data antara Astro dan React menggunakan interface TypeScript strict (`src/types/domain.ts`) sesuai `PRODUCT_DATA_DICTIONARY.md` dan `BACKEND_REQUIREMENTS.md`.
5. **No Over-Abstraction:** Komponen *Foundation* (`Button`, `Badge`, `Container`, `Grid`, `BentoCard`) cukup tipis menggunakan CSS class utility/tokens tanpa ratusan konfigurasi prop yang membingungkan.
