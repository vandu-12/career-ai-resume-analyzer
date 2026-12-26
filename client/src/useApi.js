import { useState } from 'react';
import { api } from './api.js';

// loading aur error handle karta hai
export function useApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  async function call(path, body) {
    setLoading(true); setError('');
    try { return await api(path, body); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }
  return { call, loading, error };
}
