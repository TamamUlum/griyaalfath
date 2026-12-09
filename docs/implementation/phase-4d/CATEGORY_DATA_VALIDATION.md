# CATEGORY DATA VALIDATION REPORT — PHASE 4D

Audit atribut, gambar, merek, dan provenance seluruh 7 kategori ekspansi sebelum pembuatan rute statis.

---

## 1. Tabel Validasi Kategori

| Slug Kategori | Jumlah Entitas Katalog | Gambar Tervalidasi (Clean) | Gambar Dikecualikan | Atribut `verified` | Atribut `partial` / `unavailable` | Keputusan |
| --- | --- | --- | --- | --- | --- | --- |
| `aksesoris-plafon` | `4` (`List/Ornamen AL/30/60/70x90`, `Sakura Ornamen`, `Kencana Baut SDS & Waferhead`, `Kencana Wire Mesh`) | `011, 020, 032, 033, 039` | `035` (halaman kontak Kencana), `018` dipakai di kategori `plafon-pvc` sebagai referensi utama | Kode `AL01–14`, ukuran ornamen `30/60/70x90 cm`, baut `8x13..12x50`, waferhead `10x16..10x30`, `SNI 07 0663 1995` dia `4–12 mm` | Harga ecer/dus, stok real-time, pabrikan seri `AL` (`unidentified`) | **READY** |
| `wall-panel` | `3` (`Wallboard 40cm`, `JANUR 4 & 9 Nat Sekat Ganda`, `Wallboard & Laminate Seri 1-30601`) | `041, 045, 030, 027, 022, 017` | — | `40cm x 2.95m x 0.9mm` (`DFX-879-8`, `X-527-A-201`); `30 cm x 9/10 mm` (`WP4-001..003`, `WP9-001..003`); seri `1-30601..30633` | Pabrikan Wallboard `DFX`/`X-527` (`Pending Brand Confirmation`), panjang sekat ganda 30cm | **READY** |
| `wall-moulding` | `3` (`JANUR Siku 3 & Siku L`, `JANUR Pigura 3/4/5.5cm + Sampel 055-W`, `JANUR 6/8/12cm & Moulding J-YTY/J-YTB`) | `013, 006, 003, 016, portfolio/100` | `026` (memuat email & no HP eksternal tak terverifikasi) | Lebar `3, 4, 5.5, 6, 8, 12 cm`, panjang `4 m` (seri standar) & `3 m` (`J-YTY/J-YTB`) | Material polymer/PS stok harian, harga per batang | **READY** |
| `wpc` | `3` (`JANUR J-Series WP160 01-30`, `JANUR GS15 & Plint PDD08`, `JANUR WPC PS Series`) | `012, 015, 029, 042, 016, portfolio/117` | `034` (kontak tambahan belum disetujui), `008` (idem) | `16 cm x 2.2 cm x 3 m` (`J WP160-01..30`); `15 cm x 3 m` (`J GS15`); `8 cm x 3 m` (`PDD08`); `12/16 cm x 3 m` (`WPC PS`) | Ketahanan UV/garansi warna, harga per batang | **READY** |
| `gypsum` | `0` record papan gypsum | `0` foto produk papan (`021` & `036` hanya brosur lifestyle rumah & peta distribusi) | `021, 036` tidak mencukupi untuk listing produk | Hanya keberadaan merek `Jayaboard` pada cover brosur | **Tidak ada foto produk nyata, SKU, atau spesifikasi tebal/ukuran terkonfirmasi** (`BF-026` masih `Needs Confirmation`) | **BLOCKED BY DATA** |
| `baja-ringan` | `4` (`Bukit Truss C75 x 0.75`, `Kencana Kanal C & Reng`, `Kencana PEB & Roll On Site`, `Motto Hollow Kisi-Kisi`) | `portfolio/092, 037, 023, 028, 031, 043` | — | `C75 x 0.75`; `C80/C75` & `TH 25/30/45` (`G.550`, `SNI BJLAS 4096`, `AZ/AS 100`); PEB `450/550 Mpa`, `Z220/Z275` | Dimensi tebal `Hollow Kisi-Kisi Motto`, stok batch gudang, harga | **READY** |
| `galvalum` | `3` (`Kencana Atap Ecoclip & Ecosnap`, `Kencana Genteng Metal Klasik/Tora/Cakra`, `Kencana Genteng Rocky`) | `044, 040, 038` | — | `Ecoclip` `0.45mm TCT` `G.550` lebar `690/1000mm`; `Ecosnap` `445mm`; `Genteng Metal` `770x800mm`, `±1,5kg`, reng `385mm`; `Genteng Rocky` `800mm` | Harga per lembar/m2, ongkir lokasi | **READY** |
