# Implementation Recommendations — Griya Alfath (Plafon PVC Solo)

**Audit Date:** 2026-12-03  
**Purpose:** Concrete, prioritized, risk-assessed engineering roadmap following Phase 0 Approval Gate.

---

## 1. Strategic Architecture Recommendation

### Recommended Architecture (Requires Phase 0 Gate Approval)
1. **Frontend Platform — Upgrade to Astro 5 (Static + Hybrid SSR/React Islands) + Strict TypeScript:**
   - **Why:** Fixes the two most severe technical blockers simultaneously:
     - **SEO-001 (Critical):** Generates real static HTML + unique `<title>`, `<meta>`, `<link rel="canonical">`, JSON-LD, and full readable DOM for every URL (`/` , 100 existing `/{slug}` articles, `/produk/*`, `/layanan/*`, `/proyek/*`, `/galeri/`, `/cabang/*`, `/permintaan-penawaran/`).
     - **PERF-001 (Critical):** Drops homepage JS from **1,128 KB (325 KB gzip)** to `< 60 KB` gzipped by keeping articles/sections pure HTML and hydrating **only** interactive islands (`CostCalculator`, `CatalogFilterSearch`, `GalleryLightbox`, `RFQForm`, `InquiryForm`, `FloatingWhatsApp`) using existing React 19 components refactored cleanly into TypeScript!
   - **Alternative (if user strictly insists on keeping Vite-only):** Refactor current Vite + React 19 app to TypeScript + `React.lazy` route splitting + externalized per-slug JSON + custom Node pre-render pipeline to emit static HTML for all routes.
2. **Backend & Data Persistence — Phased Approach:**
   - **Recommended Immediate (Low Infra Risk):** Decoupled structured TypeScript/JSON data catalogs (`src/data/` for Products, Categories, Brands, Services, Branches, Projects, Gallery) + validated API endpoints (`/api/inquiry`, `/api/rfq`, `/api/calculator`) backed by **PostgreSQL** (or Cloudflare D1 / SQLite depending on confirmed hosting target) with rate limiting, schema validation, and authenticated admin inbox.
   - **Full CMS Track (If server hosting is available):** Integrate **Strapi v5 + PostgreSQL** matching Section 10 specs with Content Types (`Product`, `ProductCategory`, `ProductBrand`, `ProductVariation`, `Service`, `Project`, `Gallery`, `Article`, `Branch`, `ServiceArea`, `FAQ`, `Inquiry`, `Redirect`) + Draft/Review/Publish editorial workflow.
3. **Asset Strategy:**
   - Keep all SEO-named WebP assets (`public/assets/images/`), enforce responsive `srcset`/`sizes` + explicit dimensions on every image, replace promotional AI flyers in `Hero.jsx` / `Portfolio.jsx` / `Services.jsx` with clean photography, and audit unused `-full.webp` / duplicate logo bloat only after mapping every product brochure & project photo.

---

## 2. Prioritized Remediation Roadmap

### Priority 0 — Immediate Critical Fixes & Gate Decisions (Before Redesign Coding)
1. **Domain & Hosting Confirmation:** Confirm production vs redirect role for `plafonpvcsolo.com` vs `griyaalfath.com`, hosting platform (Cloudflare Pages/Workers vs VPS Node/Strapi), and legal/branch/phone facts.
2. **Fix Broken Placeholder WhatsApp (`EX-004`, `BE-002`):** Replace `6281234567890` in `server/index.js:148` and `ContactSection.jsx:34` with centralized verified contact config (`6282157249454` + verified admin/B2B number).
3. **Sync Pricing Discrepancy (`EX-005`, `SEO-004`):** Align `FAQ.jsx` and Schema.org `FAQPage` (`150k-250k`) with verified calculator tiers (`185k-350k / m²` standard material disclaimer), and remove unverified `#1` / `4.9/5` claims unless verified.

### Priority 1 — Foundation, Information Architecture & SEO Safety (Phases 1–2)
4. **Produce Phase 1 & Phase 2 Planning Docs:**
   - `docs/planning/BRD.md`, `TRD.md`, `FINAL_SITEMAP.md`, `URL_PRESERVATION_MATRIX.csv`, `SEO_BLUEPRINT.md`, `UI_UX_DESIGN_BRIEF.md`, `IMPLEMENTATION_PLAN.md`, `RISK_REGISTER.md`.
   - Map all 102 existing URLs (`/` , `/blog-page`, 100 `/{slug}` posts) to `Keep` / `Redirect` so zero SEO equity is dropped.
