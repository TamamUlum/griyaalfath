# Preservation Checklist — Griya Alfath (Plafon PVC Solo)

**Audit Date:** 2026-12-03  
**Purpose:** Enforce Master Prompt Section 4 & Section 18 rules protecting existing business value, SEO equity, authentic media assets, verified rules, and working features during redesign.

---

## 1. Existing URLs & Routing to Preserve

| Existing URL / Route | Source Evidence | Preservation Rule | Target Action |
|---|---|---|---|
| `/` | `index.html`, `sitemap.xml` | Preserve primary homepage canonical & core anchor sections or smooth redirects | **Update content & redesign** |
| `/blog-page` (and `/blog-page/`) | `blog-page/index.html`, `App.jsx:68-79`, `sitemap.xml` | Currently in `sitemap.xml` priority `0.9`; do NOT drop to 404 | **Keep or 301 Redirect cleanly** to `/blog/` (pending GSC confirmation) |
| `/{slug}` (all 100 existing article slugs in `sitemap.xml`) | `public/sitemap.xml` lines 16–614, `content/articles/article-001..100.json` | 100 published SEO articles listed in sitemap; zero slug collisions | **Keep exact `/{slug}` URLs** (or 301 preserve if `/blog/{slug}` is ever introduced — keeping `/{slug}` protects sitemap equity!) |
| Legacy aliases (`?slug=`, `/blog/{slug}`, `#post/{slug}`) | `src/App.jsx:33-65`, `scripts/test-permalink-routing.mjs` | Redirect compatibility already built | **Keep redirects** to canonical article URLs |
| `/sample-post` fallback alias | `src/App.jsx:90` | Evaluate whether needed (`noindex` or remove only after confirmation) | **Review / Archive** |

---

## 2. Content & Knowledge Assets to Preserve

