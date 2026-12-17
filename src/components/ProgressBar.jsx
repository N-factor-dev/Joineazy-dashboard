export default function ProgressBar({ done, total }) {
  const percent = total ? Math.round((done / total) * 100) : 0
  return (
    <div>
      <p className="mb-1 text-sm">{done} of {total} submitted ({percent}%)</p>
      <div role="progressbar" aria-label="Submission progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}
        className="h-2 rounded bg-slate-200">
        <div className="h-2 rounded bg-emerald-600 transition-all" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
