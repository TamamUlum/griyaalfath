# Internal Linking Architecture Plan — `griyaalfath.com`

**Document ID:** P2-ILP-010  
**Objective:** Membangun jaring tautan internal kontekstual antar *Pillar* untuk mempercepat *Product Discovery*, mengalirkan trafik B2B ke RFQ, serta memastikan **0 orphan pages** di seluruh website.

---

## 1. Contextual Linking Matrix (Hub-and-Spoke & Conversion Bridges)

```text
                      ┌───────────────────────────┐
                      │       HOMEPAGE (/)        │
                      └─────────────┬─────────────┘
          ┌─────────────────────────┼─────────────────────────┐
          ▼                         ▼                         ▼
   /produk/ (Hub)             /layanan/ (Hub)           /blog/ (Hub)
          │                         │                         │
   /produk/[cat]/            /layanan/[srv]/             /{100 slugs}
          │                         │                         │
          └──────► [Product-to-Service Bridge] ◄──────────────┘
          │                         │                         │
          ▼                         ▼                         ▼
  /permintaan-penawaran/       /kalkulator/             /proyek/ & /cabang/
       (B2B RFQ)             (B2C Estimator)            (Proof & Local Hubs)
```

### Aturan Jembatan Lintas-Silo (Cross-Silo Bridges)
1. **Product → Service & B2B Bridge:**
   - Setiap halaman `/produk/[cat]/` dan detail produk wajib menautkan:
     - **Produk pelengkap (*Related Materials*):** mis. `/produk/plafon-pvc/` ↔ `/produk/aksesoris-plafon/` & `/produk/baja-ringan/` (hollow galvalum).
     - **Layanan terkait:** *"Butuh sekaligus jasa pemasangan terima jadi? Lihat [Layanan Pemasangan Plafon PVC](/layanan/pemasangan-plafon-pvc/)"*.
     - **Jalur B2B:** *"Beli jumlah besar / proyek? [Ajukan Penawaran Grosir (RFQ)](/permintaan-penawaran/)"*.
2. **Article → Product & Service Bridge (100 Artikel):**
   - Pada `content/articles/*.json`, saat ini beberapa link mengarah ke `/layanan/pasang-plafon-pvc/` (tidak ada di live app) atau `RelatedArticles` sesama blog saja.
   - Pada arsitektur baru, tiap cluster artikel otomatis mendapatkan **Contextual Box** menuju kategori produk & layanan terkait berdasarkan `cluster`:
     - Cluster A/B/C/D/E (Plafon PVC) → `/produk/plafon-pvc/`, `/produk/aksesoris-plafon/`, `/layanan/pemasangan-plafon-pvc/`, `/kalkulator/`
     - Cluster F (Gypsum) → `/produk/gypsum/`, `/layanan/pemasangan-plafon-gypsum/`, `/layanan/pemasangan-grc/`
     - Cluster G (Interior/Kitchen/Moulding) → `/produk/wpc/`, `/produk/wall-moulding/`, `/layanan/wall-moulding/`, `/layanan/interior-dinding/`
     - Cluster H (Baja Ringan) → `/produk/baja-ringan/`, `/produk/galvalum/`, `/layanan/rangka-atap/`
     - Cluster E (Solo Raya Lokal) → `/cabang/delanggu/` (dan cabang terkonfirmasi), `/area-layanan/[kota]/`
3. **Project (`/proyek/`) → Product Used & Service Bridge:**
   - Setiap proyek lapangan menautkan jenis material yang dipakai (`/produk/.../`) dan layanan (`/layanan/.../`) sehingga calon pembeli bisa langsung mengecek spesifikasi produk dari foto hasil pasang.
4. **Branch (`/cabang/`) & Area (`/area-layanan/`) → Product Hub + Kontekstual Proyek Lokal:**
   - Setiap halaman cabang menautkan stok kategori yang dilayani, `/galeri/`, `/kontak/`, dan `/permintaan-penawaran/`.

---

## 2. Anti-Spam Link Hygiene & Orphan Prevention
- **Zero Anchor Duplication Spam:** Gunakan anchor text deskriptif natural Bahasa Indonesia (hindari mengulang keyword persis sama di setiap paragraf).
- **Minimum 2 Incoming Links per URL:** Automated link checker pada Phase 10 harus memastikan tidak ada satu pun dari 100 artikel atau halaman kategori/layanan yang berstatus *orphan* (< 2 tautan internal masuk, dibantu indeks `/blog/` berpaginasi statis + artikel terkait antar-cluster + sitemap HTML/footer hub).
- **Fix All Broken/Legacy Targets:** Semua tautan internal di Markdown (`[...](/layanan/pasang-plafon-pvc/)` di JSON artikel) dipetakan atau diperbarui ke target URL final `/layanan/pemasangan-plafon-pvc/` sebelum build produksi.
