import { SITE_URL } from '@/lib/articles';

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: '出海实操教程',
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/logo-mark.svg`,
  },
};

interface PageMetadata {
  title: string;
  description: string;
  alternates: { canonical: string };
}

export function webPageLd({ title, description, alternates }: PageMetadata) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: alternates.canonical,
    inLanguage: 'zh-CN',
    isPartOf: { '@type': 'WebSite', name: organizationLd.name, url: SITE_URL },
  };
}

export function toolPageLd(name: string, metadata: PageMetadata) {
  return {
    ...webPageLd(metadata),
    mainEntity: {
      '@type': 'SoftwareApplication',
      name,
      description: metadata.description,
      url: metadata.alternates.canonical,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'CNY' },
    },
  };
}
