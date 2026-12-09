import type {
  CatalogCategoryRecord,
  CatalogSeriesRecord,
  RelatedCategoryNote,
} from '../types/catalog';
import {
  CANONICAL_CATEGORIES,
  type CanonicalCategorySlug,
} from './categories';
import type { FaqEntry } from './homepageData';
import { SITE_CONFIG } from './siteConfig';

const CATEGORY_WA_TOPICS: Record<CanonicalCategorySlug, string> = {
  'plafon-pvc': 'produk kategori Plafon PVC',
  'aksesoris-plafon': 'produk kategori Aksesoris Plafon',
  'wall-panel': 'produk kategori Wall Panel',
  'wall-moulding': 'produk kategori Wall Moulding',
  wpc: 'produk kategori WPC Wall Panel',
  gypsum: 'produk kategori papan Gypsum',
  'baja-ringan': 'produk kategori rangka Baja Ringan',
  galvalum: 'produk kategori atap dan profil Galvalum',
};

function makeProductWaLink(subject: string): string {
  const message = `Halo Griya Alfath, saya ingin berkonsultasi mengenai ${subject}.`;
  return `https://wa.me/${SITE_CONFIG.whatsappE164}?text=${encodeURIComponent(message)}`;
}

export const CATALOG_HUB_META = {
  title: 'Katalog Material Plafon PVC, Wall Panel, WPC & Rangka | Griya Alfath',
  description:
    'Jelajahi 8 kategori material plafon dan interior Griya Alfath: Plafon PVC, Aksesoris Plafon, Wall Panel, Wall Moulding, WPC, Gypsum, Baja Ringan, dan Galvalum.',
  canonicalPath: '/produk/',
  ogImage:
    'https://griyaalfath.com/assets/images/portfolio/plafon-pvc-solo-pemasangan-108-640w.webp',
} as const;

export const PLAFON_PVC_META = {
  title: 'Katalog Plafon PVC (Alfafon, Sakura, Lamiwood & Seri AF) | Griya Alfath',
  description:
    'Daftar seri dan sampel katalog Plafon PVC Griya Alfath berdasarkan data terverifikasi: Alfafon Mini/Plafon/Plus, Sakura SP Series, Lamiwood Laminate, serta seri kode motif AF/IF.',
  canonicalPath: '/produk/plafon-pvc/',
  ogImage:
    'https://griyaalfath.com/assets/images/catalog/katalog-plafon-pvc-pemasangan-019-640w.webp',
} as const;

export const CATALOG_CATEGORIES: CatalogCategoryRecord[] = CANONICAL_CATEGORIES.map((category) => ({
  id: category.id,
  name: category.name,
  slug: category.slug,
  href: category.href,
  isLiveRoute: category.isLiveRoute,
  routeStatus: category.routeStatus,
  indexability: category.indexability,
  groupLabel: category.groupLabel,
  priority: category.priority,
  shortDescription: category.shortDescription,
  verifiedBrandsNote: category.verifiedBrandsNote,
  assetCountInInventory: category.assetCountInInventory,
  image: category.image,
  whatsappHref: makeProductWaLink(CATEGORY_WA_TOPICS[category.slug]),
  sourceReferences: [...category.sourceReferences],
}));

export const VERIFIED_SERIES_OVERVIEW = [
  {
    seriesName: 'Alfafon (Mini, Plafon, Plus)',
    categoryName: 'Plafon PVC',
    verificationLabel: 'Merek & Spesifikasi Tebal/Lebar Terverifikasi',
    note: 'Memiliki brosur spesifikasi tercantum: ketebalan 7 mm (Mini) dan 8 mm (Plafon & Plus) dengan lebar 20 / 25 / 30 cm.',
  },
  {
    seriesName: 'Sakura (SP-8001..8035, SP-7701..7715 & Ornamen)',
    categoryName: 'Plafon PVC & Aksesoris',
    verificationLabel: 'Merek & Kode Motif Terverifikasi',
    note: 'Tersedia dalam tiga lembar brosur katalog (plafon, list PVC SPL01–08, dan ornamen lampu 60cm/70x90cm).',
  },
  {
    seriesName: 'Lamiwood (Motif Laminate Series)',
    categoryName: 'Plafon PVC',
    verificationLabel: 'Merek Terverifikasi (Spesifikasi Dimensi Menyusul)',
    note: 'Menampilkan rangkaian motif bernuansa serat kayu dan polos dengan akses langsung ke konsultasi ukuran.',
  },
  {
    seriesName: 'JANUR (WPC J-Series / WP-Series & Lis Moulding)',
    categoryName: 'WPC, Wall Panel & Wall Moulding',
    verificationLabel: 'Merek & Ukuran Profil Terverifikasi',
    note: 'Mencakup lis pigura/siku 3–12 cm panjang 4 meter serta panel dinding WPC J-Series.',
  },
  {
    seriesName: 'Kelompok Kode Seri AF / IF / S-025 / IKP',
    categoryName: 'Plafon PVC (Belum Dikonfirmasi Merek Pabrik)',
    verificationLabel: 'Kode Motif & Foto Fisik Terverifikasi',
    note: 'Kode motif tercatat pada lembar katalog dan foto fisik gudang; nama pabrikan resmi menanti konfirmasi pemilik.',
  },
] as const;

