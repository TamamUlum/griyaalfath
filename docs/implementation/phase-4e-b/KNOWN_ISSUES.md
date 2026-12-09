# Known Issues & Scope Boundaries — Phase 4E-B

---

## 1. Item Sengaja Ditahan / Belum Dibangun

- **`/produk/gypsum/` (`BLOCKED BY DATA`):** Tetap tidak dibangun (`HTTP 404`), dikecualikan dari `dist-astro/sitemap.xml`, dan ditangani melalui tautan jangkar `/produk/#cat-gypsum` + tombol konsultasi WhatsApp pada `/produk/` hingga foto produk papan gypsum, daftar SKU, dan dimensi terverifikasi tersedia.
- **Rute Halaman Terpisah Masa Mendatang (`/brand/`, `/layanan/`, `/artikel/`, `/tentang-kami/`, `/kontak/`):** Belum dibuatkan halaman `.astro` terpisah pada fase ini. Tautan navigasi di Header & Footer sementara diarahkan ke bagian terverifikasi yang sudah hidup (`/#layanan-pemasangan`, `/#keunggulan-layanan`, `/#galeri-visual`, `/#faq`, `/#konsultasi-whatsapp`, `/produk/#seri-terdata`) sehingga tidak menghasilkan link internal `404`.
- **Kartu Kategori di Homepage (`/`) Section `#kategori-material`:** Masih mempertahankan perilaku asli Phase 4B (CTA langsung WhatsApp per kategori). Dapat diperbarui pada fase penyelarasan homepage terpisah bila diinginkan.

---

## 2. Keterbatasan Pengujian (`NOT TESTED`)

- Audit screen reader manual (NVDA/VoiceOver) dan pengukuran Core Web Vitals produksi (CrUX/PSI pada jaringan seluler shared hosting) berstatus **`NOT TESTED`** di lingkungan lokal.
- Deployment ke shared hosting `https://griyaalfath.com` belum dijalankan sesuai pembatasan *Stop Condition*.
