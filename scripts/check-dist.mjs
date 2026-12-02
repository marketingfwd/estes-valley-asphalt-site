import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const requiredRedirects = [
  '/about-us/',
  '/asphalt-services/',
  '/asphalt-services/snow-removal/',
  '/testimonials/',
  '/contact-us/',
  '/seal-coating-in-estes-park-co/',
  '/crack-sealing-in-estes-park-co/',
  '/asphalt-patching-in-estes-park-co/',
  '/asphalt-sealcoating-services-in-fort-collins-co/',
  '/crack-sealing-in-fort-collins-co/',
  '/asphalt-striping-in-fort-collins-co/',
  '/asphalt-sealcoating-services-in-fort-collins-co-2/',
  '/asphalt-sealcoating-services-in-loveland-co/',
  '/asphalt-maintenance-repair-in-loveland-co/',
  '/asphalt-striping-in-loveland-co/',
  '/asphalt-sealcoating-services-in-greeley-co/',
  '/asphalt-striping-in-greeley-co/',
  '/asphalt-crack-sealing-in-greeley-co/',
  '/wpa-stats-type/chrome/',
  '/wpa-stats-type/view/',
  '/wpa-stats-type/windows/',
];

const redirects = fs.readFileSync(path.join(root, '_redirects'), 'utf8');
let failed = 0;
function fail(message) {
  failed += 1;
  console.error('FAIL', message);
}

for (const rule of requiredRedirects) {
  if (!redirects.includes(`${rule} `) && !redirects.includes('/wpa-stats-type/*')) {
    fail(`missing redirect for ${rule}`);
  }
  if (!rule.startsWith('/wpa-stats-type/') && !redirects.includes(rule)) {
    fail(`missing redirect source ${rule}`);
  }
}
if (!redirects.includes('https://www.estesvalleyasphalt.com/*')) fail('missing www redirect');
if (!redirects.includes('http://estesvalleyasphalt.com/*')) fail('missing http redirect');

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(root);

const expected = [
  'index.html',
  'about/index.html',
  'services/index.html',
  'services/seal-coating/index.html',
  'services/crack-sealing/index.html',
  'services/pavement-striping/index.html',
  'services/pavement-patching/index.html',
  'services/paving/index.html',
  'services/cleaning/index.html',
  'services/maintenance-repair/index.html',
  'services/snow-removal/index.html',
  'service-area/index.html',
  'service-area/estes-park-co/index.html',
  'service-area/loveland-co/index.html',
  'service-area/fort-collins-co/index.html',
  'service-area/greeley-co/index.html',
  'service-area/berthoud-co/index.html',
  'gallery/index.html',
  'reviews/index.html',
  'faq/index.html',
  'contact/index.html',
  'thank-you/index.html',
  'privacy-policy/index.html',
  'terms/index.html',
  '404.html',
];

for (const rel of expected) {
  if (!fs.existsSync(path.join(root, rel))) fail(`missing page ${rel}`);
}

const banned = ['841 Dunraven', 'example.com', 'lorem ipsum', 'AW-18468606835', 'GT-WP5MN65D'];
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file);
  const h1s = html.match(/<h1[\s>]/g) ?? [];
  if (h1s.length !== 1) fail(`${rel} has ${h1s.length} h1 tags`);
  if (!html.includes('<html lang="en">')) fail(`${rel} missing lang`);
  if (!/<title>[^<]+<\/title>/.test(html)) fail(`${rel} missing title`);
  const desc = html.match(/<meta name="description" content="([^"]*)"/);
  if (!desc || desc[1].trim().length < 40) fail(`${rel} missing description`);
  if (desc && desc[1].length > 180) fail(`${rel} description is ${desc[1].length} chars`);
  if (!html.includes('rel="canonical"') || !html.includes('https://estesvalleyasphalt.com')) {
    fail(`${rel} missing canonical`);
  }
  if (/<img\b(?![^>]*\balt=)[^>]*>/.test(html)) fail(`${rel} has an img without alt`);
  if (!html.includes('HomeAndConstructionBusiness')) fail(`${rel} missing business schema`);
  if (!html.includes('tel:+19704124704')) fail(`${rel} missing click-to-call`);
  if (!html.includes('Get a free estimate') && !html.includes('Free estimate')) fail(`${rel} missing estimate CTA`);
  for (const word of banned) {
    if (html.toLowerCase().includes(word.toLowerCase())) fail(`${rel} contains ${word}`);
  }
  if (rel !== 'service-area/berthoud-co/index.html' && html.includes('not in the menu')) {
    fail(`${rel} shows the Berthoud draft banner`);
  }
}

const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
if (!home.includes('application/ld+json')) fail('home missing json-ld');
if (home.includes('aggregateRating')) fail('home invented a rating');

const faq = fs.readFileSync(path.join(root, 'faq/index.html'), 'utf8');
if (!faq.includes('FAQPage')) fail('faq page missing FAQPage schema');

const seal = fs.readFileSync(path.join(root, 'services/seal-coating/index.html'), 'utf8');
if (!seal.includes('"@type":"Service"') && !seal.includes('"@type": "Service"')) fail('seal page missing Service schema');

const about = fs.readFileSync(path.join(root, 'about/index.html'), 'utf8');
if (!about.includes('BreadcrumbList')) fail('about missing breadcrumbs schema');

const thanks = fs.readFileSync(path.join(root, 'thank-you/index.html'), 'utf8');
if (!thanks.includes('noindex')) fail('thank-you should be noindex');

const berthoud = fs.readFileSync(path.join(root, 'service-area/berthoud-co/index.html'), 'utf8');
if (!berthoud.includes('noindex')) fail('berthoud should be noindex while unpublished');

const contact = fs.readFileSync(path.join(root, 'contact/index.html'), 'utf8');
for (const field of ['name', 'phone', 'email', 'address', 'service', 'message', 'company_website']) {
  if (!contact.includes(`name="${field}"`)) fail(`contact form missing ${field}`);
}
if (!contact.includes('action="/api/contact"')) fail('contact form action');

const sitemapFiles = fs.readdirSync(root).filter((name) => name.startsWith('sitemap'));
if (sitemapFiles.length === 0) fail('missing sitemap');
const sitemap = sitemapFiles.map((name) => fs.readFileSync(path.join(root, name), 'utf8')).join('\n');
if (sitemap.includes('berthoud')) fail('sitemap includes Berthoud');
if (sitemap.includes('thank-you')) fail('sitemap includes thank-you');
if (!sitemap.includes('/services/snow-removal/')) fail('sitemap missing snow removal');
if (!sitemap.includes('/service-area/greeley-co/')) fail('sitemap missing Greeley');

const robots = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
if (!robots.includes('https://estesvalleyasphalt.com/sitemap-index.xml')) fail('robots sitemap url');

const nav = home;
if (nav.includes('/service-area/berthoud-co/')) fail('Berthoud is linked from the home page');
if (!nav.includes('/services/paving/')) fail('home does not link to paving');
if (!contact.includes('881 Dunraven St')) fail('contact page is missing the confirmed street address');

const paving = fs.readFileSync(path.join(root, 'services/paving/index.html'), 'utf8');
if (!paving.includes('"@type":"Service"') && !paving.includes('"@type": "Service"')) fail('paving page missing Service schema');
if (/subcontract|temporary crew|outside help/i.test(htmlFiles.map((file) => fs.readFileSync(file, 'utf8')).join('\n'))) {
  fail('copy mentions subcontracting or outside help');
}

if (failed) {
  console.error(`${failed} dist checks failed`);
  process.exit(1);
}
console.log(`dist checks passed (${htmlFiles.length} html files)`);
