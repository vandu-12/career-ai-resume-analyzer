import { useState } from 'react';
import { useApi } from '../useApi.js';
import Result from '../Result.jsx';

export default function ResumeAnalyzer() {
  const { call, loading, error } = useApi();
  const [data, setData] = useState();

  async function submit(e) {
    e.preventDefault();
    setData(await call('/resume/analyze', new FormData(e.target)));
  }

  return (
    <>
      <form onSubmit={submit}>
        <h2>Resume Analyzer</h2>
        <input type="file" name="resume" accept="application/pdf" required />
        <button disabled={loading}>{loading ? 'Analyzing…' : 'Analyze resume'}</button>
      </form>
      {error && <p className="error">{error}</p>}
      {data && <section><Result data={data} /></section>}
    </>
  );
}
