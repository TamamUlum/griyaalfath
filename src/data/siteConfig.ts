import type { NavItem, ProductCategoryMeta } from '../types/foundation';
import { CANONICAL_CATEGORIES } from './categories';

export const SITE_CONFIG = {
  brandName: 'Griya Alfath',
  businessTitle: 'Supplier & Distributor Material Plafon dan Interior',
  shortTagline: 'Material Plafon & Interior',
  canonicalOrigin: 'https://griyaalfath.com',
  hqLabel: 'Solo Raya (Delanggu · Kartasura · Wonogiri)',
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
      label: category.name,
      href: category.navHref,
      description: category.shortDesc,
    })),
  },
  {
    id: 'gallery',
    label: 'Galeri & Inspirasi',
    href: '/gallery/',
  },
  {
    id: 'portofolio',
    label: 'Portofolio',
    href: '/portofolio/',
  },
  {
    id: 'kalkulator',
    label: 'Kalkulator',
    href: '/kalkulator/',
  },
  {
    id: 'blog',
    label: 'Artikel & Panduan',
    href: '/blog/',
  },
  {
    id: 'profile',
    label: 'Profil',
    href: '/profile/',
  },
  {
    id: 'kontak',
    label: 'Konsultasi',
    href: '/#konsultasi-whatsapp',
  },
];

export const FOOTER_COLUMNS = {
  materialLinks: PRODUCT_CATEGORIES.map((c) => ({
    label: c.name,
    href: c.navHref,
  })),
  companyLinks: [
    { label: 'Semua Katalog Produk', href: '/produk/' },
    { label: 'Profil Perusahaan', href: '/profile/' },
    { label: 'Galeri & Inspirasi', href: '/gallery/' },
    { label: 'Portofolio Pemasangan', href: '/portofolio/' },
    { label: 'Kalkulator Estimasi', href: '/kalkulator/' },
    { label: 'Artikel & Panduan', href: '/blog/' },
    { label: 'Konsultasi WhatsApp', href: '/#konsultasi-whatsapp' },
  ],
} as const;
