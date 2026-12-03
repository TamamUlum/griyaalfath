# Existing Project Audit — Griya Alfath (Plafon PVC Solo)

**Audit Date:** 2026-12-03  
**Project Directory:** `E:\Alfath Plafon PVC Solo\Draft Web\Website`  
**Audit Scope:** Full read-only inspection of repository structure, configs, source code, backend API, assets, SEO artifacts, documentation, and existing `dist/` build output.

---

## 1. Repository & Technology Identification (Verified)

| Attribute | Verified Reality in Repository | Contradiction / Gap vs Docs & Master Prompt |
|---|---|---|
| **Frontend Framework** | **React 19.3.0** + **Vite 8.3.3** (`@vitejs/plugin-react` 6.1.2) | `README.md` line 5 falsely claims Next.js (SSG/SSR). Master Prompt mentions prior direction toward Astro + Strapi + PostgreSQL, which does **not** exist in this directory. |
| **Language** | Plain **JavaScript / JSX** (`ES Modules`, `"type": "module"`) | No `tsconfig.json`, no TypeScript strict typing. |
| **Styling** | **Vanilla CSS** (`src/index.css` 1,478 lines; `src/single-post.css` 591 lines) + inline `style={{...}}` objects in JSX | No Tailwind CSS, no formal design token architecture beyond `:root` variables in `src/index.css`. |
| **Icons** | `lucide-react` 1.53.0 | — |
| **Backend Server** | **Express 5.2.1** (`server/index.js`, 183 lines) with `cors` 2.8.6 & `dotenv` 18.0.6 | `dotenv` is declared in `package.json` but never imported or used; no `.env` or `.env.example` exists. |
| **Database / CMS** | **None.** Data stored in static `src/data/blogData.js` (901 KB), `public/assets/manifest.json` (198 KB), `content/articles/*.json`, and runtime in-memory array `const inquiries = []` in `server/index.js`. | `README.md` claims MongoDB/PostgreSQL; Phase 5 mentions Strapi + PostgreSQL. Neither exists in codebase. |
| **Build Strategy** | Vite Multi-Page Entrypoint (`index.html` + `blog-page/index.html`) both mounting client-side SPA `src/main.jsx` | Only 2 static HTML files emitted in `dist/`. No SSR/SSG pre-rendering for 100 blog URLs or future product/service/branch routes. |
| **Deployment Config** | **None.** No `wrangler.jsonc`, `vercel.json`, `netlify.toml`, `Dockerfile`, or GitHub Actions CI/CD workflow. No `.git` or `.gitignore` present in root listing. | Deployment readiness is undocumented (`README.md` line 118 says TBD). |
| **Testing** | No unit/integration/E2E framework (`vitest`, `playwright`, `jest`). Only 3 ad-hoc Node scripts: `check-images.mjs`, `test-permalink-routing.mjs` (simulates a copy of routing logic, not importing `App.jsx`), `audit-balanced-grid.mjs`. | Routing test validates duplicated logic rather than actual `App.jsx`. |

---

## 2. Domain Audit (Verified vs Unknown)

Two domains appear in documentation and prompt: `plafonpvcsolo.com` and `griyaalfath.com`.

