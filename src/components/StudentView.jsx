import { useState } from 'react'
import Stats from './Stats'
import Modal from './Modal'
import ProgressBar from './ProgressBar'

export default function StudentView({ user, store }) {
  const [confirming, setConfirming] = useState(null)
  const [filter, setFilter] = useState('All')
  const mine = store.assignments
    .filter((a) => a.assignedTo.includes(user.id))
    .sort((a, b) => a.due.localeCompare(b.due))
  const done = mine.filter((a) => a.submitted[user.id]).length
  const today = new Date().toLocaleDateString('en-CA') // YYYY-MM-DD, local time

  if (!mine.length) return <p className="card">No assignments yet. New ones will appear here.</p>

  const shown = mine.filter((a) => filter === 'All' || (filter === 'Submitted') === Boolean(a.submitted[user.id]))
  const late = mine.filter((a) => !a.submitted[user.id] && a.due < today).length

  return (
    <>
      <Stats items={[['Submitted', done, 'text-emerald-700'], ['Pending', mine.length - done, 'text-amber-700'], ['Overdue', late, 'text-red-700']]} />
      <div className="card mb-4"><ProgressBar done={done} total={mine.length} /></div>
      <div className="mb-3 flex gap-2" role="group" aria-label="Filter by status">
        {['All', 'Pending', 'Submitted'].map((f) => (
          <button key={f} className={filter === f ? 'btn-primary' : 'btn'} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      {!shown.length && <p className="card">No {filter.toLowerCase()} assignments.</p>}
      <ul className="grid gap-3">
        {shown.map((a) => {
          const submitted = Boolean(a.submitted[user.id])
          const overdue = !submitted && a.due < today
          return (
            <li key={a.id} className={`card ${overdue ? 'border-l-4 border-l-red-500' : submitted ? 'border-l-4 border-l-emerald-500' : 'border-l-4 border-l-amber-400'}`}>
              <h2 className="font-semibold">{a.title}</h2>
              <p className="my-1 text-slate-600">{a.description}</p>
              <p className="text-sm">Due {new Date(a.due + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
              <p className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-medium ${submitted ? 'bg-emerald-100 text-emerald-800' : overdue ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>
                {submitted ? 'Submitted' : overdue ? 'Overdue, not submitted' : 'Not submitted'}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a className="btn" href={a.link} target="_blank" rel="noreferrer">Open Drive link</a>
                {!submitted && <button className="btn-primary" onClick={() => setConfirming(a)}>Yes, I have submitted</button>}
              </div>
            </li>
          )
        })}
      </ul>
      {confirming && (
        <Modal title="Confirm submission" onClose={() => setConfirming(null)}>
          <p className="mb-4">Mark “{confirming.title}” as submitted? You can’t undo this.</p>
          <div className="flex justify-end gap-2">
            <button className="btn" onClick={() => setConfirming(null)}>Cancel</button>
            <button className="btn-primary" onClick={() => { store.submit(confirming.id, user.id); setConfirming(null) }}>
              Confirm submission
            </button>
          </div>
        </Modal>
      )}
    </>
  )
}
