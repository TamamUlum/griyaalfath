import rawEmbeds from './socialEmbeds.json';

export interface SocialEmbedItem {
  platform: 'youtube' | 'tiktok' | 'instagram' | 'facebook';
  url: string;
  embedUrl: string;
  title: string;
  keywords: string;
  isVertical: boolean;
}

const embeds: SocialEmbedItem[] = rawEmbeds as SocialEmbedItem[];

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function getSocialEmbedForArticle(
  slug: string,
  category: string,
  title: string
): SocialEmbedItem {
  const haystack = `${slug} ${category} ${title}`.toLowerCase();
  const tokens = [
    'klaten',
    'delanggu',
    'kartasura',
    'sukoharjo',
    'wonogiri',
    'karanganyar',
    'boyolali',
    'sragen',
    'gypsum',
    'baja ringan',
    'wall moulding',
    'wall panel',
    'wpc',
    'drop ceiling',
    'survei',
    'gudang',
    'plafon pvc',
  ];

  const matchedTokens = tokens.filter((t) => haystack.includes(t));
  let candidates = embeds;

  if (matchedTokens.length > 0) {
    const scored = embeds
      .map((item) => {
        const score = matchedTokens.reduce(
          (acc, tok) =>
            acc + (item.keywords.includes(tok) || item.title.toLowerCase().includes(tok) ? 1 : 0),
          0
        );
        return { item, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    if (scored.length > 0) {
      const topScore = scored[0].score;
      candidates = scored.filter((x) => x.score === topScore).map((x) => x.item);
    }
  }

  return candidates[hashSlug(slug) % candidates.length];
}
