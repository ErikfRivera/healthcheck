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
    founder: { '@type': 'Person', name: org.founder },
    publishingPrinciples: abs('/editorial-policy/'),
    ethicsPolicy: abs('/editorial-policy/#independence'),
    correctionsPolicy: abs('/corrections/'),
    actionableFeedbackPolicy: abs('/contact/'),
    ownershipFundingInfo: abs('/how-we-make-money/'),
    masthead: abs('/team/'),
  };
}
