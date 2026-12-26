import { Router } from 'express';
import { askGemini } from '../utils/gemini.js';
import { wrap, getResume, saveResult } from '../utils/helpers.js';

const router = Router();

router.post('/', wrap(async (req, res) => {
  const text = await getResume(req.userId);
  const wanted = req.body.role ? `Make the roadmap for: ${req.body.role}.` : '';
  const data = await askGemini(`Give career guidance for this resume. ${wanted} Reply as JSON with keys suggested_roles (3 strings, each with a reason), roadmap (array of step strings), projects (array of strings).\n\n${text}`);
  await saveResult(req.userId, 'career', data);
  res.json(data);
}));

export default router;
