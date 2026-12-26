import { Router } from 'express';
import { askGemini } from '../utils/gemini.js';
import { wrap, fail, getResume, saveResult } from '../utils/helpers.js';

const router = Router();

router.post('/questions', wrap(async (req, res) => {
  const { role, level = 'Easy' } = req.body;
  const text = await getResume(req.userId);
  const data = await askGemini(`Create 3 technical and 2 HR ${level} interview questions for role "${role}" using this resume. Reply as JSON with key questions (array of strings).\n\n${text}`);
  res.json(data);
}));

router.post('/feedback', wrap(async (req, res) => {
  const { question, answer } = req.body;
  if (!question || !answer) throw fail('Answer likho');
  const data = await askGemini(`Question: ${question}\nCandidate answer: ${answer}\nReply as JSON with keys score (0-10), feedback (string), better_answer (string).`);
  await saveResult(req.userId, 'interview', { question, ...data });
  res.json(data);
}));

export default router;
