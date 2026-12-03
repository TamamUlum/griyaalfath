# Backend Requirements Specification — Griya Alfath

**Document ID:** P1-BE-010  
**Scope:** API contracts, inquiry & RFQ persistence, validation, authentication/RBAC untuk admin terpisah, spam protection, dan audit logging.  
**Context Constraint:** Backend **tidak** menggunakan full CMS (Strapi) pada fase ini; dibangun sebagai **Custom Lightweight API** yang kompatibel dengan **Shared Hosting** dan terpisah dari build Astro SSG publik.

---

## 1. Functional Scope of Backend API

1. **Public Intake Endpoints (B2C Inquiry & B2B RFQ):**
   - `POST /api/inquiries` — Menerima form konsultasi/survei B2C.
   - `POST /api/rfq` — Menerima form pengadaan 5 langkah B2B (`/permintaan-penawaran/`).
   - `GET /api/health` — Cek status layanan API & koneksi database (tanpa membocorkan detail kredensial/versi sensitif).
   - *(Opsional)* `POST /api/calculator/log` atau perhitungan tetap deterministik di klien + log estimasi opsional. Katalog & 100 Artikel di-render statis saat build Astro SSG sehingga website publik tetap 100% cepat dan tahan beban walau API endpoint sibuk!
2. **Protected Admin Endpoints (Separated `/admin` or Private API):**
   - `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
   - `GET /api/admin/inquiries`, `PATCH /api/admin/inquiries/:id` (update status & catatan follow-up)
   - `GET /api/admin/rfqs`, `PATCH /api/admin/rfqs/:id` (update status penawaran B2B)
   - `GET /api/admin/audit-logs` (khusus `Super Admin`)

---

## 2. Persistence & Data Schema Requirements

Menggantikan array memori `inquiries = []` di `server/index.js`:

### 2.1 Tabel `inquiries` (B2C Survey & Consultation)
- `id` (PK auto-increment / UUID)
- `reference_code` (`INQ-YYYYMMDD-XXXX`, unique)
- `customer_name` (VARCHAR 100, NOT NULL)
- `phone_whatsapp` (VARCHAR 20, NOT NULL)
- `city` (VARCHAR 60)
- `estimated_area_m2` (DECIMAL / VARCHAR 20 nullable)
- `service_or_product_interest` (VARCHAR 100 nullable)
- `notes` (TEXT nullable)
- `source_page` (VARCHAR 255)
- `status` (`ENUM('NEW', 'CONTACTED', 'SCHEDULED', 'QUOTED', 'CLOSED', 'SPAM')`, default `'NEW'`)
- `assigned_to_user_id` (FK nullable)
- `ip_hash` (VARCHAR 64 — hashed, bukan plain IP demi privasi + rate-limit audit)
- `created_at`, `updated_at` (TIMESTAMP)

### 2.2 Tabel `rfq_requests` & `rfq_items` (B2B Procurement)
- `rfq_requests`: `id`, `reference_code` (`RFQ-YYYYMMDD-XXXX`), `company_name`, `business_type`, `pic_name`, `phone_whatsapp`, `email`, `procurement_mode`, `preferred_brands`, `need_technical_docs` (BOOLEAN), `delivery_area`, `delivery_address`, `fulfillment_type`, `target_timeline`, `project_notes`, `status` (`NEW`, `REVIEWING`, `QUOTED_SPH_SENT`, `WON`, `LOST`, `SPAM`), `internal_notes`, `created_at`, `updated_at`.
- `rfq_items`: `id`, `rfq_id` (FK CASCADE), `category_slug`, `item_name`, `quantity` (DECIMAL), `unit` (`lembar`, `dus`, `batang`, `m2`, `unit`), `spec_notes`.

### 2.3 Tabel `users` & `audit_logs`
- `users`: `id`, `name`, `email` (UNIQUE), `password_hash` (`Argon2id` / `bcrypt >=12 rounds` / PHP `PASSWORD_ARGON2ID`), `role` (`SUPER_ADMIN`, `SALES_ADMIN`, `CONTENT_EDITOR`), `is_active`, `created_at`.
- `audit_logs`: `id`, `actor_user_id`, `action` (`LOGIN_SUCCESS`, `LOGIN_FAIL`, `INQUIRY_STATUS_CHANGE`, `RFQ_STATUS_CHANGE`), `entity_type`, `entity_id`, `old_value`, `new_value`, `created_at`.

---

## 3. Validation, Security & Spam Protection Rules

1. **Strict Input Validation & Output Encoding:**
   - Validasi seluruh input di boundary server (type, min/max length, enum allowlist, sanitasi kontrol karakter, regex nomor WhatsApp Indonesia `^(\+62|62|0)8[1-9][0-9]{7,11}$`).
   - Wajib menggunakan **Parameterized Queries / Prepared Statements** (PDO/MySQLi atau Prisma/Knex/mysql2 prepared) — nol string concatenation SQL.
   - Error response konsisten berbentuk `{ "error": { "code": "VALIDATION_ERROR", "message": "...", "fields": {...} } }` (Status `422`), tidak pernah membocorkan stack trace SQL/server pada status `500`.
2. **Authentication, Session & RBAC:**
   - Autentikasi admin menggunakan **HttpOnly, Secure, SameSite=Strict/Lax Cookie Session** (bukan `localStorage`!).
   - RBAC wajib dicek di middleware setiap route `/api/admin/*`: `SALES_ADMIN` dapat membaca/mengupdate status inquiry/RFQ; `SUPER_ADMIN` mengelola user & melihat audit logs; rute publik **tidak pernah** mengekspos endpoint `GET` daftar leads.
   - Endpoint auth dilindungi rate limit ketat (maks 10 percobaan gagal per 15 menit per IP+account).
3. **Anti-Spam Layer (Berlapis Tanpa Mengganggu User):**
   - **Honeypot field** tersembunyi (mis. `website_url` harus kosong).
   - **Minimum submit duration check** atau token nonce waktu (*reject* bot submit < 2 detik).
   - **Server-side Rate Limiting:** Maks 5 request `POST /api/inquiries` atau `/api/rfq` per 15 menit per IP (menggunakan tabel database `rate_limits` karena shared hosting tidak selalu punya Redis!).
   - **Opsional Cloudflare Turnstile** (disarankan saat production jika memakai DNS Cloudflare) agar bebas CAPTCHA mengganggu bagi user normal.
4. **Notification Hook (Non-Blocking):**
   - Setelah insert database berhasil, API dapat memicu notifikasi email SMTP/webhook internal secara aman agar tim sales langsung tahu ada lead B2B/B2C masuk, tanpa menggagalkan penyimpanan DB jika SMTP lambat.
5. **Security Headers & CORS:**
   - CORS hanya mengizinkan origin terkonfigurasi (`https://griyaalfath.com`, `https://www.griyaalfath.com`, staging env), bukan wildcard `*`.
   - Security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, CSP ketat).
