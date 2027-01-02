import rawPosts from './migrated-posts.json';

export interface MigratedTocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface MigratedPost {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
  readTime: string;
  author: string;
  toc: MigratedTocItem[];
  content: string;
}

export const migratedPosts: MigratedPost[] = rawPosts as MigratedPost[];
