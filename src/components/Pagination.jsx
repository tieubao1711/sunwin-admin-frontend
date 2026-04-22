export default function Pagination({ page, totalPages, onChange }) {
  return (
    <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
      <div>Page {page} / {totalPages || 1}</div>
      <div className="flex gap-2">
        <button
          className="rounded-lg border border-slate-700 px-3 py-1.5 disabled:opacity-50"
          onClick={() => onChange(page - 1)}
          disabled={page <= 1}
        >
          Prev
        </button>
        <button
          className="rounded-lg border border-slate-700 px-3 py-1.5 disabled:opacity-50"
          onClick={() => onChange(page + 1)}
          disabled={page >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  )
}
