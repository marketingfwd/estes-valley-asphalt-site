export interface Review {
  id: string;
  quote: string;
  name: string;
  place: string;
  note?: string;
}

/** The only testimonials published on the previous site. Wording is theirs. */
export const reviews: Review[] = [
  {
    id: 'jeff-h',
    quote:
      'Thank you for the very nice job you did on the seal coating of my drive way. You did a very professional job in every way. From the literature that you provided initially, to the completed job, everything was done to my satisfaction.',
    name: 'Jeff H.',
    place: 'Estes Park, CO',
  },
  {
    id: 'rob-fran-k',
    quote:
      'Mario and his team at Estes Valley Asphalt repaired our driveway in June 2010. Mario did a great job and insured that the job was done right with great attention to detail.',
    name: 'Rob & Fran K.',
    place: 'Estes Park, CO',
    note: 'Driveway repair, June 2010',
  },
  {
    id: 'don-m',
    quote:
      'Thanks for the great job you did on my two driveways! As you know, they were in pretty bad shape... but they look much better now.',
    name: 'Don M.',
    place: 'Estes Park, CO',
  },
];
