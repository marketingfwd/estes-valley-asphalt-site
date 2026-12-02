import type { ImageMetadata } from 'astro';
import { shot } from './gallery';

export interface ServiceSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface ServicePhoto {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

export interface Service {
  slug: string;
  name: string;
  nav: string;
  serviceType: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  card: string;
  area: 'estes-park' | 'published-cities';
  photo: ServicePhoto | null;
  sections: ServiceSection[];
  faqIds: string[];
}

function photo(id: string): ServicePhoto {
  const item = shot(id);
  return { src: item.src, alt: item.alt, caption: item.caption };
}

export const services: Service[] = [
  {
    slug: 'seal-coating',
    name: 'Seal coating',
    nav: 'Seal coating',
    serviceType: 'Asphalt seal coating',
    title: 'Asphalt Seal Coating in Estes Park, CO',
    description:
      'Seal coating keeps water and oxidation out of asphalt. Estes Valley Asphalt serves Estes Park and Northern Colorado. Call 970-412-4704 for a free estimate.',
    h1: 'Seal coating',
    lede: 'Seal coating is an important tool in extending the life of pavement. It closes the surface so water and weather are not working on the asphalt underneath.',
    card: 'Seal coating is an important tool in extending the life of pavement.',
    area: 'published-cities',
    photo: photo('seal-after'),
    faqIds: ['why-fail', 'seal-how-often', 'when-crack', 'why-clean'],
    sections: [
      {
        heading: 'Why the surface opens up',
        paragraphs: [
          'The primary cause of asphalt failure is water penetrating the asphalt base. Oxidation begins shortly after the asphalt is placed. Over time it becomes dry and brittle, and the aggregate starts wearing away. As water seeps into the cracks, the base moves and settles, and the surface cracks further.',
          'At 7,500 feet in Estes Park, that cycle is the one the company plans for: freeze-thaw, strong UV, and winter weather. The same water-and-oxidation problem is what the Loveland, Fort Collins, and Greeley pages are built around.',
        ],
      },
      {
        heading: 'What a seal coat does',
        paragraphs: [
          'Seal coating seals the top of the asphalt. That slows water getting into the pavement and protects the top layer from oxidation and from wear caused by exposure. A darker, more even surface is part of the result, and the company treats that appearance as a benefit alongside a longer pavement life.',
          'The published timing is specific. A seal coat should be applied to new pavement within 6 months to a year after placement. Later applications should come every three to five years, depending on the environment.',
        ],
      },
      {
        heading: 'What happens before the coat',
        paragraphs: [
          'Crack sealing is usually done before each seal coating so the finished coat has a clean, closed surface to sit on. Cracks that open between coats get sealed on their own. Cleaning the lot matters for the same reason: the coat adheres better, and it looks better, when dirt and debris are off the surface first.',
        ],
        list: [
          'Clean the surface so the coating can adhere.',
          'Seal cracks before the coat, and between coats when new cracks show.',
          'Apply the seal coat on that prepared surface.',
          'Re-stripe after the coat when the lot needs lines, arrows, or accessible stalls.',
        ],
      },
      {
        heading: 'Where this is offered',
        paragraphs: [
          'Seal coating is a core service for homes and businesses: steep Estes Park driveways, resort and HOA lots, and commercial pavement in Estes Park, Fort Collins, Loveland, and the other cities on the service-area page. No job is described as too large or too small.',
        ],
      },
    ],
  },
  {
    slug: 'crack-sealing',
    name: 'Crack sealing',
    nav: 'Crack sealing',
    serviceType: 'Hot-pour asphalt crack sealing',
    title: 'Hot-Pour Crack Sealing in Northern Colorado',
    description:
      'Hot-pour crack sealing keeps water out of asphalt before small cracks become base failures. Estes Park and Northern Colorado. Call 970-412-4704.',
    h1: 'Crack sealing',
    lede: 'Sealing the cracks is a very important tool to extend the life of pavement. The about page and the service-area page both name hot-pour crack sealing for this work.',
    card: 'Sealing the cracks is a very important tool to extend the life of pavement.',
    area: 'published-cities',
    photo: photo('crack-fill'),
    faqIds: ['why-fail', 'when-crack', 'how-patch'],
    sections: [
      {
        heading: 'Why cracks get sealed first',
        paragraphs: [
          'Cracks are how water reaches the base. Once it is in, freeze-thaw moves the base and the surface breaks further. The company treats crack sealing as the same kind of protection as seal coating: close the top so water and oxidation are not working on the pavement.',
          'It is usually done before each seal coating, to give the coat a sound surface. It is also done on its own, between coats, when obvious cracks are already open.',
        ],
      },
      {
        heading: 'How the work is described',
        paragraphs: [
          'The Estes Park crack-sealing page describes the sequence. The area is cleaned so the sealant can adhere. A sealant is then applied that bridges the crack and blocks water. The Fort Collins page describes the same goal for driveways, HOA roads, parking lots, retail and office properties, churches, schools, and industrial or municipal pavement.',
          'Hot-pour is the method named on the about page and the service-area page. Product brand names and kettle temperatures were not published, so they are not listed here.',
        ],
      },
      {
        heading: 'Cracks versus patches',
        paragraphs: [
          'Crack sealing fills openings in a surface that is still in place. Patching is the next step when an isolated area has already failed and has to be cut out and replaced. If the pavement has gone past a crack into a pothole or a broken section, the patching page is the closer match.',
        ],
      },
    ],
  },
  {
    slug: 'pavement-striping',
    name: 'Pavement striping',
    nav: 'Pavement striping',
    serviceType: 'Parking lot and pavement striping, including ADA markings',
    title: 'Pavement Striping and ADA Markings',
    description:
      'Parking-lot striping, arrows, crosswalks, and ADA stalls. Estes Valley Asphalt restripe lots after seal coating and when lines fade. Call 970-412-4704.',
    h1: 'Pavement striping',
    lede: 'Parking lots and traffic areas need striping to look cared for and to organize the space. The work includes stall lines, arrows, crosswalks, and ADA markings.',
    card: 'Parking lots and traffic areas require striping to improve their aesthetics and help manage their space.',
    area: 'published-cities',
    photo: photo('striping-ada'),
    faqIds: ['restripe', 'seal-how-often'],
    sections: [
      {
        heading: 'What striping is for',
        paragraphs: [
          'Most commercial roadways, parking lots, and traffic areas need striping. The company describes two reasons: the lot looks kept, and the paint is how drivers and people on foot share the space. Defined stalls, arrows, and crossings are part of that. The about page calls it precision parking-lot striping and ADA markings. The service-area page adds crosswalks, directional arrows, and ADA-compliant stalls.',
          'The job photos show yellow accessible stalls, a striped access aisle, and stall lines in front of a residential building.',
        ],
      },
      {
        heading: 'When lines go back down',
        paragraphs: [
          'Striping is most often done after asphalt is first placed, or after a seal coat. Paint wears off. The guidance is to re-stripe when lines and symbols are hard to see. In a severe environment, that may be every two to three years.',
          'The Fort Collins service-area note ties that wear to high traffic and frequent snowplowing. Faded markings are called out there as ongoing maintenance, not a one-time install.',
        ],
      },
      {
        heading: 'Lots this covers',
        paragraphs: [
          'Commercial lots, retail and office properties, HOAs, churches, schools, and residential parking where stalls need to be readable. Fort Collins is where striping was written out as its own service. Greeley and Loveland name re-striping as part of lot maintenance.',
        ],
      },
    ],
  },
  {
    slug: 'pavement-patching',
    name: 'Pavement patching',
    nav: 'Pavement patching',
    serviceType: 'Asphalt patching and hot-mix repair',
    title: 'Asphalt Patching and Pothole Repair',
    description:
      'Isolated asphalt patching: cut out the failed section and replace it, including hot-mix patches. Estes Park and Northern Colorado. Call 970-412-4704.',
    h1: 'Pavement patching',
    lede: 'Patch repair is a common form of pavement maintenance. It deals with isolated areas, not with paving a whole new lot.',
    card: 'Patch repair is a common form of pavement maintenance.',
    area: 'published-cities',
    photo: null,
    faqIds: ['how-patch', 'why-fail', 'new-paving'],
    sections: [
      {
        heading: 'What gets patched',
        paragraphs: [
          'Patching is for places that have already failed: a broken section, a pothole, a spot where the surface is gone. The Greeley service-area line names pothole patching specifically, alongside pavement repair for industrial facilities, retail plazas, and housing communities.',
          'Estes Park was named for patching, without a written method of its own. The steps below are the ones published with the company’s service list.',
        ],
      },
      {
        heading: 'How a patch is built',
        paragraphs: [
          'The pavement in the failed area is removed by saw cutting, backhoe, or a grinding machine, then replaced with new asphalt. The service-area page describes those replacements as hot-mix asphalt patches.',
          'Shape matters. Irregular patches with many angles create weak points and should be avoided. Square or rectangular areas work best. If base rock is there but failed because it was too thin, the base in that section should be replaced to match the adjacent pavement that has not failed.',
        ],
      },
      {
        heading: 'Patching and paving are different jobs',
        paragraphs: [
          'This is repair of an isolated failure in asphalt that is already down. A new residential driveway, or a small or medium parking lot, is paving. Neither job has a published price or a written warranty. Ask for an estimate and say which one you need.',
        ],
      },
    ],
  },
  {
    slug: 'paving',
    name: 'Paving',
    nav: 'Paving',
    serviceType: 'Asphalt paving',
    title: 'Asphalt Paving for Driveways and Small Lots',
    description:
      'New asphalt paving for residential driveways and small to medium parking lots in Estes Park and Northern Colorado. Call 970-412-4704 for a free estimate.',
    h1: 'Paving',
    lede: 'Estes Valley Asphalt paves residential driveways, small and medium parking lots, and similar local jobs in Estes Park and the surrounding service area.',
    card: 'New asphalt for residential driveways, small and medium parking lots, and similar local jobs.',
    area: 'published-cities',
    photo: null,
    faqIds: ['new-paving', 'seal-how-often', 'who'],
    sections: [
      {
        heading: 'The jobs this covers',
        paragraphs: [
          'Paving here means a new asphalt surface for a home driveway, a small or medium parking lot, or a similar local job around Estes Park, Loveland, Fort Collins, Greeley, and the nearby area the company serves. It is the same locally owned crew that maintains pavement in those towns.',
          'A price list is not published. Driveway length, slope, access, and the size of a lot all change the work, so each job is quoted on its own. A written warranty and a material specification are not published either. The estimate is where those details belong.',
        ],
      },
      {
        heading: 'How paving differs from a patch',
        paragraphs: [
          'Patching cuts out an isolated failure and replaces that section. Paving is for a driveway or a small or medium lot that needs a new asphalt surface. If you are not sure which one fits, say what the pavement looks like now when you request an estimate.',
          'Once new asphalt is down, the company’s seal-coating guidance still applies. A seal coat should go on new pavement within 6 months to a year, then every three to five years depending on the environment. Crack sealing, striping, and cleaning stay part of taking care of that surface afterward.',
        ],
      },
      {
        heading: 'Where the work is',
        paragraphs: [
          'The home base is Estes Park, including the steep residential drives the company already talks about. The same paving scope — driveways, small and medium lots, and similar local jobs — is offered in the other published service-area cities. Snow removal stays the Estes Park service described on its own page.',
        ],
      },
    ],
  },
  {
    slug: 'cleaning',
    name: 'Surface cleaning',
    nav: 'Surface cleaning',
    serviceType: 'Asphalt surface cleaning and preparation',
    title: 'Asphalt Surface Cleaning',
    description:
      'Lot cleaning before seal coating so the coat can adhere and look right. Estes Valley Asphalt, Estes Park and Northern Colorado. Call 970-412-4704.',
    h1: 'Surface cleaning',
    lede: 'Cleaning your lot is necessary for good adhesion of a new coat, and it improves how that coat looks.',
    card: 'Cleaning your lot is necessary for a good adhesion of re-coating.',
    area: 'published-cities',
    photo: null,
    faqIds: ['why-clean', 'seal-how-often', 'when-crack'],
    sections: [
      {
        heading: 'Why cleaning is its own step',
        paragraphs: [
          'The services page is direct: cleaning and clearing the lot improves the appearance of the seal coat, and proper adhesion depends on it. The service-area page describes the same step as removing dirt, debris, and chemical buildup so the asphalt is ready for sealing or repairs.',
          'It is preparation, not a cosmetic add-on. A coat applied over a dirty surface is the failure the company is trying to avoid.',
        ],
      },
      {
        heading: 'Where it sits in the job',
        paragraphs: [
          'On a typical maintenance visit, cleaning comes before crack sealing and seal coating. Striping comes after the coat, once the surface is ready for paint. The company does not publish a separate equipment list or a chemical brand for this step, so this page does not invent one.',
        ],
        list: [
          'Clear dirt, debris, and buildup off the asphalt.',
          'Give crack sealant a clean edge to bond to.',
          'Give the seal coat a surface it can adhere to.',
        ],
      },
    ],
  },
  {
    slug: 'maintenance-repair',
    name: 'Maintenance and repair',
    nav: 'Maintenance & repair',
    serviceType: 'Asphalt maintenance and repair',
    title: 'Asphalt Maintenance and Repair',
    description:
      'Maintenance and repair of existing asphalt is the company’s stated focus: seal coating, cracks, patches, striping, and cleaning. Call 970-412-4704.',
    h1: 'Maintenance and repair',
    lede: 'Maintenance and repair of asphalt is the company’s number one objective. The work is there so a driveway or lot lasts, instead of being ignored until the base fails.',
    card: 'Maintenance and repair of asphalt is our number one objective.',
    area: 'published-cities',
    photo: photo('seal-before'),
    faqIds: ['why-fail', 'seal-how-often', 'new-paving', 'who'],
    sections: [
      {
        heading: 'The job, stated plainly',
        paragraphs: [
          'Routine maintenance and repair of a parking lot or driveway is how the company says the pavement lasts. The home page asks customers not to let asphalt go too long without protection. The line under that is the one they repeat: call, and maintain the investment.',
          'The pieces are the other services on this site. Seal coating. Crack sealing. Patching failed sections. Striping. Cleaning so the next coat can stick. None of those is a different company. Maintenance is the plan that puts them in order.',
        ],
      },
      {
        heading: 'Preventative schedules',
        paragraphs: [
          'The service-area page lists preventative maintenance plans: custom schedules meant to extend the life of the asphalt and hold down the cost of replacing it later. What a plan includes, and what it costs, was not published. Ask for that when you request an estimate. Prices are not listed on this site.',
        ],
      },
      {
        heading: 'Who the crew shows up for',
        paragraphs: [
          'Homeowners, resort and property managers, HOAs, retail plazas, and commercial lots. The company describes friendly, well-trained crews that go the extra mile, and says no job is too large or too small. Customers are described as calling back when they need repair again. The three published testimonials, all from Estes Park, are on the reviews page.',
        ],
      },
    ],
  },
  {
    slug: 'snow-removal',
    name: 'Snow removal',
    nav: 'Snow removal',
    serviceType: 'Residential and commercial snow removal',
    title: 'Estes Park Snow Removal',
    description:
      'Estes Park snow removal when snow hits 4 inches. Flat-rate quotes, driveway plowing, hand shoveling, and photo confirmation. Call 970-412-4704.',
    h1: 'Snow removal in Estes Park',
    lede: 'When the snow hits 4 inches, the trucks and crews head out. Flat-rate pricing, full insurance, and a crew that has looked after Estes Park pavement for more than 20 years.',
    card: 'When the snow hits 4 inches, our trucks and crews head out.',
    area: 'estes-park',
    photo: photo('snow-home'),
    faqIds: ['snow-when', 'snow-call', 'snow-cost', 'snow-gravel', 'snow-insured', 'snow-rental', 'snow-shovel', 'snow-where'],
    sections: [
      {
        heading: 'How it works',
        paragraphs: [
          'The snow page is a signup, not a storm-by-storm scramble. You tell them about the property before the season: where it is, how long the driveway is, and whether it is paved or gravel. They price that property on its own, so you know the rate before the first storm. When snowfall reaches 4 inches, you are already on the list.',
        ],
        list: [
          'Sign up before the snow flies. Location, driveway length, and surface.',
          'Get a flat-rate quote for that property. Every property is priced on its own.',
          'When the snow hits 4 inches, crews head out without a per-storm phone call.',
        ],
      },
      {
        heading: 'What is included',
        paragraphs: [
          'The company’s line for this work: pavement people, clearing pavement. The warm months are seal coating, patching, and repairing Estes Park driveways. Winter clearing is described as the same care, because they know what the surface underneath needs.',
        ],
        list: [
          'Driveway and parking-area plowing with their trucks.',
          'Hand shoveling of walkways, steps, and entries.',
          'Paved and gravel driveways.',
          'Photo confirmation on request, including for owners who are out of town.',
        ],
      },
      {
        heading: 'Who it is for',
        paragraphs: [
          'Residential properties, including steep, long, and gravel drives. Vacation rentals and second homes, with gate codes and lockboxes, and a photo when the drive is clear. Property managers who want several homes on one route and one point of contact. Commercial and retail properties: lodges, cabins, shops, offices, and churches.',
          'Nextdoor 2025 Faves and a BusinessRate Top 3 in Larimer County are the awards named on this page. Both badges are on the about page. Confirm they are still current before treating them as this year’s awards.',
        ],
      },
      {
        heading: 'Flat rate, quoted per property',
        paragraphs: [
          'There is no published price list. Driveway length, slope, surface, walkways, and access all change the work, so each property is quoted on its own. After that, you pay one flat rate each time they clear a snowfall of 4 inches or more. The snow page says the company is fully insured. A policy number was not published.',
          'This offer is written for Estes Park and the Estes Valley. Other cities on the service-area list are not described as snow routes. Ask if the property is outside that area.',
        ],
      },
    ],
  },
];

export function getService(slug: string): Service {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}

export function servicePath(slug: string): string {
  return `/services/${slug}/`;
}
