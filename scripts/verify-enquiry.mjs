import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const source = await readFile(new URL('../src/lib/submit-enquiry.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { submitEnquiry } = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
const data = new FormData(); data.set('email', 'test@example.invalid');
const endpoint = '/api/enquiry';
let calls = 0;
await submitEnquiry(data, async (url, options) => {
  calls++; assert.equal(url, endpoint); assert.equal(options.method, 'POST'); assert.equal(options.body, data); assert.equal(options.headers.Accept, 'application/json');
  return new Response(JSON.stringify({ ok: true }), { status: 200 });
});
assert.equal(calls, 1);
for (const [label, mock] of [
  ['validation rejection', async () => new Response('{}', { status: 422 })],
  ['service error', async () => new Response('{}', { status: 500 })],
  ['unconfirmed 200', async () => new Response('{}', { status: 200 })],
  ['error response', async () => new Response(JSON.stringify({ ok: true, errors: ['rejected'] }))],
  ['invalid response', async () => new Response('<html>Error</html>')],
  ['network failure', async () => { throw new TypeError('Network error'); }],
]) {
  await assert.rejects(() => submitEnquiry(data, mock));
  assert.equal(data.get('email'), 'test@example.invalid');
  console.log(`PASS ${label}: no false success`);
}

const { default: worker } = await import('../worker.mjs');
const env = { SUPABASE_URL: 'https://test.invalid', SUPABASE_SECRET_KEY: 'mock' };
const origin = 'https://example.invalid';
const originalFetch = globalThis.fetch;
const saved = [];
let status = 201;
globalThis.fetch = async (url, options) => {
  const payload = JSON.parse(options.body);
  const table = payload.enquiry ? 'rpc/subscribe_with_enquiry' : payload.contact ? 'support_requests'
    : payload.consent ? 'subscriptions' : 'website_enquiries';
  assert.equal(String(url), 'https://test.invalid/rest/v1/' + table);
  assert.equal(options.method, 'POST');
  assert.equal(options.headers.apikey, 'mock');
  if (status === 201) saved.push(payload);
  if (status === 409) return Response.json({code: '23505'}, {status});
  return new Response(null, { status: payload.enquiry && status === 201 ? 204 : status });
};
async function submit(fields, requestOrigin = origin) {
  const form = new FormData();
  for (const [key, value] of Object.entries(fields)) form.set(key, value);
  return submitEnquiry(form, async (url, init) => {
    assert.equal(url, '/api/enquiry');
    const req = new Request(origin + url, init);
    req.headers.set('Origin', requestOrigin);
    req.headers.set('Content-Length', String((await req.clone().arrayBuffer()).byteLength));
    return worker.fetch(req, env);
  });
}
try {
  const customer = { source: 'Contact page', name: 'Test', phone: '+91 12345 67890', message: 'Quote', service: 'Rental' };
  await submit(customer);
  const sql = await readFile(new URL('../supabase/website-enquiries-settings.sql', import.meta.url), 'utf8');
  const columns = sql.match(/grant insert \(([^)]+)\)/i)[1].split(',').map(s => s.trim()).sort();
  assert.deepEqual(Object.keys(saved[0]).sort(), columns);
  assert.equal(saved[0].customer_name, 'Test');
  assert.equal(saved[0].phone_no, '+911234567890');
  assert.equal(saved[0].message, 'Quote');
  assert.equal(saved[0].source_page, customer.source);
  assert.equal(saved[0].location_source, null);
  const product = { ...customer, service: 'Product Enquiry', productName: 'Toner', company: 'Example',
    preselectedModel: 'Model A', printerModels: 'wrong', quantity: '20', requirementType: 'Bulk Order',
    deliveryDate: '2027-05-01', admin_notes: 'ignore', status: 'Closed', preferredCallbackTime: 'Friday IST',
    latitude: '22.3', longitude: '73.1', accuracy: '12', area: 'Gorwa', city: 'Vadodara', pincode: '390003' };
  await submit(product);
  const bulk = saved.at(-1);
  assert.deepEqual(Object.keys(bulk).sort(), columns);
  assert.equal(bulk.item_name, 'Toner');
  assert.equal(bulk.item_model, 'Model A');
  assert.equal(bulk.company_name, 'Example');
  assert.equal(bulk.quantity, 20);
  assert.equal(bulk.delivery_date, product.deliveryDate);
  assert.equal(bulk.location_source, 'Manual');
  assert.equal(bulk.latitude, null);
  assert.equal(bulk.preferred_callback_time, 'Friday IST');
  await submit({ ...product, requirementType: 'Regular Supply', supplyFrequency: 'Monthly', shareCoordinates: 'yes' });
  const supply = saved.at(-1);
  assert.equal(supply.delivery_date, null);
  assert.equal(supply.supply_frequency, 'Monthly');
  assert.equal(supply.location_source, 'GPS');
  assert.equal(supply.latitude, 22.3);
  assert.equal(supply.longitude, 73.1);
  assert.equal(supply.location_accuracy_m, 12);
  await submit({ ...customer, service: 'Printer Rental', rentalTenure: '1–3 months' });
  assert.equal(saved.at(-1).rental_tenure, '1–3 months');
  await submit({ source: 'Quick Info Popup', name: 'Test', phone: '1234567890' });
  assert.equal(saved.at(-1).service_type, 'Quick info');
  await submit({ source: 'Help Center Bot', contact: 'Test test@example.invalid', requirement: 'Repair', location: 'Vadodara', model: 'M1' });
  assert.deepEqual(saved.at(-1), { source: 'Help Center Bot', contact: 'Test test@example.invalid',
    requirement: 'Repair', location: 'Vadodara', model: 'M1', message: null });
  await assert.rejects(submit({ ...customer, source: 'Careers', email: 'test@example.invalid', role: 'Sales',
    consent: 'Yes', resumeLink: 'https://drive.google.com/file/d/test/view' }));
  const subscription = { source: 'Latest Updates Popup', email: 'TEST@example.invalid', updateEmails: 'Yes' };
  await assert.rejects(submit({ ...subscription, updateEmails: 'No' }));
  await submit(subscription);
  assert.deepEqual(saved.at(-1), { source: subscription.source, email: 'test@example.invalid', consent: true });
  status = 409;
  await submit(subscription);
  await assert.rejects(submit(customer));
  status = 201;
  await submit({ ...customer, email: 'test@example.invalid', updateEmails: 'Yes — occasional updates only (no daily emails)' });
  assert.equal(saved.at(-1).enquiry.email, 'test@example.invalid');
  assert.deepEqual(Object.keys(saved.at(-1).enquiry).sort(), columns);
  for (const invalid of [{ quantity: '1.5' }, { quantity: '-1' }, { deliveryDate: '2027-02-30' },
    { requirementType: 'Regular Supply' }, { pincode: '123' }, { shareCoordinates: 'yes', latitude: '91' },
    { name: '' }, { source: 'Careers' }, { _gotcha: 'bot' }]) {
    await assert.rejects(submit({ ...product, ...invalid }));
  }
  await assert.rejects(submit(customer, 'https://other.invalid'));
  status = 403;
  await assert.rejects(submit(customer));
  assert.equal(saved.length, 8);
  console.log('PASS 23 insert fields, product selection, supply, optional GPS, separate forms and rejected writes');
} finally {
  globalThis.fetch = originalFetch;
}
