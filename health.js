import { healthController } from '../backend/controllers/healthController.js';

export default function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const result = healthController();
  res.status(200).json(result);
}
