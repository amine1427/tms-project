export default function StatusPill({ value }) {
  const v = (value ?? '').toString().toUpperCase();
  return <span className="badge">{v || '—'}</span>;
}
