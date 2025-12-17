import fetch from 'node-fetch';

/**
 * 呼叫 OpenAI (簡單封裝)
 * @param {Array<{role:string, content:string}>} messages
 * @returns {Promise<string>}
 */
export async function callOpenAI(messages) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error('OPENAI_API_KEY not set');

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${key}`,
    },
    body: JSON.stringify({ model: 'gpt-3.5-turbo', messages }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`OpenAI error: ${response.status} ${text}`);
  }
  const data = await response.json();
  return data.choices?.[0]?.message?.content || '抱歉，暫無回覆。';
}
