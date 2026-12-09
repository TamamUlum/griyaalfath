import type {
  CatalogSeriesRecord,
  RelatedCategoryNote,
} from '../types/catalog';
import {
  type ExpandedCategorySlug,
  getCanonicalCategoryBySlug,
} from './categories';
import type { FaqEntry } from './homepageData';
import { SITE_CONFIG } from './siteConfig';

export interface CategorySpecHighlight {
  label: string;
  value: string;
  note: string;
}

export interface ExpandedRelatedCategoryNote extends RelatedCategoryNote {
  href?: string;
}

export interface ExpandedCategoryPageData {
  slug: ExpandedCategorySlug;
  name: string;
  roleBadge: string;
  title: string;
  description: string;
  canonicalPath: string;
  ogImage: string;
  heroHeading: string;
  heroLead: string;
  heroCtaLabel: string;
  guideEyebrow: string;
  guideHeading: string;
  guideText: string;
  listingEyebrow: string;
  listingHeading: string;
  listingDescription: string;
  specMatrixEyebrow: string;
  specMatrixHeading: string;
  specMatrixDescription: string;
  specHighlights: CategorySpecHighlight[];
  records: CatalogSeriesRecord[];
  relatedEyebrow: string;
  relatedHeading: string;
  relatedDescription: string;
  relatedCategories: ExpandedRelatedCategoryNote[];
  faqEyebrow: string;
  faqHeading: string;
  faqEntries: FaqEntry[];
  bannerTitle: string;
  bannerDescription: string;
  bannerCtaLabel: string;
  whatsappHref: string;
}

function makeWaLink(subject: string): string {
  const message = `Halo Griya Alfath, saya ingin berkonsultasi mengenai ${subject}.`;
  return `https://wa.me/${SITE_CONFIG.whatsappE164}?text=${encodeURIComponent(message)}`;
}

