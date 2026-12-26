import { Router } from 'express';
import multer from 'multer';
import { db } from '../db.js';
import { readPdf } from '../utils/readPdf.js';
import { askGemini } from '../utils/gemini.js';
import { wrap, fail, saveResult } from '../utils/helpers.js';

const router = Router();
const upload = multer({ limits: { fileSize: 4 * 1024 * 1024 } });

router.post('/analyze', upload.single('resume'), wrap(async (req, res) => {
  if (req.file?.mimetype !== 'application/pdf') throw fail('PDF file upload karo');
  const text = await readPdf(req.file.buffer);
  if (!text) throw fail('PDF mein text nahi mila (scanned image ho sakti hai)');
  await db.execute('UPDATE users SET resume_text = ? WHERE id = ?', [text, req.userId]);
  const data = await askGemini(`Analyze this resume. Reply as JSON with keys score (0-100), strengths, weaknesses, suggestions (arrays of strings).\n\n${text}`);
  await saveResult(req.userId, 'resume', data);
  res.json(data);
}));

export default router;
