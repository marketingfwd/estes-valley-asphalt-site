import { handleContact, ALLOWED_SERVICES } from '../functions/api/contact.js';

function formRequest(fields) {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.set(key, value);
  return new Request('https://estesvalleyasphalt.com/api/contact', { method: 'POST', body });
}

const valid = {
  name: 'Ada Owner',
  phone: '970-555-0100',
  email: 'ada@example.com',
  address: '100 Elkhorn Ave, Estes Park, CO',
  service: 'seal-coating',
  message: 'Please look at a cracked driveway.',
};

let failed = 0;
function assert(condition, message) {
  if (!condition) {
    failed += 1;
    console.error('FAIL', message);
  }
}

const missing = await handleContact(formRequest({ name: 'A' }), {});
assert(missing.status === 400, 'short name should 400');

const honeypot = await handleContact(formRequest({ ...valid, company_website: 'https://spam.test' }), {});
assert(honeypot.status === 303, 'honeypot should redirect');
assert(honeypot.headers.get('location')?.endsWith('/thank-you/'), 'honeypot location');

const unconfigured = await handleContact(formRequest(valid), {});
assert(unconfigured.status === 503, 'missing webhook should 503');
const text = await unconfigured.text();
assert(text.includes('970-412-4704'), '503 page includes the phone');
assert(!text.includes('Ada Owner'), '503 page does not echo the name');

const badService = await handleContact(formRequest({ ...valid, service: 'not-a-service' }), {});
assert(badService.status === 400, 'unknown service should 400');

assert(ALLOWED_SERVICES.includes('not-sure'), 'not-sure is allowed');
assert(ALLOWED_SERVICES.includes('paving'), 'paving is a service');

if (failed) {
  console.error(`${failed} contact checks failed`);
  process.exit(1);
}
console.log('contact function checks passed');
