# Backend Audit — Griya Alfath (Plafon PVC Solo)

**Audit Date:** 2026-12-03  
**Scope:** `server/index.js` (183 lines), `vite.config.js` proxy configuration, `scripts/dev.mjs`, and frontend-to-backend integration in `src/components/ContactSection.jsx`.

---

## 1. Current Backend Architecture

- **Framework:** Express `5.2.1` running on `process.env.PORT || 5000` (`server/index.js:16`).
- **Middleware:** `cors()` (wildcard `*`) and `express.json()` (`server/index.js:18-19`).
- **Data Sources:** Reads `public/assets/manifest.json` once at server startup (`readFileSync`, `server/index.js:22-32`). Stores inquiries in process memory (`const inquiries = []`, line 153).
- **Proxy:** `vite.config.js:8-13` proxies `/api/*` in development to `http://localhost:5000`. Production `dist/` has no Node server/proxy configuration included.

### Existing Endpoints

| Method & Path | Purpose | Consumer Status | Findings |
|---|---|---|---|
| `GET /api/health` | Service health + image count | Manual / monitoring | Exposes `totalImages`, lacks DB health check. |
| `GET /api/hero` | Filter `category === 'hero'` from `manifest.json` | Unused by frontend | `Hero.jsx` hardcodes image path. |
| `GET /api/catalog` | Filter `category === 'catalog'`, optional `?subcategory=` | Unused by frontend | `Catalog.jsx` hardcodes 8 items; lacks pagination & structured product specs/SKU/brand. |
| `GET /api/portfolio` | Filter `category === 'portfolio'`, optional `?filter=` | Unused by frontend | `Portfolio.jsx` hardcodes 6 items; lacks project case study metadata or pagination. |
| `POST /api/calculator` | Calculates `areaM2`, `perimeterM`, cost & physical materials | Unused by frontend | Duplicates `CostCalculator.jsx`; **returns broken placeholder `https://wa.me/6281234567890`** (`server/index.js:148`). |
| `POST /api/inquiry` | Validates `name` & `phone`, appends to `inquiries[]` | Used by `ContactSection.jsx` | Volatile in-memory array lost on restart; no `GET` admin endpoint, no auth/RBAC, no spam protection, no DB persistence. |

---

## 2. Finding Register

### BE-001
- **Area:** Volatile Inquiry Storage (`server/index.js:153-179`)
- **Existing condition:** Submitted customer survey requests are pushed to an in-memory JavaScript array `const inquiries = []` and logged to `console.log`. No persistence layer, admin list view, webhook, or notification dispatch exists.
- **Evidence:** `server/index.js:153-179`.
- **Impact:** All customer leads submitted via the form are permanently lost whenever the Node process restarts or crashes, and in static deployments (`/api/inquiry` absent) the request fails altogether.
- **Severity:** Critical
- **Recommendation:** Persist inquiries/RFQs in a durable database (e.g., PostgreSQL / Strapi Inquiry collection or serverless DB/webhook) with admin workflow (`new -> contacted -> surveyed -> quoted -> closed`) and transactional notification.
- **Risk:** Medium (requires choosing & provisioning backend/CMS runtime).
- **Required action:** Address in Phase 5 backend/CMS architecture decision.

### BE-002
- **Area:** Broken WhatsApp Number in Calculator API (`server/index.js:148`)
- **Existing condition:** `POST /api/calculator` returns `waLink: "https://wa.me/6281234567890?text=..."`.
- **Evidence:** `server/index.js:148`.
- **Impact:** Any consumer using `/api/calculator` routes leads to a dummy phone number.
- **Severity:** Critical
- **Recommendation:** Use central environment/config constant for verified business WhatsApp numbers (`6282157249454`, plus verified interior/B2B admin number if approved).
- **Risk:** None.
- **Required action:** Fix immediately when touching backend in Phase 4/5.

### BE-003
- **Area:** Absent B2B Procurement / RFQ Endpoints & Product Catalog API
- **Existing condition:** No endpoints exist for structured Products, Categories, Brands, Variations, Branches, or multi-step B2B Request for Quotation (RFQ) submissions with company details, BOQ quantities, or delivery location.
- **Evidence:** Full scan of `server/index.js` (only 6 endpoints total, catalog/portfolio serve raw image manifest objects).
- **Impact:** Cannot support B2B contractor/developer procurement workflows or rich product filtering/detail specs.
- **Severity:** High
- **Recommendation:** Design typed Product/Category/Brand/Branch/RFQ API contracts (or Strapi collection types if Strapi CMS is adopted at Phase 0 gate).
- **Risk:** Medium.
- **Required action:** Specify in Phase 5 `API_SPECIFICATION.md`.

### BE-004
- **Area:** Unbounded API Responses & Missing Validation/Error Contract (`server/index.js`)
- **Existing condition:** `/api/catalog` and `/api/portfolio` return entire unpaginated arrays; `/api/inquiry` only checks truthiness of `name` and `phone` without phone regex/length validation, schema parsing, rate limiting, honeypot/spam checks, or consistent error envelope.
- **Evidence:** `server/index.js:58-87,154-179`.
- **Impact:** Vulnerable to spam flooding, malformed payloads, and unscalable list responses once catalog grows.
- **Severity:** High
- **Recommendation:** Add schema validation (e.g., Zod), bounded pagination (`page`, `pageSize`), consistent `{ error: { code, message } }` semantics, and rate limiting.
- **Risk:** Low.
- **Required action:** Implement in Phase 5 & Phase 9.

### BE-005
- **Area:** Static Build vs Express Runtime Disconnection
- **Existing condition:** `vite build` produces static files in `dist/` with no Express static serving fallback, no SPA rewrite rule, and no serverless adapter for `/api/*`. If `dist/` is deployed to Cloudflare Pages / Vercel / static Nginx, `POST /api/inquiry` returns HTTP 404/405 and triggers `ContactSection.jsx`'s broken `6281234567890` fallback!
- **Evidence:** `vite.config.js:1-24`, `server/index.js:1-183`, `ContactSection.jsx:27-36`.
- **Impact:** Form submissions silently fail to save and redirect to fake WhatsApp number in static hosting.
- **Severity:** Critical
- **Recommendation:** Align deployment topology (Astro SSR/Hybrid or Node/Cloudflare Workers/Strapi API) so form/RFQ endpoints work identically in local and production environments.
- **Risk:** High if unaddressed before production launch.
- **Required action:** Decide deployment & backend stack at Phase 0 gate.
