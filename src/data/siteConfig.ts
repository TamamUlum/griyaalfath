import type { NavItem, ProductCategoryMeta } from '../types/foundation';
import { CANONICAL_CATEGORIES } from './categories';

export const SITE_CONFIG = {
  brandName: 'Griya Alfath',
  businessTitle: 'Supplier & Distributor Material Plafon dan Interior',
  shortTagline: 'Material Plafon & Interior',
  canonicalOrigin: 'https://griyaalfath.com',
  hqLabel: 'HQ Delanggu (Solo Raya)',
  serviceRegion: 'Solo Raya & sekitarnya',
  whatsappDisplay: '0821-5724-9454',
  whatsappE164: '6282157249454',
  whatsappHref:
    'https://wa.me/6282157249454?text=Halo%20Griya%20Alfath%2C%20saya%20ingin%20konsultasi%20kebutuhan%20material%20plafon%20dan%20interior.',
  logo: {
    src: '/assets/images/logo/logo-griya-alfath.webp',
    alt: 'Logo Griya Alfath — Supplier & Distributor Material Plafon dan Interior',
    width: 591,
    height: 591,
  },
  heroVisual: {
    src: '/assets/images/company/griya-alfath-profil-pemasangan-048-1280w.webp',
    alt: 'Fasilitas stok dan operasional Griya Alfath',
    width: 1206,
    height: 1202,
  },
} as const;

export const PRODUCT_CATEGORIES: ProductCategoryMeta[] = CANONICAL_CATEGORIES.map((category) => ({
  slug: category.slug,
  name: category.name,
  shortDesc: category.shortDescription,
  href: category.href,
  navHref: category.navHref,
  isLiveRoute: category.isLiveRoute,
  routeStatus: category.routeStatus,
  indexability: category.indexability,
  group: category.group,
  priority: category.priority,
}));

export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    id: 'produk',
    label: 'Produk',
    href: '/produk/',
    children: PRODUCT_CATEGORIES.map((category) => ({
      label: category.isLiveRoute ? category.name : `${category.name} (Konsultasi)`,
      href: category.navHref,
      description: category.shortDesc,
    })),
  },
  {
    id: 'brand',
    label: 'Merek & Seri',
    href: '/produk/#seri-terdata',
  },
  {
    id: 'layanan',
    label: 'Layanan',
    href: '/#layanan-pemasangan',
    children: [
      {
        label: 'Dukungan Jasa Pemasangan',
        href: '/#layanan-pemasangan',
        description: 'Dukungan pemasangan profesional sebagai layanan pelengkap distribusi material.',
      },
      {
        label: 'Galeri Proyek & Operasional',
        href: '/#galeri-visual',
        description: 'Dokumentasi hasil aplikasi interior, stok gudang, dan sampel profil.',
      },
      {
        label: 'Konsultasi Proyek B2B & Retail',
        href: '/#konsultasi-whatsapp',
        description: 'Diskusikan kebutuhan volume proyek atau eceran langsung via WhatsApp.',
      },
    ],
  },
  {
    id: 'faq',
    label: 'FAQ',
    href: '/#faq',
  },
  {
    id: 'profil',
    label: 'Profil',
    href: '/#keunggulan-layanan',
  },
  {
    id: 'kontak',
    label: 'Konsultasi',
    href: '/#konsultasi-whatsapp',
  },
];

export const FOOTER_COLUMNS = {
  materialLinks: PRODUCT_CATEGORIES.map((c) => ({
    label: c.isLiveRoute ? c.name : `${c.name} (Konsultasi WA)`,
    href: c.navHref,
  })),
  companyLinks: [
    { label: 'Semua Katalog Produk', href: '/produk/' },
    { label: 'Merek & Seri Terdata', href: '/produk/#seri-terdata' },
    { label: 'Layanan Pemasangan', href: '/#layanan-pemasangan' },
    { label: 'Galeri & Sampel', href: '/#galeri-visual' },
    { label: 'Pertanyaan Umum (FAQ)', href: '/#faq' },
    { label: 'Konsultasi & Penawaran', href: '/#konsultasi-whatsapp' },
  ],
} as const;
