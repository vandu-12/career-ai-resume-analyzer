import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import Result from '../Result.jsx';

const modules = [
  ['/resume', '📄', 'Resume Analyzer', 'Get your score and suggestions', '#4f46e5'],
  ['/skills', '🎯', 'Skill Analyzer', 'Find your skill gaps', '#059669'],
  ['/career', '🚀', 'Career Guidance', 'Roles, roadmap and projects', '#ea580c'],
  ['/interview', '🎤', 'Interview Prep', 'Practice with AI feedback', '#db2777'],
];

export default function Dashboard() {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => { api('/results').then(setRows).catch((e) => setError(e.message)); }, []);

  return (
    <>
      <div className="hero">
        <h1>Build your career with AI ✨</h1>
        <div>Analyze your resume, improve your skills and prepare for interviews.</div>
      </div>
      <div className="cards">
        {modules.map(([to, icon, title, text, color]) => (
          <Link key={to} to={to} className="card" style={{ '--c': color }}>
            <span>{icon}</span><h3>{title}</h3><p>{text}</p>
          </Link>
        ))}
      </div>
      <h2>My results</h2>
      {error && <p className="error">{error}</p>}
      {!rows.length && <p>No results yet. Start with Resume Analyzer.</p>}
      {rows.map((r) => (
        <details key={r.id}>
          <summary>{r.type}, {new Date(r.created_at).toLocaleString()}</summary>
          <Result data={r.data} />
        </details>
      ))}
    </>
  );
}