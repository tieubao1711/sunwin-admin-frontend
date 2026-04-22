export default function StatusBadge({ status }) {
  const s = String(status || '').toUpperCase()

  const cls =
    s === 'SUCCESS'
      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
      : s === 'FAILED'
      ? 'bg-rose-500/15 text-rose-400 border-rose-500/30'
      : 'bg-slate-500/15 text-slate-300 border-slate-500/30'

  return (
    <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${cls}`}>
      {s || 'N/A'}
    </span>
  )
}
