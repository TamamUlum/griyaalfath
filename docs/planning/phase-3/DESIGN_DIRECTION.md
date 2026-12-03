# Design Direction — Griya Alfath (Modern Premium Industrial Commerce)

**Document ID:** P3-DIR-001  
**Target Domain:** `https://griyaalfath.com`  
**Direction Concept:** **Modern Premium Industrial Commerce**  
**Primary Positioning:** *Supplier dan Distributor Material Plafon dan Interior untuk Kebutuhan Rumah hingga Proyek.*

---

## 1. Strategic Visual Philosophy

Berbeda dengan website kontraktor rumahan atau toko online generik yang penuh gradien mencolok, sudut membulat berlebihan, dan teks promosi bombastis, arah desain Griya Alfath merepresentasikan **distributor material bangunan modern berskala proyek dan retail**:

1. **Architectural Precision over Decoration:** Garis grid tegas (`1px solid #E6E3DC`), proporsi ruang yang tenang, dan struktur Bento asimetris yang teratur — mencerminkan presisi ukuran bahan bangunan (`8mm`, `0.30mm`, sudut `45°`).
2. **Material Warmth Meets Industrial Authority:** Memadukan ketegasan arsitektural warna *Industrial Slate* (`#202C35`) dengan kehangatan tekstur kayu/terakota (`#C39A66`, `#8F4F2B` / `#B66D42`) di atas latar *Limestone Off-White* (`#F7F6F2`) — selaras dengan produk nyata (papan PVC serat kayu/marmer, panel WPC, baja ringan).
3. **Product-Led Hierarchy:** Visual produk, seri motif, dimensi, dan titik pengadaan (B2C + B2B RFQ) selalu ditempatkan di garis depan, sementara jasa pemasangan menjadi solusi pendukung bernilai tambah.
4. **Authentic Proof Only:** Menggunakan foto instalasi lapangan asli dan brosur katalog resmi dari [manifest.json](file:///E:/Alfath%20Plafon%20PVC%20Solo/Draft%20Web/Website/public/assets/manifest.json); menghentikan pemakaian poster promosi berteks AI (`053`, `101`, `102`) sebagai gambar kartu UI.
5. **Anti-"AI Template" Guardrails:**
   - Dilarang memakai palet ungu/biru generik atau gradien neon.
   - Dilarang memakai bayangan bertumpuk berat (*heavy drop shadows*) atau *glassmorphism* berlebihan.
   - Dilarang memaksa setiap paragraf, tabel, artikel, atau form masuk ke dalam kartu seragam.
   - Dilarang menampilkan klaim tanpa bukti (`#1`, `4.9/5`, `1.000+ proyek`).

---

## 2. Experience Split: B2C vs B2B in One Cohesive Aesthetic

| Experience Dimension | B2C (Retail & Renovasi Rumah) | B2B (Kontraktor, Developer, Toko & Reseller) |
|---|---|---|
| **Visual Tone** | Hangat, jelas, meyakinkan, mudah dipindai (`#F7F6F2` + `#FFFFFF` tiles) | Tegas, berotoritas, teknis, berorientasi volume (`#202C35` Dark Slate contrast blocks + spec tables) |
| **Primary Decision Aids** | Gambar motif bersih, perbandingan material, kalkulator dimensi, lokasi cabang | Daftar merek/seri katalog, tabel spesifikasi satuan, alur **RFQ 5 Tahap** (`/permintaan-penawaran/`) |
| **Conversion Priority** | Jelajahi Produk → Kalkulator → Konsultasi WA / Form Survei | Cek Kategori/Spek → Mulai RFQ B2B → Referensi ID Pengadaan |

---

## 3. Alignment with Existing Audit & Phase 1–2 Decisions
- Mengatasi **FE-002** (kegagalan kontras `#d97706` & `#94a3b8` di website lama) dengan kalibrasi kontras terukur WCAG 2.2 AA (`≥ 4.5:1`).
- Mengatasi **AST-001** (flyer teks bertumpuk di Hero & Portfolio) dengan aturan *Clean Media Framing*.
- Mematuhi **RENDERING_STRATEGY.md** (Astro SSG default, React Islands selektif) sehingga visual premium tidak mengorbankan performa LCP (`≤ 2.5s`).
