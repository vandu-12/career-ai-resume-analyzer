// AI ka result sundar tarike se dikhana
export default function Result({ data }) {
  if (data === null || typeof data !== 'object') return <span>{String(data)}</span>;
  if (Array.isArray(data)) return <ul>{data.map((x, i) => <li key={i}><Result data={x} /></li>)}</ul>;
  return Object.entries(data).map(([k, v]) => (
    <div key={k}>
      <h4>{k.replaceAll('_', ' ')}</h4>
      {k === 'score' || k === 'match_percentage'
        ? <span className="score">{v}</span>
        : <Result data={v} />}
    </div>
  ));
}