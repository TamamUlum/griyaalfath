# SEO, AEO & GEO Audit — Griya Alfath

**Audit Date:** 2026-12-03  
**Scope:** `index.html`, `blog-page/index.html`, `public/robots.txt`, `public/sitemap.xml`, `src/App.jsx`, `src/components/SinglePostView.jsx`, `src/components/BlogPage.jsx`, `content/topical-map.json`, `docs/CANNIBALIZATION-AUDIT-REPORT.md`.

---

## 1. Current SEO Baseline Summary

- **Indexed/Mapped Content Assets:** 100 full educational blog articles (`content/articles/article-001..100.json`), topical hierarchy mapped with 0 slug collisions and 0 keyword cannibalization per `CANNIBALIZATION-AUDIT-REPORT.md`.
- **Sitemap URLs (`public/sitemap.xml`):** 102 URLs (`/` priority `1.0`, `/blog-page` priority `0.9`, and 100 `/{slug}` root-level article URLs priority `0.8`, all `lastmod=2026-10-08`).
- **Robots (`public/robots.txt`):** `Allow: /` and `Sitemap: https://plafonpvcsolo.com/sitemap.xml`.
- **Note on Field/Search Console Data:** Live Google Search Console, GA4, backlink, and SERP ranking data are **Not available** in this local repository audit. Traffic/ranking preservation priorities are inferred from sitemap URLs and `PHASE-2-KEYWORD-AND-SEARCH-INTENT-MAP.md`.

---

## 2. Finding Register

### SEO-001
- **Area:** Crawlability & Indexability of 100 Blog URLs (CSR SPA Only)
- **Existing condition:** `public/sitemap.xml` declares 100 root-level article URLs (`https://plafonpvcsolo.com/{slug}`), yet `dist/` ONLY contains `/index.html` and `/blog-page/index.html`. There are zero pre-rendered HTML files for any `/{slug}` URL.
- **Evidence:** `vite.config.js:16-20`, `dist/` directory listing, `public/sitemap.xml`.
- **Impact:** On standard static hosting, crawlers and direct visitors hitting any of the 100 article URLs receive HTTP **404 Not Found**. Even with an SPA wildcard rewrite (`/* -> /index.html`), crawlers initially receive Homepage HTML (`<title>Plafon PVC Solo...</title>`, canonical `https://plafonpvcsolo.com/`, and Homepage `<h1>`), creating soft-404 / canonical-conflict / delayed JS-indexing risks, while social/WhatsApp link previews (`og:title`, `og:image`, `og:description`) fail to show article metadata!
- **Severity:** Critical
- **Recommendation:** Pre-render (SSG) or Server-Side Render (SSR) every public URL (`/`, `/blog-page`, `/blog/*` or `/{slug}`, `/produk/*`, `/layanan/*`, `/proyek/*`, `/galeri/`, `/cabang/*`) with distinct static `<title>`, `<meta description>`, `<link rel="canonical">`, OpenGraph, and full semantic HTML body before JS runs.
- **Risk:** High positive impact; must preserve existing `/{slug}` URLs (or 301 redirect cleanly if route conventions change, keeping `/{slug}` intact by default).
- **Required action:** Solve via SSG/SSR architecture in Phase 2/4.

### SEO-002
- **Area:** Homepage Commercial Positioning & Keyword Alignment
- **Existing condition:** `index.html` title (`Plafon PVC Solo | Jasa Pemasangan & Grosir Material Griya Alfath`), meta description, and `Hero.jsx` H1 (`Plafon PVC Solo Mewah, 100% Anti Air & Rayap`) emphasize "jasa pemasangan" rather than **Supplier & Distributor Material Plafon PVC Solo**.
- **Evidence:** `index.html:6-8`, `Hero.jsx:18-26`.
- **Impact:** Weak relevance for high-value commercial/B2B search queries: *Supplier Plafon PVC Solo*, *Distributor Plafon PVC Solo*, *Grosir Plafon PVC Solo*, *Toko Plafon PVC Solo*.
- **Severity:** High
- **Recommendation:** Align Homepage H1, title, meta description, and section hierarchy with the locked positioning ("Supplier & Distributor Material Plafon dan Interior untuk Kebutuhan Rumah hingga Proyek") while retaining installation service terms as secondary intent.
- **Risk:** Low (incremental copy & structural upgrade keeping brand/geo terms).
- **Required action:** Apply in Phase 3/6.

### SEO-003
- **Area:** Missing Core Commercial, Product, Service, Branch & Local Silo Routes
- **Existing condition:** Despite comprehensive planning in `docs/PHASE-2` to `docs/PHASE-5`, the live app has **zero** dedicated URLs for `/produk/`, `/layanan/`, `/proyek/`, `/galeri/`, `/cabang/`, `/tentang-kami/`, `/permintaan-penawaran/`, `/faq/`, `/kontak/`, `/kebijakan-privasi/`, `/syarat-ketentuan/`. All commercial content is crammed onto the single homepage `/`.
- **Evidence:** `src/App.jsx:21-177`, `public/sitemap.xml` (only `/`, `/blog-page`, and 100 blog articles).
- **Impact:** Prevents Google from ranking individual product categories (Plafon PVC, WPC, Gypsum, GRC, Baja Ringan, Vinyl, SPC), services, or branch hubs separately; forces commercial intent onto informational or one-page anchors.
- **Severity:** High
- **Recommendation:** Roll out clean multi-page architecture preserving `/` , `/blog-page` (or `/blog/` with redirect), and existing `/{slug}` articles, while adding dedicated Product, Service, Project, Gallery, Branch, RFQ, and Legal pages without creating thin duplicate doorway city pages.
- **Risk:** Medium (requires careful internal link & canonical discipline so city/area pages stay unique and substantive).
- **Required action:** Finalize URL matrix in Phase 2 (`URL_PRESERVATION_MATRIX.csv`).

