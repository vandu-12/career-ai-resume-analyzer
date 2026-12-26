import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApi } from './useApi.js';

export default function AuthForm({ mode }) {
  const { call, loading, error } = useApi();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const signup = mode === 'signup';

  async function submit(e) {
    e.preventDefault();
    const data = await call('/auth/' + mode, Object.fromEntries(new FormData(e.target)));
    if (data) { localStorage.setItem('token', data.token); navigate('/'); }
  }

  return (
    <form onSubmit={submit}>
      <h2>{signup ? 'Create account' : 'Login'}</h2>
      {signup && <input name="name" placeholder="Name" required />}
      <input name="email" type="email" placeholder="Email" required />
      <div style={{ position: 'relative' }}>
        <input name="password" type={show ? 'text' : 'password'} placeholder="Password" required style={{ paddingRight: 52 }} />
        <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}
          style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)', background: 'none', padding: 8 }}>
          {show ? '🙈' : '👁️'}
        </button>
      </div>
      <button disabled={loading}>{loading ? 'Please wait…' : signup ? 'Create account' : 'Login'}</button>
      {error && <p className="error">{error}</p>}
      <Link to={signup ? '/login' : '/signup'}>{signup ? 'I already have an account' : 'Create a new account'}</Link>
    </form>
  );
}