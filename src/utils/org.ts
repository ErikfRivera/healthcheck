/**
 * The Organization node shared by every page's JSON-LD. The homepage and
 * /about/ emit it in full; other pages point at its `@id`. The policy
 * properties link the trust pages (src/data/trust.ts) so search engines and
 * answer engines can find who publishes the site and under what rules.
 */
import { site, footer } from '../data/site';
import { org } from '../data/trust';
import { siteSummary } from './markdown';

export function organizationNode(origin: string) {
  const abs = (path: string) => new URL(path, origin).href;
  return {
    '@type': 'Organization',
    '@id': abs('#organization'),
    name: site.name,
    url: origin,
    logo: abs('/logo.svg'),
    slogan: org.tagline,
    description: siteSummary,
    disambiguatingDescription: footer.disclaimer,
    founder: { '@type': 'Person', '@id': abs('/about/#founder'), name: org.founder },
    publishingPrinciples: abs('/editorial-policy/'),
    ethicsPolicy: abs('/editorial-policy/#independence'),
    correctionsPolicy: abs('/corrections/'),
    actionableFeedbackPolicy: abs('/contact/'),
    ownershipFundingInfo: abs('/how-we-make-money/'),
    sameAs: footer.social.map((s) => s.href),
  };
}

/** The WebSite node. Every page's graph carries it so `isPartOf` always resolves. */
export function websiteNode(origin: string) {
  const abs = (path: string) => new URL(path, origin).href;
  return {
    '@type': 'WebSite',
    '@id': abs('#website'),
    name: site.name,
    alternateName: 'HealthCheck',
    url: origin,
    description: org.tagline,
    inLanguage: 'en-US',
    publisher: { '@id': abs('#organization') },
  };
}

/** Home > … > this page. `trail` is [name, site path] pairs after Home. */
export function breadcrumbNode(origin: string, pageUrl: string, trail: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [['Home', '/'] as [string, string], ...trail].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: new URL(path, origin).href,
    })),
  };
}

/**
 * A complete small graph for a page with no schema of its own: the page, its
 * breadcrumb, and the Organization and WebSite it belongs to.
 */
export function pageGraph(
  origin: string,
  page: { path: string; type?: string; name: string; description: string; trail: [string, string][]; modified?: string },
) {
  const url = new URL(page.path, origin).href;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': page.type ?? 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.name,
        description: page.description,
        inLanguage: 'en-US',
        ...(page.modified ? { dateModified: page.modified } : {}),
        isPartOf: { '@id': new URL('#website', origin).href },
        publisher: { '@id': new URL('#organization', origin).href },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      breadcrumbNode(origin, url, page.trail),
      organizationNode(origin),
      websiteNode(origin),
    ],
  };
}
