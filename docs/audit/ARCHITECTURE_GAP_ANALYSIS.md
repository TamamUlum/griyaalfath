# Architecture Gap Analysis — Griya Alfath (Plafon PVC Solo)

**Audit Date:** 2026-12-03  
**Comparison Baseline:** Existing repository (`E:\Alfath Plafon PVC Solo\Draft Web\Website`) vs Master Prompt business, SEO, frontend, CMS/backend, accessibility, performance, and security requirements.

---

## 1. Gap Matrix (Existing vs Target State)

| Dimension | Existing Condition (Verified) | Target State (Master Prompt) | Gap Severity | Evaluative Question & Finding |
|---|---|---|---|---|
| **Business Positioning** | Service-first (`Spesialis jasa pemasangan plafon PVC #1`) | **Supplier & Distributor Material Plafon dan Interior** (B2C + B2B) with installation services as supporting pillar | **Critical** | **GAP-001:** Homepage hero, nav, and copy omit distributor/B2B focus completely. |
| **Product Discovery (`/produk/`)** | Only 8 cards in `Catalog.jsx` on `/`; zero `/produk/*` routes or specs | Full category taxonomy (`Plafon PVC`, `Aksesoris`, `Gypsum`, `GRC`, `Wall Panel`, `Wall Moulding`, `WPC`, `PVC Marmer`, `Vinyl`, `SPC`, `Baja Ringan`, `Galvalum`), filter/search, detail specs, SKU, variations, B2C + B2B CTAs | **Critical** | **GAP-002:** 45 catalog image assets exist on disk, but zero structured product entities or detail views exist. |
| **B2B Procurement / RFQ** | None. Only generic survey form (`ContactSection.jsx`) + WA links | Dedicated `/permintaan-penawaran/` 5-step RFQ flow (Company -> Products -> Qty/Specs -> Delivery -> Review/Submit) with persisted backend handling | **Critical** | **GAP-003:** Contractors, developers, resellers, and stores have no structured wholesale/BOQ procurement path. |
| **Rendering & SEO Routing** | Vite + React 19 CSR SPA emitting only 2 HTML files (`index.html`, `blog-page/index.html`) | Pre-rendered SSG or SSR HTML for all public URLs (`/` , `/{slug}`, `/produk/*`, `/layanan/*`, `/proyek/*`, `/galeri/`, `/cabang/*`, `/faq/`, `/kontak/`) | **Critical** | **GAP-004:** 100 blog URLs in `sitemap.xml` are not pre-rendered into static HTML files (404 / soft-SPA crawl issue on static hosting). |
| **Initial JS Payload & LCP** | 1,128 KB raw / 325 KB gzip `main.js` (embeds 901 KB `blogData.js`) + empty `#root` | `< 200 KB` gzipped JS (ideally near-0 KB on static sections), hero `<img>` discoverable in initial HTML, LCP ≤ 2.5s | **Critical** | **GAP-005:** Current CSR architecture blocks LCP and forces 1.13 MB JS download on every pageview. |
| **Backend & Database** | Express `5.2.1` with in-memory `inquiries[]`, unused `/api/catalog` & `/api/portfolio`, broken WA dummy `6281234567890`, **zero database** | Persistent database + CMS/API (Master Prompt notes prior direction: Astro + Strapi + PostgreSQL) with inquiry storage, validation, rate limiting, RBAC | **Critical** | **GAP-006:** Inquiries disappear on restart and static hosting has no API endpoint unless serverless/Node/Strapi is wired. |
| **Visual Identity & Brand Alignment** | Generic Slate `#0f172a` + Amber `#d97706` theme; promotional AI flyers used in Hero/Portfolio | **Modern Premium Industrial Commerce**: `#202C35` primary, `#C39A66` secondary, `#F7F6F2` bg, `#B66D42` accent harmonized with actual Vermilion Griya Alfath logo; clean authentic photography | **High** | **GAP-007:** Current UI mixes promo posters with dark text overlays (`Portfolio.jsx`) and amber links failing WCAG 4.5:1 contrast. |
| **Branches & Local Presence** | Homepage only shows Delanggu HQ; `SinglePostView` cites Bekasi Barat; `docs/` lists 4 hubs | Verified `/cabang/` hub pages (`Delanggu`, `Tlobong`, `Kartasura`, `Wonogiri`) with address, hours, map links, verified photos | **High** | **GAP-008:** Contradictory branch claims (Bekasi Barat vs Delanggu 88) must be verified before building branch pages. |
| **Proyek vs Galeri Separation** | Only 6 cards in `Portfolio.jsx` (mixing flyers & duplicates `115`/`116`) | Distinct `/proyek/` (installation case studies/projects) and `/galeri/` (warehouse, delivery, operational media with filter/modal) | **Medium** | **GAP-009:** Repository currently lacks videos and structured operational gallery metadata. |
| **Accessibility (WCAG 2.2 AA)** | Contrast failures (`#d97706`, `#94a3b8`), non-keyboard radio divs, missing `aria-expanded`, global justified text, no reduced-motion | Compliant WCAG 2.2 AA contrast, keyboard navigation, focus traps, native labels, skip links, reduced-motion | **High** | **GAP-010:** Requires systematic remediation in component library and CSS tokens. |
| **Testing & DevOps** | Zero automated tests, no `.gitignore`, no lint/typecheck, no deploy config | Automated build, route, link, unit/integration, E2E, responsive & a11y checks + deployment & rollback runbook | **High** | **GAP-011:** Only 3 ad-hoc Node check scripts exist; zero regression safety net. |

