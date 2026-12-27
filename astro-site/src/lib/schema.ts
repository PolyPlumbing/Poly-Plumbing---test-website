// ─────────────────────────────────────────────────────────────
// JSON-LD builders. Every page refers to one business @id, so search engines
// see one company. Confirmed data only: anything unconfirmed is left out.
// ─────────────────────────────────────────────────────────────
import { site } from '@data/site';
import { cities, otherAreas } from '@data/cities';
import { services } from '@data/services';
import type { City } from '@data/cities';
import type { Service, Faq } from '@data/services';
import type { Project } from '@data/projects';
import type { Article } from '@data/blog';

const abs = (p: string) => site.domain + p;
const place = (name: string) => ({ '@type': 'City', name: `${name}, CA` });
const areaServed = [...cities.map((c) => c.name), ...otherAreas].map(place);

/** The business itself. */
export function businessNode() {
  return {
    '@type': 'Plumber',
    '@id': site.businessId,
    name: site.name,
    url: abs('/'),
    image: abs('/images/owner-truck.jpeg'),
    logo: abs('/images/logo.png'),
    telephone: '+19168499181',
    email: site.email,
    slogan: 'Every Home. One Standard.',
    foundingDate: site.foundingDate,
    founder: { '@type': 'Person', name: site.founder.name, jobTitle: site.founder.jobTitle },
    priceRange: site.priceRange,
    paymentAccepted: 'Cash, check, credit card, Zelle',
    description: 'Licensed plumbing contractor in Roseville, California. Bathroom and kitchen remodel plumbing, whole-home repiping, water heaters, sewer and water line replacement, and new construction plumbing in Greater Sacramento.',
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'license',
      name: 'California C-36 Plumbing Contractor',
      identifier: site.cslb,
      recognizedBy: { '@type': 'Organization', name: 'California Contractors State License Board', url: 'https://www.cslb.ca.gov/' },
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.latitude, longitude: site.geo.longitude },
    areaServed,
    openingHoursSpecification: site.openingHours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Plumbing services',
      itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: abs(`/services/${s.slug}/`) } })),
    },
    sameAs: site.sameAs,
  };
  // No aggregateRating or Review markup: Google does not show stars for a business's
  // reviews on its own site, and asks sites not to mark up ratings from elsewhere.
}

export function websiteNode() {
  return { '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: site.shortName, alternateName: site.name, publisher: { '@id': site.businessId } };
}

export function serviceNode(s: Service) {
  const url = abs(`/services/${s.slug}/`);
  return { '@type': 'Service', '@id': url + '#service', name: s.name, serviceType: s.name, description: s.metaDescription, image: abs(s.hero.src), provider: { '@id': site.businessId }, areaServed, url };
}

/** Plumbing in one city. */
export function cityServiceNode(c: Pick<City, 'name' | 'metaDescription'>, path = `/service-areas/${(c as City).slug}/`, name = `Plumbing in ${c.name}, CA`) {
  return { '@type': 'Service', '@id': abs(path) + '#service', name, serviceType: 'Plumbing', description: c.metaDescription, provider: { '@id': site.businessId }, areaServed: place(c.name), url: abs(path) };
}

export function articleNode(a: Article) {
  const url = abs(`/blog/${a.slug}/`);
  return {
    '@type': 'BlogPosting',
    '@id': url + '#article',
    mainEntityOfPage: url,
    headline: a.title,
    description: a.excerpt,
    image: abs(a.image),
    datePublished: a.published,
    dateModified: a.updated ?? a.published,
    author: { '@id': site.businessId },
    publisher: { '@id': site.businessId },
  };
}

/** A finished job: what was done, where, and the photos that show it. */
export function projectNode(p: Project) {
  const s = p.story!;
  const url = abs(`/projects/${p.id}/`);
  const photos = [s.before, ...s.stages.map((x) => x.photo), s.after];
  return {
    '@type': 'WebPage',
    '@id': url + '#page',
    url,
    name: s.h1,
    description: s.metaDescription,
    about: { '@id': abs(`/services/${p.service}/`) + '#service' },
    contentLocation: place(p.city),
    publisher: { '@id': site.businessId },
    image: photos.map((x) => ({ '@type': 'ImageObject', contentUrl: abs(x.src), caption: x.alt, width: x.width, height: x.height, creator: { '@id': site.businessId } })),
  };
}

export function breadcrumbNode(items: { name: string; url: string }[]) {
  return { '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.url) })) };
}

export function faqNode(faqs: Faq[]) {
  if (!faqs.length) return null;
  return { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
}

/** Wrap nodes into a single @graph document. */
export function graph(nodes: unknown[]) {
  return { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) };
}
