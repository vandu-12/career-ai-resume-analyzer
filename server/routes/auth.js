import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../db.js';
import { wrap, fail } from '../utils/helpers.js';

const router = Router();
const token = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' });

router.post('/signup', wrap(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6) throw fail('Saari details bharo (password 6+ characters)');
  const [found] = await db.execute('SELECT id FROM users WHERE email = ?', [email]);
  if (found.length) throw fail('Email pehle se registered hai');
  const [r] = await db.execute('INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [name, email, await bcrypt.hash(password, 10)]);
  res.json({ token: token(r.insertId) });
}));

router.post('/login', wrap(async (req, res) => {
  const { email = '', password = '' } = req.body;
  const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
  if (!rows[0] || !(await bcrypt.compare(password, rows[0].password))) throw fail('Email ya password galat hai');
  res.json({ token: token(rows[0].id) });
}));

export default router;
