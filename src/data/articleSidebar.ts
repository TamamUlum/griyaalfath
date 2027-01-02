import type { MigratedPost } from '../data/migratedPosts';

export interface SidebarGuideItem {
  category: string;
  title: string;
  href: string;
}

export interface ContextualCtaCopy {
  title: string;
  description: string;
}

const CORE_SERVICE_FALLBACKS: SidebarGuideItem[] = [
  {
    category: 'Katalog Material',
    title: 'Katalog Plafon PVC, Wall Panel & Baja Ringan Griya Alfath',
    href: '/produk/',
  },
  {
    category: 'Estimasi Biaya',
    title: 'Kalkulator Estimasi Kebutuhan Material & Pemasangan',
    href: '/kalkulator/',
  },
  {
    category: 'Portofolio',
    title: 'Dokumentasi Hasil Pemasangan Interior di Solo Raya',
    href: '/portofolio/',
  },
  {
    category: 'Panduan Utama',
    title: 'Panduan Memilih Plafon PVC untuk Rumah: Motif & Kebutuhan',
    href: '/blog/panduan-memilih-plafon-pvc/',
  },
];

export function getContextualSidebarCta(category: string, slug: string): ContextualCtaCopy {
  const key = `${category} ${slug}`.toLowerCase();
  if (key.includes('baja-ringan') || key.includes('baja ringan') || key.includes('atap') || key.includes('kanopi')) {
    return {
      title: 'Butuh Rangka Baja Ringan?',
      description:
        'Konsultasikan ukuran bentang atap, pilihan profil kanal C75/C80, atau estimasi biaya pengadaan proyek Anda.',
    };
  }
  if (key.includes('wpc') || key.includes('wall-panel') || key.includes('wall panel') || key.includes('moulding')) {
    return {
      title: 'Diskusi Wall Panel & WPC?',
      description:
        'Kirim ukuran bidang dinding dan referensi motif agar tim membantu menghitung kebutuhan panel serta lis pendukung.',
    };
  }
  if (key.includes('gypsum')) {
    return {
      title: 'Konsultasi Plafon & Partisi?',
      description:
        'Diskusikan kebutuhan papan gypsum, rangka hollow, dan estimasi material untuk ruangan rumah atau proyek Anda.',
    };
  }
  if (key.includes('harga') || key.includes('pengadaan') || key.includes('biaya')) {
    return {
      title: 'Diskusi Spesifikasi Bahan?',
      description:
        'Sampaikan luas ruangan dan pilihan motif PVC/WPC untuk mendapatkan estimasi kebutuhan material dan penawaran terbaru.',
    };
  }
  return {
    title: 'Konsultasi Pemasangan Plafon?',
    description:
      'Kirim kondisi ruangan, ukuran bidang, atau pilihan motif PVC agar tim teknis kami membantu rekomendasi material terbaik.',
  };
}

export function getRelatedSidebarGuides(
  currentPost: MigratedPost,
  allPosts: MigratedPost[],
  limit = 4
): SidebarGuideItem[] {
  const sameCategory = allPosts
    .filter((p) => p.slug !== currentPost.slug && p.category === currentPost.category)
    .slice(0, limit)
    .map((p) => ({
      category: p.category,
      title: p.title,
      href: `/blog/${p.slug}/`,
    }));

  if (sameCategory.length >= limit) {
    return sameCategory;
  }

  const usedHrefs = new Set<string>([`/blog/${currentPost.slug}/`, ...sameCategory.map((i) => i.href)]);
  const combined = [...sameCategory];

  for (const fallback of CORE_SERVICE_FALLBACKS) {
    if (combined.length >= limit) break;
    if (!usedHrefs.has(fallback.href)) {
      combined.push(fallback);
      usedHrefs.add(fallback.href);
    }
  }

  for (const post of allPosts) {
    if (combined.length >= limit) break;
    const href = `/blog/${post.slug}/`;
    if (!usedHrefs.has(href)) {
      combined.push({
        category: post.category,
        title: post.title,
        href,
      });
      usedHrefs.add(href);
    }
  }

  return combined;
}
