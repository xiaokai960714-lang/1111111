import chatHandler from '../api/chat.js';
import contactHandler from '../api/contact.js';
import healthHandler from '../api/health.js';

function makeRes() {
  const out = { statusCode: 200, body: null };
  return {
    status(code) { out.statusCode = code; return this; },
    json(payload) { out.body = payload; return out; },
    _out: out
  };
}

async function run() {
  console.log('Running health test...');
  const res1 = makeRes();
  await healthHandler({ method: 'GET' }, res1);
  console.log('health ->', res1._out);

  console.log('\nRunning contact test (valid)...');
  const res2 = makeRes();
  await contactHandler({ method: 'POST', body: { name: 'Tester', email: 't@example.com', message: 'Hello' } }, res2);
  console.log('contact ->', res2._out);

  console.log('\nRunning contact test (invalid)...');
  const res3 = makeRes();
  await contactHandler({ method: 'POST', body: { name: '', email: '', message: '' } }, res3);
  console.log('contact invalid ->', res3._out);

  console.log('\nRunning chat test (rule-based)...');
  const res4 = makeRes();
  await chatHandler({ method: 'POST', body: { messages: [{ role: 'user', content: '請問價格' }] } }, res4);
  console.log('chat ->', res4._out);

  console.log('\nRunning chat test (bad payload)...');
  const res5 = makeRes();
  await chatHandler({ method: 'POST', body: { foo: 'bar' } }, res5);
  console.log('chat bad ->', res5._out);
}

run().catch(err => { console.error('Error running tests:', err); process.exit(1); });
