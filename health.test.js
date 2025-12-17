import healthHandler from '../api/health.js';

function makeRes() {
  const out = { statusCode: 200, body: null };
  return {
    status(code) { out.statusCode = code; return this; },
    json(payload) { out.body = payload; return out; },
    _out: out
  };
}

test('health returns ok', async () => {
  const res = makeRes();
  await healthHandler({ method: 'GET' }, res);
  expect(res._out.statusCode).toBe(200);
  expect(res._out.body).toHaveProperty('status', 'ok');
  expect(res._out.body).toHaveProperty('timestamp');
});
