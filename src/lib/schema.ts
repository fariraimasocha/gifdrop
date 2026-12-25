import { SITE_URL } from './site.ts'

// "<" is escaped so no value can close the <script> tag early
export const jsonLd = (data: unknown) => ({ type: 'application/ld+json', children: JSON.stringify(data).replace(/</g, '\\u003c') })

// Structured data for a tool page. Only facts the page itself states: no ratings, reviews or user counts.
export function toolSchema(path: string, name: string, description: string) {
  const url = `${SITE_URL}${path}`
  const graph: object[] = [
    {
      '@type': 'WebApplication',
      name,
      url,
      description,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  ]
  // the homepage is the root of the trail, so it has no breadcrumb of its own
  if (path !== '/')
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'gifdrop', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name, item: url },
      ],
    })
  return [jsonLd({ '@context': 'https://schema.org', '@graph': graph })]
}
