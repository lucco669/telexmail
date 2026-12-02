import type { Metadata } from 'next';
import type { Question } from './content';
import { pages, type PageInfo } from './pages';
import { site } from './site';

const abs = (path: string) => `${site.url}${path === '/' ? '/' : path}`;
const organizationId = `${abs('/')}#organization`;
const websiteId = `${abs('/')}#website`;

/** Title, description, canonical URL and social cards for one page. Images come from the
 *  opengraph-image.png next to each page (made by `npm run screens`). */
export function pageMetadata(p: PageInfo): Metadata {
  const isHome = p.path === '/';
  const title = isHome ? p.title : `${p.title} – ${site.name}`;
  return {
    title: isHome ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: { canonical: p.path },
    openGraph: { type: 'website', siteName: site.name, locale: 'en_US', url: p.path, title, description: p.description },
    twitter: { card: 'summary_large_image', title, description: p.description },
  };
}

// schema.org objects, combined into one @graph by <JsonLd>.

/** Who makes Telex. Only facts that are true: no address, phone or ratings we don't have. */
export const organizationLd = () => ({
  '@type': 'Organization',
  '@id': organizationId,
  name: site.name,
  description: site.description,
  url: abs('/'),
  logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 },
  sameAs: [`https://github.com/${site.sourceRepo}`],
  ...(site.contact && {
    email: site.contact,
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: site.contact, availableLanguage: ['en', 'pl'] },
  }),
});

export const websiteLd = () => ({
  '@type': 'WebSite',
  '@id': websiteId,
  url: abs('/'),
  name: site.name,
  description: site.description,
  inLanguage: 'en',
  publisher: { '@id': organizationId },
});

export function webPageLd(p: PageInfo) {
  const url = abs(p.path);
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: p.title,
    description: p.description,
    inLanguage: 'en',
    dateModified: p.lastModified,
    isPartOf: { '@id': websiteId },
    ...(p.path !== '/' && { breadcrumb: { '@id': `${url}#breadcrumb` } }),
  };
}

export const faqLd = (items: Question[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});

export const breadcrumbLd = (p: PageInfo) => ({
  '@type': 'BreadcrumbList',
  '@id': `${abs(p.path)}#breadcrumb`,
  itemListElement: [pages.home, p].map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.path === '/' ? site.name : item.label,
    item: abs(item.path),
  })),
});
