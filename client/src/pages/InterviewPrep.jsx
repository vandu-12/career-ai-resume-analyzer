import { useState } from 'react';
import { useApi } from '../useApi.js';
import Result from '../Result.jsx';

function Question({ text }) {
  const { call, loading, error } = useApi();
  const [answer, setAnswer] = useState('');
  const [data, setData] = useState();
  const check = async () => setData(await call('/interview/feedback', { question: text, answer }));

  return (
    <section>
      <p><b>{text}</b></p>
      <textarea rows="4" placeholder="Your answer" value={answer} onChange={(e) => setAnswer(e.target.value)} />
      <button onClick={check} disabled={loading}>{loading ? 'Checking…' : 'Check answer'}</button>
      {error && <p className="error">{error}</p>}
      {data && <Result data={data} />}
    </section>
  );
}

export default function InterviewPrep() {
  const { call, loading, error } = useApi();
  const [questions, setQuestions] = useState([]);

  async function submit(e) {
    e.preventDefault();
    const data = await call('/interview/questions', Object.fromEntries(new FormData(e.target)));
    if (data) setQuestions(data.questions);
  }

  return (
    <>
      <form onSubmit={submit}>
        <h2>Interview Preparation</h2>
        <input name="role" placeholder="Job role" required />
        <select name="level"><option>Easy</option><option>Medium</option><option>Hard</option></select>
        <button disabled={loading}>{loading ? 'Please wait…' : 'Get questions'}</button>
      </form>
      {error && <p className="error">{error}</p>}
      {questions.map((q) => <Question key={String(q)} text={String(q)} />)}
    </>
  );
}