export const PLAFON_PVC_CATALOG_RECORDS: CatalogSeriesRecord[] = [
  {
    id: 'pvc-alfafon-line',
    name: 'Plafon PVC Alfafon (Seri Mini, Plafon & Plus)',
    slug: 'alfafon-mini-plafon-plus',
    categorySlug: 'plafon-pvc',
    entityKind: 'brand-series',
    brandLabel: 'Alfafon',
    brandVerification: 'verified',
    readiness: {
      tier: 'ready_for_series',
      seriesPageReadiness: 'ready',
      productDetailReadiness: 'not_ready',
      indexability: 'index',
    },
    summary:
      'Lini papan plafon PVC merek Alfafon yang dibagi atas varian ketebalan dan opsi lebar panel berdasarkan brosur spesifikasi internal.',
    description:
      'Brosur katalog Alfafon mencantumkan tiga tingkatan produk untuk kebutuhan penyesuaian anggaran maupun ketebalan papan.',
    images: [
      {
        assetId: 'katalog-plafon-pvc-pemasangan-019',
        src: '/assets/images/catalog/katalog-plafon-pvc-pemasangan-019-640w.webp',
        srcset:
          '/assets/images/catalog/katalog-plafon-pvc-pemasangan-019-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-pemasangan-019-960w.webp 960w',
        sizes: '(max-width: 767px) 100vw, 45vw',
        alt: 'Lembar brosur spesifikasi Alfafon Mini 7mm, Alfafon Plafon 8mm, dan Alfafon Plus 8mm',
        width: 640,
        height: 906,
        fit: 'contain',
      },
    ],
    attributes: [
      {
        label: 'Alfafon Mini',
        value: 'Tebal 7 mm, Lebar 20 cm',
        verification: 'verified',
        source: 'Brosur Alfafon 019',
      },
      {
        label: 'Alfafon Plafon',
        value: 'Tebal 8 mm, Lebar 20 / 25 / 30 cm (tersedia Laminate)',
        verification: 'verified',
        source: 'Brosur Alfafon 019',
      },
      {
        label: 'Alfafon Plus',
        value: 'Tebal 8 mm, Lebar 20 cm, permukaan Super Glossy',
        verification: 'verified',
        source: 'Brosur Alfafon 019',
      },
      {
        label: 'Opsi Panjang Lembar',
        value: 'Dikonfirmasi saat pemesanan (stok per batch)',
        verification: 'unavailable',
        source: 'PRODUCT_CATALOG_INVENTORY.xlsx',
      },
    ],
    priceDisplay: 'Tanya Harga Terkini (Ecer & Proyek)',
    stockNotice: 'Konfirmasi ketersediaan motif & stok via WhatsApp',
    whatsappHref: makeProductWaLink('Plafon PVC merek Alfafon (Mini / Plafon / Plus)'),
    sourceReferences: [
      'katalog-plafon-pvc-pemasangan-019',
      'katalog-plafon-pvc-interior-009',
    ],
  },
  {
    id: 'pvc-sakura-sp',
    name: 'Plafon PVC Sakura (Seri SP-8001–8035 & SP-7701–7715)',
    slug: 'sakura-sp-series',
    categorySlug: 'plafon-pvc',
    entityKind: 'brand-series',
    brandLabel: 'Sakura PVC Plafon',
    brandVerification: 'verified',
    readiness: {
      tier: 'ready_for_series',
      seriesPageReadiness: 'ready',
      productDetailReadiness: 'not_ready',
      indexability: 'index',
    },
    summary:
      'Katalog papan plafon PVC merek Sakura dengan deretan kode motif polos gloss/doff, urat marmer, kayu cokelat, nat emas/silver, dan motif dekoratif.',
    description:
      'Seri Sakura mencakup variasi SP-8001 hingga SP-8035 serta kelompok urat kayu nat metalik SP-7701 hingga SP-7715.',
    images: [
      {
        assetId: 'katalog-plafon-pvc-plafon-pvc-014',
        src: '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-014-640w.webp',
        srcset:
          '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-014-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-plafon-pvc-014-960w.webp 960w',
        sizes: '(max-width: 767px) 100vw, 45vw',
        alt: 'Lembar katalog Plafon PVC Sakura kode SP-8001 hingga SP-8030',
        width: 640,
        height: 905,
        fit: 'contain',
      },
      {
        assetId: 'katalog-plafon-pvc-plafon-pvc-018',
        src: '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-018-640w.webp',
        srcset:
          '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-018-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-plafon-pvc-018-960w.webp 960w',
        sizes: '(max-width: 767px) 100vw, 45vw',
        alt: 'Lembar katalog Plafon PVC Sakura kode SP-8031 hingga SP-7715 dan List PVC SPL',
        width: 640,
        height: 905,
        fit: 'contain',
      },
    ],
    attributes: [
      {
        label: 'Kode Seri Tercatat',
        value: 'SP-8001 s.d. SP-8035 & SP-7701 s.d. SP-7715',
        verification: 'verified',
        source: 'Brosur Sakura 014 & 018',
      },
      {
        label: 'Karakter Finishing Terlihat',
        value: 'Polos Gloss / Doff, Serat Kayu, Urat Marmer, Motif Klasik',
        verification: 'verified',
        source: 'Brosur Sakura 014 & 018',
      },
      {
        label: 'Kompatibilitas Lis',
        value: 'Seri List PVC SPL01–SPL08 tercantum di brosur pendamping',
        verification: 'verified',
        source: 'Brosur Sakura 018',
      },
    ],
    priceDisplay: 'Tanya Harga Terkini (Ecer & Proyek)',
    stockNotice: 'Konfirmasi ketersediaan kode SP tertentu via WhatsApp',
    whatsappHref: makeProductWaLink('Plafon PVC Sakura (kode seri SP-8001 / SP-7701)'),
    sourceReferences: [
      'katalog-plafon-pvc-plafon-pvc-014',
      'katalog-plafon-pvc-plafon-pvc-018',
      'katalog-plafon-pvc-katalog-025',
    ],
  },
  {
    id: 'pvc-lamiwood-laminate',
    name: 'Plafon PVC Lamiwood (Motif Laminate Series)',
    slug: 'lamiwood-laminate-series',
    categorySlug: 'plafon-pvc',
    entityKind: 'brand-series',
    brandLabel: 'Lamiwood',
    brandVerification: 'verified',
    readiness: {
      tier: 'category_page_only',
      seriesPageReadiness: 'not_ready',
      productDetailReadiness: 'not_ready',
      indexability: 'noindex',
    },
    summary:
      'Katalog papan plafon PVC bermerek Lamiwood pada lembar motif laminate bernuansa serat kayu hangat maupun panel netral terang.',
    description:
      'Berdasarkan lembar halaman 1 brosur Lamiwood, seri ini menghadirkan variasi corak kayu laminate serta panel motif terang.',
    images: [
      {
        assetId: 'katalog-plafon-pvc-plafon-pvc-010',
        src: '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-010-640w.webp',
        srcset:
          '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-010-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-plafon-pvc-010-960w.webp 960w',
        sizes: '(max-width: 767px) 100vw, 45vw',
        alt: 'Lembar brosur Motif Lamiwood Plafon PVC',
        width: 640,
        height: 453,
        fit: 'contain',
      },
    ],
    attributes: [
      {
        label: 'Kelompok Motif',
        value: 'Motif Laminate Series (urat kayu & panel terang)',
        verification: 'verified',
        source: 'Brosur Lamiwood 010',
      },
      {
        label: 'Dimensi & Ketebalan Teknis',
        value: 'Belum tercantum terbaca pada gambar brosur — konfirmasi sales',
        verification: 'partial',
        source: 'PRODUCT_CATALOG_INVENTORY.xlsx',
      },
    ],
    priceDisplay: 'Tanya Harga Terkini (Ecer & Proyek)',
    stockNotice: 'Konfirmasi stok seri Lamiwood via WhatsApp',
    whatsappHref: makeProductWaLink('Plafon PVC merek Lamiwood (Motif Laminate Series)'),
    sourceReferences: ['katalog-plafon-pvc-plafon-pvc-010'],
  },
  {
    id: 'pvc-series-af-if',
    name: 'Katalog Indeks Motif Plafon PVC Seri AF & IF (20001–20172)',
    slug: 'indeks-motif-af-if',
    categorySlug: 'plafon-pvc',
    entityKind: 'code-series',
    brandLabel: 'Kode Seri AF / IF (Merek menanti konfirmasi)',
    brandVerification: 'partial',
    readiness: {
      tier: 'category_page_only',
      seriesPageReadiness: 'not_ready',
      productDetailReadiness: 'not_ready',
      indexability: 'noindex',
    },
    summary:
      'Koleksi lembar indeks motif plafon PVC berkode AF 20001 hingga AF 20172 serta IF/IFP untuk memudahkan pemilihan corak sebelum pemesanan.',
    description:
      'Mencakup ratusan kode visual mulai dari putih glossy/doff, garis perak, pola floral, awan, hingga serat kayu cokelat tua dan marmer.',
    images: [
      {
        assetId: 'katalog-plafon-pvc-plafon-pvc-005',
        src: '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-005-640w.webp',
        srcset:
          '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-005-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-plafon-pvc-005-960w.webp 960w',
        sizes: '(max-width: 767px) 100vw, 45vw',
        alt: 'Lembar indeks kode motif Plafon PVC AF 20001 sampai AF 20080',
        width: 640,
        height: 906,
        fit: 'contain',
      },
      {
        assetId: 'katalog-plafon-pvc-plafon-pvc-002',
        src: '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-002-640w.webp',
        srcset:
          '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-002-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-plafon-pvc-002-960w.webp 960w',
        sizes: '(max-width: 767px) 100vw, 45vw',
        alt: 'Lembar indeks kode motif Plafon PVC AF 20124 hingga AF 20172 dan seri IF',
        width: 640,
        height: 906,
        fit: 'contain',
      },
    ],
    attributes: [
      {
        label: 'Rentang Kode Seri',
        value: 'AF 20001–AF 20172, AFP 20142–20145, IF 20001-12–IF 20099C-11',
        verification: 'verified',
        source: 'Katalog 002, 004, 005',
      },
      {
        label: 'Status Merek Pabrikan',
        value: 'Menunggu konfirmasi pemilik usaha',
        verification: 'partial',
        source: 'PRODUCT_CATALOG_INVENTORY.xlsx',
      },
    ],
    priceDisplay: 'Tanya Harga Terkini (Ecer & Proyek)',
    stockNotice: 'Sebutkan kode motif (mis. AF 20001) saat menghubungi WhatsApp',
    whatsappHref: makeProductWaLink('ketersediaan kode motif Plafon PVC seri AF / IF'),
    sourceReferences: [
      'katalog-plafon-pvc-plafon-pvc-005',
      'katalog-plafon-pvc-plafon-pvc-004',
      'katalog-plafon-pvc-plafon-pvc-002',
    ],
  },
  {
    id: 'pvc-sample-af20131',
    name: 'Sampel Papan PVC Fisik — Kode AF 20131 (Serat Kayu Terang)',
    slug: 'sampel-af-20131',
    categorySlug: 'plafon-pvc',
    entityKind: 'field-sample',
    brandLabel: 'Sampel Kode Fisik AF 20131',
    brandVerification: 'partial',
    readiness: {
      tier: 'category_page_only',
      seriesPageReadiness: 'not_ready',
      productDetailReadiness: 'not_ready',
      indexability: 'noindex',
    },
    summary:
      'Foto langsung bilah papan plafon PVC kode AF 20131 dengan tekstur motif urat kayu putih keabuan terang.',
    description:
      'Memberikan gambaran permukaan nyata produk di gudang operasional.',
    images: [
      {
        assetId: 'plafon-pvc-solo-pemasangan-108',
        src: '/assets/images/portfolio/plafon-pvc-solo-pemasangan-108-640w.webp',
        srcset:
          '/assets/images/portfolio/plafon-pvc-solo-pemasangan-108-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-pemasangan-108-960w.webp 960w',
        sizes: '(max-width: 767px) 100vw, 45vw',
        alt: 'Foto fisik papan Plafon PVC kode AF 20131 motif urat kayu terang',
        width: 640,
        height: 853,
        fit: 'cover',
      },
    ],
    attributes: [
      {
        label: 'Kode Tercetak',
        value: 'AF 20131',
        verification: 'verified',
        source: 'Foto fisik portfolio/108',
      },
      {
        label: 'Tampilan Motif',
        value: 'Serat kayu putih natural',
        verification: 'verified',
        source: 'Inspeksi visual portfolio/108',
      },
    ],
    priceDisplay: 'Tanya Harga Terkini (Ecer & Proyek)',
    stockNotice: 'Konfirmasi ketersediaan kode AF 20131 via WhatsApp',
    whatsappHref: makeProductWaLink('Plafon PVC kode motif AF 20131'),
    sourceReferences: ['plafon-pvc-solo-pemasangan-108'],
  },
  {
    id: 'pvc-sample-ikp2015',
    name: 'Sampel Papan PVC Fisik — Kode IKP 2015 (Floral Putih Garis)',
    slug: 'sampel-ikp-2015',
    categorySlug: 'plafon-pvc',
    entityKind: 'field-sample',
    brandLabel: 'Sampel Kode Fisik IKP 2015',
    brandVerification: 'partial',
    readiness: {
      tier: 'category_page_only',
      seriesPageReadiness: 'not_ready',
      productDetailReadiness: 'not_ready',
      indexability: 'noindex',
    },
    summary:
      'Foto langsung papan plafon PVC kode IKP 2015 dengan paduan garis aksen tipis di sisi panel dan pola daun/floral terang.',
    description:
      'Diambil langsung pada area penyimpanan dus material.',
    images: [
      {
        assetId: 'plafon-pvc-solo-pemasangan-107',
        src: '/assets/images/portfolio/plafon-pvc-solo-pemasangan-107-640w.webp',
        srcset:
          '/assets/images/portfolio/plafon-pvc-solo-pemasangan-107-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-pemasangan-107-960w.webp 960w',
        sizes: '(max-width: 767px) 100vw, 45vw',
        alt: 'Foto fisik papan Plafon PVC kode IKP 2015 bermotif floral terang dengan garis sisi',
        width: 640,
        height: 853,
        fit: 'cover',
      },
    ],
    attributes: [
      {
        label: 'Kode Tercetak',
        value: 'IKP 2015',
        verification: 'verified',
        source: 'Foto fisik portfolio/107',
      },
      {
        label: 'Tampilan Motif',
        value: 'Dasar putih motif sulur floral & garis list sisi',
        verification: 'verified',
        source: 'Inspeksi visual portfolio/107',
      },
    ],
    priceDisplay: 'Tanya Harga Terkini (Ecer & Proyek)',
    stockNotice: 'Konfirmasi ketersediaan kode IKP 2015 via WhatsApp',
    whatsappHref: makeProductWaLink('Plafon PVC kode motif IKP 2015'),
    sourceReferences: ['plafon-pvc-solo-pemasangan-107'],
  },
  {
    id: 'pvc-sample-marmer-codes',
    name: 'Sampel Motif Urat Marmer — Kode S-025, XD-9078-2 & D9001-2',
    slug: 'sampel-marmer-s025-xd9078-d9001',
    categorySlug: 'plafon-pvc',
    entityKind: 'field-sample',
    brandLabel: 'Kode Sampel S-025 / XD-9078-2 / D9001-2',
    brandVerification: 'partial',
    readiness: {
      tier: 'category_page_only',
      seriesPageReadiness: 'not_ready',
      productDetailReadiness: 'not_ready',
      indexability: 'noindex',
    },
    summary:
      'Tiga contoh fisik bilah panel motif urat marmer dalam tone abu-abu terang, abu-abu netral, dan krem hangat.',
    description:
      'Tercatat dalam inventaris sebagai foto sampel kode motif tanpa identitas pabrikan tercetak.',
    images: [
      {
        assetId: 'plafon-pvc-solo-pemasangan-122',
        src: '/assets/images/portfolio/plafon-pvc-solo-pemasangan-122-640w.webp',
        srcset:
          '/assets/images/portfolio/plafon-pvc-solo-pemasangan-122-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-pemasangan-122-960w.webp 960w',
        sizes: '(max-width: 767px) 100vw, 45vw',
        alt: 'Tiga bilah sampel Plafon PVC urat marmer kode S-025, XD-9078-2, dan D9001-2',
        width: 640,
        height: 1138,
        fit: 'cover',
      },
    ],
    attributes: [
      {
        label: 'Kode Sampel Tercetak',
        value: 'S-025, XD-9078-2, D9001-2',
        verification: 'verified',
        source: 'Foto fisik portfolio/122',
      },
      {
        label: 'Tone Warna Terlihat',
        value: 'Marmer putih keabuan, abu-abu soft, dan krem marmer',
        verification: 'verified',
        source: 'Inspeksi visual portfolio/122',
      },
    ],
    priceDisplay: 'Tanya Harga Terkini (Ecer & Proyek)',
    stockNotice: 'Konfirmasi ketersediaan kode sampel via WhatsApp',
    whatsappHref: makeProductWaLink('sampel Plafon PVC motif marmer S-025 / XD-9078-2 / D9001-2'),
    sourceReferences: ['plafon-pvc-solo-pemasangan-122'],
  },
];

