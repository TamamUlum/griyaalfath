import type {
  BlockedCatalogCandidate,
  CanonicalCategoryRecord,
} from '../types/catalog';
import type { CategoryGroup } from '../types/foundation';

export const CATEGORY_GROUP_LABELS: Record<CategoryGroup, string> = {
  'material-plafon': 'Material Plafon & Komponen',
  'wall-decor': 'Dekorasi & Pelapis Dinding',
  'rangka-penunjang': 'Rangka Struktural & Atap',
};

export const CANONICAL_CATEGORIES = [
  {
    id: 'cat-plafon-pvc',
    name: 'Plafon PVC',
    slug: 'plafon-pvc',
    href: '/produk/plafon-pvc/',
    navHref: '/produk/plafon-pvc/',
    routeStatus: 'active',
    indexability: 'index',
    isLiveRoute: true,
    navigationVisible: true,
    group: 'material-plafon',
    groupLabel: CATEGORY_GROUP_LABELS['material-plafon'],
    priority: 'flagship',
    shortDescription:
      'Papan plafon polimer berpenampang berongga dengan pilihan motif polos, serat kayu, marmer, dan laminate untuk hunian maupun bangunan komersial.',
    verifiedBrandsNote: 'Tercatat pada brosur: Alfafon, Sakura, Lamiwood & Seri Kode AF/IF',
    assetCountInInventory: 14,
    image: {
      assetId: 'plafon-pvc-solo-pemasangan-108',
      src: '/assets/images/portfolio/plafon-pvc-solo-pemasangan-108-640w.webp',
      srcset:
        '/assets/images/portfolio/plafon-pvc-solo-pemasangan-108-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-pemasangan-108-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, 45vw',
      alt: 'Sampel papan Plafon PVC fisik bermotif serat kayu terang kode AF 20131',
      width: 640,
      height: 853,
      fit: 'cover',
    },
    sourceReferences: ['PRODUCT_TAXONOMY.md', 'PRODUCT_CATALOG_INVENTORY.xlsx'],
  },
  {
    id: 'cat-aksesoris-plafon',
    name: 'Aksesoris Plafon',
    slug: 'aksesoris-plafon',
    href: '/produk/aksesoris-plafon/',
    navHref: '/produk/aksesoris-plafon/',
    routeStatus: 'active',
    indexability: 'index',
    isLiveRoute: true,
    navigationVisible: true,
    group: 'material-plafon',
    groupLabel: CATEGORY_GROUP_LABELS['material-plafon'],
    priority: 'supporting',
    shortDescription:
      'Perlengkapan penyelesaian plafon meliputi ornamen dudukan lampu, lis sambung PVC, jaring kawat baja / wire mesh, serta baut pengikat SDS & waferhead.',
    verifiedBrandsNote: 'Tercatat pada brosur: Ornamen Sakura (60cm & 70x90cm), Kencana SDS/Wire Mesh',
    assetCountInInventory: 6,
    image: {
      assetId: 'katalog-plafon-pvc-katalog-020',
      src: '/assets/images/catalog/katalog-plafon-pvc-katalog-020-640w.webp',
      srcset:
        '/assets/images/catalog/katalog-plafon-pvc-katalog-020-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-020-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, 33vw',
      alt: 'Halaman katalog ornamen lampu plafon Sakura ukuran 60 cm dan 70x90 cm',
      width: 640,
      height: 905,
      fit: 'contain',
    },
    sourceReferences: ['PRODUCT_TAXONOMY.md', 'PRODUCT_CATALOG_INVENTORY.xlsx'],
  },
  {
    id: 'cat-wall-panel',
    name: 'Wall Panel',
    slug: 'wall-panel',
    href: '/produk/wall-panel/',
    navHref: '/produk/wall-panel/',
    routeStatus: 'active',
    indexability: 'index',
    isLiveRoute: true,
    navigationVisible: true,
    group: 'wall-decor',
    groupLabel: CATEGORY_GROUP_LABELS['wall-decor'],
    priority: 'core',
    shortDescription:
      'Panel pelapis dinding interior termasuk papan wallboard ukuran lebar 40 cm x 2,95 m serta JANUR Wallpanel 4/9 Nat sekat ganda.',
    verifiedBrandsNote:
      'Tercatat pada katalog: Wallboard 40cm x 2.95m (DFX-879-8, X-527-A-201), JANUR Panel',
    assetCountInInventory: 6,
    image: {
      assetId: 'katalog-plafon-pvc-katalog-041',
      src: '/assets/images/catalog/katalog-plafon-pvc-katalog-041-640w.webp',
      srcset:
        '/assets/images/catalog/katalog-plafon-pvc-katalog-041-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-041-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, 33vw',
      alt: 'Lembar katalog Wallboard 40cm x 2.95m kode motif DFX-879-8',
      width: 640,
      height: 906,
      fit: 'contain',
    },
    sourceReferences: ['PRODUCT_TAXONOMY.md', 'PRODUCT_CATALOG_INVENTORY.xlsx'],
  },
  {
    id: 'cat-wall-moulding',
    name: 'Wall Moulding',
    slug: 'wall-moulding',
    href: '/produk/wall-moulding/',
    navHref: '/produk/wall-moulding/',
    routeStatus: 'active',
    indexability: 'index',
    isLiveRoute: true,
    navigationVisible: true,
    group: 'wall-decor',
    groupLabel: CATEGORY_GROUP_LABELS['wall-decor'],
    priority: 'supporting',
    shortDescription:
      'Profil lis pigura dan lis siku dinding dalam ragam lebar profil 3 cm hingga 12 cm untuk pembingkaian panel dinding interior.',
    verifiedBrandsNote: 'Tercatat pada katalog: JANUR Lis Pigura & Siku (3, 4, 5.5, 6, 8, 12 cm)',
    assetCountInInventory: 7,
    image: {
      assetId: 'katalog-plafon-pvc-lis-molding-003',
      src: '/assets/images/catalog/katalog-plafon-pvc-lis-molding-003-640w.webp',
      srcset:
        '/assets/images/catalog/katalog-plafon-pvc-lis-molding-003-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-lis-molding-003-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, 33vw',
      alt: 'Katalog JANUR Lis Pigura seri 6 cm dan 8 cm panjang 4 meter',
      width: 640,
      height: 929,
      fit: 'contain',
    },
    sourceReferences: ['PRODUCT_TAXONOMY.md', 'PRODUCT_CATALOG_INVENTORY.xlsx'],
  },
  {
    id: 'cat-wpc',
    name: 'WPC',
    slug: 'wpc',
    href: '/produk/wpc/',
    navHref: '/produk/wpc/',
    routeStatus: 'active',
    indexability: 'index',
    isLiveRoute: true,
    navigationVisible: true,
    group: 'wall-decor',
    groupLabel: CATEGORY_GROUP_LABELS['wall-decor'],
    priority: 'core',
    shortDescription:
      'Wood Plastic Composite panel dinding beralur vertikal (fluted) JANUR J-Series, GS15, serta plint dinding untuk aksen interior.',
    verifiedBrandsNote: 'Tercatat pada katalog: JANUR Wall Panel WPC (J-Series 1–30, WP-Series)',
    assetCountInInventory: 7,
    image: {
      assetId: 'katalog-plafon-pvc-wall-panel-012',
      src: '/assets/images/catalog/katalog-plafon-pvc-wall-panel-012-640w.webp',
      srcset:
        '/assets/images/catalog/katalog-plafon-pvc-wall-panel-012-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-wall-panel-012-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, 33vw',
      alt: 'Katalog JANUR Wall Panel WPC seri J WP160-01 hingga WP160-16',
      width: 640,
      height: 1138,
      fit: 'contain',
    },
    sourceReferences: ['PRODUCT_TAXONOMY.md', 'PRODUCT_CATALOG_INVENTORY.xlsx'],
  },
  {
    id: 'cat-gypsum',
    name: 'Gypsum',
    slug: 'gypsum',
    href: '/produk/gypsum/',
    navHref: '/produk/#cat-gypsum',
    routeStatus: 'blocked_by_data',
    indexability: 'noindex',
    isLiveRoute: false,
    navigationVisible: true,
    group: 'material-plafon',
    groupLabel: CATEGORY_GROUP_LABELS['material-plafon'],
    priority: 'core',
    shortDescription:
      'Kategori papan gypsum sedang dalam kurasi data produk & SKU; ketersediaan material dapat dikonsultasikan langsung via WhatsApp.',
    verifiedBrandsNote:
      'Data produk & SKU masih dalam kurasi (terdapat aset cover Jayaboard & peta distribusi umum)',
    assetCountInInventory: 2,
    image: {
      assetId: 'katalog-plafon-pvc-gypsum-036',
      src: '/assets/images/catalog/katalog-plafon-pvc-gypsum-036-640w.webp',
      srcset:
        '/assets/images/catalog/katalog-plafon-pvc-gypsum-036-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-gypsum-036-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, 33vw',
      alt: 'Sampel e-catalog Jayaboard Gypsum',
      width: 640,
      height: 905,
      fit: 'contain',
    },
    sourceReferences: ['PRODUCT_TAXONOMY.md', 'PRODUCT_CATALOG_INVENTORY.xlsx'],
  },
  {
    id: 'cat-baja-ringan',
    name: 'Baja Ringan',
    slug: 'baja-ringan',
    href: '/produk/baja-ringan/',
    navHref: '/produk/baja-ringan/',
    routeStatus: 'active',
    indexability: 'index',
    isLiveRoute: true,
    navigationVisible: true,
    group: 'rangka-penunjang',
    groupLabel: CATEGORY_GROUP_LABELS['rangka-penunjang'],
    priority: 'core',
    shortDescription:
      'Profil baja ringan kanal C75/C80, reng asimetris G.550, sistem PEB Kencana, serta kisi hollow untuk rangka atap dan penopang plafon.',
    verifiedBrandsNote:
      'Tercatat pada katalog & foto gudang: Kencana, Motto, Bukit Truss C75 x 0.75',
    assetCountInInventory: 7,
    image: {
      assetId: 'plafon-pvc-solo-baja-ringan-092',
      src: '/assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-640w.webp',
      srcset:
        '/assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, 45vw',
      alt: 'Tumpukan profil baja ringan Bukit Truss C75 x 0.75 di rak gudang',
      width: 640,
      height: 360,
      fit: 'cover',
    },
    sourceReferences: ['PRODUCT_TAXONOMY.md', 'PRODUCT_CATALOG_INVENTORY.xlsx'],
  },
  {
    id: 'cat-galvalum',
    name: 'Galvalum',
    slug: 'galvalum',
    href: '/produk/galvalum/',
    navHref: '/produk/galvalum/',
    routeStatus: 'active',
    indexability: 'index',
    isLiveRoute: true,
    navigationVisible: true,
    group: 'rangka-penunjang',
    groupLabel: CATEGORY_GROUP_LABELS['rangka-penunjang'],
    priority: 'core',
    shortDescription:
      'Penutup atap boltless Ecoclip & Ecosnap Zinium G.550, genteng metal, serta genteng rocky Kencana untuk konstruksi hunian maupun komersial.',
    verifiedBrandsNote: 'Tercatat pada katalog: Atap Kencana, Genteng Rocky, Genteng Metal',
    assetCountInInventory: 3,
    image: {
      assetId: 'katalog-plafon-pvc-katalog-044',
      src: '/assets/images/catalog/katalog-plafon-pvc-katalog-044-640w.webp',
      srcset:
        '/assets/images/catalog/katalog-plafon-pvc-katalog-044-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-044-960w.webp 960w',
      sizes: '(max-width: 767px) 100vw, 45vw',
      alt: 'Halaman katalog lembaran atap galvalum Kencana seri Ecoclip dan Ecosnap',
      width: 640,
      height: 452,
      fit: 'contain',
    },
    sourceReferences: ['PRODUCT_TAXONOMY.md', 'PRODUCT_CATALOG_INVENTORY.xlsx'],
  },
] as const satisfies readonly CanonicalCategoryRecord[];

