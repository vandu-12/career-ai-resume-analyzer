import jwt from 'jsonwebtoken';
import { db } from '../db.js';

// login check
export function requireLogin(req, res, next) {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    res.status(401).json({ error: 'Pehle login karo' });
  }
}

export function fail(message, status = 400) {
  return Object.assign(new Error(message), { status });
}

// async errors ko pakadne ke liye
export const wrap = (fn) => (req, res, next) => fn(req, res).catch(next);

export async function getResume(userId) {
  const [rows] = await db.execute('SELECT resume_text FROM users WHERE id = ?', [userId]);
  if (!rows[0]?.resume_text) throw fail('Pehle Resume Analyzer mein resume upload karo');
  return rows[0].resume_text;
}

export async function saveResult(userId, type, data) {
  await db.execute('INSERT INTO results (user_id, type, data) VALUES (?, ?, ?)',
    [userId, type, JSON.stringify(data)]);
}
