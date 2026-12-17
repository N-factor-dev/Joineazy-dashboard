export default function Stats({ items }) {
  return (
    <dl className="mb-4 grid grid-cols-3 gap-3">
      {items.map(([label, value, color]) => (
        <div key={label} className="card !p-3 sm:!p-4">
          <dt className="text-sm text-slate-600">{label}</dt>
          <dd className={`text-2xl font-bold sm:text-3xl ${color}`}>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
