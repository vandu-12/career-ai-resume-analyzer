import { Router } from 'express';
import { askGemini } from '../utils/gemini.js';
import { wrap, fail, getResume, saveResult } from '../utils/helpers.js';

const router = Router();

router.post('/', wrap(async (req, res) => {
  const { role } = req.body;
  if (!role) throw fail('Job role likho');
  const text = await getResume(req.userId);
  const data = await askGemini(`Target role: ${role}. Compare with this resume. Reply as JSON with keys match_percentage, current_skills, missing_skills, learn_first (arrays of strings).\n\n${text}`);
  await saveResult(req.userId, 'skills', data);
  res.json(data);
}));

export default router;
