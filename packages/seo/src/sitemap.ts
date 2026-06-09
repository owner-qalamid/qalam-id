export interface SitemapEntry {
  url: string;
  lastModified?: Date;
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

export function generateSitemapEntries(
  pages: Array<{ slug: string; updatedAt?: Date }>
): SitemapEntry[] {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://qalam.id';

  return pages.map((page) => ({
    url: `${baseUrl}/${page.slug}`,
    lastModified: page.updatedAt || new Date(),
    changeFrequency: 'weekly' as const,
    priority: page.slug === '' ? 1.0 : 0.8,
  }));
}
