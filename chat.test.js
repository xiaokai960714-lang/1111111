// Mock OpenAI client before importing the handler (ESM-friendly)
jest.unstable_mockModule('../backend/utils/openaiClient.js', () => ({
  callOpenAI: async (messages) => 'Mocked OpenAI reply'
}));

// Import the handler after mocking
const { default: chatHandler } = await import('../api/chat.js');

function makeRes() {
  const out = { statusCode: 200, body: null };
  return {
    status(code) { out.statusCode = code; return this; },
    json(payload) { out.body = payload; return out; },
    _out: out
  };
}

test('chat returns rule-based reply when no messages', async () => {
  const res = makeRes();
  await chatHandler({ method: 'POST', body: { messages: [{ role: 'user', content: '請問價格' }] } }, res);
  expect(res._out.statusCode).toBe(200);
  expect(res._out.body).toHaveProperty('reply');
});

test('chat returns 400 for bad payload', async () => {
  const res = makeRes();
  await chatHandler({ method: 'POST', body: { foo: 'bar' } }, res);
  expect(res._out.statusCode).toBe(400);
  expect(res._out.body).toHaveProperty('error');
});

test('chat uses OpenAI when key is present (mocked)', async () => {
  const res = makeRes();
  // simulate process.env
  const oldKey = process.env.OPENAI_API_KEY;
  process.env.OPENAI_API_KEY = 'fake-key';
  await chatHandler({ method: 'POST', body: { messages: [{ role: 'user', content: 'Hello' }] } }, res);
  expect(res._out.statusCode).toBe(200);
  expect(res._out.body.reply).toBe('Mocked OpenAI reply');
  // restore
  process.env.OPENAI_API_KEY = oldKey;
});
