# Estes Valley Asphalt

Static marketing site for [Estes Valley Asphalt](https://estesvalleyasphalt.com/), a locally owned pavement-maintenance company in Estes Park, Colorado. It replaces the WordPress / Elementor site. Copy, the wordmark, award badges, and job photos come from that site. Facts that were not published are marked TODO instead of being invented.

## Stack

- [Astro](https://astro.build/) 5, static output, no client-side framework
- Content lives in `src/data/` (`site.ts`, `services.ts`, `cities.ts`, `reviews.ts`, `faqs.ts`, `gallery.ts`)
- Responsive AVIF and WebP images are generated at build time with Sharp
- Cloudflare Pages for hosting
- One Pages Function, `functions/api/contact.js`, for the estimate form

## Cloudflare Pages

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node | 22 (18.20+ works) |

`wrangler.toml` sets `pages_build_output_dir = "dist"`. Pages Functions in `/functions` deploy next to that folder. `public/_redirects` and `public/_headers` are copied into `dist`.

### HTTPS

The old origin answered `http://estesvalleyasphalt.com/` with **HTTP 500** from Pingora, so visitors never got an HTTPS redirect. `_redirects` includes `http://` and `www` rules, and those only help if the request reaches Pages.

In Cloudflare, before launch:

1. Turn on **Always Use HTTPS**.
2. Redirect **www** to the apex (`estesvalleyasphalt.com`), or rely on the `_redirects` host rules once HTTPS works.
3. Use an SSL/TLS mode that matches the Pages deployment (Full is the usual choice).

HSTS is also set in `public/_headers` (`max-age` one year, include subdomains, no preload).

## Local commands

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # writes dist/
npm run preview      # serves dist/
npm run test:contact # form handler, no network
npm run check:dist   # after a build: headings, canonicals, redirects, sitemap
npm run pages:dev    # wrangler pages dev dist  (runs the contact function)
```

## Contact form

The form posts to `POST /api/contact` with name, phone, email, property address, service, and message. A honeypot field named `company_website` is hidden from people and from the tab order. If it is filled, the function redirects to `/thank-you/` and does not deliver anything.

**TODO:** set the Pages environment variable `CONTACT_WEBHOOK_URL` to the lead destination. The previous site posted into GoHighLevel / LeadConnector. The webhook receives JSON:

```json
{
  "name": "",
  "phone": "",
  "email": "",
  "address": "",
  "service": "seal-coating",
  "message": "",
  "source": "estesvalleyasphalt.com"
}
```

Until that variable is set, the function returns **503** and tells the visitor to call or email. It does not show the thank-you page for a message nobody received. A non-200 webhook response returns **502** with the same instruction.

`/thank-you/` is `noindex` and is omitted from the sitemap.

## Berthoud

`publishBerthoud` in `site.config.mjs` is `false`. The page `/service-area/berthoud-co/` is still built, marked `noindex`, and left out of the navigation, footer, and sitemap. Set the flag to `true` and rebuild to advertise it.

## Analytics

IDs live in `src/data/analytics` via `src/data/site.ts`. All three are empty, so no tag script is rendered. When any ID is non-empty, `gtag.js` loads after `window` `load`, inside `requestIdleCallback`.

| Field | Old site | This repo |
| --- | --- | --- |
| `ga4MeasurementId` | No `G-` ID was in the HTML | `''` |
| `googleAdsId` | `AW-18468606835` | `''` until confirmed |
| `googleTagId` | Site Kit `GT-WP5MN65D` | `''` until confirmed |

## Redirects

`public/_redirects` 301s every live URL from the audit, including the five empty city×service pages and the Fort Collins `-2` URL that 404’d but was linked from the service-area page. Service anchors (`/asphalt-services/#SEALCOATING` and the other hashes) are covered by redirecting `/asphalt-services/` to `/services/`. Fragments never reach the server.

`/paving/` was a 404 on the old site. It now 301s to `/services/paving/`.

## TODOs that need the client

1. **Street address.** `841 Dunraven St` is stored in `src/data/site.ts` as `streetAddress` with `publishStreetAddress: false`. It appeared only in the old map embed. It is not in the copy, the footer, or structured data. Confirm it before publishing, or replace it with the address that should be public.
2. **Legal name.** “Estes Valley Asphalt LLC” appears in the BBB profile URL, not as visible page text. The site uses “Estes Valley Asphalt.” Confirm the legal name for the privacy policy and footer.
3. **Owner.** No owner name was published. “Mario” appears only inside the June 2010 testimonial. Do not add a last name unless the client supplies it.
4. **Year founded.** Only “over 20 years” was published. No founding year is shown.
5. **License numbers.** None were published. None are shown.
6. **Insurance.** “Fully insured” is stated only where the snow-removal page stated it. No policy number is shown. Confirm whether that line should stay, and whether it applies beyond snow removal.
7. **Warranty.** No written warranty was published. The terms draft says the website states none. Replace that section if a real warranty exists.
8. **Paving scope.** The client confirmed new asphalt paving for residential driveways, small and medium parking lots, and similar local jobs. The paving page says that and nothing more specific. Still needed: prices, mix or thickness, and whether any written warranty exists. Do not add those until the client supplies them. Rural-road paving and large overlays from the old service-area draft are not repeated.
9. **Berthoud.** The page exists and is hidden (`publishBerthoud` in `site.config.mjs`). Confirm whether Berthoud should be in the nav, footer, and sitemap.
10. **Other towns.** Lyons, Allenspark, and any other towns were not on the nav. They were not added.
11. **Snow-removal area.** The snow page is written for Estes Park and the Estes Valley. Other cities tell visitors to ask. Confirm the real plow area.
12. **Payment.** The contact page repeats “Cash or personal check,” which is all the old contact page listed. Confirm cards, invoices, or anything else.
13. **Awards and BBB.** Nextdoor 2025 Neighborhood Faves, BusinessRate Top 3 in Larimer County (badge dated November 2025), and the published BBB A+ claim are shown and linked where a URL existed. Confirm they are still accurate.
14. **Reviews.** Only three testimonials were published, all Estes Park, one from June 2010. No star rating was added. Send newer quotes if they should replace these.
15. **Analytics.** Fill `ga4MeasurementId`, and confirm before filling `googleAdsId` (`AW-18468606835`) and `googleTagId` (`GT-WP5MN65D`).
16. **Form delivery.** Set `CONTACT_WEBHOOK_URL`. Say whether GoHighLevel / LeadConnector should stay the destination.
17. **Privacy policy and terms.** Both pages are drafts with a visible review banner. Have them rewritten and approved before launch.
18. **SMS.** The new form does not collect marketing-text consent. Confirm whether texting consent is still required.
19. **Email.** `estesvalleyasphalt@yahoo.com` is the published address. Confirm it is still the right public mailbox.
20. **Hours.** Monday–Saturday 7AM–5PM, Sunday closed, taken from the old contact page. Confirm.
21. **Photos.** Job photos are the files from the previous media library. Confirm the company can keep using them, especially the snow scenes.
22. **Instagram.** No profile URL was published. None is linked.
23. **SealMaster.** A logo file was in the media library and was not a visible homepage image. It is not used here.

## What was deliberately left out

- No invented reviews, years, prices, license numbers, paving specifications, or owner name
- No map embed of the unconfirmed street address
- No Google tag until an ID is set
- Berthoud hidden until the flag is turned on