---

## 2. Detailed Evaluation of Architectural Options (Section 4 & 9/10 Analysis)

Per Master Prompt Section 4 ("Evaluasi: apakah benar-benar bermasalah, dampaknya, apakah dapat diperbaiki tanpa migrasi, apakah migrasi memberikan keuntungan signifikan, apakah risiko sebanding"):

### Question A: Frontend Architecture — Keep Vite + React 19 CSR vs Pre-render Vite vs Incremental Migration to Astro?

1. **Pure CSR Vite + React (Existing):**
   - *Is it genuinely broken for our goals?* **Yes, in its current CSR-only state.** Because `vite build` produces only 2 HTML shells and bundles 901 KB `blogData.js` into `main.js`, SEO indexability of 100+ routes (`/{slug}`, `/produk/*`, `/layanan/*`) and Core Web Vitals (`LCP`, `INP`) suffer severely.
   - *Can it be fixed WITHOUT replacing Vite+React?* **Partially.** We can add route-based code splitting (`React.lazy`), externalize `blogData.js` into per-article JSON fetches, and add a Vite SSG/prerender script (`vite-ssg` or custom Node/React `renderToString` prerenderer in `dist/`) while migrating JSX to TypeScript (`.tsx`) incrementally.
   - *Does adopting **Astro (SSG/Hybrid) + React Islands** provide significant advantages?* **Yes — very high strategic benefit, with low-to-moderate migration risk IF URLs & components are ported systematically:**
     - Zero-JS HTML by default for 100+ content/SEO/catalog/branch pages (solves **PERF-001** 1.13 MB JS bloat & **SEO-001** missing static HTML in one stroke!).
     - Keeps existing React interactive islands where needed (`CostCalculator`, `ProductFilter`, `CatalogSearch`, `RFQForm`, `ContactForm`, `FloatingWhatsApp`) so existing React logic isn't thrown away.
     - Directly aligns with Master Prompt Section 9 & 10 baseline (Astro + Strapi + PostgreSQL) and native Content Collections / image optimization.
   - *Risk:* Switching from Vite+React to Astro replaces the root build config (`vite.config.js` -> `astro.config.mjs`) and routing layer, which violates Section 4 **unless explicitly approved** at the Phase 0 Approval Gate!
   - *Recommendation:* Present **Option A1 (Recommended: Astro SSG/Hybrid + React Islands preserving all existing URLs & React interactive widgets)** alongside **Option A2 (In-place Vite + React TypeScript + Static Prerender + Code Splitting)** at the Phase 0 Approval Gate.

### Question B: Backend & CMS — Express In-Memory vs Express + SQLite/PostgreSQL vs Strapi + PostgreSQL?

1. **Existing Express (`server/index.js`) with `inquiries[]`:**
   - *Problem:* Completely lacks persistence, auth, RBAC, catalog schema, or production hosting config.
   - *Option B1 (Pragmatic Phased Backend — Recommended for Phase 1–5 launch speed):* Keep/upgrade `server/index.js` + **SQLite/PostgreSQL** (or Cloudflare D1/Workers if deploying static/serverless) with typed Zod schemas, Drizzle/Prisma or SQL, rate limiting, and structured JSON/Content Collections for catalog/articles, OR connect Strapi once hosted infrastructure is ready.
   - *Option B2 (Full Strapi + PostgreSQL CMS):* Matches Section 10 ideal if Griya Alfath already has or will provision a VPS/managed PostgreSQL + Strapi server. Remember: Strapi + PostgreSQL requires a persistent Node server + DB instance (cannot run purely on static hosting like Cloudflare Pages alone!).
   - *Recommendation:* Ask owner at Phase 0 Approval Gate what **production hosting environment** they plan to use (e.g., VPS / Cloud Panel / Cloudflare Pages + Workers / Strapi server) so we do not build an incompatible backend.

---

## 3. Finding Register

### GAP-012
- **Area:** Domain & Hosting Ambiguity (`plafonpvcsolo.com` vs `griyaalfath.com`, Express vs Static Host)
- **Existing condition:** Codebase targets `plafonpvcsolo.com` with no deployment manifest (`wrangler.jsonc` / `Dockerfile` / Strapi env), while Master Prompt specifies auditing both domains and Astro + Strapi + PostgreSQL.
- **Evidence:** Root folder scan; `README.md:133-136`; `server/index.js`.
- **Impact:** Selecting wrong hosting/deployment assumptions could break `/api/inquiry`, `/permintaan-penawaran/`, or production canonical SEO.
- **Severity:** Critical (Decision Blocker)
- **Recommendation:** Obtain explicit owner sign-off on Production Domain, Hosting Target, Frontend Stack (Astro vs Vite+React Prerender), and CMS/DB choice before Phase 1 execution.
- **Risk:** High rework cost if built before clarifying deployment environment.
- **Required action:** Include in Section L Approval Checklist of Phase 0 Gate.
