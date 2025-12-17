import { contactController } from '../backend/controllers/contactController.js';
import { toHttpError } from '../backend/middleware/errorHandler.js';

export default async function handler(req, res) {
  try {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    const payload = req.body || (await getJson(req));
    const result = await contactController(payload);
    res.status(200).json(result);
  } catch (err) {
    const httpErr = toHttpError(err);
    res.status(httpErr.statusCode).json(httpErr.body);
  }
}

function getJson(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => data += chunk);
    req.on('end', () => {
      try { resolve(JSON.parse(data)); } catch (e) { resolve({}); }
    });
    req.on('error', reject);
  });
}