### SEO-004
- **Area:** Schema.org Structured Data Inconsistencies & Relative OG Image URLs
- **Existing condition:**
  1. `index.html:17,25` and `blog-page/index.html:16` use relative paths (`/assets/images/...`) for `og:image` and `twitter:image` instead of absolute `https://` URLs.
  2. `index.html:91` (`FAQPage` Schema) states price `Rp 150.000 hingga Rp 250.000`, contradicting `priceRange: Rp 185.000 - Rp 350.000 / m2` on line 50!
  3. `SinglePostView.jsx` does not output `Article` / `BreadcrumbList` JSON-LD structured data, nor update `og:image`.
  4. Multiple branches (`Delanggu`, `Tlobong`, `Kartasura`, `Wonogiri`) are omitted from `Organization` / `LocalBusiness` schema.
  5. `Hero.jsx` visually claims `Rating 4.9/5` and `1.000+ proyek`, which lacks verified review backing.
- **Evidence:** `index.html:17,25,36-114`, `blog-page/index.html:16`, `SinglePostView.jsx:11-57`.
- **Impact:** Broken social media thumbnails (relative OG image URLs fail on WhatsApp/Facebook/X crawlers), structured data vs visible pricing mismatch, missed rich-result eligibility for `Article`, `Product`, `Service`, and `BreadcrumbList`.
- **Severity:** High
- **Recommendation:** Enforce absolute `https://` OG/Twitter image URLs, emit valid page-specific JSON-LD (`Organization`, `WebSite`, `LocalBusiness` per verified branch, `BreadcrumbList`, `Product`, `Service`, `Article`), remove unverified pricing/rating contradictions.
- **Risk:** Low.
- **Required action:** Implement in Phase 6.

### SEO-005
- **Area:** Pagination & Blog URL Inconsistency (`/blog-page` vs `/blog/` vs `/{slug}`)
- **Existing condition:** Docs (`PHASE-2`, `PHASE-4`) refer to `/blog/` and `/blog/{slug}/`, whereas code uses `/blog-page` (nav & sitemap), `/blog-page/index.html` (canonical `/blog-page`), AND redirects `/blog/{slug}` via client JS to root `/{slug}`! Meanwhile `BlogPage.jsx` uses client state `currentPage` without `?page=2` URLs, and `BlogSection.jsx` / `Footer.jsx` use `#blog` anchors.
- **Evidence:** `CHANGELOG.md [0.12.0]`, `App.jsx:44-97,116`, `blog-page/index.html:9`, `docs/PHASE-4-CORE-PAGES-CONTENT.md:563`.
- **Impact:** Split signals between `/blog` and `/blog-page`; paginated pages 2..12 of blog archive are uncrawlable; hash links confuse users and crawlers.
- **Severity:** Medium
- **Recommendation:** Keep all 100 existing `/{slug}` article URLs intact (listed in `sitemap.xml`), support both `/blog/` and `/blog-page` cleanly (one canonical + 301 redirect from the other, pending owner confirmation of whether live URLs are already indexed), and make pagination crawlable via `<a href="?page=2">` or `/blog/page/2/`.
- **Risk:** Medium if `blog-page` already has Google index equity (preserve via canonical or 301).
- **Required action:** Document exact mapping in `URL_PRESERVATION_MATRIX.csv`.

### SEO-006
- **Area:** AEO & GEO Content Quality & Repetitive Image Usage in 100 Articles
- **Existing condition:** Inspection of `blogData.js` shows strong E-E-A-T structure and topical breadth, **but** every single one of the 100 articles shares `date: "08 Oktober 2026"` identically, uses only 12 repeated images (`101`..`112`) cycled 8-9 times (including promo flyers `101` & `102`), and `SinglePostView.jsx:368` hardcodes "Bekasi Barat" in author bio despite `PHASE-4` listing Delanggu/Tlobong/Kartasura/Wonogiri.
- **Evidence:** `scripts/compile-all-100-articles.mjs:18-31,69`, `SinglePostView.jsx:368`.
- **Impact:** Weakens image-search uniqueness, creates conflicting entity/branch claims for GEO/AI answer engines (Bekasi Barat vs Solo Raya hubs), and displays uniform publication dates across all 100 posts.
- **Severity:** Medium
- **Recommendation:** Assign clean, non-promotional project/product images with descriptive `alt` text across articles, unify verified organization/branch entities in Author & Organization blocks, and keep dates accurate.
- **Risk:** Low.
- **Required action:** Fix in Phase 6 & Asset Cleanup.
