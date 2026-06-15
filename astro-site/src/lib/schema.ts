// ─────────────────────────────────────────────────────────────
// JSON-LD builders. All page-level schema references the single
// business @id so Google consolidates one entity (not 28 businesses).
// Confirmed data only — unconfirmed fields are omitted, not invented.
// ─────────────────────────────────────────────────────────────
import { site } from '@data/site';
import { cities } from '@data/cities';
import { services } from '@data/services';
import type { Service, Faq } from '@data/services';
import { reviews, reviewStats } from '@data/reviews';
import type { Article } from '@data/blog';

const allAreaServed = cities.map((c) => ({ '@type': 'City', name: `${c.name}, CA` }));

// Every plumbing service the business offers (published pages + not-yet-built),
// expressed as schema.org Offers — the machine-readable "what we do".
const serviceOffers = services.map((s) => ({
  '@type': 'Offer',
  itemOffered: { '@type': 'Service', name: s.name },
}));

/** BlogPosting schema for a blog article, tied to the business as author/publisher. */
export function articleNode(a: Article) {
  return {
    '@type': 'BlogPosting',
    '@id': `${site.domain}/blog/${a.slug}/#article`,
    mainEntityOfPage: `${site.domain}/blog/${a.slug}/`,
    headline: a.title,
    description: a.excerpt,
    image: site.domain + a.image,
    datePublished: a.datePublished,
    author: { '@id': site.businessId },
    publisher: { '@id': site.businessId },
  };
}

/** Review nodes from real Google reviews. */
export function reviewNodes() {
  return reviews.map((r) => ({
    '@type': 'Review',
    author: { '@type': 'Person', name: r.author },
    reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5, worstRating: 1 },
    datePublished: r.date,
    reviewBody: r.text,
    itemReviewed: { '@id': site.businessId },
  }));
}

/** Canonical LocalBusiness/Plumber entity. */
export function businessNode() {
  const node: Record<string, unknown> = {
    '@type': 'Plumber',
    '@id': site.businessId,
    name: site.name,
    url: site.domain + '/',
    image: site.domain + '/images/og-default.jpg',
    logo: site.domain + '/images/logo.png',
    telephone: '+19168499181',
    email: site.email,
    foundingDate: site.foundingDate,
    identifier: { '@type': 'PropertyValue', propertyID: 'CSLB License', value: site.cslb },
    priceRange: site.priceRange,
    description: `Licensed, insured plumbing company serving the ${site.metro}, including water heaters, repiping, remodels, new construction, and 24/7 emergency plumbing repairs.`,
    knowsAbout: [
      ...services.map((s) => s.name),
      'Licensed C-36 plumbing',
      'Residential plumbing',
      'Commercial plumbing',
      `Plumbing in the ${site.metro}`,
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Plumbing Services',
      itemListElement: serviceOffers,
    },
    makesOffer: serviceOffers,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    areaServed: allAreaServed,
    openingHoursSpecification: site.openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
  };
  if (site.sameAs.length) node.sameAs = site.sameAs;
  if (site.founder?.name) {
    node.founder = { '@type': 'Person', name: site.founder.name, jobTitle: site.founder.jobTitle };
  }
  if (reviews.length) {
    node.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: reviewStats.rating,
      reviewCount: reviewStats.count,
      bestRating: 5,
      worstRating: 1,
    };
  }
  return node;
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': site.domain + '/#website',
    url: site.domain + '/',
    name: site.name,
    publisher: { '@id': site.businessId },
  };
}

/** Service schema for a service page, tied to the business as provider. */
export function serviceNode(service: Service) {
  return {
    '@type': 'Service',
    '@id': `${site.domain}/services/${service.slug}/#service`,
    name: service.name,
    serviceType: service.name,
    description: service.metaDescription,
    provider: { '@id': site.businessId },
    areaServed: allAreaServed,
    url: `${site.domain}/services/${service.slug}/`,
  };
}

export function breadcrumbNode(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url.startsWith('http') ? it.url : site.domain + it.url,
    })),
  };
}

export function faqNode(faqs: Faq[]) {
  if (!faqs?.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** Wrap nodes into a single @graph document. */
export function graph(nodes: unknown[]) {
  return { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) };
}
