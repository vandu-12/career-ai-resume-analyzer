import { useState } from 'react';
import { useApi } from '../useApi.js';
import Result from '../Result.jsx';

export default function CareerGuidance() {
  const { call, loading, error } = useApi();
  const [role, setRole] = useState('');
  const [data, setData] = useState();

  async function submit(e) {
    e.preventDefault();
    setData(await call('/career', { role }));
  }

  return (
    <>
      <form onSubmit={submit}>
        <h2>Career Guidance</h2>
        <input placeholder="Role for roadmap (optional)" value={role} onChange={(e) => setRole(e.target.value)}  />
        <button disabled={loading}>{loading ? 'Please wait…' : 'Get guidance'}</button>
      </form>
      {error && <p className="error">{error}</p>}
      {data && <section><Result data={data} /></section>}
    </>
  );
}
