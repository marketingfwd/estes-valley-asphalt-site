import { business, absoluteUrl } from '../data/site';
import { publishedCities } from '../data/cities';
import type { Service } from '../data/services';
import type { Faq } from '../data/faqs';
import type { Review } from '../data/reviews';

export interface Crumb {
  name: string;
  href: string;
}

export function businessId(): string {
  return `${business.origin}/#business`;
}

function cityArea(name: string, regionName?: string) {
  return {
    '@type': 'City',
    name,
    ...(regionName ? { containedInPlace: { '@type': 'AdministrativeArea', name: regionName } } : {}),
  };
}

export function localBusinessNode() {
  const address: Record<string, string> = {
    '@type': 'PostalAddress',
    addressLocality: business.city,
    addressRegion: business.region,
    postalCode: business.postalCode,
    addressCountry: 'US',
  };
  if (business.publishStreetAddress) {
    address.streetAddress = business.streetAddress;
  }

  return {
    '@type': 'HomeAndConstructionBusiness',
    '@id': businessId(),
    name: business.name,
    url: business.origin + '/',
    telephone: business.phoneTel,
    email: business.email,
    image: absoluteUrl('/og.jpg'),
    logo: absoluteUrl('/icons/favicon-192.jpg'),
    description:
      'Locally owned Estes Park company for asphalt maintenance and paving. Seal coating, crack sealing, patching, striping, driveway and small-lot paving, and Estes Park snow removal. Over 20 years.',
    address,
    areaServed: publishedCities().map((city) => cityArea(`${city.name}, CO`, `${city.region}, Colorado`)),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [...business.hours.openDays],
        opens: business.hours.opens,
        closes: business.hours.closes,
      },
    ],
    paymentAccepted: business.payment,
    sameAs: [business.profiles.facebook, business.profiles.google, business.profiles.yelp, business.profiles.bbb],
    knowsAbout: [
      'Asphalt seal coating',
      'Crack sealing',
      'Pavement striping',
      'Asphalt patching',
      'Asphalt paving',
      'Snow removal',
    ],
  };
}

export function breadcrumbNode(crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.href),
    })),
  };
}

export function serviceNode(service: Service) {
  const areas =
    service.area === 'estes-park'
      ? [cityArea('Estes Park, CO', 'Larimer County, Colorado')]
      : publishedCities().map((city) => cityArea(`${city.name}, CO`, `${city.region}, Colorado`));

  return {
    '@type': 'Service',
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    url: absoluteUrl(`/services/${service.slug}/`),
    provider: { '@id': businessId() },
    areaServed: areas,
  };
}

export function faqNode(items: Faq[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer.join(' '),
      },
    })),
  };
}

export function reviewNodes(items: Review[]) {
  return items.map((review) => ({
    '@type': 'Review',
    author: { '@type': 'Person', name: review.name },
    reviewBody: review.quote,
    itemReviewed: { '@id': businessId() },
    name: `Testimonial from ${review.name}`,
  }));
}

export function graph(nodes: unknown[]): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': nodes,
  }).replace(/</g, '\\u003c');
}
