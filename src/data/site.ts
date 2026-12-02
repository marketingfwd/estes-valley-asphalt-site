import { publishBerthoud, siteUrl } from '../../site.config.mjs';

export const features = {
  publishBerthoud,
};

export const business = {
  name: 'Estes Valley Asphalt',
  url: siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`,
  origin: siteUrl.replace(/\/$/, ''),
  tagline: 'Why pave? Seal and save!',
  phoneDisplay: '970-412-4704',
  phoneTel: '+19704124704',
  email: 'estesvalleyasphalt@yahoo.com',
  city: 'Estes Park',
  region: 'CO',
  postalCode: '80517',
  /**
   * Client confirmed the street number is 881 on the Google Business listing.
   * The old website map embed said 841. The listing and other public profiles
   * for this phone number use 881 Dunraven St.
   */
  streetAddress: '881 Dunraven St',
  publishStreetAddress: true,
  elevation: '7,500 feet',
  experience: 'over 20 years',
  payment: 'Cash or personal check',
  responseTime: 'within 1 business day',
  hours: {
    summary: 'Monday–Saturday, 7AM–5PM. Sunday, closed.',
    openDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const,
    opens: '07:00',
    closes: '17:00',
  },
  profiles: {
    facebook: 'https://www.facebook.com/estesvalleyasphalt',
    google:
      'https://www.google.com/maps/place/Estes+Valley+Asphalt/data=!4m2!3m1!1s0x0:0xe9bf155dba2a9186',
    yelp: 'https://www.yelp.com/biz/estes-valley-asphalt-estes-park',
    bbb: 'https://www.bbb.org/us/co/estes-park/profile/parking-lot-maintenance/estes-valley-asphalt-llc-0805-46016798',
  },
};

export const analytics = {
  /** TODO: No GA4 measurement ID (G-…) was published on the old site. */
  ga4MeasurementId: '',
  /** TODO: The old site loaded Google Ads AW-18468606835. Leave blank until confirmed. */
  googleAdsId: '',
  /** TODO: Google Site Kit on the old site used GT-WP5MN65D. Leave blank until confirmed. */
  googleTagId: '',
};

export function telHref(): string {
  return `tel:${business.phoneTel}`;
}

export function mailHref(): string {
  return `mailto:${business.email}`;
}

export function absoluteUrl(path: string): string {
  return new URL(path, business.origin).href;
}

export function locationLine(): string {
  const city = `${business.city}, ${business.region} ${business.postalCode}`;
  if (!business.publishStreetAddress) return city;
  return `${business.streetAddress}, ${city}`;
}
