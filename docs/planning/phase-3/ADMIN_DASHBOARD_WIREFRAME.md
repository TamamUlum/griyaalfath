# Admin Login & Dashboard Wireframes (Isolated Private Portal)

**Document ID:** P3-WF-ADM-015  
**Target Routes:** `/admin/login/` & `/admin/` *(Terpisah dari bundle website publik, `Disallow: /admin/` pada `robots.txt`, serta `<meta name="robots" content="noindex, nofollow">` wajib pada `<head>`).*  
**Architectural Constraint:** Tidak membangun CMS duplikat untuk edit artikel/produk pada fase ini; portal admin berfokus pada **Lead, B2C Inquiry & B2B RFQ Management + Role Access + Audit Trail** sesuai `BACKEND_REQUIREMENTS.md`.

---

## Template 17 — Admin Login (`/admin/login/`)

```text
[Centered Surface Container — max-width: 420px on #F7F6F2]
┌───────────────────────────────────────────────────┐
│ [Logo Griya Alfath]                               │
│ Portal Operasional Lead & RFQ Internal            │
│ ───────────────────────────────────────────────── │
│ Email Admin *                                     │
│ [_______________________________________________] │
│ Password *                                        │
│ [_____________________________________] [Tampil]  │
│                                                   │
│ [Role Alert / Rate Limit Notice if >5 failures]   │
│                                                   │
│ [          Masuk ke Portal Admin          ]       │
│ ───────────────────────────────────────────────── │
│ Akses terbatas untuk tim internal Griya Alfath.   │
└───────────────────────────────────────────────────┘
```
- **Security & A11y Requirements:**
  - Autentikasi menggunakan **HttpOnly, Secure, SameSite=Strict Cookie Session** (bukan `localStorage`).
  - Tombol toggle *"Tampilkan/Sembunyikan Password"* memiliki `aria-pressed` dan target sentuh `44×44px`.
  - Error login bersifat generik (*"Email atau kata sandi tidak valid"* / *"Terlalu banyak percobaan, tunggu 15 menit"*) tanpa membocorkan apakah email terdaftar.

---

## Template 18 — Admin Dashboard (`/admin/`)

### Desktop (`1280px+`) & Tablet/Mobile Behavior
```text
┌────────────────────────────────────────────────────────────────────────────┐
│ TOP BAR: Griya Alfath Ops | Tab: [B2B RFQ] [Survei B2C] [Audit/Users*]    │
│          Logged in: [Nama User] ([Role Badge: SALES_ADMIN]) | [Keluar]    │
├────────────────────────────────────────────────────────────────────────────┤
│ SUMMARY BENTO STRIP (4 Metric Tiles — Ringkasan Antrian Real-Time DB)      │
│ [RFQ Baru (Pending)] [RFQ Proses/SPH] [Survei B2C Baru] [Total Bulan Ini] │
├────────────────────────────────────────────────────────────────────────────┤
│ TOOLBAR: [Cari Perusahaan/Nama/Ref ID] [Filter Status v] [Filter Wilayah v]│
├──────────────────────────────────────────────┬─────────────────────────────┤
│ INBOX TABLE (8 cols, overflow-x: auto)       │ DETAIL DRAWER / PANEL (4col)│
│ Ref ID  | Pengirim / PT | Tipe | Status | Tgl│ Ref: RFQ-20261203-0014      │
│ RFQ-014 | CV Maju Jaya  | B2B  | NEW    | 03 │ Perusahaan: CV Maju Jaya    │
│ INQ-082 | Ibu Sari      | B2C  | NEW    | 03 │ WA: 081xxx [Chat WA]        │
│ ...                                          │ Items: Plafon PVC (120 lbr) │
│                                              │ Update Status: [REVIEWING v]│
│                                              │ Catatan Sales: [textarea]   │
│                                              │ [Simpan Perubahan] [Log]    │
└──────────────────────────────────────────────┴─────────────────────────────┘
*(Tab Audit Logs & Manajemen User hanya dirender untuk role SUPER_ADMIN)*
```
- **Mobile (`320px–768px`):** Tabel antrian lead otomatis berubah menjadi daftar ringkas terstruktur (*stacked lead rows*, bukan tabel terpotong!), dan Detail Panel terbuka sebagai slide-over drawer / view terpisah dengan tombol `← Kembali ke Daftar`.
- **RBAC Visibility & Enforcement:** Server API tetap memvalidasi sesi & role pada setiap endpoint (`/api/admin/*`) — menyembunyikan tab UI hanyalah UX, bukan kontrol keamanan.
- **Action Confirmation:** Menandai inquiry/RFQ sebagai `SPAM` atau mengubah hak akses user memicu `ConfirmationDialog` (`role="alertdialog"`).
