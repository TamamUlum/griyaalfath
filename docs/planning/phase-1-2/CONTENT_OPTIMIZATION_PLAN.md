# Content Optimization & Integrity Plan — Griya Alfath

**Document ID:** P2-COP-007  
**Scope:** Pembaruan terukur atas 100 artikel existing (`content/articles/`), copywriting halaman inti (`PHASE-4`, `PHASE-5`), dan kurasi gambar tanpa menghilangkan nilai SEO atau menyentuh file sumber pada fase perencanaan ini.

---

## 1. Aturan Perlindungan Konten Existing (100 Artikel)
- **Preserve Core Body Copy:** Seluruh 100 artikel berukuran 750–1500 kata telah diaudit bebas duplikasi & bebas kanibalisasi; **jangan** menulis ulang isi edukatifnya secara massal kecuali koreksi entitas & internal link di Phase 6.
- **No Fabrication:** Jangan menambahkan klaim baru, harga grosir fiktif, atau statistik survei buatan ke dalam artikel maupun halaman komersial.

---

## 2. Daftar Optimasi Terarah (Dilaksanakan Bertahap Setelah Approval Redesign)

| Area | Temuan Audit Saat Ini | Rencana Optimasi | Priority |
|---|---|---|---|
| **1. Dekontaminasi Gambar Artikel** | `compile-all-100-articles.mjs` mendaur ulang hanya 12 gambar (`101..112`) masing-masing 8–9x, termasuk flyer promosi AI (`101, 102, 105`). | Distribusikan gambar proyek lapangan asli & foto brosur relevan dari 132 aset terverifikasi (`manifest.json`); batas maksimal pengulangan wajar dengan `alt` deskriptif unik per artikel. | **High** |
| **2. Perbaikan Author Bio & Entitas** | `SinglePostView.jsx:368` menyebut cabang *"Bekasi Barat"* dan 100 post memakai tanggal identik `"08 Oktober 2026"`. | Sinkronkan Author Bio dengan positioning **Supplier & Distributor Material Plafon** + cabang terverifikasi Solo Raya (`BUSINESS_FACTS_REGISTER.xlsx`); pisahkan `publishedDate` dan `updatedDate` akurat. | **High** |
| **3. Pembaruan Internal Links Artikel** | Sebagian `plannedInternalLinks` di `content/articles/*.json` menunjuk `/layanan/pasang-plafon-pvc/` (slug draf lama) atau belum menaut ke halaman `/produk/` & `/permintaan-penawaran/`. | Tambahkan blok *Contextual Material & Service Bridge* terstruktur di akhir/tengah template artikel Astro yang menaut ke kategori `/produk/.../` dan `/layanan/.../` relevan tanpa merusak teks artikel asli. | **High** |
| **4. Koreksi Domain Referensi di Konten** | Artikel #100 (`blogData.js:5903`) menyebut teks `plafonpvcsolo.com`; halaman sharing `SinglePostView.jsx` memakai `plafonpvcsolo.com`. | Perbarui canonical URL generator & teks referensi domain ke `griyaalfath.com` saat cutover. | **Medium** |
| **5. Peningkatan AEO & Extractability** | Artikel sudah punya `toc`, tabel, dan blockquote; perlu penandaan Schema `Article` + `BreadcrumbList` dan ringkasan jawaban langsung (*direct answer box*) bila relevan pada artikel pilar. | Tambahkan JSON-LD `Article` & `BreadcrumbList` otomatis dari frontmatter/JSON saat render Astro SSG. | **Medium** |
| **6. Penyelarasan Copy Homepage & Core Pages** | Copy `Hero.jsx`, `Features.jsx`, dan `PHASE-4` memakai `#1 Solo Raya` & narasi jasa-sentris. | Gunakan copy natural *Indonesian UX Copywriting* berfokus **Distributor & Supplier untuk Rumah hingga Proyek**, hapus `#1` / klaim tak terverifikasi. | **Critical** |