export const EXPANDED_CATEGORIES: ExpandedCategoryPageData[] = [
  {
    slug: 'aksesoris-plafon',
    name: getCanonicalCategoryBySlug('aksesoris-plafon').name,
    roleBadge: 'Komponen Pendukung & Pengikat',
    title: 'Katalog Aksesoris Plafon: List PVC, Ornamen Lampu, Baut & Wire Mesh | Griya Alfath',
    description:
      'Komponen pendukung pemasangan plafon dan bangunan Griya Alfath: List PVC seri AL01–AL14, Ornamen Lampu 30 cm / 60 cm / 70x90 cm (termasuk seri Sakura), Baut SDS & Waferhead Kencana, serta Wire Mesh SNI 07 0663 1995.',
    canonicalPath: getCanonicalCategoryBySlug('aksesoris-plafon').href,
    ogImage:
      'https://griyaalfath.com/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-011-640w.webp',
    heroHeading: 'Katalog Aksesoris Plafon & Komponen Pengikat',
    heroLead:
      'Komponen pelengkap instalasi plafon PVC dan konstruksi interior-eksterior: profil list PVC penutup tepi, ornamen titik lampu, sekrup baja ringan Kencana, hingga jaring kawat baja bertanda SNI.',
    heroCtaLabel: 'Lihat Daftar Komponen',
    guideEyebrow: 'Panduan Pemilihan Komponen',
    guideHeading: 'Menyesuaikan Profil Lis, Ornamen & Pengikat',
    guideText:
      'Pastikan profil LIST PVC (AL01–AL14) selaras dengan motif papan PVC, tentukan diameter ornamen titik lampu (30 cm, 60 cm, atau 70x90 cm), serta pilih tipe baut SDS atau Waferhead sesuai rangka.',
    listingEyebrow: 'Komponen Terverifikasi',
    listingHeading: 'Koleksi List PVC, Ornamen, Baut & Wire Mesh',
    listingDescription:
      'Seluruh kode list, dimensi ornamen, tipe baut Kencana, dan rentang diameter kawat pada bagian ini disalin langsung dari lembaran katalog resmi yang terverifikasi.',
    specMatrixEyebrow: 'Ringkasan Fungsi Komponen',
    specMatrixHeading: 'Kelompok Material Aksesoris di Katalog',
    specMatrixDescription:
      'Keempat kelompok komponen di bawah tersedia untuk pembelian eceran mendampingi papan plafon maupun pengadaan paket proyek.',
    specHighlights: [
      {
        label: 'List Penutup Sudut',
        value: 'Seri AL01–AL14',
        note: 'Profil list PVC putih, kayu terang, gelap, hingga variasi garis tepi.',
      },
      {
        label: 'Ornamen & Fitting Lampu',
        value: '30 cm · 60 cm · 70x90 cm',
        note: 'Mencakup seri umum dan katalog Ornamen Plafon Sakura.',
      },
      {
        label: 'Fastener Kencana',
        value: 'SDS & Waferhead',
        note: 'Baut SDS 8x13 hingga 12x50 serta Waferhead 10x16 sampai 10x30.',
      },
      {
        label: 'Jaring Kawat Baja',
        value: 'SNI 07 0663 1995',
        note: 'Wire Mesh Kencana dengan diameter kawat 4 mm hingga 12 mm.',
      },
    ],
    records: [
      {
        id: 'aksesoris-list-ornamen-pvc',
        name: 'List PVC & Ornamen Titik Lampu Interior',
        slug: 'aksesoris-list-ornamen-pvc',
        categorySlug: 'aksesoris-plafon',
        entityKind: 'code-series',
        brandLabel: 'Seri Kode AL / 30 / 60 / 70',
        brandVerification: 'partial',
        readiness: {
          tier: 'category_page_only',
          seriesPageReadiness: 'not_ready',
          productDetailReadiness: 'not_ready',
          indexability: 'noindex',
        },
        summary:
          'Lembar katalog berisi profil LIST PVC (AL01-00 s.d. AL14-00C), Fitting Lampu 30 cm, serta Ornamen Plafon diameter 60 cm dan persegi panjang 70x90 cm.',
        description:
          'Menyajikan variasi penampang list tepi, sudut, sambungan plafon, dan aksesoris dudukan lampu tengah ruangan dalam motif putih polos, serat kayu, hingga aksen klasik.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-plafon-pvc-011',
            src: '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-011-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-011-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-plafon-pvc-011-960w.webp 960w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog LIST PVC kode AL01-00 hingga AL14-00C, Fitting Lampu 30CM, serta Ornamen 60CM dan 70x90',
            width: 640,
            height: 906,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Kode LIST PVC',
            value: 'AL01-00, AL02-00, AL04-00 s.d. AL14-00C (tercetak pada lembar)',
            verification: 'verified',
            source: 'katalog-plafon-pvc-plafon-pvc-011',
          },
          {
            label: 'Fitting Lampu',
            value: 'FITTING LAMPU 30CM (30-B01, 30-B02, 30-B03, 30-D01 s.d. 30-D05)',
            verification: 'verified',
            source: 'katalog-plafon-pvc-plafon-pvc-011',
          },
          {
            label: 'Ornamen Plafon',
            value: 'ORNAMEN 60CM (60-C01..60-D04) & ORNAMEN 70x90 (70-C01, 70-D01)',
            verification: 'verified',
            source: 'katalog-plafon-pvc-plafon-pvc-011',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Cek ketersediaan kode list & ornamen via WhatsApp HQ Delanggu',
        whatsappHref: makeWaLink('Aksesoris LIST PVC dan Ornamen Lampu 30cm/60cm/70x90'),
        sourceReferences: ['katalog-plafon-pvc-plafon-pvc-011'],
      },
      {
        id: 'aksesoris-sakura-ornamen',
        name: 'Ornamen Plafon Sakura PVC Catalog (60 cm & 70x90 cm)',
        slug: 'aksesoris-sakura-ornamen',
        categorySlug: 'aksesoris-plafon',
        entityKind: 'brand-series',
        brandLabel: 'Sakura',
        brandVerification: 'verified',
        readiness: {
          tier: 'category_page_only',
          seriesPageReadiness: 'not_ready',
          productDetailReadiness: 'not_ready',
          indexability: 'noindex',
        },
        summary:
          'Seri ornamen gantung lampu bermerek Sakura dengan delapan variasi motif bulat 60 cm dan persegi panjang 70x90 cm untuk pusat langit-langit.',
        description:
          'Menampilkan pilihan profil ring sederhana, bingkai ornamen ukir klasik bernuansa putih-emas maupun putih-silver, selaras dipadukan dengan papan Plafon PVC Sakura SP Series.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-katalog-020',
            src: '/assets/images/catalog/katalog-plafon-pvc-katalog-020-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-katalog-020-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-020-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-katalog-020-1280w.webp 1280w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Sakura PVC Plafon Catalog halaman Ornamen ukuran 60cm dan 70x90cm',
            width: 640,
            height: 905,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Merek Brosur',
            value: 'Sakura (Sakura PVC Plafon Catalog)',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-020',
          },
          {
            label: 'Varian Bulat',
            value: 'Ornamen 60cm',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-020',
          },
          {
            label: 'Varian Persegi Panjang',
            value: 'Ornamen 70x90cm',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-020',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Tanyakan kesesuaian motif ornamen Sakura bersama tim sales',
        whatsappHref: makeWaLink('Ornamen Plafon Sakura 60cm atau 70x90cm'),
        sourceReferences: ['katalog-plafon-pvc-katalog-020'],
      },
      {
        id: 'aksesoris-kencana-baut-sds',
        name: 'Kencana Baut SDS & Baut Waferhead',
        slug: 'aksesoris-kencana-baut-sds',
        categorySlug: 'aksesoris-plafon',
        entityKind: 'brand-series',
        brandLabel: 'Kencana',
        brandVerification: 'verified',
        readiness: {
          tier: 'ready_for_series',
          seriesPageReadiness: 'ready',
          productDetailReadiness: 'not_ready',
          indexability: 'index',
        },
        summary:
          'Sekrup pengikat struktur baja ringan dan penutup atap Kencana dalam tipe Self-Drilling Screw (SDS) berkepala hex dan Waferhead kepala lebar.',
        description:
          'Mendukung sambungan kanal C, pemasangan reng, pengikatan aksesoris atap galvalum, serta penyambungan komponen rangka hollow secara presisi.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-katalog-032',
            src: '/assets/images/catalog/katalog-plafon-pvc-katalog-032-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-katalog-032-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-032-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-katalog-032-1280w.webp 1280w, /assets/images/catalog/katalog-plafon-pvc-katalog-032-1920w.webp 1920w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog Produk Kencana Baut SDS ukuran 8x13 hingga 12x50 dan Baut Waferhead 10x16 hingga 10x30',
            width: 640,
            height: 452,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Merek Brosur',
            value: 'Kencana',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-032',
          },
          {
            label: 'Ukuran Baut SDS',
            value: '8 x 13 mm, 12 x 20 mm, 12 x 45 mm, 12 x 50 mm',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-032',
          },
          {
            label: 'Ukuran Waferhead',
            value: '10 x 16 mm, 10 x 22 mm, 10 x 30 mm',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-032',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Konfirmasi kebutuhan dus/pcs untuk proyek & eceran',
        whatsappHref: makeWaLink('Kencana Baut SDS dan Baut Waferhead'),
        sourceReferences: ['katalog-plafon-pvc-katalog-032'],
      },
      {
        id: 'aksesoris-kencana-wire-mesh',
        name: 'Kencana Jaring Kawat Baja / Wire Mesh (SNI)',
        slug: 'aksesoris-kencana-wire-mesh',
        categorySlug: 'aksesoris-plafon',
        entityKind: 'brand-series',
        brandLabel: 'Kencana',
        brandVerification: 'verified',
        readiness: {
          tier: 'ready_for_series',
          seriesPageReadiness: 'ready',
          productDetailReadiness: 'not_ready',
          indexability: 'index',
        },
        summary:
          'Material jaring kawat baja las pabrikasi merek Kencana yang mengacu standar SNI 07 0663 1995 untuk kebutuhan tulangan lantai, dinding beton, maupun aplikasi proyek.',
        description:
          'Tersedia dalam opsi kawat polos maupun ulir dengan diameter 4 mm hingga 12 mm pada brosur teknis Kencana.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-katalog-033',
            src: '/assets/images/catalog/katalog-plafon-pvc-katalog-033-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-katalog-033-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-033-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-katalog-033-1280w.webp 1280w, /assets/images/catalog/katalog-plafon-pvc-katalog-033-1920w.webp 1920w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog Jaring Kawat Baja Kencana SNI 07 0663 1995',
            width: 640,
            height: 452,
            fit: 'contain',
          },
          {
            assetId: 'katalog-plafon-pvc-katalog-039',
            src: '/assets/images/catalog/katalog-plafon-pvc-katalog-039-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-katalog-039-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-039-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-katalog-039-1280w.webp 1280w, /assets/images/catalog/katalog-plafon-pvc-katalog-039-1920w.webp 1920w',
            sizes: '(max-width: 767px) 50vw, 20vw',
            alt: 'Tabel spesifikasi Wire Mesh Kencana diameter 4mm hingga 12mm',
            width: 640,
            height: 452,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Merek & Standar',
            value: 'Kencana — SNI 07 0663 1995',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-033',
          },
          {
            label: 'Rentang Diameter',
            value: '4 mm s.d. 12 mm',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-039',
          },
          {
            label: 'Pengadaan',
            value: 'Konfirmasi dimensi lembar & berat via sales B2B/proyek',
            verification: 'partial',
            source: 'katalog-plafon-pvc-katalog-039',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Tanyakan kesediaan diameter kawat & jadwal pengiriman',
        whatsappHref: makeWaLink('Kencana Wire Mesh / Jaring Kawat Baja SNI'),
        sourceReferences: ['katalog-plafon-pvc-katalog-033', 'katalog-plafon-pvc-katalog-039'],
      },
    ],
    relatedEyebrow: 'Material Pendamping',
    relatedHeading: 'Kategori Terkait yang Sering Dipasangkan',
    relatedDescription:
      'Lengkapi pembelian komponen aksesoris dengan material utama plafon, profil dekoratif dinding, atau rangka penopangnya.',
    relatedCategories: [
      {
        name: 'Plafon PVC',
        slug: 'plafon-pvc',
        href: '/produk/plafon-pvc/',
        relationshipReason:
          'Kombinasikan LIST PVC dan Ornamen 30/60/70x90 cm dengan papan Plafon PVC Alfafon, Sakura, atau seri AF.',
        whatsappHref: makeWaLink('paket Plafon PVC dan Aksesoris List/Ornamen'),
      },
      {
        name: 'Wall Moulding',
        slug: 'wall-moulding',
        href: '/produk/wall-moulding/',
        relationshipReason:
          'Melengkapi penyelesaian bingkai dinding interior menggunakan Lis Pigura JANUR dan profil sudut siku.',
        whatsappHref: makeWaLink('kombinasi Aksesoris Plafon dan Wall Moulding'),
      },
      {
        name: 'Baja Ringan',
        slug: 'baja-ringan',
        href: '/produk/baja-ringan/',
        relationshipReason:
          'Baut SDS dan Waferhead Kencana digunakan bersama Kanal C serta Reng Asimetris Kencana.',
        whatsappHref: makeWaLink('paket Baja Ringan dan Baut Kencana'),
      },
    ],
    faqEyebrow: 'Informasi Teknis Aksesoris',
    faqHeading: 'Pertanyaan Umum tentang Aksesoris Plafon',
    faqEntries: [
      {
        question: 'Apa saja pilihan ukuran ornamen plafon yang tercatat pada katalog?',
        answer:
          'Pada brosur terverifikasi tercatat Fitting Lampu berdiameter 30 cm (kode 30-B01 hingga 30-D05), Ornamen Plafon diameter 60 cm (termasuk katalog Sakura Ornamen 60cm), dan Ornamen persegi panjang 70 x 90 cm.',
      },
      {
        question: 'Apakah Baut Kencana tersedia untuk rangka baja ringan dan atap galvalum?',
        answer:
          'Ya. Katalog Kencana mencatat Baut SDS berukuran 8x13, 12x20, 12x45, dan 12x50 serta Baut Waferhead berukuran 10x16, 10x22, dan 10x30. Konsultasikan jumlah kebutuhan dengan tim sales Griya Alfath.',
      },
      {
        question: 'Standar apa yang tercantum pada brosur Wire Mesh Kencana?',
        answer:
          'Lembar katalog Jaring Kawat Baja / Wire Mesh Kencana mencantumkan standar SNI 07 0663 1995 dengan pilihan diameter kawat antara 4 mm hingga 12 mm.',
      },
    ],
    bannerTitle: 'Butuh Paket Aksesoris untuk Proyek Plafon atau Atap?',
    bannerDescription:
      'Kirimkan rincian kode List PVC, ukuran Ornamen, atau tipe Baut SDS/Waferhead agar tim Griya Alfath membantu penghitungan ketersediaan stok.',
    bannerCtaLabel: 'Konsultasi Aksesoris via WhatsApp',
    whatsappHref: makeWaLink('kategori Aksesoris Plafon (List, Ornamen, Baut, Wire Mesh)'),
  },
  {
    slug: 'wall-panel',
    name: getCanonicalCategoryBySlug('wall-panel').name,
    roleBadge: 'Pelapis Dinding Interior',
    title: 'Katalog Wall Panel & Wallboard PVC Interior (30 cm & 40 cm) | Griya Alfath',
    description:
      'Pilihan pelapis dinding interior Griya Alfath: Wallboard lebar 40 cm panjang 2,95 m (DFX-879-8, X-527-A-201), JANUR Wallpanel 4 Nat & 9 Nat Versi Sekat Ganda lebar 30 cm (9 mm & 10 mm), dan seri motif 1-30601..33.',
    canonicalPath: getCanonicalCategoryBySlug('wall-panel').href,
    ogImage:
      'https://griyaalfath.com/assets/images/catalog/katalog-plafon-pvc-katalog-041-640w.webp',
    heroHeading: 'Katalog Wall Panel & Wallboard PVC Interior',
    heroLead:
      'Material panel dinding berbasis polimer PVC untuk aksen ruang tamu, ruang kerja, kamar, maupun area komersial—tersedia dalam format Wallboard lebar 40 cm serta JANUR Wallpanel beralur nat selebar 30 cm.',
    heroCtaLabel: 'Lihat Seri Wall Panel',
    guideEyebrow: 'Panduan Profil Panel',
    guideHeading: 'Membandingkan Wallboard 40 cm & Wallpanel 30 cm',
    guideText:
      'Pilih Wallboard 40 cm x 2,95 m untuk tampilan bidang rata bermotif marmer/tekstur dinding, atau JANUR Wallpanel 30 cm (4 Nat / 9 Nat) jika menginginkan efek garis sekat ganda tebal 9 mm–10 mm.',
    listingEyebrow: 'Koleksi Brosur Dinding',
    listingHeading: 'Seri Wallboard & Wallpanel Terverifikasi',
    listingDescription:
      'Spesifikasi ukuran, jumlah nat, ketebalan dinding panel, dan kode motif berikut diambil langsung dari lembaran katalog distributor tanpa angka harga tebakan.',
    specMatrixEyebrow: 'Perbandingan Struktur Panel',
    specMatrixHeading: 'Perbedaan Utama Tiap Seri di Katalog',
    specMatrixDescription:
      'Gunakan ringkasan spesifikasi terverifikasi ini sebelum memilih kode motif untuk dinding interior proyek Anda.',
    specHighlights: [
      {
        label: 'Wallboard Bidang Lebar',
        value: '40 cm × 2,95 m',
        note: 'Tercatat pada seri DFX-879-8 & X-527-A-201 (judul brosur 0,9 mm).',
      },
      {
        label: 'JANUR 4 Nat & 9 Nat',
        value: 'Lebar 30 cm',
        note: 'Versi Sekat Ganda dengan opsi tebal 9 mm dan 10 mm.',
      },
      {
        label: 'Kode JANUR Sekat Ganda',
        value: 'WP4-001..003 · WP9-001..003',
        note: 'Tersedia variasi permukaan bertekstur & motif serat dekoratif.',
      },
      {
        label: 'Seri Wallboard & Laminate',
        value: '1-30601 s.d. 1-30633',
        note: 'Ragam corak marmer halus, travertine, dan panel geometris.',
      },
    ],
    records: [
      {
        id: 'wallpanel-40cm-wallboard',
        name: 'Seri Wallboard Lebar 40 cm × 2,95 m',
        slug: 'wallpanel-40cm-wallboard',
        categorySlug: 'wall-panel',
        entityKind: 'code-series',
        brandLabel: 'Wallboard DFX / X-527',
        brandVerification: 'partial',
        readiness: {
          tier: 'category_page_only',
          seriesPageReadiness: 'not_ready',
          productDetailReadiness: 'not_ready',
          indexability: 'noindex',
        },
        summary:
          'Lembar katalog Wallboard dekoratif selebar 40 cm dengan panjang standar 2,95 meter pada seri DFX-879-8 dan X-527-A-201.',
        description:
          'Menampilkan corak batuan terang dan nuansa interior hangat yang cocok untuk menutup bidang dinding secara menyatu dan minim sambungan horizontal.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-katalog-041',
            src: '/assets/images/catalog/katalog-plafon-pvc-katalog-041-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-katalog-041-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-041-960w.webp 960w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog Wallboard 40cm x 2.95m seri DFX-879-8',
            width: 640,
            height: 906,
            fit: 'contain',
          },
          {
            assetId: 'katalog-plafon-pvc-katalog-045',
            src: '/assets/images/catalog/katalog-plafon-pvc-katalog-045-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-katalog-045-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-045-960w.webp 960w',
            sizes: '(max-width: 767px) 50vw, 20vw',
            alt: 'Katalog Wallboard 40cm x 2.95m seri X-527-A-201',
            width: 640,
            height: 906,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Dimensi Tertera',
            value: 'Lebar 40 cm × Panjang 2,95 m (0,9 mm pada penamaan lembar)',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-041',
          },
          {
            label: 'Kode Seri Brosur',
            value: 'DFX-879-8 dan X-527-A-201',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-045',
          },
          {
            label: 'Status Merek Pabrik',
            value: 'Tercatat sebagai seri kode model (konfirmasi stok fisik)',
            verification: 'partial',
            source: 'PRODUCT_CATALOG_INVENTORY.xlsx',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Cek jumlah lembar per dus & stok motif via WhatsApp',
        whatsappHref: makeWaLink('Wallboard 40cm x 2.95m (DFX-879-8 / X-527-A-201)'),
        sourceReferences: ['katalog-plafon-pvc-katalog-041', 'katalog-plafon-pvc-katalog-045'],
      },
      {
        id: 'wallpanel-janur-sekat-ganda',
        name: 'JANUR Wallpanel 4 Nat & 9 Nat (Versi Sekat Ganda)',
        slug: 'wallpanel-janur-sekat-ganda',
        categorySlug: 'wall-panel',
        entityKind: 'brand-series',
        brandLabel: 'JANUR',
        brandVerification: 'verified',
        readiness: {
          tier: 'ready_for_series',
          seriesPageReadiness: 'ready',
          productDetailReadiness: 'not_ready',
          indexability: 'index',
        },
        summary:
          'Panel dinding bermerek JANUR lebar 30 cm dengan konstruksi rongga Sekat Ganda serta pilihan ketebalan 9 mm dan 10 mm.',
        description:
          'Hadir dalam dua gaya garis profil: WP4 Series (4 Nat) untuk tampilan garis lebar modern dan WP9 Series (9 Nat) untuk tekstur garis rapat simetris.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-wall-panel-030',
            src: '/assets/images/catalog/katalog-plafon-pvc-wall-panel-030-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-wall-panel-030-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-wall-panel-030-960w.webp 960w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog JANUR Wall Panel Versi Sekat Ganda ketebalan 9mm dan 10mm',
            width: 640,
            height: 1138,
            fit: 'contain',
          },
          {
            assetId: 'katalog-plafon-pvc-wall-panel-027',
            src: '/assets/images/catalog/katalog-plafon-pvc-wall-panel-027-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-wall-panel-027-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-wall-panel-027-960w.webp 960w',
            sizes: '(max-width: 767px) 50vw, 20vw',
            alt: 'Katalog JANUR Wall Panel 9 Nat dan 4 Nat lebar 30cm',
            width: 640,
            height: 1138,
            fit: 'contain',
          },
          {
            assetId: 'katalog-plafon-pvc-wall-panel-022',
            src: '/assets/images/catalog/katalog-plafon-pvc-wall-panel-022-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-wall-panel-022-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-wall-panel-022-960w.webp 960w',
            sizes: '(max-width: 767px) 50vw, 20vw',
            alt: 'Pilihan kode WP4-001 hingga WP4-003 dan WP9-001 hingga WP9-003 JANUR',
            width: 640,
            height: 1138,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Merek & Struktur',
            value: 'JANUR — Versi Sekat Ganda',
            verification: 'verified',
            source: 'katalog-plafon-pvc-wall-panel-030',
          },
          {
            label: 'Lebar & Ketebalan',
            value: 'Lebar 30 cm · Tebal 9 mm & 10 mm',
            verification: 'verified',
            source: 'katalog-plafon-pvc-wall-panel-030',
          },
          {
            label: 'Kode Motif Tercatat',
            value: 'WP4-001, WP4-002, WP4-003, WP9-001, WP9-002, WP9-003',
            verification: 'verified',
            source: 'katalog-plafon-pvc-wall-panel-022',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Tanyakan pilihan tebal 9 mm atau 10 mm sesuai kebutuhan dinding',
        whatsappHref: makeWaLink('JANUR Wallpanel 4 Nat / 9 Nat Versi Sekat Ganda'),
        sourceReferences: [
          'katalog-plafon-pvc-wall-panel-030',
          'katalog-plafon-pvc-wall-panel-027',
          'katalog-plafon-pvc-wall-panel-022',
        ],
      },
      {
        id: 'wallpanel-laminate-30600',
        name: 'Seri Wallboard 1-30601 s.d. 1-30633 & Seri Laminate',
        slug: 'wallpanel-laminate-30600',
        categorySlug: 'wall-panel',
        entityKind: 'code-series',
        brandLabel: 'Seri 1-306xx & Laminate',
        brandVerification: 'partial',
        readiness: {
          tier: 'category_page_only',
          seriesPageReadiness: 'not_ready',
          productDetailReadiness: 'not_ready',
          indexability: 'noindex',
        },
        summary:
          'Koleksi lembar motif Wallboard bernomor seri 1-30601 hingga 1-30633 bersama pilihan Series Laminate bernuansa batu alam dan panel interior.',
        description:
          'Memudahkan arsitek, aplikator, dan pemilik rumah memilih variasi warna urat marmer, abu-abu netral, serta permukaan bertekstur halus melalui kode katalog langsung.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-plafon-pvc-017',
            src: '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-017-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-plafon-pvc-017-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-plafon-pvc-017-960w.webp 960w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog Series Wallboard kode 1-30601 sampai 1-30633 dan Series Laminate',
            width: 640,
            height: 906,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Rentang Kode Wallboard',
            value: '1-30601, 1-30603, 1-30613 s.d. 1-30633 (sesuai sampel katalog)',
            verification: 'verified',
            source: 'katalog-plafon-pvc-plafon-pvc-017',
          },
          {
            label: 'Grup Tambahan',
            value: 'Series Laminate pada lembar yang sama',
            verification: 'verified',
            source: 'katalog-plafon-pvc-plafon-pvc-017',
          },
          {
            label: 'Dimensi Spesifik',
            value: 'Konfirmasi panjang & lebar panel aktual via sales',
            verification: 'partial',
            source: 'katalog-plafon-pvc-plafon-pvc-017',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Sebutkan nomor kode motif saat menghubungi sales HQ Delanggu',
        whatsappHref: makeWaLink('Wallboard seri kode 1-306xx atau Series Laminate'),
        sourceReferences: ['katalog-plafon-pvc-plafon-pvc-017'],
      },
    ],
    relatedEyebrow: 'Kombinasi Material Dinding & Langit-Langit',
    relatedHeading: 'Kategori Interior yang Berpasangan',
    relatedDescription:
      'Panel dinding sering dikombinasikan dengan profil kayu komposit bergerigi (WPC) atau bingkai lis dinding agar transisi antar-ruang lebih rapi.',
    relatedCategories: [
      {
        name: 'WPC',
        slug: 'wpc',
        href: '/produk/wpc/',
        relationshipReason:
          'Padukan Wallboard bidang datar bersama kisi-kisi fluted WPC J-Series untuk aksen backdrop TV dan dinding utama.',
        whatsappHref: makeWaLink('kombinasi Wall Panel dan WPC Fluted'),
      },
      {
        name: 'Wall Moulding',
        slug: 'wall-moulding',
        href: '/produk/wall-moulding/',
        relationshipReason:
          'Lis Pigura dan Siku JANUR merapikan sudut serta pembingkaian sambungan wall panel.',
        whatsappHref: makeWaLink('kombinasi Wall Panel dan Lis Wall Moulding'),
      },
      {
        name: 'Plafon PVC',
        slug: 'plafon-pvc',
        href: '/produk/plafon-pvc/',
        relationshipReason:
          'Samakan nuansa motif dinding dengan papan langit-langit Plafon PVC pada proyek interior lengkap.',
        whatsappHref: makeWaLink('paket Plafon PVC dan Wall Panel'),
      },
    ],
    faqEyebrow: 'Panduan Wall Panel',
    faqHeading: 'Pertanyaan Umum tentang Wall Panel & Wallboard',
    faqEntries: [
      {
        question: 'Apa perbedaan Wallboard 40 cm dan JANUR Wallpanel Sekat Ganda?',
        answer:
          'Wallboard 40 cm (panjang 2,95 m) memberikan penampang lebar rata untuk motif marmer/tekstur seperti DFX-879-8 dan X-527-A-201, sedangkan JANUR Wallpanel memiliki lebar 30 cm dengan profil beralur 4 Nat atau 9 Nat dan struktur sekat ganda tebal 9 mm atau 10 mm.',
      },
      {
        question: 'Kode motif apa saja yang tercantum pada seri JANUR 4 Nat & 9 Nat?',
        answer:
          'Katalog JANUR mencatat kode WP4-001, WP4-002, WP4-003 (4 Nat) dan WP9-001, WP9-002, WP9-003 (9 Nat), tersedia dalam variasi ketebalan 9 mm maupun 10 mm.',
      },
      {
        question: 'Bagaimana memastikan ketersediaan kode Wallboard sebelum pembelian proyek?',
        answer:
          'Kirimkan foto atau nomor kode motif pilihan (misalnya DFX-879-8, WP9-002, atau 1-30633) ke WhatsApp resmi Griya Alfath di 0821-5724-9454 untuk pengecekan stok gudang Delanggu.',
      },
    ],
    bannerTitle: 'Perlu Hitung Kebutuhan Lembar Wall Panel untuk Bidang Dinding?',
    bannerDescription:
      'Sampaikan panjang dan tinggi dinding beserta pilihan seri (Wallboard 40 cm atau JANUR 30 cm) agar kami bantu siapkan rincian penawaran material.',
    bannerCtaLabel: 'Hitung Kebutuhan Wall Panel via WhatsApp',
    whatsappHref: makeWaLink('pengadaan Wall Panel dan Wallboard PVC'),
  },
  {
    slug: 'wall-moulding',
    name: getCanonicalCategoryBySlug('wall-moulding').name,
    roleBadge: 'Lis Pigura & Bingkai Dinding',
    title: 'Katalog Wall Moulding & Lis Pigura JANUR (3 cm–12 cm) | Griya Alfath',
    description:
      'Daftar profil Lis Pigura, Siku 3/L, dan Wall Moulding merek JANUR di Griya Alfath: panjang batang 4 meter dan 3 meter dengan lebar 3 cm, 4 cm, 5,5 cm, 6 cm, 8 cm, dan 12 cm.',
    canonicalPath: getCanonicalCategoryBySlug('wall-moulding').href,
    ogImage:
      'https://griyaalfath.com/assets/images/portfolio/plafon-pvc-solo-lis-molding-100-640w.webp',
    heroHeading: 'Katalog Wall Moulding & Lis Pigura JANUR',
    heroLead:
      'Profil lis dekoratif bermerek JANUR untuk pembingkaian panel dinding gaya klasik-modern maupun penutup sudut interior—tersedia mulai ukuran ramping 3 cm hingga profil lebar 12 cm.',
    heroCtaLabel: 'Lihat Profil & Ukuran Lis',
    guideEyebrow: 'Panduan Ukuran Profil',
    guideHeading: 'Memilih Lebar Lis & Panjang Batang JANUR',
    guideText:
      'Perhatikan perbedaan panjang batang antar-seri pada brosur JANUR: Siku 3/L dan Lis Pigura 3–12 cm memiliki panjang 4 meter per batang, sedangkan Wall Moulding J-YTY & J-YTB tercatat sepanjang 3 meter.',
    listingEyebrow: 'Seri & Sampel Fisik Terverifikasi',
    listingHeading: 'Koleksi Siku, Lis Pigura & Wall Moulding JANUR',
    listingDescription:
      'Mencakup seluruh seri kode JANUR yang terverifikasi bersama dokumentasi foto sampel fisik batang putih kode JANUR 055-W dari gudang.',
    specMatrixEyebrow: 'Matriks Lebar & Panjang',
    specMatrixHeading: 'Peta Profil JANUR Berdasarkan Dimensi Brosur',
    specMatrixDescription:
      'Gunakan perbandingan ukuran ini untuk menentukan proporsi bingkai dinding atau list sudut yang sesuai tinggi ruangan.',
    specHighlights: [
      {
        label: 'Siku 3 & Siku L',
        value: '3 cm × 4 meter',
        note: 'Kode V-A s.d. VP-WG & L-W s.d. L-A3 untuk siku luar/sudut.',
      },
      {
        label: 'Lis Pigura Menengah',
        value: '3 · 4 · 5,5 cm × 4 m',
        note: 'Termasuk sampel fisik putih tipe JANUR 055-W (5,5 cm).',
      },
      {
        label: 'Lis Pigura Lebar',
        value: '6 · 8 · 12 cm × 4 m',
        note: 'Kode bingkai bidang lebar seperti 060, 080, dan 120 series.',
      },
      {
        label: 'Wall Moulding J-Series',
        value: '3 s.d. 6 cm × 3 meter',
        note: 'Profil molding dinding tipe J-YTY dan J-YTB berpanjang 3 meter.',
      },
    ],
    records: [
      {
        id: 'wallmoulding-janur-siku',
        name: 'JANUR Siku 3 & Siku L Series (Panjang 4 Meter)',
        slug: 'wallmoulding-janur-siku',
        categorySlug: 'wall-moulding',
        entityKind: 'brand-series',
        brandLabel: 'JANUR',
        brandVerification: 'verified',
        readiness: {
          tier: 'category_page_only',
          seriesPageReadiness: 'not_ready',
          productDetailReadiness: 'not_ready',
          indexability: 'noindex',
        },
        summary:
          'Profil penutup sudut dan pinggiran panel JANUR berpenampang siku 3 cm dengan panjang 4 meter per batang dalam varian warna polos, kayu, dan aksen garis emas.',
        description:
          'Digunakan untuk merapikan sambungan sudut luar dinding, tepian panel WPC/wallboard, maupun pengaman ujung partisi interior.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-lis-molding-013',
            src: '/assets/images/catalog/katalog-plafon-pvc-lis-molding-013-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-lis-molding-013-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-lis-molding-013-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-lis-molding-013-1280w.webp 1280w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog JANUR Lis Pigura Siku 3 dan Siku L panjang 4 meter',
            width: 640,
            height: 929,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Merek & Seri',
            value: 'JANUR — Siku 3 Series & Siku L',
            verification: 'verified',
            source: 'katalog-plafon-pvc-lis-molding-013',
          },
          {
            label: 'Dimensi Tercetak',
            value: 'Lebar 3 cm × Panjang 4 meter',
            verification: 'verified',
            source: 'katalog-plafon-pvc-lis-molding-013',
          },
          {
            label: 'Varian Kode Brosur',
            value: 'V-A..VP-WG dan L-W, L-305, L-A1, L-A2, L-A3',
            verification: 'verified',
            source: 'katalog-plafon-pvc-lis-molding-013',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Tanyakan kesediaan warna siku polos maupun motif serat kayu',
        whatsappHref: makeWaLink('JANUR Siku 3 dan Siku L panjang 4 meter'),
        sourceReferences: ['katalog-plafon-pvc-lis-molding-013'],
      },
      {
        id: 'wallmoulding-janur-pigura-3-4-55',
        name: 'JANUR Lis Pigura 3, 4 & 5,5 cm + Sampel Fisik 055-W',
        slug: 'wallmoulding-janur-pigura-3-4-55',
        categorySlug: 'wall-moulding',
        entityKind: 'field-sample',
        brandLabel: 'JANUR',
        brandVerification: 'verified',
        readiness: {
          tier: 'category_page_only',
          seriesPageReadiness: 'not_ready',
          productDetailReadiness: 'not_ready',
          indexability: 'noindex',
        },
        summary:
          'Koleksi Lis Pigura JANUR berlebar 3 cm, 4 cm, dan 5,5 cm sepanjang 4 meter, lengkap dengan dokumentasi sampel fisik putih JANUR 055-W.',
        description:
          'Menampilkan profil cekung-cembung berlekuk untuk pembingkaian panel dinding ruang tamu, koridor, dan kamar tidur dengan hasil potongan sudut 45 derajat yang bersih.',
        images: [
          {
            assetId: 'plafon-pvc-solo-lis-molding-100',
            src: '/assets/images/portfolio/plafon-pvc-solo-lis-molding-100-640w.webp',
            srcset:
              '/assets/images/portfolio/plafon-pvc-solo-lis-molding-100-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-lis-molding-100-960w.webp 960w, /assets/images/portfolio/plafon-pvc-solo-lis-molding-100-1280w.webp 1280w, /assets/images/portfolio/plafon-pvc-solo-lis-molding-100-1920w.webp 1920w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Sampel fisik Lis Pigura putih JANUR kode 055-W lebar 5,5 cm',
            width: 640,
            height: 360,
            fit: 'cover',
          },
          {
            assetId: 'katalog-plafon-pvc-lis-molding-006',
            src: '/assets/images/catalog/katalog-plafon-pvc-lis-molding-006-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-lis-molding-006-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-lis-molding-006-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-lis-molding-006-1280w.webp 1280w',
            sizes: '(max-width: 767px) 50vw, 20vw',
            alt: 'Katalog JANUR Lis Pigura 3cm, 4cm, dan 5.5cm panjang 4 meter',
            width: 640,
            height: 929,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Merek & Kode Sampel',
            value: 'JANUR — Fisik terfoto: JANUR 055-W (5,5 cm putih)',
            verification: 'verified',
            source: 'plafon-pvc-solo-lis-molding-100',
          },
          {
            label: 'Pilihan Lebar Brosur',
            value: '3 cm, 4 cm, dan 5,5 cm (panjang batang 4 meter)',
            verification: 'verified',
            source: 'katalog-plafon-pvc-lis-molding-006',
          },
          {
            label: 'Varian Finishing',
            value: 'Putih polos, putih aksen garis gold, serta motif kayu',
            verification: 'verified',
            source: 'katalog-plafon-pvc-lis-molding-006',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Tanyakan jumlah stok batang JANUR 055-W dan ukuran 3/4 cm via WhatsApp',
        whatsappHref: makeWaLink('JANUR Lis Pigura 3cm / 4cm / 5.5cm (termasuk 055-W)'),
        sourceReferences: [
          'plafon-pvc-solo-lis-molding-100',
          'katalog-plafon-pvc-lis-molding-006',
        ],
      },
      {
        id: 'wallmoulding-janur-6-8-12-moulding',
        name: 'JANUR Lis Pigura 6/8/12 cm & Wall Moulding J-YTY / J-YTB',
        slug: 'wallmoulding-janur-6-8-12-moulding',
        categorySlug: 'wall-moulding',
        entityKind: 'brand-series',
        brandLabel: 'JANUR',
        brandVerification: 'verified',
        readiness: {
          tier: 'ready_for_series',
          seriesPageReadiness: 'ready',
          productDetailReadiness: 'not_ready',
          indexability: 'index',
        },
        summary:
          'Varian lis bingkai lebar 6 cm, 8 cm, hingga 12 cm (panjang 4 meter) bersama profil Wall Moulding tipe J-YTY dan J-YTB panjang 3 meter.',
        description:
          'Memberikan kesan bingkai lebih tegas untuk dinding ruangan berplafon tinggi, aula, lobi kantor, maupun area komersial.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-lis-molding-003',
            src: '/assets/images/catalog/katalog-plafon-pvc-lis-molding-003-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-lis-molding-003-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-lis-molding-003-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-lis-molding-003-1280w.webp 1280w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog JANUR Lis Pigura ukuran 6cm dan 8cm panjang 4 meter',
            width: 640,
            height: 929,
            fit: 'contain',
          },
          {
            assetId: 'katalog-plafon-pvc-lis-molding-016',
            src: '/assets/images/catalog/katalog-plafon-pvc-lis-molding-016-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-lis-molding-016-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-lis-molding-016-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-lis-molding-016-1280w.webp 1280w',
            sizes: '(max-width: 767px) 50vw, 20vw',
            alt: 'Katalog JANUR Lis Pigura 12cm 4 meter dan Wall Moulding J-YTY/J-YTB 3 meter',
            width: 640,
            height: 929,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Lis Pigura 6, 8 & 12 cm',
            value: 'Panjang 4 meter (seri 060, 080, 120 pada katalog JANUR)',
            verification: 'verified',
            source: 'katalog-plafon-pvc-lis-molding-003',
          },
          {
            label: 'Wall Moulding J-YTY / J-YTB',
            value: 'Panjang 3 meter · Lebar 3 cm, 4 cm, 5,5 cm, dan 6 cm',
            verification: 'verified',
            source: 'katalog-plafon-pvc-lis-molding-016',
          },
          {
            label: 'Karakter Visual',
            value: 'Opsi putih polos maupun trim gold/emas untuk aksen klasik',
            verification: 'verified',
            source: 'katalog-plafon-pvc-lis-molding-003',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Pastikan memilih panjang batang (3m vs 4m) sebelum memesan',
        whatsappHref: makeWaLink('JANUR Lis Pigura 6/8/12 cm atau Wall Moulding J-YTY/J-YTB'),
        sourceReferences: ['katalog-plafon-pvc-lis-molding-003', 'katalog-plafon-pvc-lis-molding-016'],
      },
    ],
    relatedEyebrow: 'Keserasian Material Interior',
    relatedHeading: 'Kategori Lain untuk Dinding & Plafon',
    relatedDescription:
      'Wall Moulding dan Lis Pigura sering dibeli bersamaan dengan panel dinding atau papan plafon agar warna dan detail pinggiran seragam.',
    relatedCategories: [
      {
        name: 'Wall Panel',
        slug: 'wall-panel',
        href: '/produk/wall-panel/',
        relationshipReason:
          'Bingkai Wall Moulding menyatu dengan pemasangan Wallboard 40 cm maupun JANUR Wallpanel.',
        whatsappHref: makeWaLink('paket Wall Moulding dan Wall Panel'),
      },
      {
        name: 'WPC',
        slug: 'wpc',
        href: '/produk/wpc/',
        relationshipReason:
          'Gunakan Lis Siku 3 / Siku L JANUR sebagai penutup ujung samping kisi-kisi panel WPC.',
        whatsappHref: makeWaLink('lis penutup Siku untuk pemasangan WPC'),
      },
      {
        name: 'Plafon PVC',
        slug: 'plafon-pvc',
        href: '/produk/plafon-pvc/',
        relationshipReason:
          'Padukan bingkai dinding dengan material Plafon PVC guna menyatukan konsep interior ruangan.',
        whatsappHref: makeWaLink('kombinasi Wall Moulding dan Plafon PVC'),
      },
    ],
    faqEyebrow: 'Informasi Wall Moulding',
    faqHeading: 'Pertanyaan Umum tentang Lis Pigura & Wall Moulding',
    faqEntries: [
      {
        question: 'Mengapa panjang batang pada katalog JANUR ada yang 4 meter dan 3 meter?',
        answer:
          'Pada brosur terverifikasi JANUR, seri Siku 3, Siku L, serta Lis Pigura ukuran 3 cm hingga 12 cm memiliki panjang batang 4 meter, sedangkan profil Wall Moulding seri J-YTY dan J-YTB tertera panjang 3 meter.',
      },
      {
        question: 'Apakah kode JANUR 055-W tersedia sebagai profil putih polos?',
        answer:
          'Ya. Dokumentasi sampel fisik gudang menunjukkan profil JANUR 055-W berwarna putih polos dengan lebar 5,5 cm.',
      },
      {
        question: 'Lebar lis apa saja yang tercatat dalam katalog?',
        answer:
          'Untuk Lis Pigura tercatat pilihan lebar 3 cm, 4 cm, 5,5 cm, 6 cm, 8 cm, dan 12 cm; sedangkan Siku 3/L berlebar 3 cm dan Wall Moulding J-YTY/J-YTB tersedia ukuran 3, 4, 5,5, dan 6 cm.',
      },
    ],
    bannerTitle: 'Siapkan Estimasi Batang Wall Moulding Sesuai Pola Dinding Anda',
    bannerDescription:
      'Kirimkan sketsa kotak bingkai atau ukuran bidang dinding agar tim Griya Alfath bantu menghitung jumlah batang 3 meter maupun 4 meter.',
    bannerCtaLabel: 'Konsultasi Wall Moulding via WhatsApp',
    whatsappHref: makeWaLink('kategori Wall Moulding dan Lis Pigura JANUR'),
  },
  {
    slug: 'wpc',
    name: getCanonicalCategoryBySlug('wpc').name,
    roleBadge: 'Wood Plastic Composite (Fluted)',
    title: 'Katalog WPC Panel Dinding & Kisi-Kisi JANUR J-Series | Griya Alfath',
    description:
      'Koleksi Wood Plastic Composite (WPC) JANUR di Griya Alfath: WPC J-Series J WP160-01 s.d. 30 (16 cm x 2,2 cm x 3 m), Seri J GS15 (15 cm x 3 m), Plint Dinding 8 cm, dan WPC PS Series.',
    canonicalPath: getCanonicalCategoryBySlug('wpc').href,
    ogImage:
      'https://griyaalfath.com/assets/images/portfolio/plafon-pvc-solo-plafon-pvc-117-640w.webp',
    heroHeading: 'Katalog WPC Panel Dinding & Kisi-Kisi JANUR',
    heroLead:
      'Panel komposit Wood Plastic Composite (WPC) berprofil kisi-kisi (fluted) untuk aksen dinding modern, backdrop TV, partisi, dan plint bawah dinding—didukung seri JANUR J-Series serta foto aplikasi ruangan.',
    heroCtaLabel: 'Lihat Seri & Ukuran WPC',
    guideEyebrow: 'Panduan Ukuran WPC',
    guideHeading: 'Memilih Profil WPC & Plint Dinding',
    guideText:
      'Mayoritas panel WPC JANUR memiliki panjang standar 3 meter per batang dengan variasi lebar 12 cm, 15 cm, hingga 16 cm (seri J WP160 berketebalan profil 2,2 cm), dilengkapi plint dinding 8 cm.',
    listingEyebrow: 'Seri Kode & Aplikasi Nyata',
    listingHeading: 'Koleksi JANUR WPC & Dokumentasi Pemasangan',
    listingDescription:
      'Seluruh rentang kode warna (30 pilihan pada J WP160, 10 pilihan pada J GS15, dan WPC PS Series) disusun sesuai lembar katalog dan dokumentasi ruangan aktual.',
    specMatrixEyebrow: 'Spesifikasi Dimensi WPC',
    specMatrixHeading: 'Perbandingan Ukuran Antar-Seri JANUR WPC',
    specMatrixDescription:
      'Gunakan dimensi tertera di bawah untuk menghitung kebutuhan jumlah batang sesuai lebar bidang dinding proyek.',
    specHighlights: [
      {
        label: 'WPC J-Series (WP160)',
        value: '16 cm × 2,2 cm × 3 m',
        note: 'Tiga puluh varian warna dari J WP160-01 hingga J WP160-30.',
      },
      {
        label: 'WPC Series J GS15',
        value: 'Lebar 15 cm × 3 m',
        note: 'Sepuluh pilihan corak (J GS15-1 hingga J GS15-10).',
      },
      {
        label: 'Plint Dinding JANUR',
        value: 'Lebar 8 cm × 3 m',
        note: 'Kode J PDD08-1 dan J PDD08-2 untuk list kaki dinding.',
      },
      {
        label: 'WPC PS Series',
        value: 'Lebar 12 & 16 cm × 3 m',
        note: 'Kode J WPC12-1, J WPC12-2, dan J WPC16-1 profil ramping.',
      },
    ],
    records: [
      {
        id: 'wpc-janur-j-series',
        name: 'JANUR WPC J-Series (J WP160-01 s.d. J WP160-30)',
        slug: 'wpc-janur-j-series',
        categorySlug: 'wpc',
        entityKind: 'brand-series',
        brandLabel: 'JANUR WPC',
        brandVerification: 'verified',
        readiness: {
          tier: 'ready_for_series',
          seriesPageReadiness: 'ready',
          productDetailReadiness: 'not_ready',
          indexability: 'index',
        },
        summary:
          'Lini lengkap panel fluted JANUR J-Series sebanyak 30 pilihan corak kayu dan solid berdimensi standar 16 cm x 2,2 cm x 3 meter.',
        description:
          'Mencakup nuansa kayu jati terang, walnut, abu arang, putih bersih, hingga hitam matte untuk dinding aksen ruang keluarga, kamar tidur, resepsionis, maupun kafe.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-wall-panel-012',
            src: '/assets/images/catalog/katalog-plafon-pvc-wall-panel-012-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-wall-panel-012-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-wall-panel-012-960w.webp 960w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog JANUR WPC J-Series kode J WP160-01 hingga J WP160-16',
            width: 640,
            height: 1138,
            fit: 'contain',
          },
          {
            assetId: 'katalog-plafon-pvc-wall-panel-015',
            src: '/assets/images/catalog/katalog-plafon-pvc-wall-panel-015-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-wall-panel-015-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-wall-panel-015-960w.webp 960w',
            sizes: '(max-width: 767px) 50vw, 20vw',
            alt: 'Katalog JANUR WPC J-Series kode J WP160-17 hingga J WP160-30',
            width: 640,
            height: 1138,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Merek & Seri',
            value: 'JANUR Wall Panel WPC — J Series',
            verification: 'verified',
            source: 'katalog-plafon-pvc-wall-panel-012',
          },
          {
            label: 'Dimensi Tercetak',
            value: 'Lebar 16 cm × Tebal 2,2 cm × Panjang 3 meter',
            verification: 'verified',
            source: 'katalog-plafon-pvc-wall-panel-012',
          },
          {
            label: 'Rentang Kode Motif',
            value: 'J WP160-01 sampai dengan J WP160-30 (30 kode warna)',
            verification: 'verified',
            source: 'katalog-plafon-pvc-wall-panel-015',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Cek ketersediaan kode J WP160-01..30 & pengemasan dus via WhatsApp',
        whatsappHref: makeWaLink('WPC JANUR J-Series (J WP160-01 s.d. J WP160-30)'),
        sourceReferences: [
          'katalog-plafon-pvc-wall-panel-012',
          'katalog-plafon-pvc-wall-panel-015',
        ],
      },
      {
        id: 'wpc-janur-gs15-plint',
        name: 'JANUR WPC Series J GS15 & Plint Dinding J PDD08',
        slug: 'wpc-janur-gs15-plint',
        categorySlug: 'wpc',
        entityKind: 'brand-series',
        brandLabel: 'JANUR WPC',
        brandVerification: 'verified',
        readiness: {
          tier: 'category_page_only',
          seriesPageReadiness: 'not_ready',
          productDetailReadiness: 'not_ready',
          indexability: 'noindex',
        },
        summary:
          'Variasi profil kisi WPC JANUR lebar 15 cm (kode J GS15-1 hingga J GS15-10) disertai komponen Plint Dinding lebar 8 cm berkode J PDD08-1 dan J PDD08-2.',
        description:
          'Plint dinding membantu melindungi sambungan bagian bawah dinding terhadap benturan ringan maupun kelembapan lantai sekaligus merapikan pertemuan lantai dan panel WPC.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-wall-panel-042',
            src: '/assets/images/catalog/katalog-plafon-pvc-wall-panel-042-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-wall-panel-042-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-wall-panel-042-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-wall-panel-042-1280w.webp 1280w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog JANUR WPC J GS15-1 hingga J GS15-10 dan Plint Dinding J PDD08-1/2',
            width: 640,
            height: 929,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Seri J GS15',
            value: 'J GS15-1 s.d. J GS15-10 · Panjang 3 m, Lebar 15 cm',
            verification: 'verified',
            source: 'katalog-plafon-pvc-wall-panel-042',
          },
          {
            label: 'Plint Dinding',
            value: 'J PDD08-1 & J PDD08-2 · Panjang 3 m, Lebar 8 cm',
            verification: 'verified',
            source: 'katalog-plafon-pvc-wall-panel-042',
          },
          {
            label: 'Finishing Plint',
            value: 'Abu-abu matte (PDD08-1) & serat kayu natural (PDD08-2)',
            verification: 'verified',
            source: 'katalog-plafon-pvc-wall-panel-042',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Tanyakan kesediaan seri J GS15 & Plint Dinding 8 cm via sales',
        whatsappHref: makeWaLink('WPC JANUR J GS15 atau Plint Dinding J PDD08'),
        sourceReferences: ['katalog-plafon-pvc-wall-panel-042'],
      },
      {
        id: 'wpc-ps-series-aplikasi-interior',
        name: 'WPC PS Series (J WPC12 / J WPC16) & Dokumentasi Aplikasi Interior',
        slug: 'wpc-ps-series-aplikasi-interior',
        categorySlug: 'wpc',
        entityKind: 'field-sample',
        brandLabel: 'JANUR WPC PS Series',
        brandVerification: 'verified',
        readiness: {
          tier: 'category_page_only',
          seriesPageReadiness: 'not_ready',
          productDetailReadiness: 'not_ready',
          indexability: 'noindex',
        },
        summary:
          'Profil WPC PS Series bermerek JANUR ukuran 12 cm dan 16 cm (panjang 3 meter) lengkap bersama dokumentasi pemasangan panel fluted di area tangga interior.',
        description:
          'Foto aplikasi lapangan memperlihatkan bagaimana garis kisi vertikal WPC memanjangkan kesan visual ketinggian dinding bila dipadukan bersama plafon PVC dan lis tepi.',
        images: [
          {
            assetId: 'plafon-pvc-solo-plafon-pvc-117',
            src: '/assets/images/portfolio/plafon-pvc-solo-plafon-pvc-117-640w.webp',
            srcset:
              '/assets/images/portfolio/plafon-pvc-solo-plafon-pvc-117-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-plafon-pvc-117-960w.webp 960w, /assets/images/portfolio/plafon-pvc-solo-plafon-pvc-117-1280w.webp 1280w, /assets/images/portfolio/plafon-pvc-solo-plafon-pvc-117-1920w.webp 1920w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Aplikasi terpasang panel kisi WPC serat kayu pada dinding area tangga interior',
            width: 640,
            height: 853,
            fit: 'cover',
          },
          {
            assetId: 'katalog-plafon-pvc-lis-molding-016',
            src: '/assets/images/catalog/katalog-plafon-pvc-lis-molding-016-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-lis-molding-016-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-lis-molding-016-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-lis-molding-016-1280w.webp 1280w',
            sizes: '(max-width: 767px) 50vw, 20vw',
            alt: 'Katalog WPC PS Series J WPC12-1, J WPC12-2, dan J WPC16-1 panjang 3 meter',
            width: 640,
            height: 929,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Kode WPC PS Series',
            value: 'J WPC12-1, J WPC12-2 (lebar 12 cm) & J WPC16-1 (lebar 16 cm)',
            verification: 'verified',
            source: 'katalog-plafon-pvc-lis-molding-016',
          },
          {
            label: 'Panjang Batang',
            value: '3 meter',
            verification: 'verified',
            source: 'katalog-plafon-pvc-lis-molding-016',
          },
          {
            label: 'Referensi Foto Proyek',
            value: 'Aplikasi terpasang dinding interior area tangga hunian',
            verification: 'verified',
            source: 'plafon-pvc-solo-plafon-pvc-117',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Tanyakan kesesuaian kode warna & aksesoris klip/lis penutup tepi WPC',
        whatsappHref: makeWaLink('WPC PS Series J WPC12 / J WPC16'),
        sourceReferences: [
          'plafon-pvc-solo-plafon-pvc-117',
          'katalog-plafon-pvc-lis-molding-016',
        ],
      },
    ],
    relatedEyebrow: 'Kombinasi Desain Interior',
    relatedHeading: 'Material Pasangan untuk Aksen Dinding WPC',
    relatedDescription:
      'Pemasangan panel WPC umumnya membutuhkan lis tepi samping dan sering dikombinasikan bersama panel dinding marmer atau plafon PVC.',
    relatedCategories: [
      {
        name: 'Wall Panel',
        slug: 'wall-panel',
        href: '/produk/wall-panel/',
        relationshipReason:
          'Padukan motif marmer Wallboard 40 cm di tengah backdrop dengan bingkai sisi kiri-kanan WPC kisi.',
        whatsappHref: makeWaLink('kombinasi backdrop WPC dan Wallboard 40 cm'),
      },
      {
        name: 'Wall Moulding',
        slug: 'wall-moulding',
        href: '/produk/wall-moulding/',
        relationshipReason:
          'Gunakan Lis Siku 3 / Siku L JANUR sebagai penutup samping bagian tepi WPC.',
        whatsappHref: makeWaLink('Lis Siku penutup tepi panel WPC'),
      },
      {
        name: 'Plafon PVC',
        slug: 'plafon-pvc',
        href: '/produk/plafon-pvc/',
        relationshipReason:
          'Ciptakan kontinuitas warna kayu antara langit-langit Plafon PVC dan dinding WPC.',
        whatsappHref: makeWaLink('paket Plafon PVC dan WPC Wall Panel'),
      },
    ],
    faqEyebrow: 'Panduan WPC',
    faqHeading: 'Pertanyaan Umum tentang Panel WPC JANUR',
    faqEntries: [
      {
        question: 'Berapa ukuran satu batang WPC JANUR J-Series (J WP160)?',
        answer:
          'Pada brosur JANUR WPC J-Series tertera ukuran efektif per batang 16 cm × 2,2 cm dengan panjang 3 meter, tersedia dari kode J WP160-01 hingga J WP160-30.',
      },
      {
        question: 'Apakah tersedia pilihan lebar selain 16 cm dan aksesori pelengkap?',
        answer:
          'Ya. Katalog JANUR juga mencakup seri J GS15 lebar 15 cm × 3 m, WPC PS Series J WPC12 lebar 12 cm × 3 m, serta Plint Dinding J PDD08 lebar 8 cm × 3 m.',
      },
      {
        question: 'Bagaimana cara menghitung jumlah kebutuhan batang WPC untuk satu bidang dinding?',
        answer:
          'Bagikan lebar dinding (dalam cm) dengan lebar panel seri pilihan (12, 15, atau 16 cm) untuk tinggi maksimal 3 meter. Tim sales Griya Alfath siap membantu perhitungan kebutuhan plus cadangan potong via WhatsApp.',
      },
    ],
    bannerTitle: 'Ingin Cek Warna & Jumlah Batang WPC untuk Dinding Anda?',
    bannerDescription:
      'Sebutkan kode J WP160 atau seri WPC pilihan beserta dimensi lebar-tinggi bidang dinding agar tim kami siapkan rincian penawarannya.',
    bannerCtaLabel: 'Konsultasi WPC via WhatsApp',
    whatsappHref: makeWaLink('kategori WPC Wall Panel JANUR'),
  },
  {
    slug: 'baja-ringan',
    name: getCanonicalCategoryBySlug('baja-ringan').name,
    roleBadge: 'Rangka Struktural & Plafon',
    title: 'Katalog Baja Ringan: Kanal C, Reng Asimetris, PEB Kencana & Hollow | Griya Alfath',
    description:
      'Material rangka baja ringan Griya Alfath: Profil Kanal C75 x 0,75 Bukit Truss di gudang, Kanal C & Reng Asimetris Kencana G.550 SNI 4096, layanan PEB/Roll On Site, serta Hollow Kisi-Kisi Motto.',
    canonicalPath: getCanonicalCategoryBySlug('baja-ringan').href,
    ogImage:
      'https://griyaalfath.com/assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-640w.webp',
    heroHeading: 'Katalog Baja Ringan, Reng & Hollow Rangka',
    heroLead:
      'Profil baja ringan bermutu struktural G.550 dan hollow kisi untuk rangka atap kuda-kuda, rangka plafon interior, hingga konstruksi bangunan komersial—mengacu foto stok gudang Bukit Truss, brosur resmi Kencana, dan Motto.',
    heroCtaLabel: 'Lihat Spesifikasi Rangka',
    guideEyebrow: 'Standar Material Struktural',
    guideHeading: 'Membedakan Kanal C, Reng & Hollow Plafon',
    guideText:
      'Kanal C75/C80 bersama Reng Asimetris berperan sebagai struktur kuda-kuda penopang genteng/atap galvalum, sementara profil Hollow Kisi-Kisi difungsikan pada rangka gantung plafon serta partisi kisi.',
    listingEyebrow: 'Stok Gudang & Spesifikasi Pabrikan',
    listingHeading: 'Profil Baja Ringan & Rangka Terverifikasi',
    listingDescription:
      'Seluruh kode ketebalan, mutu tarik baja (G.550 / Mpa), dan acuan SNI pada halaman ini bersumber langsung dari cap fisik profil serta katalog resmi Kencana & Motto.',
    specMatrixEyebrow: 'Ringkasan Teknis Baja Ringan',
    specMatrixHeading: 'Komponen Struktural yang Tersedia',
    specMatrixDescription:
      'Pastikan kebutuhan proyek konstruksi menggunakan ketebalan dan mutu lapisan karat yang sesuai dokumen spesifikasi teknis berikut.',
    specHighlights: [
      {
        label: 'Stok Gudang Bukit Truss',
        value: 'C75 × 0,75 mm',
        note: 'Foto profil kanal C dengan cap marking Bukit Truss 75x0.75.',
      },
      {
        label: 'Kanal C & Reng Kencana',
        value: 'G.550 · SNI BJLAS 4096',
        note: 'Kanal C80 & C75 (0,65–1,0 mm), Reng Asimetris TH 25/30/45, lapis AZ/AS 100.',
      },
      {
        label: 'Kencana PEB & Roll On Site',
        value: '450/550 Mpa · Z220/Z275',
        note: 'Mendukung bentang pabrik/gudang dan pembentukan profil di lokasi.',
      },
      {
        label: 'Hollow Plafon & Kisi',
        value: 'Hollow Kisi-Kisi Motto',
        note: 'Profil kotak/hollow untuk rangka plafon PVC dan kisi dekoratif.',
      },
    ],
    records: [
      {
        id: 'bajaringan-bukit-truss-c75',
        name: 'Kanal C75 × 0,75 Bukit Truss (Dokumentasi Stok Gudang)',
        slug: 'bajaringan-bukit-truss-c75',
        categorySlug: 'baja-ringan',
        entityKind: 'field-sample',
        brandLabel: 'Bukit Truss',
        brandVerification: 'verified',
        readiness: {
          tier: 'category_page_only',
          seriesPageReadiness: 'not_ready',
          productDetailReadiness: 'not_ready',
          indexability: 'noindex',
        },
        summary:
          'Foto aktual tumpukan profil baja ringan Kanal C dengan cap/stamping pabrik Bukit Truss 75x0.75 siap muat untuk rangka atap.',
        description:
          'Bukit Truss hadir sebagai salah satu stok material kanal C standar tebal 0,75 mm yang terverifikasi langsung secara visual di area gudang Griya Alfath.',
        images: [
          {
            assetId: 'plafon-pvc-solo-baja-ringan-092',
            src: '/assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-640w.webp',
            srcset:
              '/assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-640w.webp 640w, /assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-960w.webp 960w, /assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-1280w.webp 1280w, /assets/images/portfolio/plafon-pvc-solo-baja-ringan-092-1920w.webp 1920w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Dokumentasi stok gudang baja ringan Kanal C dengan cap Bukit Truss 75x0.75',
            width: 640,
            height: 360,
            fit: 'cover',
          },
        ],
        attributes: [
          {
            label: 'Merek Tertera',
            value: 'Bukit Truss (embossed / cetak pada batang profil)',
            verification: 'verified',
            source: 'plafon-pvc-solo-baja-ringan-092',
          },
          {
            label: 'Ukuran Tertera',
            value: '75 × 0,75 (Kanal C75 ketebalan 0,75 mm)',
            verification: 'verified',
            source: 'plafon-pvc-solo-baja-ringan-092',
          },
          {
            label: 'Ketersediaan',
            value: 'Cek jumlah ikat/batang harian di HQ Delanggu via WhatsApp',
            verification: 'partial',
            source: 'plafon-pvc-solo-baja-ringan-092',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Konfirmasi stok harian & pengiriman armada proyek di Solo Raya',
        whatsappHref: makeWaLink('Baja Ringan Kanal C Bukit Truss 75x0.75'),
        sourceReferences: ['plafon-pvc-solo-baja-ringan-092'],
      },
      {
        id: 'bajaringan-kencana-kanal-reng',
        name: 'Kencana Kanal C (C80/C75) & Reng Asimetris TH 25/30/45',
        slug: 'bajaringan-kencana-kanal-reng',
        categorySlug: 'baja-ringan',
        entityKind: 'brand-series',
        brandLabel: 'Kencana',
        brandVerification: 'verified',
        readiness: {
          tier: 'ready_for_detail',
          seriesPageReadiness: 'ready',
          productDetailReadiness: 'ready',
          indexability: 'index',
        },
        summary:
          'Rangka atap baja ringan Kencana berstandar SNI BJLAS 4096: 2007/2019 bermutu G.550 dengan lapisan antikarat AZ/AS 100 dan pilihan kanal serta reng lengkap.',
        description:
          'Brosur teknis mencatat varian Kanal C80 (tebal 1,00 dan 0,75 mm) serta Kanal C75 (1,00, 0,75, dan 0,65 mm) untuk struktur kuda-kuda yang berpasangan dengan Reng Asimetris TH 25, TH 30, dan TH 45.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-baja-ringan-037',
            src: '/assets/images/catalog/katalog-plafon-pvc-baja-ringan-037-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-baja-ringan-037-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-baja-ringan-037-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-baja-ringan-037-1280w.webp 1280w, /assets/images/catalog/katalog-plafon-pvc-baja-ringan-037-1920w.webp 1920w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog Produk Kencana Rangka Atap Baja Ringan Kanal C80/C75 dan Reng Asimetris G.550',
            width: 640,
            height: 452,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Standar & Mutu',
            value: 'Material G.550 · SNI BJLAS 4096: 2007/2019 · Lapisan AZ/AS 100',
            verification: 'verified',
            source: 'katalog-plafon-pvc-baja-ringan-037',
          },
          {
            label: 'Varian Kanal C',
            value: 'C80 (1,00 / 0,75 mm) & C75 (1,00 / 0,75 / 0,65 mm)',
            verification: 'verified',
            source: 'katalog-plafon-pvc-baja-ringan-037',
          },
          {
            label: 'Reng Asimetris',
            value: 'TH 25, TH 30, dan TH 45 (panjang standar brosur 6 m)',
            verification: 'verified',
            source: 'katalog-plafon-pvc-baja-ringan-037',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Tanyakan tipe ketebalan C75/C80 & Reng TH yang ready di gudang',
        whatsappHref: makeWaLink('Kencana Rangka Atap Baja Ringan Kanal C & Reng Asimetris'),
        sourceReferences: ['katalog-plafon-pvc-baja-ringan-037'],
      },
      {
        id: 'bajaringan-kencana-peb-rollonsite',
        name: 'Kencana Pre-Engineered Building (PEB) & Fasilitas Roll On Site',
        slug: 'bajaringan-kencana-peb-rollonsite',
        categorySlug: 'baja-ringan',
        entityKind: 'brand-series',
        brandLabel: 'Kencana PEB',
        brandVerification: 'verified',
        readiness: {
          tier: 'category_page_only',
          seriesPageReadiness: 'not_ready',
          productDetailReadiness: 'not_ready',
          indexability: 'noindex',
        },
        summary:
          'Solusi pengadaan struktur baja prarakit Kencana PEB bermutu Yield Strength 450/550 Mpa dan galvanis Z220/Z275 serta dukungan Roll On Site untuk atap bentang panjang.',
        description:
          'Diperuntukkan bagi konstruksi gudang, hanggar, ruko komersial, maupun proyek berskala besar yang memerlukan presisi panjang tanpa sambungan atau sistem rangka baja modular.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-katalog-023',
            src: '/assets/images/catalog/katalog-plafon-pvc-katalog-023-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-katalog-023-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-023-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-katalog-023-1280w.webp 1280w, /assets/images/catalog/katalog-plafon-pvc-katalog-023-1920w.webp 1920w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog Produk Kencana Pre-Engineered Building (PEB) Yield 450/550 Mpa',
            width: 640,
            height: 452,
            fit: 'contain',
          },
          {
            assetId: 'katalog-plafon-pvc-katalog-028',
            src: '/assets/images/catalog/katalog-plafon-pvc-katalog-028-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-katalog-028-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-028-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-katalog-028-1280w.webp 1280w, /assets/images/catalog/katalog-plafon-pvc-katalog-028-1920w.webp 1920w',
            sizes: '(max-width: 767px) 50vw, 20vw',
            alt: 'Katalog Fasilitas Roll On Site Kencana untuk proyek bentang panjang',
            width: 640,
            height: 452,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Spesifikasi PEB',
            value: 'Yield Strength 450 / 550 Mpa · Coating Galvanis Z220 / Z275',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-023',
          },
          {
            label: 'Roll On Site',
            value: 'Mesin cetak profil atap langsung di lokasi proyek skala besar',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-028',
          },
          {
            label: 'Alur Pengadaan',
            value: 'Konsultasi gambar teknis & jadwal pabrikasi melalui sales B2B',
            verification: 'partial',
            source: 'katalog-plafon-pvc-katalog-023',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales B2B',
        stockNotice: 'Pengadaan berdasarkan gambar rencana struktur & kuantitas proyek',
        whatsappHref: makeWaLink('Kencana Pre-Engineered Building (PEB) / Roll On Site'),
        sourceReferences: ['katalog-plafon-pvc-katalog-023', 'katalog-plafon-pvc-katalog-028'],
      },
      {
        id: 'bajaringan-hollow-kisi-motto',
        name: 'Katalog Hollow & Kisi-Kisi Motto',
        slug: 'bajaringan-hollow-kisi-motto',
        categorySlug: 'baja-ringan',
        entityKind: 'brand-series',
        brandLabel: 'Motto',
        brandVerification: 'verified',
        readiness: {
          tier: 'category_page_only',
          seriesPageReadiness: 'not_ready',
          productDetailReadiness: 'not_ready',
          indexability: 'noindex',
        },
        summary:
          'Brosur profil Hollow dan Kisi-Kisi bermerek Motto untuk rangka penggantung plafon interior maupun elemen kisi partisi bangunan.',
        description:
          'Melengkapi pilihan rangka ringan selain kanal C atap, khususnya bagi tukang plafon dan aplikator interior yang memerlukan profil kotak konsisten.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-katalog-031',
            src: '/assets/images/catalog/katalog-plafon-pvc-katalog-031-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-katalog-031-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-031-960w.webp 960w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog Hollow Kisi-Kisi bermerek Motto',
            width: 640,
            height: 906,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Merek Brosur',
            value: 'Motto — Hollow & Kisi-Kisi',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-031',
          },
          {
            label: 'Aplikasi Utama',
            value: 'Rangka plafon interior dan konstruksi kisi dekoratif',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-031',
          },
          {
            label: 'Dimensi Batang',
            value: 'Konfirmasi ukuran penampang (misal 2x4 / 4x4) bersama tim sales',
            verification: 'partial',
            source: 'katalog-plafon-pvc-katalog-031',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Tanyakan variasi dimensi hollow yang ready via WhatsApp',
        whatsappHref: makeWaLink('Hollow dan Kisi-Kisi Motto'),
        sourceReferences: ['katalog-plafon-pvc-katalog-031'],
      },
    ],
    relatedEyebrow: 'Sistem Atap & Pengikat',
    relatedHeading: 'Material Pasangan Rangka Baja Ringan',
    relatedDescription:
      'Struktur rangka baja ringan bekerja satu sistem bersama penutup atap galvalum, sekrup pengikat Kencana, serta rangka plafon ruangan di bawahnya.',
    relatedCategories: [
      {
        name: 'Galvalum',
        slug: 'galvalum',
        href: '/produk/galvalum/',
        relationshipReason:
          'Padukan Kanal C & Reng Kencana dengan penutup Atap Ecoclip, Ecosnap, Genteng Metal, atau Genteng Rocky.',
        whatsappHref: makeWaLink('paket Rangka Baja Ringan dan Atap Galvalum Kencana'),
      },
      {
        name: 'Aksesoris Plafon',
        slug: 'aksesoris-plafon',
        href: '/produk/aksesoris-plafon/',
        relationshipReason:
          'Lengkapi sambungan rangka dengan Baut SDS (8x13–12x50) dan Waferhead Kencana serta Wire Mesh SNI.',
        whatsappHref: makeWaLink('Baut SDS Kencana untuk rangka Baja Ringan'),
      },
      {
        name: 'Plafon PVC',
        slug: 'plafon-pvc',
        href: '/produk/plafon-pvc/',
        relationshipReason:
          'Gunakan rangka hollow plafon bersama papan Plafon PVC untuk penyelesaian langit-langit bagian dalam.',
        whatsappHref: makeWaLink('paket Rangka Hollow dan Plafon PVC'),
      },
    ],
    faqEyebrow: 'Pertanyaan Teknis Rangka',
    faqHeading: 'Pertanyaan Umum tentang Baja Ringan',
    faqEntries: [
      {
        question: 'Apa arti spesifikasi G.550 dan SNI BJLAS 4096 pada brosur Kencana?',
        answer:
          'G.550 menunjukkan tingkat tegangan leleh minimum baja canai dingin sebesar 550 Mpa, sedangkan SNI BJLAS 4096: 2007/2019 dan AZ/AS 100 mengacu pada standar nasional bahan pelapisan baja lembaran aluminium-seng pada katalog Kencana.',
      },
      {
        question: 'Apakah profil Kanal C tersedia langsung di stok gudang?',
        answer:
          'Ya, dokumentasi gudang menunjukkan profil Bukit Truss Kanal C75 x 0,75 tersedia secara fisik. Untuk pilihan tebal lain dari Kencana (C75 / C80 serta Reng TH 25/30/45), hubungi WhatsApp sales guna mengecek stok harian.',
      },
      {
        question: 'Apakah Griya Alfath melayani kebutuhan baja ringan untuk bangunan proyek gudang/pabrik?',
        answer:
          'Ya, kami melayani konsultasi pengadaan B2B maupun kebutuhan Kencana Pre-Engineered Building (PEB) dan informasi fasilitas Roll On Site sesuai jadwal dan kebutuhan proyek.',
      },
    ],
    bannerTitle: 'Siapkan Daftar Kebutuhan Batang Kanal C, Reng, atau Hollow Anda',
    bannerDescription:
      'Kirimkan rincian panjang bentang atap, ketebalan yang diinginkan (0,65–1,00 mm), atau BOQ proyek Anda kepada tim Griya Alfath.',
    bannerCtaLabel: 'Minta Penawaran Baja Ringan',
    whatsappHref: makeWaLink('pengadaan Baja Ringan Kanal C, Reng & Hollow'),
  },
  {
    slug: 'galvalum',
    name: getCanonicalCategoryBySlug('galvalum').name,
    roleBadge: 'Penutup Atap & Genteng Metal',
    title: 'Katalog Atap Galvalum & Genteng Metal Kencana (Zinium G.550) | Griya Alfath',
    description:
      'Koleksi penutup atap Kencana di Griya Alfath: Atap Ecoclip & Ecosnap tanpa baut (Zinium G.550, 0,45 mm TCT), Genteng Metal Klasik/Tora Tora/Cakra (770x800 mm), serta Genteng Rocky & Nok.',
    canonicalPath: getCanonicalCategoryBySlug('galvalum').href,
    ogImage:
      'https://griyaalfath.com/assets/images/catalog/katalog-plafon-pvc-katalog-044-640w.webp',
    heroHeading: 'Katalog Atap Galvalum & Genteng Metal Kencana',
    heroLead:
      'Solusi penutup atap baja lapis aluminium-seng Zinium bermerek Kencana untuk hunian, kanopi, maupun bangunan gudang—meliputi sistem atap kunci tanpa baut (boltless) Ecoclip & Ecosnap serta Genteng Metal dan Genteng Rocky.',
    heroCtaLabel: 'Lihat Pilihan Atap Kencana',
    guideEyebrow: 'Panduan Pemilihan Atap',
    guideHeading: 'Atap Bentang Panjang vs Genteng Metal Lembaran',
    guideText:
      'Pilih sistem Ecoclip/Ecosnap untuk atap panjang dengan sambungan kunci tersembunyi tanpa penetrasi baut di permukaan gelombang, atau Genteng Metal / Rocky bila mengutamakan profil berundak khas genteng.',
    listingEyebrow: 'Seri Atap Terverifikasi',
    listingHeading: 'Koleksi Atap Ecoclip, Ecosnap, Genteng Metal & Rocky',
    listingDescription:
      'Data lebar efektif, tinggi gelombang, jarak reng, kemiringan minimal, serta pilihan aksesoris nok diambil langsung dari brosur Kencana.',
    specMatrixEyebrow: 'Perbandingan Teknis Profil Atap',
    specMatrixHeading: 'Spesifikasi Utama Seri Atap Kencana',
    specMatrixDescription:
      'Bandingkan karakteristik gelombang dan jarak reng setiap tipe atap Kencana sebelum menghitung kebutuhan material penutup.',
    specHighlights: [
      {
        label: 'Kencana Ecoclip',
        value: '690 / 1000 mm efektif',
        note: 'Tinggi gelombang 37 mm · Zinium G.550 0,45 mm TCT (Boltless).',
      },
      {
        label: 'Kencana Ecosnap',
        value: '445 mm efektif',
        note: 'Tinggi gelombang 40 mm · Zinium G.550 0,45 mm TCT (Boltless).',
      },
      {
        label: 'Genteng Metal Kencana',
        value: '770 × 800 mm · ±1,5 kg',
        note: 'Seri Klasik, Tora Tora, Cakra · Jarak reng 385 mm · Sudut 5°–90°.',
      },
      {
        label: 'Genteng Rocky & Nok',
        value: '800 mm · 6 Warna',
        note: 'Dilengkapi aksesoris Nok Segitiga dan Nok Bulat Kencana.',
      },
    ],
    records: [
      {
        id: 'galvalum-kencana-ecoclip-ecosnap',
        name: 'Kencana Atap Ecoclip & Ecosnap (Sistem Boltless Zinium G.550)',
        slug: 'galvalum-kencana-ecoclip-ecosnap',
        categorySlug: 'galvalum',
        entityKind: 'brand-series',
        brandLabel: 'Kencana Zinium',
        brandVerification: 'verified',
        readiness: {
          tier: 'ready_for_detail',
          seriesPageReadiness: 'ready',
          productDetailReadiness: 'ready',
          indexability: 'index',
        },
        summary:
          'Atap lembaran sistem pengunci tanpa baut tembus (boltless) berbahan Zinium G.550 dengan ketebalan standar brosur 0,45 mm TCT.',
        description:
          'Sistem kunci klip/snap menyembunyikan dudukan sekrup di bawah lipatan sambungan sehingga meminimalkan titik rawan kebocoran sekaligus memberi tampilan atap yang bersih.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-katalog-044',
            src: '/assets/images/catalog/katalog-plafon-pvc-katalog-044-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-katalog-044-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-044-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-katalog-044-1280w.webp 1280w, /assets/images/catalog/katalog-plafon-pvc-katalog-044-1920w.webp 1920w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog Atap Kencana Ecoclip dan Ecosnap berbahan Zinium G.550 0.45mm TCT',
            width: 640,
            height: 452,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Bahan & Ketebalan',
            value: 'Zinium G.550 · Tebal tercantum 0,45 mm TCT',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-044',
          },
          {
            label: 'Dimensi Ecoclip',
            value: 'Lebar efektif 690 mm & 1000 mm · Tinggi gelombang 37 mm',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-044',
          },
          {
            label: 'Dimensi Ecosnap',
            value: 'Lebar efektif 445 mm · Tinggi gelombang 40 mm',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-044',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Konfirmasi panjang potong pesanan & waktu kirim armada via WhatsApp',
        whatsappHref: makeWaLink('Kencana Atap Ecoclip / Ecosnap Zinium G.550'),
        sourceReferences: ['katalog-plafon-pvc-katalog-044'],
      },
      {
        id: 'galvalum-kencana-genteng-metal',
        name: 'Kencana Genteng Metal: Seri Klasik, Tora Tora & Cakra',
        slug: 'galvalum-kencana-genteng-metal',
        categorySlug: 'galvalum',
        entityKind: 'brand-series',
        brandLabel: 'Kencana',
        brandVerification: 'verified',
        readiness: {
          tier: 'ready_for_detail',
          seriesPageReadiness: 'ready',
          productDetailReadiness: 'ready',
          indexability: 'index',
        },
        summary:
          'Genteng metal ringan Kencana berukuran efektif 770 x 800 mm (±1,5 kg per lembar) dalam profil Klasik, Tora Tora, dan Cakra.',
        description:
          'Dirancang dengan jarak reng standar 385 mm serta fleksibilitas sudut kemiringan atap mulai 5° hingga 90° di atas rangka baja ringan.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-katalog-040',
            src: '/assets/images/catalog/katalog-plafon-pvc-katalog-040-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-katalog-040-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-040-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-katalog-040-1280w.webp 1280w, /assets/images/catalog/katalog-plafon-pvc-katalog-040-1920w.webp 1920w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog Produk Kencana Genteng Metal Klasik, Tora Tora, dan Cakra 770x800mm',
            width: 640,
            height: 452,
            fit: 'contain',
          },
          {
            assetId: 'katalog-plafon-pvc-katalog-043',
            src: '/assets/images/catalog/katalog-plafon-pvc-katalog-043-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-katalog-043-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-043-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-katalog-043-1280w.webp 1280w, /assets/images/catalog/katalog-plafon-pvc-katalog-043-1920w.webp 1920w',
            sizes: '(max-width: 767px) 50vw, 20vw',
            alt: 'Ikhtisar sistem produk Kencana untuk atap dan rangka baja ringan',
            width: 640,
            height: 452,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Seri Tercatat',
            value: 'Klasik, Tora Tora, dan Cakra (Kencana)',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-040',
          },
          {
            label: 'Dimensi & Bobot',
            value: 'Lebar efektif 770 × 800 mm · Bobot ±1,5 kg',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-040',
          },
          {
            label: 'Jarak Reng & Sudut',
            value: 'Jarak reng 385 mm · Kemiringan 5°–90°',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-040',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Tanyakan pilihan warna & tipe ketebalan yang ready di gudang',
        whatsappHref: makeWaLink('Kencana Genteng Metal Klasik / Tora Tora / Cakra'),
        sourceReferences: ['katalog-plafon-pvc-katalog-040', 'katalog-plafon-pvc-katalog-043'],
      },
      {
        id: 'galvalum-kencana-genteng-rocky',
        name: 'Kencana Genteng Rocky & Aksesoris Nok (Segitiga & Bulat)',
        slug: 'galvalum-kencana-genteng-rocky',
        categorySlug: 'galvalum',
        entityKind: 'brand-series',
        brandLabel: 'Kencana',
        brandVerification: 'verified',
        readiness: {
          tier: 'ready_for_series',
          seriesPageReadiness: 'ready',
          productDetailReadiness: 'not_ready',
          indexability: 'index',
        },
        summary:
          'Genteng metal bertekstur Kencana seri Rocky selebar efektif 800 mm dalam enam pilihan warna katalog bersama komponen Nok Segitiga dan Nok Bulat.',
        description:
          'Menghadirkan tekstur permukaan berpasir/bermotif tegas sekaligus menyediakan komponen penutup bubungan atap yang serasi dari merek yang sama.',
        images: [
          {
            assetId: 'katalog-plafon-pvc-katalog-038',
            src: '/assets/images/catalog/katalog-plafon-pvc-katalog-038-640w.webp',
            srcset:
              '/assets/images/catalog/katalog-plafon-pvc-katalog-038-640w.webp 640w, /assets/images/catalog/katalog-plafon-pvc-katalog-038-960w.webp 960w, /assets/images/catalog/katalog-plafon-pvc-katalog-038-1280w.webp 1280w, /assets/images/catalog/katalog-plafon-pvc-katalog-038-1920w.webp 1920w',
            sizes: '(max-width: 767px) 100vw, 45vw',
            alt: 'Katalog Genteng Rocky Kencana lebar efektif 800mm dengan 6 pilihan warna serta Nok Segitiga dan Nok Bulat',
            width: 640,
            height: 452,
            fit: 'contain',
          },
        ],
        attributes: [
          {
            label: 'Merek & Produk',
            value: 'Kencana — Genteng Rocky',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-038',
          },
          {
            label: 'Lebar Efektif & Warna',
            value: 'Lebar efektif 800 mm · 6 pilihan warna brosur',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-038',
          },
          {
            label: 'Aksesoris Nok',
            value: 'Tercantum Nok Segitiga dan Nok Bulat pada lembar katalog',
            verification: 'verified',
            source: 'katalog-plafon-pvc-katalog-038',
          },
        ],
        priceDisplay: 'Konfirmasi via Sales',
        stockNotice: 'Konfirmasi warna Genteng Rocky & jumlah batang Nok via WhatsApp',
        whatsappHref: makeWaLink('Kencana Genteng Rocky dan Nok Segitiga/Bulat'),
        sourceReferences: ['katalog-plafon-pvc-katalog-038'],
      },
    ],
    relatedEyebrow: 'Sistem Atap Lengkap',
    relatedHeading: 'Kategori Terkait untuk Pekerjaan Atap & Langit-Langit',
    relatedDescription:
      'Pengadaan atap galvalum umumnya dihitung satu paket bersama rangka baja ringan penopangnya, baut pengikat, serta material plafon ruangan.',
    relatedCategories: [
      {
        name: 'Baja Ringan',
        slug: 'baja-ringan',
        href: '/produk/baja-ringan/',
        relationshipReason:
          'Kanal C75/C80 dan Reng Asimetris Kencana berfungsi langsung sebagai kuda-kuda serta dudukan genteng metal/galvalum.',
        whatsappHref: makeWaLink('paket Atap Galvalum dan Rangka Baja Ringan'),
      },
      {
        name: 'Aksesoris Plafon',
        slug: 'aksesoris-plafon',
        href: '/produk/aksesoris-plafon/',
        relationshipReason:
          'Baut SDS & Waferhead Kencana digunakan sebagai pengikat penutup atap dan rangka baja ringan.',
        whatsappHref: makeWaLink('Baut Kencana untuk pemasangan Atap Galvalum'),
      },
      {
        name: 'Plafon PVC',
        slug: 'plafon-pvc',
        href: '/produk/plafon-pvc/',
        relationshipReason:
          'Setelah rangka dan atap selesai, tutup bagian bawah langit-langit dengan papan Plafon PVC.',
        whatsappHref: makeWaLink('paket Atap Galvalum dan Plafon PVC'),
      },
    ],
    faqEyebrow: 'Informasi Teknis Atap',
    faqHeading: 'Pertanyaan Umum tentang Atap Galvalum & Genteng Kencana',
    faqEntries: [
      {
        question: 'Apa keunggulan sistem boltless pada Kencana Ecoclip dan Ecosnap?',
        answer:
          'Atap Ecoclip dan Ecosnap (bahan Zinium G.550 tebal 0,45 mm TCT) menggunakan sistem sambungan kunci tersembunyi tanpa sekrup menembus puncak gelombang luar, sehingga meminimalkan celah rembesan air.',
      },
      {
        question: 'Berapa jarak reng standar untuk Genteng Metal Kencana?',
        answer:
          'Brosur Kencana untuk Genteng Metal (seri Klasik, Tora Tora, dan Cakra ukuran efektif 770 x 800 mm) mencantumkan jarak reng standar 385 mm dengan sudut kemiringan atap 5° hingga 90°.',
      },
      {
        question: 'Apakah komponen nok untuk Genteng Rocky tersedia di katalog yang sama?',
        answer:
          'Ya, pada lembar katalog Genteng Rocky Kencana tercatat pilihan warna lengkap beserta komponen penutup bubungan berupa Nok Segitiga dan Nok Bulat.',
      },
    ],
    bannerTitle: 'Butuh Hitungan Lembaran Atap Galvalum + Nok + Rangkanya?',
    bannerDescription:
      'Kirimkan ukuran denah atap (panjang, lebar bentang, atau tipe atap limas/pelana) agar tim sales Griya Alfath siapkan estimasi material.',
    bannerCtaLabel: 'Hitung Kebutuhan Atap via WhatsApp',
    whatsappHref: makeWaLink('Atap Galvalum dan Genteng Metal Kencana'),
  },
];

export const EXPANDED_CATEGORY_BY_SLUG = new Map(
  EXPANDED_CATEGORIES.map((category) => [category.slug, category]),
);
