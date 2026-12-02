import type { ImageMetadata } from 'astro';
import sealBefore from '../assets/photos/Sealcoating_before.jpg';
import sealAfter from '../assets/photos/Sealcoating_after.jpg';
import crackOrig from '../assets/photos/Crack_Orig.jpg';
import crackFixed from '../assets/photos/Crack_Fixed.jpg';
import crackFill from '../assets/photos/Crackfilling-1024x682-2.jpg';
import stripingDone from '../assets/photos/Striping_Done.jpg';
import stripingRow from '../assets/photos/Striping2-1.jpg';
import snowHome from '../assets/photos/Estes-Valley-Snow-Removal-Residential-1200x675-1.webp';
import snowCommercial from '../assets/photos/snow-removal_estes-park_commercial_properties.webp';
import snowRental from '../assets/photos/snow-removal-for-rental-property.webp';
import snowStreet from '../assets/photos/Estes-Valley-Snow-Removal-Residential-1200.webp';
import snowBlade from '../assets/photos/Snow_Plow_Blade_F250_1000x1000.webp';
import snowBanner from '../assets/photos/snow-plow-estes-park-co-in-action-up-close-1200px_w.webp';

export interface Shot {
  id: string;
  src: ImageMetadata;
  alt: string;
  caption: string;
  group: 'Seal coating' | 'Crack sealing' | 'Striping' | 'Snow removal';
}

export const gallery: Shot[] = [
  {
    id: 'seal-before',
    src: sealBefore,
    group: 'Seal coating',
    alt: 'Cracked asphalt driveway curving past pines and grass, with a rocky mountain slope behind it, before seal coating.',
    caption: 'Before seal coating. Mountain driveway published by Estes Valley Asphalt.',
  },
  {
    id: 'seal-after',
    src: sealAfter,
    group: 'Seal coating',
    alt: 'The same curving driveway after seal coating, with a dark, even asphalt surface and the mountain slope behind it.',
    caption: 'After seal coating. Same driveway, with a dark, even surface.',
  },
  {
    id: 'crack-before',
    src: crackOrig,
    group: 'Crack sealing',
    alt: 'Close view of a jagged crack in dark asphalt, with a small marker standing in the crack.',
    caption: 'A crack before sealing, with a marker in the opening.',
  },
  {
    id: 'crack-after',
    src: crackFixed,
    group: 'Crack sealing',
    alt: 'The crack after sealing, covered by a light gray sealant band.',
    caption: 'The crack after sealing.',
  },
  {
    id: 'crack-fill',
    src: crackFill,
    group: 'Crack sealing',
    alt: 'Wide cracks in gray asphalt filled with dark sealant, beside a yellow painted line.',
    caption: 'Crack sealant traced along wide joints beside a painted line.',
  },
  {
    id: 'striping-ada',
    src: stripingDone,
    group: 'Striping',
    alt: 'Two accessible parking stalls painted in yellow, with wheelchair symbols and a striped access aisle, on dark asphalt.',
    caption: 'Accessible stalls and a striped access aisle.',
  },
  {
    id: 'striping-row',
    src: stripingRow,
    group: 'Striping',
    alt: 'Yellow parking-stall lines and a wheelchair symbol on dark asphalt in front of a multi-story residential building.',
    caption: 'Stall lines and an accessible space in front of a residential building.',
  },
  {
    id: 'snow-home',
    src: snowHome,
    group: 'Snow removal',
    alt: 'White Estes Valley Asphalt plow truck clearing snow from a driveway in front of a timber house, with two crew members in high-visibility jackets near the door.',
    caption: 'Plow truck and crew at a residential driveway.',
  },
  {
    id: 'snow-commercial',
    src: snowCommercial,
    group: 'Snow removal',
    alt: 'Estes Valley Asphalt plow truck clearing a snowy lot beside a large timber lodge, with mountains behind and crew members in high-visibility jackets at the entrance.',
    caption: 'Clearing a lodge lot, with crew members at the entrance.',
  },
  {
    id: 'snow-rental',
    src: snowRental,
    group: 'Snow removal',
    alt: 'Estes Valley Asphalt plow truck on a steep, snowy driveway at a cabin in the pines, with a crew member near the front steps.',
    caption: 'A steep cabin drive. The snow page calls out vacation rentals and photo confirmation.',
  },
  {
    id: 'snow-street',
    src: snowStreet,
    group: 'Snow removal',
    alt: 'Estes Valley Asphalt truck on a snowy commercial street while two crew members shovel a storefront sidewalk, with mountains in the distance.',
    caption: 'Hand-shoveling a storefront sidewalk while the truck waits.',
  },
  {
    id: 'snow-blade',
    src: snowBlade,
    group: 'Snow removal',
    alt: 'Close-up of a snowplow blade pushing snow off dark asphalt.',
    caption: 'Plow blade on asphalt.',
  },
  {
    id: 'snow-banner',
    src: snowBanner,
    group: 'Snow removal',
    alt: 'Close view of an Estes Valley Asphalt plow truck pushing snow along a residential driveway.',
    caption: 'Plow truck working a residential driveway.',
  },
];

export const galleryGroups = ['Seal coating', 'Crack sealing', 'Striping', 'Snow removal'] as const;

export function shot(id: string): Shot {
  const item = gallery.find((entry) => entry.id === id);
  if (!item) throw new Error(`Unknown photo ${id}`);
  return item;
}