- [ ] **100 Verified SEO Articles** (`content/articles/article-001.json`..`100.json`, `content/topical-map.json`, `Artikel & Panduan/`): Zero-duplication E-E-A-T topical cluster across 8 pillars; **must be preserved 100%** without deleting content or stripping internal links.
- [ ] **Drafted Strategy & Service Copy** (`docs/PHASE-1`..`PHASE-5`): Rich technical copywriting (Plafon PVC 8mm SNI, Hollow Galvalum 0.30mm L/360, Gypsum seamless + grazing light test, GRC wet zones, Partisi Metal Stud C-75/Rockwool 60–80 kg/m³, Wall Moulding miter 45° laser grid, 4 physical hubs) — reuse as verified copywriting source after aligning positioning to Distributor + Service.
- [ ] **No Fake-Data Safeguards (`Instruksi wajib` + `PHASE-1` Anti-Halusinasi):** Never remove `[DATA DIBUTUHKAN]` / `[KONFIRMASI BISNIS]` checks or replace real photos with fake ratings/stock numbers.
- [ ] **Historical Documentation:** Keep `README.md`, `CHANGELOG.md`, `Instruksi wajib`, updating them honestly when changes occur (per `Instruksi wajib` #1–2).

---

## 3. Media & Privacy Assets to Preserve

- [ ] **Privacy Exclusion Registry (`docs/excluded-reference-assets.json`):** 26 sensitive files (bank transfers, kas ledger, customer handwritten orders) MUST stay permanently blocked from any public build or `public/` asset folder (`Instruksi wajib` #5).
- [ ] **Brand Logos (`public/assets/images/logo/logo-griya-alfath.webp` & `.png`):** Vermilion house-roof `GA` logo — preserve brand mark and harmonize redesign palette with it.
- [ ] **45 Catalog Images (`public/assets/images/catalog/`):** Official Lamiwood, Alfafon, Sakura, Janur, Jayaboard, Kencana, Motto product & brochure assets — preserve and re-organize into Product Categories (`/produk/*`).
- [ ] **45 Portfolio Images & 7 Company Photos (`public/assets/images/portfolio/`, `company/`):** Real project installations (Lorog Tawangsari, Banjarsari, Delanggu, etc.) & physical warehouse mural (`griya-alfath-profil-pemasangan-048`, Family Gathering `047`, `ready to work` `052`) — preserve **all** files until explicit pruning audit; separate authentic site photos from promo flyers in UI rendering.
- [ ] **SEO Asset Naming Standard (`Instruksi wajib` #3):** Maintain descriptive kebab-case SEO filenames for all public images.

---

## 4. Working Functional Features to Preserve & Upgrade

- [ ] **Interactive Cost Calculator (`CostCalculator.jsx`):** Room dimensions ($p \times l$), area & perimeter math, transparent material breakdown (PVC sheets, hollow galvalum bars, lis bars), package comparison, and direct pre-filled WhatsApp CTA — **preserve & enhance** (fix keyboard accessibility + sync official price disclaimers + differentiate material-only vs installed estimate if B2C buyer wants material supply!).
- [ ] **Multi-Admin Floating WhatsApp Selector (`FloatingWhatsApp.jsx`):** Consultation/Pricing, Survey/Field, and Material/Contractor Trade divisions — **preserve & harden** (fix distinct verified admin phone numbers if applicable, add ARIA dialog & keyboard Escape support).
- [ ] **Blog Search, Category Filter & 9-per-Page Pagination (`BlogPage.jsx`):** Keep 9 posts/page, category filtering, keyword search, Table of Contents (`toc`), comparison tables, callouts, related articles — **preserve & upgrade** with static HTML rendering + URL-synced pagination.
- [ ] **Survey Request Inquiry Flow (`ContactSection.jsx` + `/api/inquiry`):** Preserve quick consultation/survey booking, fix broken fallback `6281234567890`, and upgrade backend persistence + add separate **B2B RFQ** flow.
- [ ] **7 Solo Raya Coverage Areas (`CoverageAreas.jsx`):** Solo/Surakarta, Sukoharjo, Karanganyar, Klaten, Boyolali, Sragen, Wonogiri — preserve and enrich with genuine local context and hub mapping.
- [ ] **Balanced Grid Visual Symmetry (`src/index.css` / `BalancedGrid`):** Maintain clean proportional card rows without orphan hanging cards, refactored into maintainable CSS Grid without `!important` bloat.

---

## 5. Verified vs Unverified Business Facts Requiring Owner Sign-Off Before Redesign

| Fact Category | Verified in Repo | Unverified / Conflicting (Requires Confirmation) |
|---|---|---|
| **Primary WhatsApp** | `+62 821-5724-9454` (Mas Otello, `README.md`, `index.html`, `PHASE-4`) | `0821-3451-6288` (Mbak Evita, `README.md` only) — confirm if both active or routed by role (`Admin 1/2/3`). `6281234567890` is confirmed **invalid dummy**. |
| **Branches** | HQ: Jl. Raya Delanggu Utara No.330, Kendon, Karang, Delanggu, Klaten (`index.html`, `PHASE-4`) | `Cabang Delanggu 88 (Tlobong)`, `Cabang Kartasura (Jl. A. Yani No.158)`, `Cabang Wonogiri (Bulusulur)` vs `Bekasi Barat` (`SinglePostView.jsx:368`). Verify exact active branches, addresses, phone numbers, hours, Maps URLs, and photos! |
| **Packages & Material Prices** | Installed PVC packages updated in `CHANGELOG [0.9.0]`: `185k`, `250k`, `350k / m²` | `FAQ.jsx` & Schema `FAQPage` say `150k-250k`. Wholesale/retail material prices per sheet/dus/bar for PVC, Gypsum, GRC, WPC, Baja Ringan are **Not available** — do NOT fabricate! |
| **Ratings & Project Count** | `Hero.jsx` claims `1.000+ Proyek` & `4.9/5` | No verified review dataset / GBP link in repo (`PHASE-4` cites Google Maps reviews without URL). Confirm or remove numeric rating claims in UI & Schema! |
| **Legal Entity Name** | `PHASE-1` & `PHASE-4` flag `[KONFIRMASI BISNIS: CV/PT]` | Legal form (PT/CV/UD) & official email/social handles (`@plafonpvcsolo` seen in mural `048`) need confirmation. |