| Check | Evidence | Finding |
|---|---|---|
| **Source Code (`src/`, `index.html`, `blog-page/index.html`)** | `index.html:11,18,42,45-47,84`, `blog-page/index.html:9,15`, `SinglePostView.jsx:24` | Exclusively hardcodes `https://plafonpvcsolo.com`. Zero references to `griyaalfath.com` in runtime code. |
| **Sitemap & Robots** | `public/sitemap.xml`, `public/robots.txt`, `scripts/generate-sitemap.mjs:9` | Exclusively hardcodes `https://plafonpvcsolo.com` (102 URLs). |
| **SEO Content (`blogData.js`)** | `blogData.js:5903` (Article #100) and `docs/100-SEO-ARTICLES-TOPICAL-MAP.md:1` | Explicitly references `plafonpvcsolo.com`. |
| **README.md** | `README.md:133-136` | Lists both `plafonpvcsolo.com` and `griyaalfath.com` without specifying production vs staging vs redirect role. |
| **Live DNS / Production Hosting / GSC** | Read-only offline repo audit (no network DNS/Cloudflare access) | **Unknown**: Which domain (`plafonpvcsolo.com` vs `griyaalfath.com`) currently hosts live production traffic, staging, or redirects must be verified with the business owner before any domain change. |

---

## 3. Finding Register

### EX-001
- **Area:** Documentation & Architecture Alignment (`README.md`, `package.json`, codebase)
- **Existing condition:** `README.md` states the site is built with "Next.js (SSG/SSR)" and "MongoDB/PostgreSQL", while actual code is a Vite + React 19 CSR SPA with Express 5 in-memory array and static JSON/JS files.
- **Evidence:** `README.md:5,122` vs `package.json:15-25`, `vite.config.js:1-24`, `server/index.js:153`.
- **Impact:** Misleads developers and automation agents into wrong architectural assumptions and deployment setups.
- **Severity:** High
- **Recommendation:** Standardize architecture docs to reflect true current stack (Vite + React SPA + Express) and decide cleanly whether to add SSG/Astro or Vite SSR/prerender for SEO/CMS readiness after Phase 0 approval.
- **Risk:** Low (documentation fix); medium-high if premature framework migration is attempted without approval.
- **Required action:** Confirm target architecture & CMS decision at Phase 0 gate before code changes.

### EX-002
- **Area:** Domain Configuration & Canonical Governance
- **Existing condition:** All canonical URLs, Open Graph URLs, Schema.org `@id`, `sitemap.xml`, and `robots.txt` point to `https://plafonpvcsolo.com`, while `griyaalfath.com` is only mentioned in `README.md:136`.
- **Evidence:** `index.html:11,18,45`, `blog-page/index.html:9`, `public/sitemap.xml`, `public/robots.txt`, `README.md:133-136`.
- **Impact:** Risk of split brand authority, canonical mismatch, or unintended de-indexing if deployed to `griyaalfath.com` without environment-driven canonical/domain configuration.
- **Severity:** High
- **Recommendation:** Obtain verified confirmation from owner on which domain is Production, Staging, or Redirect Alias before changing any canonical or sitemap URL. Keep canonicals environment-configurable.
- **Risk:** High SEO loss if production domain canonicals are changed without 301 redirect strategy.
- **Required action:** Confirm production vs secondary domain roles at Phase 0 gate.

### EX-003
- **Area:** Business Positioning & Product Discovery Coverage
- **Existing condition:** Existing homepage (`Hero.jsx`, `Services.jsx`, `Catalog.jsx`, `CostCalculator.jsx`) positions Griya Alfath primarily as a "jasa pemasangan plafon PVC" with only 8 catalog showcase cards and no dedicated `/produk/` pages, no B2B RFQ flow, no `/cabang/` pages, no `/tentang-kami/`, and no `/galeri/` vs `/proyek/` separation despite extensive copy already drafted in `docs/PHASE-2` to `docs/PHASE-5`.
- **Evidence:** `Hero.jsx:18-26`, `Catalog.jsx:8-73`, `src/App.jsx:143-176`, `docs/PHASE-2-KEYWORD-AND-SEARCH-INTENT-MAP.md`.
- **Impact:** Fails locked positioning ("Supplier dan Distributor Material Plafon dan Interior untuk Kebutuhan Rumah hingga Proyek"), misses B2B procurement leads, and leaves drafted multi-silo architecture unimplemented.
- **Severity:** Critical
- **Recommendation:** Redesign information architecture and homepage around dual Product-Led (B2C + B2B distributor) + Installation Services positioning, implementing prioritized catalog/product/service/branch/RFQ routes.
- **Risk:** Scope expansion if all 75+ doc URLs are built at once; mitigate via phased rollout.
- **Required action:** Approve phased IA & route rollout plan in Phase 2/3.

### EX-004
- **Area:** Placeholder Contact Number in Production Codepaths
- **Existing condition:** `server/index.js:148` and `ContactSection.jsx:34` generate WhatsApp links pointing to placeholder `6281234567890` instead of verified business number `6282157249454` (or `0821-3451-6288`).
- **Evidence:** `server/index.js:148` (`https://wa.me/6281234567890?text=...`), `ContactSection.jsx:34` (`else` branch on `!res.ok` opens `wa.me/6281234567890`, which triggers in static builds where `/api/inquiry` returns 404!).
- **Impact:** Direct lead loss when static deployment submits the inquiry form and redirects users to an invalid WhatsApp number!
- **Severity:** Critical
- **Recommendation:** Centralize verified contact configuration and immediately replace placeholder `6281234567890` during implementation phase.
- **Risk:** None to fix; severe ongoing business loss if unfixed.
- **Required action:** Add to P0 remediation list.

### EX-005
- **Area:** Price Consistency & Claims Integrity
- **Existing condition:** `CHANGELOG.md [0.9.0]`, `CostCalculator.jsx`, `server/index.js`, and `index.html:50` use `Rp 185.000 - Rp 350.000 / m²`, whereas `FAQ.jsx:10` and `index.html:91` (Schema `FAQPage`) still state `Rp 150.000 hingga Rp 250.000 per meter persegi`. Additionally, `Hero.jsx` uses superlative `#1 Solo Raya` and `1.000+ Proyek Terpasang / Rating 4.9/5` without verified first-party source.
- **Evidence:** `FAQ.jsx:10`, `index.html:50,91`, `Hero.jsx:14,85-88`, `docs/PHASE-1-GLOBAL-CONTENT-STRATEGY.md:20` (forbids `#1` superlative).
- **Impact:** Confuses customers on pricing, undermines trust, and violates Brand Voice & structured data accuracy rules.
- **Severity:** High
- **Recommendation:** Synchronize verified pricing tiers with explicit disclaimers (`harga standar dapat berubah`) and remove unverified `#1`/rating claims.
- **Risk:** Low.
- **Required action:** Verify exact current business numbers & metrics with owner at Phase 0 gate.

### EX-006
- **Area:** Repository Hygiene & Unused / Incomplete Configs
- **Existing condition:** No `.gitignore`, no `.env.example`, no ESLint/Prettier config, `sharp` in production `dependencies` instead of `devDependencies`, `dotenv` unused, and `dist/` committed/present in working folder alongside raw `Artikel & Panduan/` (201 files).
- **Evidence:** Root directory listing; `package.json:15-25`.
- **Impact:** Increases supply/deploy bloat and risk of accidental secret commits if `.env` is added later.
- **Severity:** Medium
- **Recommendation:** Add `.gitignore`, `.env.example`, lint/format scripts, and classify build-only dependencies cleanly during Phase 4/11.
- **Risk:** Low.
- **Required action:** Include in Phase 4/11 engineering hardening.
