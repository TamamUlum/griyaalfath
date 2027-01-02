export interface GriyaProductItem {
  slug: string;
  name: string;
  brand: string;
  category: string;
  categorySlug: string;
  image: string;
  summary: string;
  specs: string[];
  waText: string;
  catalogPdfUrl?: string;
  catalogPdfLabel?: string;
  gallery?: string[];
}

export interface CatalogPdfItem {
  title: string;
  brand: string;
  description: string;
  url: string;
}

export const CATALOG_PDF_DOWNLOADS: CatalogPdfItem[] = [
  {
    title: 'Katalog Plafon UPVC Lamiwood',
    brand: 'LAMIWOOD',
    description: 'Pilihan motif kayu, polos, dan laminate panel UPVC Lamiwood.',
    url: 'https://www.plafonpvcsolo.com/catalog/katalog-lamiwood.pdf',
  },
  {
    title: 'Katalog Plafon PVC Sakura',
    brand: 'SAKURA',
    description: 'Daftar kode motif SP Series, lis sambung, dan ornamen lampu.',
    url: 'https://www.plafonpvcsolo.com/catalog/sakura-pvc-plafon-catalog.pdf',
  },
  {
    title: 'Brosur Plafon PVC Alfafon',
    brand: 'ALFAFON',
    description: 'Varian ketebalan 7 mm & 8 mm beserta pilihan lebar panel.',
    url: 'https://www.plafonpvcsolo.com/catalog/brosur-alfafon.pdf',
  },
  {
    title: 'Katalog JANUR Wall Panel',
    brand: 'JANUR',
    description: 'Koleksi panel dinding WPC J-Series dan seri dekoratif interior.',
    url: 'https://www.plafonpvcsolo.com/catalog/katalog-janur-wall-panel.pdf',
  },
  {
    title: 'Katalog JANUR Lis & Moulding',
    brand: 'JANUR',
    description: 'Profil lis pigura dan lis siku dinding ukuran 3–12 cm.',
    url: 'https://www.plafonpvcsolo.com/catalog/katalog-janur-lis-pigura.pdf',
  },
  {
    title: 'Katalog Motto PVC Board',
    brand: 'MOTTO',
    description: 'Spesifikasi papan PVC Board ukuran 122 x 290 cm tebal 5 mm.',
    url: 'https://www.plafonpvcsolo.com/catalog/motto-pvc-board-catalog-ukuran-122-cm-x-290-cm-x-5-mm.pdf',
  },
  {
    title: 'Katalog Motto Wallboard',
    brand: 'MOTTO',
    description: 'Referensi motif wallboard ukuran 40 x 295 cm tebal 9 mm.',
    url: 'https://www.plafonpvcsolo.com/catalog/motto-wallboard-catalog-ukuran-40-cm-x-295-cm-x-0-9-cm.pdf',
  },
  {
    title: 'Katalog Baja Ringan Kencana',
    brand: 'KENCANA',
    description: 'Profil kanal C, reng, atap galvalum, dan genteng metal.',
    url: 'https://www.plafonpvcsolo.com/catalog/katalog-produk-kencana.pdf',
  },
  {
    title: 'E-Catalog Jayaboard Gypsum',
    brand: 'JAYABOARD',
    description: 'Informasi teknis papan gypsum untuk plafon dan partisi.',
    url: 'https://www.plafonpvcsolo.com/catalog/e-catalog-jayaboard-gypsum.pdf',
  },
];

