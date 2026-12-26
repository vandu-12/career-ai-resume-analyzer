// backend ko request bhejne ka common function
export async function api(path, body) {
  const isFile = body instanceof FormData;
  const res = await fetch('/api' + path, {
    method: body ? 'POST' : 'GET',
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('token'),
      ...(body && !isFile && { 'Content-Type': 'application/json' }),
    },
    body: isFile ? body : body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({ error: 'Server se connect nahi hua' }));
  if (!res.ok) throw new Error(data.error);
  return data;
}
