import { PRODUCT_CATEGORIES, SITE_CONFIG } from './siteConfig';

export interface HomepageImageAsset {
  src: string;
  srcset: string;
  sizes: string;
  alt: string;
  width: number;
  height: number;
}

export interface ValuePillarItem {
  code: string;
  title: string;
  description: string;
}

export interface CategoryShowcaseMeta {
  slug: string;
  name: string;
  groupLabel: string;
  shortDesc: string;
  navHref: string;
  isLiveRoute: boolean;
  whatsappHref: string;
  priority: 'flagship' | 'core' | 'supporting';
  visual?: HomepageImageAsset;
}

export interface MaterialHighlightItem {
  id: string;
  categoryLabel: string;
  title: string;
  specNote: string;
  priceStatus: string;
  image: HomepageImageAsset;
  whatsappHref: string;
}

export interface InstallationScopeItem {
  title: string;
  summary: string;
}

export interface GalleryPhotoItem {
  id: string;
  title: string;
  categoryTag: string;
  caption: string;
  desktopSpan: 3 | 6;
  tabletSpan: 3 | 6;
  image: HomepageImageAsset;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

function makeWhatsappLink(topic: string): string {
  const message = `Halo Griya Alfath, saya ingin berkonsultasi mengenai ${topic}.`;
  return `https://wa.me/${SITE_CONFIG.whatsappE164}?text=${encodeURIComponent(message)}`;
}

export const HOMEPAGE_META = {
  title: 'Griya Alfath — Supplier Plafon PVC & Material Solo Raya',
  description:
    'Supplier dan distributor plafon PVC, wall panel WPC, wall moulding, gypsum, dan baja ringan di Solo Raya. Melayani pembelian material hingga proyek.',
  canonicalPath: '/',
  ogImage: 'https://griyaalfath.com/assets/images/hero/plafon-pvc-interior-pemasangan-056-1280w.webp',
} as const;

export const HERO_DATA = {
  eyebrow: 'Supplier & Distributor Material Plafon dan Interior',
  hqBadge: SITE_CONFIG.hqLabel,
  headline: 'Supplier Plafon PVC & Material Interior Solo Raya',
  supportingCopy:
    'Griya Alfath adalah supplier dan distributor plafon PVC, wall panel WPC, wall moulding, gypsum, dan rangka baja ringan di Solo Raya untuk pemilik rumah maupun kontraktor agar pengadaan material lebih cepat dan siap pasang.',
  primaryCta: {
    label: 'Lihat Katalog',
    href: '#kategori-material',
  },
  secondaryCta: {
    label: 'Konsultasi Sekarang',
    href: makeWhatsappLink('kebutuhan material plafon dan interior'),
  },
  quickSpecs: [
    { label: 'Model Penjualan', value: 'Eceran (B2C) & Proyek (B2B)' },
    { label: 'Pusat Operasional', value: 'HQ Delanggu, Solo Raya' },
    { label: 'Layanan Pelengkap', value: 'Opsi Jasa Pemasangan' },
  ],
  heroImage: {
    src: '/assets/images/hero/plafon-pvc-interior-pemasangan-056-1280w.webp',
    srcset:
      '/assets/images/hero/plafon-pvc-interior-pemasangan-056-640w.webp 640w, /assets/images/hero/plafon-pvc-interior-pemasangan-056-960w.webp 960w, /assets/images/hero/plafon-pvc-interior-pemasangan-056-1280w.webp 1280w, /assets/images/hero/plafon-pvc-interior-pemasangan-056-1920w.webp 1920w',
    sizes: '(max-width: 1023px) 100vw, 42vw',
    alt: 'Contoh ruang interior hunian modern dengan plafon rata dan pencahayaan indirect LED',
    width: 1280,
    height: 720,
  } satisfies HomepageImageAsset,
  asideHighlight: {
    eyebrow: 'Akses Konsultasi Langsung',
    title: 'Butuh Daftar Motif atau Hitung Kebutuhan Material?',
    copy: 'Diskusikan kebutuhan panel PVC, wall decor, maupun rangka dengan tim kami via WhatsApp.',
  },
} as const;

export const VALUE_PILLARS: ValuePillarItem[] = [
  {
    code: '01 / SUPPLY MATERIAL',
    title: 'Pengadaan Rumah Tinggal & Proyek',
    description:
      'Melayani pembelian material per lembar atau kebutuhan volume untuk pemilik rumah, tukang, maupun kontraktor interior.',
  },
  {
    code: '02 / KELENGKAPAN KATALOG',
    title: '8 Kategori Plafon, Dinding & Rangka',
    description:
      'Seluruh komponen mulai dari papan plafon PVC, lis aksesoris, panel WPC, gypsum, hingga rangka baja ringan dan galvalum.',
  },
  {
    code: '03 / DUKUNGAN TERINTEGRASI',
    title: 'Tersedia Opsi Jasa Pemasangan',
    description:
      'Selain penjualan material lepas, tersedia dukungan pengerjaan pemasangan apabila pelanggan membutuhkan solusi terpasang.',
  },
];

const GROUP_LABEL_MAP: Record<(typeof PRODUCT_CATEGORIES)[number]['group'], string> = {
  'material-plafon': 'Material Plafon & Komponen',
  'wall-decor': 'Dekorasi & Pelapis Dinding',
  'rangka-penunjang': 'Rangka Struktural & Atap',
};

const CATEGORY_VISUALS: Partial<Record<string, HomepageImageAsset>> = {
  'plafon-pvc': {
    src: '/assets/images/portfolio/plafon-pvc-solo-pemasangan-108-640w.webp',
    srcset:
      '/assets/images/portfolio/plafon-pvc-solo-pemasangan-108-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-pemasangan-108-960w.webp 960w',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 45vw, 240px',
    alt: 'Sampel panel plafon PVC seri AF 20131 bermotif serat kayu putih',
    width: 640,
    height: 853,
  },
};

export const CATEGORY_SHOWCASE: CategoryShowcaseMeta[] = PRODUCT_CATEGORIES.map((cat) => ({
  slug: cat.slug,
  name: cat.name,
  groupLabel: GROUP_LABEL_MAP[cat.group],
  shortDesc: cat.shortDesc,
  navHref: cat.navHref,
  isLiveRoute: cat.isLiveRoute,
  priority: cat.priority,
  whatsappHref: makeWhatsappLink(`ketersediaan dan pilihan kategori ${cat.name}`),
  visual: CATEGORY_VISUALS[cat.slug],
}));

export const SERIES_HIGHLIGHTS: MaterialHighlightItem[] = [
  {
    id: 'af-series-pvc',
    categoryLabel: 'Plafon PVC',
    title: 'Panel Plafon PVC Seri AF & IKP',
    specNote: 'Pilihan motif kayu doff, marmer kilap, putih polos, dan aksen garis modern.',
    priceStatus: 'Konfirmasi harga ecer / volume via WhatsApp',
    image: {
      src: '/assets/images/portfolio/plafon-pvc-solo-pemasangan-107-640w.webp',
      srcset:
        '/assets/images/portfolio/plafon-pvc-solo-pemasangan-107-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-pemasangan-107-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw',
      alt: 'Sampel fisik papan plafon PVC kode IKP 2015 bermotif floral silver dan stok karton di gudang',
      width: 640,
      height: 853,
    },
    whatsappHref: makeWhatsappLink('seri panel plafon PVC AF / IKP'),
  },
  {
    id: 'wpc-j-series',
    categoryLabel: 'WPC & Wall Panel',
    title: 'Wall Panel Kisi WPC Seri J',
    specNote: 'Panel fluted bernuansa serat kayu untuk backdrop TV, ruang tamu, maupun sekat aksen.',
    priceStatus: 'Konfirmasi harga per batang / proyek via WhatsApp',
    image: {
      src: '/assets/images/catalog/katalog-plafon-pvc-wall-panel-012-640w.webp',
      srcset:
        '/assets/images/catalog/katalog-plafon-pvc-wall-panel-012-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-wall-panel-012-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw',
      alt: 'Lembar katalog Wall Panel JANUR seri J WP160-01 hingga J WP160-16',
      width: 640,
      height: 1138,
    },
    whatsappHref: makeWhatsappLink('katalog Wall Panel WPC seri J'),
  },
  {
    id: 'janur-moulding',
    categoryLabel: 'Wall Moulding & Lis',
    title: 'Lis Pigura & Moulding Profil JANUR',
    specNote: 'Profil lis sudut, lis sambung, dan lis dinding putih maupun bernuansa motif klasik.',
    priceStatus: 'Konfirmasi ketersediaan profil via WhatsApp',
    image: {
      src: '/assets/images/portfolio/plafon-pvc-solo-lis-molding-100-640w.webp',
      srcset:
        '/assets/images/portfolio/plafon-pvc-solo-lis-molding-100-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-lis-molding-100-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw',
      alt: 'Papan sampel fisik lis profil dinding JANUR 055-W putih dan variasi warna kayu maupun emas',
      width: 640,
      height: 360,
    },
    whatsappHref: makeWhatsappLink('profil lis pigura dan wall moulding JANUR'),
  },
  {
    id: 'bukit-truss-rangka',
    categoryLabel: 'Baja Ringan & Galvalum',
    title: 'Rangka Baja Ringan & Hollow Galvalum',
    specNote: 'Profil kanal C75, reng, dan hollow galvalum pendukung konstruksi atap serta rangka plafon.',
    priceStatus: 'Konfirmasi spesifikasi tebal & harga via WhatsApp',
    image: {
      src: '/assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-640w.webp',
      srcset:
        '/assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw',
      alt: 'Tumpukan profil baja ringan Bukit Truss C75 x 0.75 di rak penyimpanan material',
      width: 640,
      height: 360,
    },
    whatsappHref: makeWhatsappLink('rangka baja ringan dan hollow galvalum'),
  },
];

export const INSTALLATION_SUPPORT_DATA = {
  eyebrow: 'Layanan Pendukung Terintegrasi',
  title: 'Pembelian Material Lepas atau Didukung Jasa Pemasangan',
  lead: 'Pelanggan dapat membeli material saja untuk dipasang oleh tukang sendiri, atau mengombinasikannya dengan layanan pemasangan dari tim kami sesuai lingkup kebutuhan ruangan.',
  image: {
    src: '/assets/images/portfolio/plafon-pvc-solo-pemasangan-120-960w.webp',
    srcset:
      '/assets/images/portfolio/plafon-pvc-solo-pemasangan-120-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-pemasangan-120-960w.webp 960w, /assets/images/portfolio/plafon-pvc-solo-pemasangan-120-1280w.webp 1280w',
    sizes: '(max-width: 1023px) 100vw, 42vw',
    alt: 'Hasil pemasangan plafon PVC motif kayu dan panel dinding WPC di ruang pelayanan Kantor Desa Lorog',
    width: 960,
    height: 1280,
  } satisfies HomepageImageAsset,
  imageCaption: 'Dokumentasi pemasangan plafon PVC drop ceiling & panel dinding WPC.',
  scopes: [
    {
      title: 'Pemasangan Plafon PVC & Gypsum',
      summary: 'Model flat minimalis maupun drop ceiling untuk ruang tamu, kamar tidur, kantor, dan aula.',
    },
    {
      title: 'Aplikasi Wall Panel WPC & Moulding',
      summary: 'Penataan kisi-kisi dinding WPC, panel PVC dinding, dan pemasangan lis profil.',
    },
    {
      title: 'Pemasangan Rangka Hollow & Baja Ringan',
      summary: 'Struktur penopang plafon dan atap yang presisi menyesuaikan kondisi bangunan.',
    },
  ] satisfies InstallationScopeItem[],
  ctaMaterialOnly: {
    label: 'Beli Material',
    href: makeWhatsappLink('pembelian material saja tanpa pemasangan'),
  },
  ctaWithInstall: {
    label: 'Paket Terpasang',
    href: makeWhatsappLink('informasi material dan jasa pemasangan'),
  },
} as const;

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 'gal-drop-ceiling',
    title: 'Drop Ceiling Marmer & Indirect Light',
    categoryTag: 'Hasil Pemasangan Plafon PVC',
    caption: 'Kombinasi panel marmer putih & gelap dengan rangka lis profil terpasang rapi.',
    desktopSpan: 6,
    tabletSpan: 6,
    image: {
      src: '/assets/images/portfolio/plafon-pvc-solo-plafon-pvc-112-960w.webp',
      srcset:
        '/assets/images/portfolio/plafon-pvc-solo-plafon-pvc-112-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-plafon-pvc-112-960w.webp 960w',
      sizes: '(max-width: 1023px) 100vw, 50vw',
      alt: 'Plafon PVC drop ceiling motif marmer putih dan cokelat tua dengan pencahayaan cove biru dan lampu gantung',
      width: 960,
      height: 1280,
    },
  },
  {
    id: 'gal-wpc-living',
    title: 'Aksen Dinding Panel & WPC Kayu',
    categoryTag: 'Interior Dinding',
    caption: 'Penerapan pelapis dinding bernuansa kayu vertikal dipadukan panel polos modern.',
    desktopSpan: 3,
    tabletSpan: 3,
    image: {
      src: '/assets/images/portfolio/plafon-pvc-solo-plafon-pvc-117-640w.webp',
      srcset:
        '/assets/images/portfolio/plafon-pvc-solo-plafon-pvc-117-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-plafon-pvc-117-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw',
      alt: 'Ruang keluarga dengan kombinasi wall panel putih vertikal dan kisi-kisi WPC kayu di sisi kiri dan kanan',
      width: 640,
      height: 853,
    },
  },
  {
    id: 'gal-operasional-hq',
    title: 'Pusat Operasional HQ Delanggu',
    categoryTag: 'Fasilitas Operasional',
    caption: 'Tampak area operasional Griya Alfath di HQ Delanggu.',
    desktopSpan: 3,
    tabletSpan: 3,
    image: {
      src: '/assets/images/company/griya-alfath-profil-pemasangan-048-640w.webp',
      srcset:
        '/assets/images/company/griya-alfath-profil-pemasangan-048-640w.webp 640w, /assets/images/company/griya-alfath-profil-pemasangan-048-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw',
      alt: 'Mural logo dan area bangunan operasional Griya Alfath',
      width: 640,
      height: 638,
    },
  },
  {
    id: 'gal-ornate-lis',
    title: 'Detail Profil Lis Ornamen Emas & Perak',
    categoryTag: 'Aksesoris Plafon & Moulding',
    caption: 'Pilihan variasi tekstur dan profil lis untuk kebutuhan dekorasi interior klasik maupun modern.',
    desktopSpan: 6,
    tabletSpan: 3,
    image: {
      src: '/assets/images/portfolio/plafon-pvc-solo-pemasangan-094-960w.webp',
      srcset:
        '/assets/images/portfolio/plafon-pvc-solo-pemasangan-094-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-pemasangan-094-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, 50vw',
      alt: 'Sampel closeup lis profil ornamen bernuansa hitam-emas dan hitam-perak pada papan display',
      width: 960,
      height: 540,
    },
  },
  {
    id: 'gal-af-catalog',
    title: 'Ragam Sampel Motif Papan Plafon PVC',
    categoryTag: 'Referensi Motif Katalog',
    caption: 'Contoh indeks kode motif seri AF 20001 hingga AF 20080 untuk memudahkan pemilihan warna ruang.',
    desktopSpan: 6,
    tabletSpan: 3,
    image: {
      src: '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-005-640w.webp',
      srcset:
        '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-005-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-plafon-pvc-005-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, 50vw',
      alt: 'Lembar indeks motif plafon PVC kode AF 20001 hingga AF 20080',
      width: 640,
      height: 906,
    },
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: 'Apakah Griya Alfath melayani pembelian material saja tanpa jasa pemasangan?',
    answer:
      'Ya. Griya Alfath berfokus sebagai supplier dan distributor plafon PVC, aksesoris, wall panel, wall moulding, WPC, gypsum, baja ringan, dan galvalum. Jasa pemasangan tersedia sebagai layanan pelengkap sesuai kebutuhan.',
  },
  {
    question: 'Kategori material apa saja yang tersedia di Griya Alfath?',
    answer:
      'Katalog kami mencakup 8 kategori utama: Plafon PVC, Aksesoris Plafon, Wall Panel, Wall Moulding, WPC, Gypsum, Baja Ringan, dan Galvalum.',
  },
  {
    question: 'Berapa kisaran paket pemasangan plafon PVC terima jadi?',
    answer:
      'Tersedia Paket Flat Minimalis Biasa (Rp 185.000/m²), Paket Drop Ceiling 1 Trap (Rp 250.000/m²), dan Paket Luxury Drop Ceiling (Rp 350.000/m²). Simulasi awal dapat dihitung melalui halaman kalkulator.',
  },
  {
    question: 'Bagaimana cara menanyakan harga terbaru, motif, atau kebutuhan proyek B2B?',
    answer:
      'Konfirmasi harga eceran, pengadaan proyek, dan stok motif aktual dapat dilakukan langsung via WhatsApp Mas Otello (0821-5724-9454) atau Mbak Evita (0821-3451-6288).',
  },
  {
    question: 'Di mana lokasi pusat dan cabang Griya Alfath?',
    answer:
      'Pusat operasional berada di Jl. Mondokaki No. 330, Karang, Delanggu, Klaten, didukung cabang Kartasura (Sukoharjo) dan Bulusulur (Wonogiri) untuk melayani seluruh wilayah Solo Raya.',
  },
];

export const FINAL_CTA_DATA = {
  eyebrow: 'Konsultasi & Permintaan Penawaran',
  title: 'Diskusikan Kebutuhan Material Plafon & Interior Anda Sekarang',
  description:
    'Kirimkan gambaran kebutuhan ukuran ruang, kode motif pilihan, atau kebutuhan volume proyek melalui WhatsApp resmi Griya Alfath (HQ Delanggu).',
  primaryCtaLabel: 'Hubungi Kami',
  primaryCtaHref: makeWhatsappLink('permintaan informasi produk atau penawaran material'),
} as const;
