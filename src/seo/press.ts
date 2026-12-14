import { site } from '../data/site';
import { pageSEO } from './pages';
import type { StructuredData } from './types';

export function pressStructuredData(): StructuredData {
  const seo = pageSEO.press;
  const url = new URL(seo.path, site.url).href;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      site.company,
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url,
        name: seo.title, description: seo.description,
        dateModified: seo.lastModified,
        isPartOf: { '@id': `${site.url}/#website` },
        about: { '@id': site.company['@id'] },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Press', item: url },
        ],
      },
    ],
  };
}