export type CanonicalCategorySlug = (typeof CANONICAL_CATEGORIES)[number]['slug'];

export type ActiveCategorySlug = Exclude<CanonicalCategorySlug, 'gypsum'>;

export type ExpandedCategorySlug = Exclude<ActiveCategorySlug, 'plafon-pvc'>;

const CATEGORY_MAP = new Map<CanonicalCategorySlug, CanonicalCategoryRecord>(
  CANONICAL_CATEGORIES.map((category) => [category.slug, category]),
);

export function getCanonicalCategoryBySlug(slug: CanonicalCategorySlug): CanonicalCategoryRecord {
  const found = CATEGORY_MAP.get(slug);
  if (!found) {
    throw new Error(`Canonical category not found for slug: ${slug}`);
  }
  return found;
}

export const ACTIVE_CATEGORIES: readonly CanonicalCategoryRecord[] = CANONICAL_CATEGORIES.filter(
  (category) => category.routeStatus === 'active' && category.indexability === 'index',
);

export const BLOCKED_PRODUCT_ENTITIES: readonly BlockedCatalogCandidate[] = [
  {
    id: 'blk-gypsum',
    name: 'Kategori & Produk Gypsum (Jayaboard)',
    slug: 'gypsum',
    categorySlug: 'gypsum',
    tier: 'blocked_by_data',
    indexability: 'noindex',
    reason: 'Tidak ada foto papan produk fisik maupun SKU; spesifikasi tebal/dimensi BF-026 menunggu konfirmasi.',
    sourceReferences: ['katalog-plafon-pvc-gypsum-021', 'katalog-plafon-pvc-gypsum-036', 'BUSINESS_FACTS_REGISTER.xlsx#BF-026'],
  },
  {
    id: 'blk-alfafon-wallboard',
    name: 'Alfafon Wallboard',
    slug: 'alfafon-wallboard',
    categorySlug: 'wall-panel',
    tier: 'blocked_by_data',
    indexability: 'noindex',
    reason: 'Hanya disebut dalam paragraf narasi pada brosur 019 tanpa foto produk, SKU, maupun dimensi.',
    sourceReferences: ['katalog-plafon-pvc-pemasangan-019'],
  },
  {
    id: 'blk-grc',
    name: 'GRC Board',
    slug: 'grc',
    categorySlug: 'grc',
    tier: 'blocked_by_data',
    indexability: 'noindex',
    reason: 'Belum memiliki foto aset produk ataupun lembaran brosur pada katalog.',
    sourceReferences: ['PRODUCT_TAXONOMY.md'],
  },
  {
    id: 'blk-pvc-marmer',
    name: 'PVC Marble Sheet',
    slug: 'pvc-marmer',
    categorySlug: 'pvc-marmer',
    tier: 'blocked_by_data',
    indexability: 'noindex',
    reason: 'Belum memiliki brosur atau dimensi produk tersendiri yang tervalidasi.',
    sourceReferences: ['PRODUCT_TAXONOMY.md'],
  },
  {
    id: 'blk-vinyl',
    name: 'Vinyl Flooring',
    slug: 'vinyl',
    categorySlug: 'vinyl',
    tier: 'blocked_by_data',
    indexability: 'noindex',
    reason: '0 produk dan 0 aset katalog terverifikasi.',
    sourceReferences: ['PRODUCT_TAXONOMY.md'],
  },
  {
    id: 'blk-spc',
    name: 'SPC Flooring',
    slug: 'spc',
    categorySlug: 'spc',
    tier: 'blocked_by_data',
    indexability: 'noindex',
    reason: '0 produk dan 0 aset katalog terverifikasi.',
    sourceReferences: ['PRODUCT_TAXONOMY.md'],
  },
];

export function assertUniqueCategorySlugs(): void {
  const seen = new Set<string>();
  for (const item of CANONICAL_CATEGORIES) {
    if (seen.has(item.slug)) {
      throw new Error(`Duplicate canonical category slug detected: ${item.slug}`);
    }
    seen.add(item.slug);
  }
}
