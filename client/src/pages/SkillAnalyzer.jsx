import { useState } from 'react';
import { useApi } from '../useApi.js';
import Result from '../Result.jsx';

export default function SkillAnalyzer() {
  const { call, loading, error } = useApi();
  const [role, setRole] = useState('');
  const [data, setData] = useState();

  async function submit(e) {
    e.preventDefault();
    setData(await call('/skills', { role }));
  }

  return (
    <>
      <form onSubmit={submit}>
        <h2>Skill Analyzer</h2>
        <input placeholder="Job role, e.g. React Developer" value={role} onChange={(e) => setRole(e.target.value)} required />
        <button disabled={loading}>{loading ? 'Please wait…' : 'Check my skills'}</button>
      </form>
      {error && <p className="error">{error}</p>}
      {data && <section><Result data={data} /></section>}
    </>
  );
}