export const PLAFON_PVC_RELATED_CATEGORIES: RelatedCategoryNote[] = [
  {
    name: 'Aksesoris Plafon',
    slug: 'aksesoris-plafon',
    relationshipReason:
      'Dibutuhkan untuk sambungan sudut (lis PVC), dudukan lampu/ornamen, serta sekrup SDS saat pemasangan plafon PVC.',
    whatsappHref: makeProductWaLink('aksesoris pendukung pemasangan Plafon PVC (lis, ornamen, sekrup)'),
  },
  {
    name: 'Baja Ringan & Hollow Rangka',
    slug: 'baja-ringan',
    relationshipReason:
      'Profil hollow dan baja ringan berperan sebagai struktur rangka penopang di balik lembaran papan plafon PVC.',
    whatsappHref: makeProductWaLink('rangka hollow / baja ringan untuk Plafon PVC'),
  },
  {
    name: 'Wall Moulding & Wall Panel',
    slug: 'wall-panel',
    relationshipReason:
      'Sering dipadukan pada interior ruang tamu maupun aula agar motif dinding selaras dengan langit-langit PVC.',
    whatsappHref: makeProductWaLink('paduan Wall Panel atau Wall Moulding dengan Plafon PVC'),
  },
];

export const PLAFON_PVC_FAQ: FaqEntry[] = [
  {
    question: 'Merek dan seri Plafon PVC apa saja yang terdokumentasi di katalog Griya Alfath?',
    answer:
      'Pada katalog saat ini tercatat seri bermerek Alfafon (Mini, Plafon, Plus), Sakura (SP-8001 hingga SP-8035 dan SP-7701 hingga SP-7715), dan Lamiwood (Motif Laminate Series), serta kelompok kode seri AF/IF dan sampel fisik berkode seperti AF 20131, IKP 2015, dan S-025.',
  },
  {
    question: 'Apa perbedaan spesifikasi Alfafon Mini, Plafon, dan Plus pada brosur katalog?',
    answer:
      'Berdasarkan brosur Alfafon, Alfafon Mini memiliki ketebalan 7 mm dengan lebar 20 cm; Alfafon Plafon memiliki ketebalan 8 mm dengan pilihan lebar 20, 25, dan 30 cm (tersedia jenis laminate); sedangkan Alfafon Plus memiliki ketebalan 8 mm dan lebar 20 cm dengan lapisan permukaan Super Glossy.',
  },
  {
    question: 'Apakah pembelian Plafon PVC bisa dilakukan untuk material saja tanpa pasang?',
    answer:
      'Bisa. Griya Alfath melayani penjualan material eceran maupun pengadaan volume proyek, sementara jasa pemasangan tersedia sebagai layanan pendukung jika dibutuhkan.',
  },
  {
    question: 'Bagaimana cara menanyakan stok kode motif dan harga terbaru?',
    answer:
      'Anda dapat menyebutkan nama merek, seri, atau kode motif pilihan (misalnya AF 20001 atau SP-8012) langsung kepada tim Griya Alfath di HQ Delanggu melalui WhatsApp resmi 0821-5724-9454.',
  },
];
