import type { MetadataRoute } from 'next';
import { site, SITE_URL } from '@/lib/articles';
import { isNoindex } from '@/lib/noindex';
import { CATEGORIES } from '@/lib/site-content';

export const dynamic = 'force-static';

function sitemapUrl(path: string) {
  return encodeURI(SITE_URL + path);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = site.articles.filter((a) => !isNoindex(a.slug)).map((a) => ({
    url: sitemapUrl(`/posts/${a.slug}.html`),
    lastModified: a.date,
    changeFrequency: 'weekly' as const,
  }));
  // Per-category landing pages (P1 SEO): one real URL per category.
  const categoryPages = CATEGORIES.map((c) => ({
    url: sitemapUrl(`/categories/${c.key}`),
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));
  return [
    {
      url: sitemapUrl('/'),
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: sitemapUrl('/articles/'),
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: sitemapUrl('/categories/'),
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    ...categoryPages,
    ...[
      '/tools/',
      '/tools/iban-checker',
      '/tools/password-generator',
      '/tools/timezone-converter',
    ].map((path) => ({
      url: sitemapUrl(path),
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      // /free-ai-coding — data-driven directory, refreshed weekly by the
      // free-ai-coding sync workflow; lastModified tracks the build.
      url: sitemapUrl('/free-ai-coding'),
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    ...['about', 'contact', 'privacy', 'terms'].map((p) => ({
      url: sitemapUrl(`/${p}`),
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
    ...posts,
  ];
}