export const griyaProducts: GriyaProductItem[] = [
  {
    slug: 'plafon-pvc-tellofon',
    name: 'Plafon PVC Tellofon',
    brand: 'TELLOFON',
    category: 'Plafon PVC',
    categorySlug: 'plafon-pvc',
    image: '/assets/images/catalog/plafon-pvc-tellofon/plafon-pvc-tellofon-main-01.webp',
    gallery: [
      '/assets/images/catalog/plafon-pvc-tellofon/plafon-pvc-tellofon-main-01.webp',
      '/assets/images/catalog/plafon-pvc-tellofon/plafon-pvc-tellofon-detail-01.webp',
      '/assets/images/catalog/plafon-pvc-tellofon/plafon-pvc-tellofon-motif-01.webp',
      '/assets/images/catalog/plafon-pvc-tellofon/plafon-pvc-tellofon-motif-02.webp',
      '/assets/images/catalog/plafon-pvc-tellofon/plafon-pvc-tellofon-motif-03.webp',
      '/assets/images/catalog/plafon-pvc-tellofon/plafon-pvc-tellofon-motif-04.webp',
      '/assets/images/catalog/plafon-pvc-tellofon/plafon-pvc-tellofon-motif-05.webp',
    ],
    summary: 'Panel plafon PVC unggulan Griya Alfath yang memadukan kerapian sambungan interlock, motif modern, dan harga kompetitif untuk hunian maupun proyek.',
    specs: ['Tahan lembap & bebas rayap', 'Laminasi motif kayu, marmer & polos', 'Cocok untuk rumah tinggal & komersial'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan katalog motif dan harga Plafon PVC Tellofon.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/brosur-alfafon.pdf',
  },
  {
    slug: 'plafon-pvc-lamiwood',
    name: 'Plafon UPVC Lamiwood Premium',
    brand: 'LAMIWOOD',
    category: 'Plafon PVC',
    categorySlug: 'plafon-pvc',
    image: '/assets/images/catalog/katalog-plafon-pvc-baja-ringan-037-1280w.webp',
    summary: 'Panel UPVC berstruktur rapat dengan lapisan laminasi bertekstur hangat, dirancang untuk ruangan yang mengutamakan kekakuan dan tampilan natural.',
    specs: ['Struktur rongga padat', 'Finishing serat kayu & polos elegan', 'Mudah dibersihkan tanpa cat ulang'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan ketersediaan dan harga Plafon UPVC Lamiwood.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/katalog-lamiwood.pdf',
    catalogPdfLabel: 'Download Katalog',
  },
  {
    slug: 'plafon-pvc-premium',
    name: 'Plafon PVC Alfafon Marmer & Wood Series',
    brand: 'ALFAFON',
    category: 'Plafon PVC',
    categorySlug: 'plafon-pvc',
    image: '/assets/images/portfolio/plafon-pvc-solo-pemasangan-107-640w.webp',
    summary: 'Seri plafon PVC Alfafon dengan pilihan corak marmer mengilap hingga serat kayu doff untuk ruang tamu, kamar tidur, dan area usaha.',
    specs: ['Varian marmer & wood grain', 'Sambungan presisi antar panel', 'Tersedia pembelian eceran & proyek'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan seri dan motif Plafon PVC Alfafon.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/brosur-alfafon.pdf',
  },
  {
    slug: 'plafon-pvc-sakura',
    name: 'Plafon PVC Sakura Modern Minimalis',
    brand: 'SAKURA',
    category: 'Plafon PVC',
    categorySlug: 'plafon-pvc',
    image: '/assets/images/portfolio/plafon-pvc-solo-pemasangan-108-640w.webp',
    summary: 'Pilihan plafon PVC bercorak bersih dan modern yang serasi dengan konsep hunian minimalis masa kini di Solo Raya.',
    specs: ['Tampilan minimalis modern', 'Ringan & mempercepat pemasangan', 'Tahan terhadap kelembapan ruang'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan katalog Plafon PVC Sakura.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/sakura-pvc-plafon-catalog.pdf',
  },
  {
    slug: 'plafon-pvc-golden',
    name: 'Plafon PVC Golden Solo',
    brand: 'GOLDEN',
    category: 'Plafon PVC',
    categorySlug: 'plafon-pvc',
    image: '/assets/images/homepage/griya-alfath-paket-pemasangan-plafon.webp',
    summary: 'Varian plafon PVC merek Golden untuk kebutuhan renovasi rumah maupun pemasangan baru dengan pilihan motif populer.',
    specs: ['Motif populer siap pakai', 'Perawatan praktis cukup dilap', 'Tersedia stok gudang Delanggu'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan harga Plafon PVC Golden.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/katalog-lamiwood.pdf',
  },
  {
    slug: 'plafon-pvc-indoking',
    name: 'Plafon PVC Indoking Premium',
    brand: 'INDOKING',
    category: 'Plafon PVC',
    categorySlug: 'plafon-pvc',
    image: '/assets/images/hero/plafon-pvc-interior-pemasangan-056-1280w.webp',
    summary: 'Panel plafon PVC Indoking dengan karakter permukaan halus dan warna konsisten untuk hunian, ruko, serta fasilitas umum.',
    specs: ['Permukaan halus & rapi', 'Stabil untuk bentang ruang lebar', 'Mendukung model flat & drop ceiling'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan detail produk Plafon PVC Indoking.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/katalog-lamiwood.pdf',
  },
  {
    slug: 'plafon-pvc-batik',
    name: 'Plafon PVC Motif Batik Solo',
    brand: 'BATIK',
    category: 'Plafon PVC',
    categorySlug: 'plafon-pvc',
    image: '/assets/images/homepage/griya-alfath-aksesoris-wall-panel.webp',
    summary: 'Plafon PVC bercorak batik khas untuk menghadirkan sentuhan budaya Jawa pada pendopo, ruang tamu, maupun bangunan bernuansa tradisional.',
    specs: ['Corak batik bernuansa klasik', 'Anti rayap & tahan lembap', 'Cocok untuk ruang tamu & pendopo'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan motif Plafon PVC Batik.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/sakura-pvc-plafon-catalog.pdf',
  },
  {
    slug: 'plafon-gypsum-jayaboard',
    name: 'Papan Gypsum Jayaboard Sheetrock 9mm SNI',
    brand: 'JAYA BOARD',
    category: 'Gypsum',
    categorySlug: 'gypsum',
    image: '/assets/images/homepage/griya-alfath-gypsum-tentang-kami.webp',
    summary: 'Papan gypsum berstandar SNI untuk plafon datar tanpa nat dan partisi interior ruangan yang siap difinishing cat mulus.',
    specs: ['Ketebalan standar 9 mm SNI', 'Permukaan rata tanpa sambungan terlihat', 'Ideal untuk plafon flat & drop ceiling cat'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan stok dan harga Papan Gypsum Jayaboard.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/e-catalog-jayaboard-gypsum.pdf',
  },
  {
    slug: 'baja-ringan-kencana',
    name: 'Baja Ringan Kencana Truss Profil C75 SNI',
    brand: 'KENCANA',
    category: 'Baja Ringan',
    categorySlug: 'baja-ringan',
    image: '/assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-640w.webp',
    summary: 'Profil kanal C75 baja ringan merek Kencana berstandar SNI untuk struktur kuda-kuda atap dan kanopi rumah yang kokoh.',
    specs: ['Material baja lapis tahan karat', 'Presisi profil C75 SNI', 'Tahan rayap untuk jangka panjang'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan harga Baja Ringan Kencana C75.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/katalog-produk-kencana.pdf',
  },
  {
    slug: 'hollow-baja-ringan',
    name: 'Hollow Galvalum Kencana 2x4 & 4x4 SNI',
    brand: 'KENCANA',
    category: 'Aksesoris & Rangka',
    categorySlug: 'aksesoris-plafon',
    image: '/assets/images/homepage/griya-alfath-baja-ringan-hunian.webp',
    summary: 'Rangka hollow galvalum ukuran 2x4 dan 4x4 sebagai tulang punggung pemasangan plafon PVC maupun plafon gypsum.',
    specs: ['Ukuran standar 2x4 & 4x4', 'Lurus, ringan, dan bebas rayap', 'Menjaga bidang plafon tetap rata'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan harga Hollow Galvalum 2x4 dan 4x4.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/katalog-produk-kencana.pdf',
  },
  {
    slug: 'galvalum-pasir',
    name: 'Atap Spandek & Galvalum Pasir Kencana',
    brand: 'KENCANA',
    category: 'Galvalum',
    categorySlug: 'galvalum',
    image: '/assets/images/homepage/griya-alfath-atap-galvalum-modern.webp',
    summary: 'Penutup atap spandek dan galvalum berpasir untuk meredam suara hujan serta melindungi area kanopi, garasi, dan gudang.',
    specs: ['Lapisan pasir peredam bising hujan', 'Tahan korosi cuaca tropis', 'Cocok untuk kanopi & bangunan komersial'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan harga Atap Spandek & Galvalum Pasir.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/katalog-produk-kencana.pdf',
  },
  {
    slug: 'hollow-kisi-kisi-honor',
    name: 'Hollow Kisi-kisi Plafon PT. Honor Decoration',
    brand: 'HONOR DECORATION',
    category: 'Aksesoris Plafon',
    categorySlug: 'aksesoris-plafon',
    image: '/assets/images/homepage/griya-alfath-wpc-panel-kayu.webp',
    summary: 'Material hollow kisi-kisi dekoratif untuk aksen plafon modern, sekat ruangan semi-terbuka, dan detail arsitektur interior.',
    specs: ['Tampilan kisi garis presisi', 'Ringan & mudah dikombinasikan', 'Cocok untuk kafe, kantor, & hunian'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan detail Hollow Kisi-kisi Honor Decoration.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/katalog-janur-wall-panel.pdf',
  },
  {
    slug: 'wall-panel-pvc-board',
    name: 'Motto Wallboard Fluted Panel (40x295 cm)',
    brand: 'MOTTO',
    category: 'Wall Panel',
    categorySlug: 'wall-panel',
    image: '/assets/images/homepage/griya-alfath-aksesoris-wall-panel.webp',
    summary: 'Panel dinding PVC fluted berukuran lebar 40x295 cm untuk menutup bidang dinding lebih cepat dengan tampilan garis modern.',
    specs: ['Dimensi lebar 40 x 295 cm', 'Pemasangan cepat & rapi', 'Tahan lembap dan bebas rayap'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan stok Motto Wallboard Fluted Panel.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/motto-wallboard-catalog-ukuran-40-cm-x-295-cm-x-0-9-cm.pdf',
  },
  {
    slug: 'motto-pvc-board',
    name: 'Motto PVC Board Sheet Marmer (122x290 cm)',
    brand: 'MOTTO',
    category: 'Wall Panel',
    categorySlug: 'wall-panel',
    image: '/assets/images/homepage/griya-alfath-wall-moulding-interior.webp',
    summary: 'Lembaran PVC board motif marmer ukuran besar 122x290 cm sebagai pelapis dinding mewah pengganti batu alam berat.',
    specs: ['Ukuran lembar 122 x 290 cm', 'Motif marmer mengilap', 'Ideal untuk backdrop TV & lobi'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan harga Motto PVC Board Marmer.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/motto-pvc-board-catalog-ukuran-122-cm-x-290-cm-x-5-mm.pdf',
  },
  {
    slug: 'motto-wall-panel',
    name: 'Motto Wall Panel Interior Fluted (Seri WL)',
    brand: 'MOTTO',
    category: 'Wall Panel',
    categorySlug: 'wall-panel',
    image: '/assets/images/homepage/griya-alfath-wpc-panel-kayu.webp',
    summary: 'Panel dinding fluted seri WL untuk memberikan tekstur kedalaman pada dinding kamar tidur, ruang tamu, dan area komersial.',
    specs: ['Profil fluted seri WL', 'Pilihan warna kayu & netral', 'Mudah dipadukan dengan LED strip'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan katalog Motto Wall Panel Seri WL.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/motto-wallboard-catalog-ukuran-40-cm-x-295-cm-x-0-9-cm.pdf',
  },
  {
    slug: 'janur-lis-pigura',
    name: 'JANUR Lis Pigura PS Premium & Moulding',
    brand: 'JANUR',
    category: 'Wall Moulding',
    categorySlug: 'wall-moulding',
    image: '/assets/images/portfolio/plafon-pvc-solo-lis-molding-100-640w.webp',
    summary: 'Lis profil polystyrene (PS) merek JANUR untuk bingkai wall moulding klasik-modern yang ringan, presisi, dan anti rayap.',
    specs: ['Material PS padat & ringan', 'Tahan rayap dibanding kayu', 'Siap pasang untuk dinding interior'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan profil & ukuran JANUR Lis Pigura.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/katalog-janur-lis-pigura.pdf',
  },
  {
    slug: 'janur-wall-panel',
    name: 'JANUR Wall Panel WPC Seri J & WP',
    brand: 'JANUR',
    category: 'WPC',
    categorySlug: 'wpc',
    image: '/assets/images/catalog/katalog-plafon-pvc-wall-panel-012-640w.webp',
    summary: 'Panel dinding Wood Plastic Composite (WPC) merek JANUR seri J dan WP dengan tekstur kisi kayu modern untuk interior berkelas.',
    specs: ['Seri J & WP bertekstur kayu', 'Sistem sambungan rapi', 'Tahan lembap dan tidak lapuk'],
    waText: 'Halo Griya Alfath, saya ingin menanyakan katalog JANUR Wall Panel WPC.',
    catalogPdfUrl: 'https://www.plafonpvcsolo.com/catalog/katalog-janur-wall-panel.pdf',
  },
];

export function getRelatedProductForArticle(category: string, slug: string): GriyaProductItem {
  const s = `${category} ${slug}`.toLowerCase();
  if (s.includes('gypsum')) {
    return griyaProducts.find((p) => p.slug === 'plafon-gypsum-jayaboard')!;
  }
  if (s.includes('baja-ringan') || s.includes('baja ringan') || s.includes('kanopi') || s.includes('atap')) {
    return griyaProducts.find((p) => p.slug === 'baja-ringan-kencana')!;
  }
  if (s.includes('galvalum')) {
    return griyaProducts.find((p) => p.slug === 'galvalum-pasir')!;
  }
  if (s.includes('moulding') || s.includes('lis')) {
    return griyaProducts.find((p) => p.slug === 'janur-lis-pigura')!;
  }
  if (s.includes('wpc') || s.includes('wall-panel') || s.includes('wall panel')) {
    return griyaProducts.find((p) => p.slug === 'janur-wall-panel')!;
  }
  if (s.includes('lamiwood')) {
    return griyaProducts.find((p) => p.slug === 'plafon-pvc-lamiwood')!;
  }
  if (s.includes('tellofon')) {
    return griyaProducts.find((p) => p.slug === 'plafon-pvc-tellofon')!;
  }
  return griyaProducts[0];
}
