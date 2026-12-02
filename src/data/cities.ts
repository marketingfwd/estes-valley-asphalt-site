import { features } from './site';

export interface CitySection {
  heading: string;
  paragraphs: string[];
}

export interface City {
  slug: string;
  name: string;
  region: string;
  published: boolean;
  title: string;
  description: string;
  h1: string;
  lede: string;
  card: string;
  sections: CitySection[];
  propertyTypes: string[];
  serviceSlugs: string[];
}

export const cities: City[] = [
  {
    slug: 'estes-park-co',
    name: 'Estes Park',
    region: 'Larimer County',
    published: true,
    title: 'Asphalt Maintenance in Estes Park, CO',
    description:
      'Estes Park pavement maintenance at 7,500 feet: seal coating, crack sealing, patching, striping, and snow removal. Call 970-412-4704 for a free estimate.',
    h1: 'Asphalt maintenance in Estes Park, Colorado',
    lede: 'Estes Valley Asphalt is based in Estes Park and has spent more than 20 years on high-altitude pavement. The work is residential and commercial: steep driveways, resort lots, HOAs, and the rentals that fill for tourist season.',
    card: 'Home base at 7,500 feet. Steep driveways, small-lot paving, resort lots, and snow removal that starts at 4 inches.',
    propertyTypes: [
      'Residential driveways, including new paving',
      'Resort and lodge parking lots',
      'HOAs',
      'Vacation rentals and second homes',
      'Cabins, shops, offices, and churches',
    ],
    serviceSlugs: [
      'seal-coating',
      'crack-sealing',
      'pavement-patching',
      'paving',
      'pavement-striping',
      'cleaning',
      'maintenance-repair',
      'snow-removal',
    ],
    sections: [
      {
        heading: 'Working at 7,500 feet',
        paragraphs: [
          'The about page states the setting without hedging. Local roads, driveways, and commercial lots at 7,500 feet deal with extreme freeze-thaw cycles, relentless UV, and intense winter weather. Water is the failure the crews plan around. It reaches the asphalt base, the base moves when that water freezes, and the surface opens further.',
          'Oxidation starts not long after asphalt is placed. A driveway that still looks fine can turn dry and brittle if nothing is sealing the top. That is why the company’s line is “why pave? Seal and save,” and why seal coating on new pavement is timed for within 6 months to a year after placement, then every three to five years depending on the environment.',
        ],
      },
      {
        heading: 'Driveways, resorts, and rentals',
        paragraphs: [
          'The published Estes Park work runs from a homeowner’s steep driveway to a resort lot being prepared for tourist season. Vacation rentals and second homes show up again on the snow-removal page: crews can use gate codes and lockboxes, and they can send a photo when the drive is clear. Lodges, cabins, shops, offices, and churches are named as commercial snow customers.',
          'The only testimonials on this site are from Estes Park. Jeff H. wrote about a seal-coated driveway. Rob and Fran K. wrote about a driveway repair in June 2010. Don M. wrote about two driveways that had been in bad shape. There is no separate stack of reviews for the Front Range cities.',
        ],
      },
      {
        heading: 'Maintenance, then winter',
        paragraphs: [
          'Warm-weather maintenance here is seal coating, hot-pour crack sealing, patching of failed sections, striping (including ADA markings), and cleaning before a coat goes down. Seal coating and crack sealing are the Estes Park jobs that were written out in full. Patching uses the method on the patching page.',
          'Snow removal is part of the Estes Park offer, not a footnote. When snowfall reaches 4 inches, trucks and crews head out to properties already on the list. Each property gets its own flat rate. Plowing covers the driveway and parking area. Crews also hand-shovel walkways, steps, and entries, on paved and gravel drives. Photo confirmation is available on request.',
        ],
      },
      {
        heading: 'Driveways and smaller lots',
        paragraphs: [
          'Paving in Estes Park is for residential driveways, small and medium parking lots, and similar local jobs. That includes the steep drives the company already maintains, and the smaller resort or neighborhood lots that need a new surface rather than a patch. A mix design, a thickness, a price, and a written warranty are not published. The estimate is how you get those.',
          '“Fully insured” is stated on the snow-removal page. A policy number was not published. New asphalt, once it is placed, is the pavement the seal-coating timing refers to: a first coat within 6 months to a year.',
        ],
      },
    ],
  },
  {
    slug: 'loveland-co',
    name: 'Loveland',
    region: 'Larimer County',
    published: true,
    title: 'Asphalt Maintenance in Loveland, CO',
    description:
      'Driveway seal coating, lot repair, striping, and paving for driveways and small lots in Loveland, Colorado. Call 970-412-4704.',
    h1: 'Asphalt maintenance in Loveland, Colorado',
    lede: 'Loveland is one of the Front Range cities named for residential and commercial pavement care. The pages written for Loveland focus on driveway seal coating, parking-lot repair, and commercial striping. Paving is also offered for residential driveways, small and medium lots, and similar local jobs.',
    card: 'Driveway seal coating, parking-lot repair, commercial striping, and paving for driveways and small or medium lots.',
    propertyTypes: [
      'Residential driveways',
      'Commercial parking lots',
      'Private roads',
      'HOA pavement',
      'Retail and office properties',
      'Multi-unit and apartment complexes',
    ],
    serviceSlugs: [
      'seal-coating',
      'crack-sealing',
      'pavement-striping',
      'pavement-patching',
      'paving',
      'cleaning',
      'maintenance-repair',
    ],
    sections: [
      {
        heading: 'What was actually published for Loveland',
        paragraphs: [
          'Loveland’s published work is seal coating and maintenance and repair. Both describe the same crew, the same phone number, and the same list: seal coating, crack sealing, striping, patching, and cleaning. Striping is part of that list. Loveland did not get a separate striping write-up.',
          'The service-area page adds residential driveway seal coating, parking-lot repair, and commercial striping in Larimer County. Paving is also offered here for a residential driveway, a small or medium parking lot, or a similar local job. That is separate from patching one failed section. No Loveland price, mix, or written warranty is published. Older Loveland blurbs also claimed full compliance with county construction standards and local permits. No license or permit number was published, so that claim is not repeated here.',
        ],
      },
      {
        heading: 'Why the maintenance sequence is the same',
        paragraphs: [
          'Loveland sits well below Estes Park’s 7,500 feet, but it is still inside the Northern Colorado freeze-thaw and UV conditions the company describes for Larimer County. The failure path in their own words does not change by town. Water gets into the base. Oxidation dries the surface. Aggregate wears away. Cracks open, and the base moves.',
          'The response they publish is a sequence. Clean the surface so a coat can adhere. Seal cracks before seal coating, and again between coats if new cracks open. Seal coat new pavement within 6 months to a year, then on a three-to-five-year rhythm depending on the environment. Re-stripe when the lines are hard to see. Patch an isolated failure by cutting it out and replacing it, instead of chasing an irregular patch with too many corners.',
        ],
      },
      {
        heading: 'Properties named on the Loveland pages',
        paragraphs: [
          'Residential driveways. Commercial parking lots. Private roads. HOA pavement. Retail and office properties. Multi-unit and apartment complexes. That list is from the Loveland seal-coating page. The maintenance page adds the same offer to property managers and business owners. No job is described as too large or too small.',
          'There are no Loveland testimonials on the site. The three published quotes are all Estes Park customers. Treat those as Estes Park references, not as Loveland reviews.',
        ],
      },
      {
        heading: 'Snow removal is a separate question',
        paragraphs: [
          'Snow removal on this site is written for Estes Park and the Estes Valley: a 4-inch trigger, a flat rate quoted per property, and a photo for owners who are away. Loveland is not described as part of that route. If you need winter service in Loveland, say so on the estimate form. The crew can tell you whether they can take the property. This page will not assume they can.',
        ],
      },
    ],
  },
  {
    slug: 'fort-collins-co',
    name: 'Fort Collins',
    region: 'Larimer County',
    published: true,
    title: 'Asphalt Repair and Striping in Fort Collins, CO',
    description:
      'Seal coating, crack sealing, striping, and paving for driveways and small lots in Fort Collins. Call 970-412-4704.',
    h1: 'Asphalt repair and striping in Fort Collins, Colorado',
    lede: 'Fort Collins is where the finished location pages concentrate on three jobs: seal coating, crack sealing, and striping. The service-area note adds the local reason those three travel together: commercial growth, HOAs, traffic, and snowplows.',
    card: 'Seal coating, crack sealing, and striping where traffic and plows wear the surface, plus paving for driveways and smaller lots.',
    propertyTypes: [
      'Residential driveways',
      'HOA and community roads',
      'Commercial parking lots',
      'Retail centers',
      'Office properties',
      'Churches and schools',
      'Industrial and municipal pavement areas',
    ],
    serviceSlugs: ['seal-coating', 'crack-sealing', 'pavement-striping', 'pavement-patching', 'paving', 'cleaning', 'maintenance-repair'],
    sections: [
      {
        heading: 'Traffic and plow wear',
        paragraphs: [
          'The Fort Collins paragraph on the service-area page is more specific than a generic city blurb. As Fort Collins grows, commercial properties, HOAs, and residential neighborhoods need routine pavement maintenance. Day-to-day care named there is hot-pour crack sealing, seal coating, and precision line striping for pavement that takes high traffic and frequent snowplowing.',
          'Those three are the Fort Collins jobs that were written out. Paving is also available for a residential driveway, a small or medium parking lot, or a similar local job. It is not described as a large roadway project, and no Fort Collins paving specification or price is published.',
        ],
      },
      {
        heading: 'Cracks, before they become the repair',
        paragraphs: [
          'The Fort Collins crack-sealing page uses the company’s standard explanation and then names the properties. Water enters a crack, the base weakens, and the surface breaks into larger cracks and potholes. Oxidation makes the asphalt dry and brittle. Sealing the crack is how they try to interrupt that.',
          'The property list on that page is residential driveways, HOA and community roads, commercial parking lots, retail centers, office properties, churches and schools, and industrial or municipal pavement. The process described is to clean the crack so the sealant can adhere, then fill it. When a seal coat is part of the same visit, crack sealing usually comes first.',
        ],
      },
      {
        heading: 'Striping that has to stay readable',
        paragraphs: [
          'Stall lines, arrows, crosswalks, and ADA stalls are part of the striping service. The job photos show yellow accessible stalls and a striped aisle. In a busy lot, faded paint is more than a cosmetic complaint. The company describes striping as the way a lot stays organized for drivers and for people walking through it.',
          'Snowplows make that a maintenance item, not a one-time paint job. The general guidance is to re-stripe when markings are hard to see, and in a severe environment that can mean every two to three years. Fort Collins is the city page that connects that interval to plow traffic. Striping is most often done after asphalt is placed or after a seal coat, then again when the paint gives out.',
        ],
      },
      {
        heading: 'How this differs from the Estes Park page',
        paragraphs: [
          'Estes Park copy leads with elevation, steep drives, resorts, rentals, and a snow route that rolls at 4 inches. Fort Collins copy leads with volume: more traffic, more HOA and commercial lots, and markings that take a beating from plows. The crew is still the Estes Park company. Snow removal is not described as a Fort Collins route. Ask if you need it.',
          'No Fort Collins customer quotes were published. The reviews page is three Estes Park testimonials, one of them from June 2010.',
        ],
      },
    ],
  },
  {
    slug: 'greeley-co',
    name: 'Greeley',
    region: 'Weld County',
    published: true,
    title: 'Asphalt Repair and Striping in Greeley, CO',
    description:
      'Pothole patching, re-striping, and paving for driveways and small lots in Greeley and Weld County. Call 970-412-4704.',
    h1: 'Asphalt repair in Greeley, Colorado',
    lede: 'Greeley is the Weld County stop on the service-area list. The published description is commercial and residential maintenance: pavement repair, pothole patching, and parking-lot re-striping for industrial facilities, retail plazas, and housing communities.',
    card: 'Weld County repair, pothole patching, and re-striping, plus paving for driveways and small or medium lots.',
    propertyTypes: ['Industrial facilities', 'Retail plazas', 'Housing communities', 'Commercial lots that need re-striping'],
    serviceSlugs: ['pavement-patching', 'paving', 'pavement-striping', 'seal-coating', 'crack-sealing', 'cleaning', 'maintenance-repair'],
    sections: [
      {
        heading: 'What we can actually say about Greeley',
        paragraphs: [
          'Greeley did not get a finished page of its own for seal coating, striping, or crack sealing. This page does not invent project stories that were never written.',
          'The Greeley detail that was written down sits in the service-area overview. Greeley is grouped with industrial parts of Weld County. The customers named are industrial facilities, retail plazas, and housing communities. The jobs named are pavement repair, pothole patching, and parking-lot re-striping, in service of a safe asphalt surface. That is the local brief.',
        ],
      },
      {
        heading: 'Potholes, not a new road',
        paragraphs: [
          'A pothole is the maintenance problem the Greeley paragraph names outright, which fits lots that see more than passenger cars. Patching, as the services page describes it, is for an isolated failure. The bad pavement is removed by saw cutting, backhoe, or grinding, and replaced. The service-area page calls those replacements hot-mix patches.',
          'If the base failed because it was too thin, the company says the base rock in that section should be rebuilt to match pavement next to it that has not failed. Square or rectangular patches are preferred. Irregular patches with many angles are called out as weak points. That is repair of a bad section. A new residential driveway or a small or medium parking lot is paving, which is a separate service. This page does not turn Greeley’s industrial facilities into a road-building program, and it does not publish a Greeley paving price or specification.',
        ],
      },
      {
        heading: 'Re-striping after the surface changes',
        paragraphs: [
          'Retail plazas and housing communities depend on markings: stalls, arrows, crosswalks, and accessible spaces. Striping on this site includes those ADA markings. Re-stripe when the lines are hard to see. In a severe environment the published suggestion is to look again every two to three years.',
          'Greeley’s specific published need is the re-stripe, including lots where patches have left the old paint behind. The empty Greeley striping page did not add a local method. The method is the one on the striping service page.',
        ],
      },
      {
        heading: 'Seal coating and cracks, even without a finished Greeley page',
        paragraphs: [
          'Seal coating and crack sealing are company-wide services. Greeley never got a finished page for either one, but they are still how the site says you keep water and oxidation out of asphalt. Weld County gets the same freeze-thaw problem the company describes for Northern Colorado. If a Greeley lot needs a coat or crack sealant, that is work you can ask for. Cleaning comes first so the coat can adhere.',
          'Snow removal is not described for Greeley. The snow page is Estes Park and the Estes Valley. No Greeley reviews were published.',
        ],
      },
    ],
  },
  {
    slug: 'berthoud-co',
    name: 'Berthoud',
    region: 'Larimer County',
    published: features.publishBerthoud,
    title: 'Asphalt Maintenance in Berthoud, CO',
    description:
      'Draft page for Berthoud driveway and commercial-lot maintenance by Estes Valley Asphalt. Not advertised until Berthoud is confirmed.',
    h1: 'Asphalt maintenance in Berthoud, Colorado',
    lede: 'Berthoud is named in the old footer and in one service-area paragraph. It never had its own finished page. This draft keeps that local note and limits paving to the driveway and small-lot work the company actually offers.',
    card: 'Residential developments and agricultural properties. Driveway maintenance and small-lot paving, if Berthoud is confirmed.',
    propertyTypes: ['Residential developments', 'Agricultural properties', 'Driveways', 'Commercial lots'],
    serviceSlugs: ['seal-coating', 'crack-sealing', 'pavement-patching', 'paving', 'pavement-striping', 'cleaning', 'maintenance-repair'],
    sections: [
      {
        heading: 'What was published about Berthoud',
        paragraphs: [
          'The footer serving line included Berthoud with Estes Park, Loveland, Fort Collins, and Greeley. The service-area page gave Berthoud one paragraph: residential developments and agricultural properties, plus driveway maintenance and commercial lots. That paragraph also said “rural road paving” and “commercial lot resurfacing.”',
          'This draft does not repeat rural-road paving or lot resurfacing as a wider program. Paving, where the company offers it, is residential driveways, small and medium parking lots, and similar local jobs. TODO: confirm Berthoud is a market before this page is advertised. Maintenance on the draft is still seal coating, crack sealing, patching, striping, and cleaning.',
        ],
      },
      {
        heading: 'Developments and agricultural properties',
        paragraphs: [
          'Berthoud is the outlier on the old city list. Fort Collins copy talks about traffic and plows. Greeley copy talks about industrial lots and potholes. Estes Park copy talks about elevation and resorts. Berthoud’s paragraph talks about residential developments and agricultural properties.',
          'Read narrowly, that means driveways, paved lanes that already exist, and smaller commercial lots. The company did not publish Berthoud project photos, a Berthoud review, or a finished Berthoud service page. Every testimonial on the site is from Estes Park.',
        ],
      },
      {
        heading: 'Why this URL is quiet',
        paragraphs: [
          'While Berthoud is unconfirmed, the page stays out of the menu, the footer, and the sitemap, and search engines are asked not to index it. Flipping the publish flag in site.config.mjs and rebuilding is what adds it.',
          'If you already have a Berthoud property and you opened this URL directly, the estimate form is still the right way to ask. Put the town in the address field. Snow removal is not described for Berthoud.',
        ],
      },
    ],
  },
];

export function publishedCities(): City[] {
  return cities.filter((city) => city.published);
}

export function getCity(slug: string): City {
  const city = cities.find((item) => item.slug === slug);
  if (!city) throw new Error(`Unknown city: ${slug}`);
  return city;
}

export function cityPath(slug: string): string {
  return `/service-area/${slug}/`;
}

export function servingLine(): string {
  const names = publishedCities().map((city) => city.name);
  if (names.length === 0) return 'Estes Park, Colorado';
  if (names.length === 1) return `${names[0]}, Colorado`;
  const last = names[names.length - 1];
  return `${names.slice(0, -1).join(', ')}, and ${last}, Colorado`;
}