5. **Structure Real Catalog Entities from Existing 45 Manufacturer Assets + Source Docs:**
   - Populate `ProductCategory`, `ProductBrand`, and `Product` entities cleanly without inventing pricing/stock.

### Priority 2 — UI/UX System & Multi-Page Core Rollout (Phases 3–4)
6. **Design System Tokens (`Modern Premium Industrial Commerce`):**
   - Implement unified CSS tokens (`#202C35`, `#C39A66`, `#F7F6F2`, `#FFFFFF`, `#27313A`, `#6C747A`, `#E6E3DC`, `#B66D42`) harmonized with the Griya Alfath vermilion brand mark, using `Plus Jakarta Sans` + `Inter` self-hosted WOFF2.
   - Ensure every text/link color pair meets **WCAG 2.2 AA (≥ 4.5:1 normal, ≥ 3:1 large)**.
7. **Homepage Redesign (15-Section Product-Led Flow):**
   - Hero focused on *"Supplier & Distributor Material Plafon dan Interior untuk Kebutuhan Rumah hingga Proyek"* with dual CTAs (*Jelajahi Produk* & *Konsultasi & Penawaran*).
   - Product Categories, Featured Products, Business Highlights, Why Griya Alfath, Distribution Network (verified branches), B2B Procurement banner, Installation Services, Project Portfolio (`/proyek/`), Operational Gallery (`/galeri/`), Educational Articles, FAQ, Final CTA.
8. **Dedicated Route Silos:**
   - `/produk/` & `/produk/[category]/` & `/produk/[slug]/` (with search, filter, specs, gallery, B2C inquiry & B2B RFQ links).
   - `/layanan/` & `/layanan/[slug]/` (reusing verified Phase 5 copy).
   - `/proyek/` (installation case studies) vs `/galeri/` (warehouse/delivery/operations + modal/filter).
   - `/permintaan-penawaran/` (5-step B2B RFQ wizard).
   - `/cabang/` (`delanggu`, `tlobong`, `kartasura`, `wonogiri` — verified data only), `/area-layanan/`, `/tentang-kami/`, `/kalkulator/`, `/faq/`, `/kontak/`, `/kebijakan-privasi/`, `/syarat-ketentuan/`.

### Priority 3 — Backend, Security, A11y, Performance & QA (Phases 5–11)
9. **Harden API & Inquiry/RFQ Persistence:**
   - Schema validation (Zod), CSRF/CORS strict origins, security headers (CSP, X-Frame-Options, X-Content-Type-Options), rate limiting, anti-spam protection, durable DB storage, sanitized `MarkdownRenderer` href allowlist.
10. **Accessibility & Performance Verification:**
    - Full keyboard & screen-reader refactor (`aria-expanded`, native `<fieldset>`/`<label>`, modal focus traps, skip links, `prefers-reduced-motion`).
    - Verify Core Web Vitals targets (`LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`) & JS bundle budget (`< 200 KB` gzipped).
11. **Automated Testing Suite:**
    - Add unit tests (calculator math, validators), integration tests (API endpoints, routing/redirects), Playwright E2E + responsive matrix (`360px` to `1920px` zero horizontal overflow) + `axe-core` accessibility scan + broken-link validation + online `npm audit`.

---

## 3. Dependency & Risk Matrix

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| **URL migration breaks existing Google rankings** | Medium | High | Keep `/` and all 100 `/{slug}` paths intact; map `/blog-page` <-> `/blog/` cleanly via 301/canonical; verify every route in automated link test. |
| **Domain mismatch (`plafonpvcsolo.com` vs `griyaalfath.com`)** | High | High | Do not change domain config until owner specifies production canonical domain and redirect policy. |
| **Overpromising CMS/DB without server hosting** | Medium | High | Confirm deployment infrastructure at Phase 0 gate before committing to Strapi + PostgreSQL vs serverless DB/flat SSOT. |
| **Asset quality degradation from text-heavy flyers** | High | Medium | Audit and classify all 132 existing images so clean installation & catalog images populate primary visual slots. |
| **Unverified business claims (branches, ratings, prices)** | High | High | Enforce anti-hallucination protocol; gate UI display of branches, prices, and review metrics strictly on owner-confirmed facts. |
