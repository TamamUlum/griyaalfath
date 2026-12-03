# Navigation & Information Discovery Specification — Griya Alfath

**Document ID:** P2-NAV-004  
**Accessibility Standard:** WCAG 2.2 AA (Keyboard-operable dropdowns, visible focus, escape handling, ≥ 44×44px touch targets).

---

## 1. Desktop Primary Navigation (`≥ 1024px`)

Struktur header bersih satu baris (*single-row sticky header*) dengan prioritas **Product Discovery** dan konversi **B2B + B2C**:

| Slot | Label | Target URL | Submenu / Behavior | Segment Focus |
|---|---|---|---|---|
| **Logo (Kiri)** | Logo Griya Alfath (`alt="Griya Alfath — Supplier Material Plafon & Interior"`) | `/` | Link langsung ke Beranda (tanpa `#hash`) | All |
| **Menu 1 (Dropdown)** | **Produk** | `/produk/` | **Mega/Compact Menu 2 Kolom:**<br>• *Plafon & Rangka:* Plafon PVC, Gypsum, Baja Ringan, Galvalum, Aksesoris Plafon<br>• *Dinding & Interior:* Wall Panel, WPC, Wall Moulding<br>• Footer dropdown: *"Lihat Semua Kategori Produk →"* + link *"Minta Penawaran Grosir (RFQ)"* | B2C + B2B |
| **Menu 2 (Dropdown/Link)** | **Layanan** | `/layanan/` | Pemasangan Plafon PVC, Plafon Gypsum, GRC, Interior Dinding, Wall Moulding, Rangka Atap, Kanopi | B2C + Commercial |
| **Menu 3** | **Proyek** | `/proyek/` | Hasil pemasangan & studi kasus proyek | Trust / B2C+B2B |
| **Menu 4** | **Galeri** | `/galeri/` | Aktivitas gudang, stok & pengiriman | Trust / B2B |
| **Menu 5** | **Tentang Kami** | `/tentang-kami/` | Profil perusahaan & jaringan `/cabang/` | Trust |
| **Menu 6** | **Blog** | `/blog/` | Pusat panduan & 100 artikel edukasi | Informational |
| **Menu 7** | **Kontak** | `/kontak/` | Alamat cabang, WA & form survei | B2C + B2B |
| **Primary CTA (Kanan)** | **Konsultasi / RFQ** *(atau split/dropdown CTA)* | `/permintaan-penawaran/` *(B2B)* & `/kontak/` *(B2C)* | Tombol kontras tinggi (`#B66D42` terracotta) menuju pengadaan B2B / konsultasi (memperbaiki absennya CTA & link Kontak pada Navbar existing!) | B2B + B2C |

*(Catatan: Untuk menjaga kepadatan header desktop tetap ringkas agar tidak wrapping di 1024px, item dapat dikelompokkan rapi: `Produk ▾`, `Layanan ▾`, `Proyek`, `Galeri`, `Blog`, `Tentang Kami`, `Kontak` + tombol CTA `Minta Penawaran`.)*

---

## 2. Mobile Navigation (`< 1024px`: `320px`, `360px`, `390px`, `768px`)

1. **Top Bar:** Logo Griya Alfath (kiri) + Tombol Menu Hamburger ≥ `44×44px` berlabel `"Buka Menu"`/`aria-expanded` (kanan).
2. **Mobile Drawer (Slide-over / Full-height Panel):**
   - Accordion native/aksesibel untuk sub-item **Produk** dan **Layanan** (tidak perlu hover!).
   - Tautan langsung ke **Kalkulator Material** (`/kalkulator/`), **Proyek** (`/proyek/`), **Galeri** (`/galeri/`), **Cabang** (`/cabang/delanggu/` dkk.), **Blog** (`/blog/`), **Kontak** (`/kontak/`).
   - **2 Tombol CTA Sticky di bagian bawah drawer:**
     1. `Minta Penawaran B2B (RFQ)` → `/permintaan-penawaran/`
     2. `Konsultasi WhatsApp` → `https://wa.me/6282157249454...`
   - Wajib memiliki **Focus Trap**, penutupan via tombol **Escape**, dan **mengembalikan fokus** ke tombol hamburger saat ditutup.

---

## 3. Footer Navigation Architecture (4 Kolom Seimbang, Link URL Nyata)

Menggantikan seluruh broken `#hash` links di `Footer.jsx` existing dengan URL rute asli agar bekerja di seluruh 100+ halaman:

- **Kolom 1 — Brand & Positioning:** Logo Griya Alfath (dengan `width` & `height` eksplisit), ringkasan positioning *Supplier & Distributor Material Plafon dan Interior Solo Raya*, badge kepercayaan terverifikasi.
- **Kolom 2 — Kategori Produk:** `/produk/plafon-pvc/`, `/produk/wpc/`, `/produk/wall-panel/`, `/produk/wall-moulding/`, `/produk/gypsum/`, `/produk/baja-ringan/`, `/produk/galvalum/`, `/produk/aksesoris-plafon/`.
- **Kolom 3 — Layanan & Alat Bantu:** `/layanan/`, `/proyek/`, `/galeri/`, `/kalkulator/`, `/permintaan-penawaran/`, `/blog/`, `/faq/`.
- **Kolom 4 — Jaringan Cabang & Kontak:** `/tentang-kami/`, `/cabang/delanggu/` (dan cabang terkonfirmasi), `/area-layanan/`, `/kontak/`, nomor WhatsApp terverifikasi.
- **Bottom Legal Bar:** Copyright Griya Alfath + tautan `/kebijakan-privasi/` & `/syarat-ketentuan/` + link sitemap HTML/XML jika diperlukan.
