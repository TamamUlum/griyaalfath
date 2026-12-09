# Category Route & Product Readiness Audit — Phase 4E-C

**Prinsip Audit:** Memastikan status hidup rute kategori (`Category Route Status`) dipisahkan secara tegas dari kesiapan halaman seri/detail (`Product Readiness Classification` Phase 4E).

---

## 1. Pemetaan Kategori Aktif vs Kesiapan Detail Produk

| Kategori | Route Kategori | Status Rute Aktual | Klasifikasi Terbanyak di Dalamnya | Kelayakan Implementasi Saat Ini |
| :--- | :--- | :--- | :--- | :--- |
| **Plafon PVC** | `/produk/plafon-pvc/` | **ACTIVE (`HTTP 200`, indexed)** | `2` Series Page (`Alfafon`, `Sakura SP`), `4` Category Only (`Lamiwood`, `AF/IF`, `AF 20131`, `IKP 2015`, `S-025`), `1` Blocked narrative (`Alfafon Wallboard`) | Halaman kategori layak penuh; belum perlu detail per motif |
| **Aksesoris Plafon** | `/produk/aksesoris-plafon/` | **ACTIVE (`HTTP 200`, indexed)** | `2` Series Page (`Kencana Baut`, `Kencana Wire Mesh`), `3` Category Only (`List AL/Fitting/Ornamen`, `Sakura Ornamen`, `Sakura SPL`/`Lamiwood Lis`) | Halaman kategori layak penuh |
| **Wall Panel** | `/produk/wall-panel/` | **ACTIVE (`HTTP 200`, indexed)** | `1` Series Page (`JANUR Sekat Ganda 4/9 Nat`), `2` Category Only (`Wallboard 40cm`, `Seri 1-306xx`), `1` Blocked (`Alfafon Wallboard`) | Halaman kategori layak penuh; konflik `0,9 mm` harus dijawab sebelum naik kelas |
| **Wall Moulding** | `/produk/wall-moulding/` | **ACTIVE (`HTTP 200`, indexed)** | `1` Series Page (`JANUR Lis Pigura & Moulding` konsolidasi) | Halaman kategori sudah mencakup `Siku 3/L`, `3–12 cm`, `J-YTY/YTB`, & sampel `055-W` |
| **WPC** | `/produk/wpc/` | **ACTIVE (`HTTP 200`, indexed)** | `1` Series Page (`JANUR J-Series WP160` menunggu `21 vs 22 mm`), `2` Category Only (`J GS15/PDD08`, `WPC PS & 117`) | Halaman kategori layak; sub-halaman seri WPC ditahan sampai tebal dikonfirmasi |
| **Gypsum** | `/produk/gypsum/` | **BLOCKED BY DATA (`HTTP 404`, not built)** | `BLOCKED BY DATA` (`0` foto papan, `0` SKU, `BF-026`) | **Dilarang diaktifkan** sebelum bukti foto produk & spesifikasi tersedia |
| **Baja Ringan** | `/produk/baja-ringan/` | **ACTIVE (`HTTP 200`, indexed)** | `1` Ready for Detail (`Kencana Kanal C & Reng`), `3` Category Only (`Bukit Truss C75`, `Kencana PEB/Roll On Site`, `Motto Hollow`) | Halaman kategori layak penuh; siap menjadi kandidat Phase 4F Batch 1 |
| **Galvalum** | `/produk/galvalum/` | **ACTIVE (`HTTP 200`, indexed)** | `2` Ready for Detail (`Kencana Ecoclip/Ecosnap`, `Genteng Metal`), `1` Series Page (`Genteng Rocky & Nok`) | Kategori terkuat secara teknis untuk uji coba Phase 4F |

---

## 2. Kesimpulan Pemisahan Konseptual

Arsitektur halaman saat ini sudah membuktikan bahwa kategori dapat hidup (`HTTP 200`) di `/produk/{slug}/` walaupun sebagian entitasnya masih berstatus `CATEGORY PAGE ONLY`. Yang belum tersedia pada lapisan tipe kode (`src/types/catalog.ts`) adalah flag tingkat entitas untuk mencegah entitas `CATEGORY PAGE ONLY` secara tidak sengaja ikut terbawa ke generator `getStaticPaths()` pada Phase 4F.
