# Security Audit — Griya Alfath (Plafon PVC Solo)

**Audit Date:** 2026-12-03  
**Scope:** `server/index.js`, `src/`, `package.json`, `package-lock.json`, `vite.config.js`, `public/`, `docs/excluded-reference-assets.json`.

---

## 1. Threat Surface & Dependency Audit Status

- **Public Frontend:** Static assets + client-side SPA forms (`CostCalculator`, `ContactSection` inquiry form).
- **Express Backend (`server/index.js`):** Unauthenticated HTTP JSON API (`/api/health`, `/api/hero`, `/api/catalog`, `/api/portfolio`, `/api/calculator`, `/api/inquiry`).
- **Dependency Audit (`npm audit`):** Attempted offline in Phase 0 sandbox; blocked by network policy (`403 Forbidden - POST /-/npm/v1/security/advisories/bulk`). **Dependency CVE status is currently Unverified/Unknown** until run in an online environment prior to deployment!
- **Secrets Check:** Inspected `src/`, `server/`, `scripts/`, root directory. No hardcoded API keys, JWT secrets, or DB passwords found. One PII/privacy rule exists (`docs/excluded-reference-assets.json` — verified excluded from `public/`).

---

## 2. Finding Register

### SEC-001
- **Area:** Unauthenticated & Unprotected Inquiry Endpoint (`POST /api/inquiry`)
- **Existing condition:** `server/index.js:154-179` accepts arbitrary JSON bodies with no rate limiting, no CAPTCHA/Turnstile/honeypot spam control, no field length caps, no phone format validation, and stores raw strings in memory.
- **Evidence:** `server/index.js:154-179`.
- **Impact:** Exposed to automated spam flooding, memory exhaustion DoS (`inquiries.push(...)` unbounded array growth!), and junk leads.
- **Severity:** High
- **Recommendation:** Enforce strict schema validation (length bounds, character/phone format regex, email validation on RFQ), rate limiting per IP/shared store, honeypot or Cloudflare Turnstile protection, and bounded DB persistence.
- **Risk:** Low.
- **Required action:** Address before deploying Inquiry/B2B RFQ backend (Phase 5 & Phase 9).

### SEC-002
- **Area:** Permissive CORS & Missing HTTP Security Headers (`server/index.js`)
- **Existing condition:** `app.use(cors())` allows wildcard `*` origins; Express sets `X-Powered-By: Express` by default and sets zero security headers (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Strict-Transport-Security`).
- **Evidence:** `server/index.js:15-19` (neither `helmet` nor explicit headers/origin allowlist configured).
- **Impact:** Exposes stack fingerprint, permits clickjacking (`X-Frame-Options` absent), and allows arbitrary cross-origin requests to API endpoints.
- **Severity:** High
- **Recommendation:** Disable `X-Powered-By`, restrict CORS to verified production/staging origins via environment config, and add strict CSP + security headers at server & CDN/edge layer (`_headers` or middleware).
- **Risk:** Low (ensure CSP allows necessary Google Fonts or self-hosted fonts & JSON-LD nonce/hash).
- **Required action:** Configure in Phase 9 & Phase 11.

### SEC-003
- **Area:** Missing Authentication, Authorization & RBAC for Future Admin / CMS
- **Existing condition:** No authentication, session management, or RBAC exists (`server/index.js`). Meanwhile `docs/` mentions admin management and Master Prompt Section 10 specifies roles (`Super Admin`, `Content Manager`, `Editor`, `Author`) and inquiry status management.
- **Evidence:** Complete codebase scan (`package.json`, `server/index.js`).
- **Impact:** Any future inquiry viewer or content endpoint without proper session auth (`httpOnly`, `secure`, `sameSite` cookies) and RBAC would risk full customer PII exposure.
- **Severity:** High (for Phase 5/9 readiness)
- **Recommendation:** If CMS/Admin is deployed (Strapi or authenticated API), enforce least-privilege RBAC, strong password hashing (argon2/bcrypt), never expose admin tokens to browser bundles, and enforce server-side authorization on every protected route.
- **Risk:** Medium.
- **Required action:** Enforce in Phase 5 & Phase 9.

### SEC-004
- **Area:** External Links & Target Blank / Markdown Link Handling
- **Existing condition:** All WhatsApp `target="_blank"` links verified so far include `rel="noopener noreferrer"` (good). `MarkdownRenderer.jsx` uses React auto-escaping instead of `dangerouslySetInnerHTML` (good XSS protection!), **except** `linkUrl` in `MarkdownRenderer.jsx:27` is passed directly to `<a href={linkUrl}>` without checking protocol (`javascript:` URI injection if untrusted/CMS markdown content is later introduced!).
- **Evidence:** `MarkdownRenderer.jsx:21-35` (`const linkUrl = match[3]; ... <a href={linkUrl} ...>`).
- **Impact:** Low while content comes only from static local files, **High XSS risk** as soon as CMS/user-editable Markdown content is introduced!
- **Severity:** Medium
- **Recommendation:** Whitelist URI protocols (`https:`, `http:`, `mailto:`, `tel:`, or leading `/`/`#`) in `MarkdownRenderer.jsx` before rendering `<a href>` (block `javascript:`, `data:`, `vbscript:`).
- **Risk:** None.
- **Required action:** Harden `MarkdownRenderer` in Phase 4/9.

### SEC-005
- **Area:** Dependency Supply-Chain Audit & Build-Time Package Hygiene (`package.json`)
- **Existing condition:**
  - `sharp` (native image processing binary) is listed in runtime `dependencies` instead of `devDependencies`.
  - `dotenv` is in `dependencies` unused.
  - `.gitignore` & `.env.example` do not exist in project root, risking accidental commit of future `.env` secrets.
  - `npm audit` could not verify CVEs offline (sandbox blocked npm registry).
- **Evidence:** `package.json:15-25`, offline `npm audit` `403 Forbidden` log.
- **Impact:** Larger runtime install footprint and unverified CVE exposure across Vite/Express/React/Sharp dependency tree.
- **Severity:** Medium
- **Recommendation:** Run `npm audit` in networked environment prior to release, move image-ingest dependencies to `devDependencies` (or scripts), add `.gitignore` + `.env.example`.
- **Risk:** Low.
- **Required action:** Execute online `npm audit` and hygiene cleanup in Phase 9/11.
