import contactHandler from '../api/contact.js';

const defaultContact = { name: 'Tester', email: 't@example.com', message: 'Hello' };

function makeRes() {
  const out = { statusCode: 200, body: null };
  return {
    status(code) { out.statusCode = code; return this; },
    json(payload) { out.body = payload; return out; },
    _out: out
  };
}

test('contact returns 200 for valid input', async () => {
  const res = makeRes();
  await contactHandler({ method: 'POST', body: defaultContact }, res);
  expect(res._out.statusCode).toBe(200);
  expect(res._out.body).toHaveProperty('status', 'ok');
  expect(res._out.body.received).toMatchObject({ name: defaultContact.name, email: defaultContact.email });
});

test('contact returns 400 for invalid input', async () => {
  const res = makeRes();
  await contactHandler({ method: 'POST', body: { name: '', email: '', message: '' } }, res);
  expect(res._out.statusCode).toBe(400);
  expect(res._out.body).toHaveProperty('error');
});
