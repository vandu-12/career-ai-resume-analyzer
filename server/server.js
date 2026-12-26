import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import auth from './routes/auth.js';
import resume from './routes/resume.js';
import skills from './routes/skills.js';
import career from './routes/career.js';
import interview from './routes/interview.js';
import { requireLogin } from './utils/helpers.js';
import { db } from './db.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', auth);
app.use('/api/resume', requireLogin, resume);
app.use('/api/skills', requireLogin, skills);
app.use('/api/career', requireLogin, career);
app.use('/api/interview', requireLogin, interview);

// purane results (dashboard)
app.get('/api/results', requireLogin, async (req, res, next) => {
  try {
    const [rows] = await db.execute(
      'SELECT id, type, data, created_at FROM results WHERE user_id = ? ORDER BY id DESC LIMIT 20', [req.userId]);
    res.json(rows);
  } catch (e) { next(e); }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

app.listen(process.env.PORT || 5000, () => console.log('Server chal raha hai'));
