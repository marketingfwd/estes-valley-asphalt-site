/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * TODO(client): Set the Pages environment variable CONTACT_WEBHOOK_URL to the
 * lead destination. The previous site posted into GoHighLevel / LeadConnector
 * (contact widget TTeCIKoIUWPDczSGAzv9, snow widget 1YisjIBEtrHVav8lk35C).
 * Point this at that webhook, or at another HTTPS endpoint that accepts JSON:
 *   { name, phone, email, address, service, message, source }
 * Until the variable is set, the function refuses the lead instead of showing
 * a thank-you page for a message nobody received.
 *
 * Keep ALLOWED_SERVICES in sync with the contact form options.
 */

export const ALLOWED_SERVICES = [
  'seal-coating',
  'crack-sealing',
  'pavement-striping',
  'pavement-patching',
  'paving',
  'cleaning',
  'maintenance-repair',
  'snow-removal',
  'not-sure',
];

const LIMITS = {
  name: 120,
  phone: 40,
  email: 200,
  address: 300,
  message: 4000,
};

function page(status, title, body) {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${title}</title>
</head>
<body>
  <main>
    <h1>${title}</h1>
    <p>${body}</p>
    <p><a href="tel:+19704124704">Call 970-412-4704</a> or <a href="mailto:estesvalleyasphalt@yahoo.com">email estesvalleyasphalt@yahoo.com</a>.</p>
    <p><a href="/contact/">Back to the form</a></p>
  </main>
</body>
</html>`;
  return new Response(html, {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

function clean(value, max) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

export async function handleContact(request, env = {}) {
  if (request.method !== 'POST') {
    return new Response('Method not allowed', {
      status: 405,
      headers: { allow: 'POST', 'cache-control': 'no-store' },
    });
  }

  let form;
  try {
    form = await request.formData();
  } catch {
    return page(400, 'That form could not be read', 'Please go back and try again, or call.');
  }

  if (clean(form.get('company_website'), 200) !== '') {
    const thankYou = new URL('/thank-you/', request.url);
    return Response.redirect(thankYou, 303);
  }

  const name = clean(form.get('name'), LIMITS.name);
  const phone = clean(form.get('phone'), LIMITS.phone);
  const email = clean(form.get('email'), LIMITS.email);
  const address = clean(form.get('address'), LIMITS.address);
  const service = clean(form.get('service'), 40);
  const message = clean(form.get('message'), LIMITS.message);
  const digits = phone.replace(/\D/g, '');

  if (name.length < 2 || digits.length < 7 || address.length < 5 || message.length < 2) {
    return page(400, 'The form is incomplete', 'Name, phone, property address, and a message are required.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return page(400, 'Check the email address', 'Enter a valid email so the crew can reply.');
  }
  if (!ALLOWED_SERVICES.includes(service)) {
    return page(400, 'Choose a service', 'Select a service from the list and submit the form again.');
  }

  const webhook = typeof env.CONTACT_WEBHOOK_URL === 'string' ? env.CONTACT_WEBHOOK_URL.trim() : '';
  if (!webhook) {
    console.error('contact form: CONTACT_WEBHOOK_URL is not set');
    return page(
      503,
      'This form is not connected yet',
      'The estimate form is not wired to a delivery address yet, so this message was not sent. Please call or email instead.',
    );
  }

  let delivered = false;
  try {
    const forward = await fetch(webhook, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        name,
        phone,
        email,
        address,
        service,
        message,
        source: 'estesvalleyasphalt.com',
      }),
    });
    delivered = forward.ok;
  } catch (error) {
    console.error('contact form: webhook request failed', error instanceof Error ? error.message : 'error');
    delivered = false;
  }

  if (!delivered) {
    return page(
      502,
      'The message did not go through',
      'Something went wrong sending the form. Please call or email so the request is not lost.',
    );
  }

  const thankYou = new URL('/thank-you/', request.url);
  return Response.redirect(thankYou, 303);
}

export async function onRequest(context) {
  return handleContact(context.request, context.env ?? {});
}
