export interface Faq {
  id: string;
  group: 'asphalt' | 'snow' | 'company';
  question: string;
  answer: string[];
}

/**
 * Answers restate facts published on the previous site.
 * They do not add prices, warranties, license numbers, or paving specifications.
 */
export const faqs: Faq[] = [
  {
    id: 'why-fail',
    group: 'asphalt',
    question: 'What causes asphalt to fail?',
    answer: [
      'The primary cause of asphalt failure is water getting into the asphalt base. Oxidation starts shortly after the asphalt is placed. Over time the surface becomes dry and brittle and the aggregate starts wearing away. Water in the cracks lets the base move and settle, and that movement opens more cracks in the surface.',
    ],
  },
  {
    id: 'seal-how-often',
    group: 'asphalt',
    question: 'How often should seal coating be applied?',
    answer: [
      'A seal coat should go on new pavement within 6 months to a year after it is placed. After that, the published guidance is every three to five years, depending on the environment.',
    ],
  },
  {
    id: 'when-crack',
    group: 'asphalt',
    question: 'When do you seal cracks?',
    answer: [
      'Crack sealing is usually done before each seal coating, so the coat goes onto a closed surface. It is also done between seal coats when obvious cracks show up.',
    ],
  },
  {
    id: 'restripe',
    group: 'asphalt',
    question: 'How often should a lot be re-striped?',
    answer: [
      'Re-stripe when the lines and symbols are getting hard to see. In a severe environment, that may be every two to three years. Striping is most often done after asphalt is placed or after a seal coat.',
    ],
  },
  {
    id: 'how-patch',
    group: 'asphalt',
    question: 'How do you patch asphalt?',
    answer: [
      'Patch repair is for isolated areas. The failed pavement is removed by saw cutting, backhoe, or a grinding machine, then replaced with new asphalt. The service-area page also describes hot-mix patches. Square or rectangular patches work better than irregular shapes with lots of angles, which create weak points. If the base failed because it was too thin, the base rock in that section should be replaced to match the adjacent pavement that has not failed.',
    ],
  },
  {
    id: 'why-clean',
    group: 'asphalt',
    question: 'Why clean a lot before seal coating?',
    answer: [
      'Cleaning improves how the seal coat looks and is necessary for the coating to adhere. The service-area page describes removing dirt, debris, and chemical buildup before sealing or repairs.',
    ],
  },
  {
    id: 'new-paving',
    group: 'asphalt',
    question: 'Do you pave new asphalt?',
    answer: [
      'Yes. Paving covers residential driveways, small and medium parking lots, and similar local jobs in Estes Park and the service area. Patching is the separate job for an isolated failed section. Prices, material specifications, and a written warranty are not published. Ask for an estimate and describe the property.',
    ],
  },
  {
    id: 'snow-when',
    group: 'snow',
    question: 'When do you start clearing snow?',
    answer: [
      'Once snowfall reaches 4 inches, crews head out to the properties on the list.',
    ],
  },
  {
    id: 'snow-call',
    group: 'snow',
    question: 'Do I need to call every time it snows?',
    answer: [
      'No. Once you are on the list, they come when the snow hits 4 inches.',
    ],
  },
  {
    id: 'snow-cost',
    group: 'snow',
    question: 'How much does snow removal cost?',
    answer: [
      'Every property is different. The quote is a flat rate based on size, slope, surface, and access. After you have that rate, each snowfall of 4 inches or more costs that same amount. No dollar prices are published on this site. Driveway length, slope, surface, walkways, and access all change the work.',
    ],
  },
  {
    id: 'snow-gravel',
    group: 'snow',
    question: 'Do you clear gravel driveways?',
    answer: ['Yes. The snow page says they clear both paved and gravel driveways.'],
  },
  {
    id: 'snow-insured',
    group: 'snow',
    question: 'Are you insured?',
    answer: [
      'The snow-removal page says Estes Valley Asphalt is fully insured. A policy number was not published.',
    ],
  },
  {
    id: 'snow-rental',
    group: 'snow',
    question: 'Can you take care of a vacation rental while I am away?',
    answer: [
      'Yes. They work with gate codes and lockboxes and can send a photo after the visit if you want one.',
    ],
  },
  {
    id: 'snow-managers',
    group: 'snow',
    question: 'I manage several properties. Can you handle all of them?',
    answer: [
      'Yes. The snow page says they work with property managers and can put multiple homes on the route.',
    ],
  },
  {
    id: 'snow-shovel',
    group: 'snow',
    question: 'Do you shovel walkways and steps?',
    answer: [
      'Yes. Crews hand-shovel walkways, steps, and entries along with plowing the driveway.',
    ],
  },
  {
    id: 'snow-where',
    group: 'snow',
    question: 'Where is snow removal offered?',
    answer: [
      'The snow-removal page is written for Estes Park and the Estes Valley. Loveland, Fort Collins, Greeley, and Berthoud are not described as snow routes. If you need winter service outside Estes Park, ask when you request an estimate.',
    ],
  },
  {
    id: 'who',
    group: 'company',
    question: 'Do you work for homeowners and businesses?',
    answer: [
      'Yes. The company describes residential and commercial work, including homeowners, resorts, HOAs, retail plazas, industrial facilities, property managers, and vacation rentals. The published line is that no job is too large or too small.',
    ],
  },
  {
    id: 'hours',
    group: 'company',
    question: 'What are your hours?',
    answer: ['Monday through Saturday, 7AM to 5PM. Sunday, closed. Those hours were listed on the contact page.'],
  },
  {
    id: 'pay',
    group: 'company',
    question: 'How can I pay?',
    answer: [
      'The contact page lists cash or personal check. Other payment methods were not published.',
    ],
  },
  {
    id: 'how-soon',
    group: 'company',
    question: 'How soon will someone call me back?',
    answer: [
      'The thank-you page says a member of the team will be in touch within 1 business day.',
    ],
  },
];

export const faqGroups = [
  { id: 'asphalt', title: 'Asphalt maintenance' },
  { id: 'snow', title: 'Snow removal' },
  { id: 'company', title: 'Hours, payment, and estimates' },
] as const;

export function faqsById(ids: string[]): Faq[] {
  return ids.map((id) => {
    const faq = faqs.find((item) => item.id === id);
    if (!faq) throw new Error(`Unknown FAQ ${id}`);
    return faq;
  });
}
