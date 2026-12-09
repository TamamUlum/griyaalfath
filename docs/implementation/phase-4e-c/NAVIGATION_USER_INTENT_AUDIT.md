# Navigation & User Intent Audit — Phase 4E-C

**Scope Audit:** `DesktopHeader.astro`, `MobileDrawer.tsx`, `MobileNavigation.tsx`, `Footer.astro`, MegaMenu, Category Cards (`CategoryCard.astro`, `CategoriesSection.astro`), Breadcrumbs, dan CTA lintas 9 rute aktif.

---

## 1. Evaluasi Pengalihan Link & Kesesuaian User Intent

| Lokasi & Label | Tujuan Lama (`404`) | Tujuan Aktual (`Phase 4E-B`) | Konteks & Harapan Pengguna | Klasifikasi Audit |
| :--- | :--- | :--- | :--- | :--- |
| **MegaMenu & Drawer: Produk -> 7 Kategori Aktif** | `/produk/{slug}/` | `/produk/{slug}/` (`HTTP 200`) | Pengunjung ingin langsung melihat katalog material kategori tersebut | **SEMANTICALLY CORRECT** |
| **MegaMenu, Drawer & Footer: `Gypsum (Konsultasi)`** | `/produk/gypsum/` (`404`) | `/produk/#cat-gypsum` (`HTTP 200`) | Pengunjung mencari Gypsum, mendarat di kartu `#cat-gypsum` bertanda *Data Dalam Kurasi* dengan CTA WhatsApp langsung | **ACCEPTABLE FALLBACK** |
| **Header Nav: `Merek & Seri`** | `/brand/` (`404`) | `/produk/#seri-terdata` (`HTTP 200`) | Pengunjung mengklik *Merek & Seri* untuk melihat merek tersedia (*Alfafon, Sakura, Lamiwood, JANUR, AF/IF*) dan mendarat tepat di blok ringkasan merek/seri | **ACCEPTABLE FALLBACK** *(halaman `/brand/` penuh tetap butuh keputusan fase depan)* |
| **Header & Footer: `Layanan`** | `/layanan/` & `/layanan/pasang-plafon-pvc/` (`404`) | `/#layanan-pemasangan` (`HTTP 200`) | Pengunjung ingin tahu jasa pemasangan; mendarat pada seksi *Dukungan Jasa Pemasangan* di Homepage | **ACCEPTABLE FALLBACK** |
| **Header CTA `Minta Penawaran` & Menu `Konsultasi`** | `/kontak/` (`404`) | `/#konsultasi-whatsapp` (`HTTP 200`) | Label eksplisit *Minta Penawaran* / *Konsultasi*; mendarat pada seksi CTA WhatsApp HQ Delanggu | **ACCEPTABLE FALLBACK** *(halaman form/kontak/RFQ B2B tetap perlu dibangun terpisah kelak)* |
| **Header & Footer: `Profil` / *Keunggulan*** | `/tentang-kami/` (`404`) | `/#keunggulan-layanan` (`HTTP 200`) | Pengunjung mencari *Profil* perusahaan (alamat lengkap, legalitas, cabang), namun baru mendapati 3 kartu ringkas value proposition di Homepage | **USER INTENT MISMATCH (Ringan) / NEEDS BUSINESS DECISION** |
| **Header Nav: Penggantian `Artikel & Panduan` -> `FAQ`** | `/artikel/` (`404`) | `/#faq` (`HTTP 200`) | Label `FAQ` memang cocok dengan `#faq` (**Semantically Correct**), **tetapi** `100` artikel edukasi existing (`/blog-page` di aplikasi legacy) tidak memiliki akses dari navigasi Astro | **NEEDS BUSINESS DECISION** *(apakah perlu menautkan `/blog-page` bila hosted bersama atau menunggu migrasi artikel ke Astro)* |
| **Homepage `#kategori-material` (`CategoriesSection.astro`)** | CTA WA saja (sejak Phase 4B) | Masih hanya link eksternal `Tanyakan ... via WhatsApp ->` | Pengguna di Homepage mengklik kategori mengharapkan dapat masuk ke `/produk/{slug}/` yang kini sudah aktif (`7` kategori!), tidak hanya langsung melempar ke WhatsApp | **USER INTENT MISMATCH / SEO INTERNAL-LINKING GAP** |

---

## 2. Audit Accessibility Navigasi (Berdasarkan Inspeksi Kode & Uji Edge Sebelumnya)

- **Keyboard & Focus Management:**
  - `DesktopHeader.astro`: Tombol `[data-mega-trigger]` memakai `<button type="button">` dengan `aria-expanded` dan `aria-controls`; tombol `Escape` menutup semua panel dan memanggil `returnFocusTo.focus()`.
  - `MobileDrawer.tsx`: Menggunakan dialog modal `role="dialog" aria-modal="true"`, fokus dipindah ke tombol tutup dalam `10 ms`, *focus trap* `Tab`/`Shift+Tab` di dalam drawer, `Escape` menutup drawer dan mengembalikan fokus ke `triggerRef`.
- **Link Active State:** `!item.href.includes('#')` mencegah jangkar `/produk/#seri-terdata` menandai `aria-current="page"` ganda bersama `/produk/`.
- **Touch Target:** Seluruh tombol navigasi header, mega link, drawer button, dan CTA kartu terukur `>= 44 × 44 px` di desktop & mobile.
- **Catatan A11y Minor:** Di `DesktopHeader.astro#L79`, teks `"Lihat semua produk"` muncul di atas grid mega menu sedangkan pada halaman `/produk/` tombol hero bertuliskan `"Lihat 8 Kategori Material"`; masih aman dan deskriptif, namun label perlu dipertahankan konsisten jika kelak ada dropdown merek.
