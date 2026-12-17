import { useState } from 'react'
import { users } from '../data/seed'
import AssignmentForm from './AssignmentForm'
import Stats from './Stats'
import Modal from './Modal'
import ProgressBar from './ProgressBar'

const nameOf = (id) => users.find((u) => u.id === id)?.name ?? id

export default function AdminView({ user, store }) {
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const mine = store.assignments.filter((a) => a.createdBy === user.id)
  const blank = () => ({ id: crypto.randomUUID(), createdBy: user.id, title: '', description: '',
    due: '', link: '', assignedTo: [], submitted: {} })

  const total = mine.reduce((n, a) => n + a.assignedTo.length, 0)
  const done = mine.reduce((n, a) => n + a.assignedTo.filter((id) => a.submitted[id]).length, 0)

  return (
    <>
      <Stats items={[['Assignments', mine.length, 'text-indigo-800'], ['Submitted', done, 'text-emerald-700'], ['Pending', total - done, 'text-amber-700']]} />
      <button className="btn-primary mb-4" onClick={() => setEditing(blank())}>Create assignment</button>
      {!mine.length && <p className="card">You haven’t created any assignments yet.</p>}
      <ul className="grid gap-3">
        {mine.map((a) => (
          <li key={a.id} className="card">
            <h2 className="font-semibold">{a.title}</h2>
            <p className="my-1 text-slate-600">{a.description}</p>
            <p className="mb-3 text-sm">Due {new Date(a.due + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} · <a className="underline" href={a.link} target="_blank" rel="noreferrer">Drive link</a></p>
            <ProgressBar done={a.assignedTo.filter((id) => a.submitted[id]).length} total={a.assignedTo.length} />
            <ul className="my-3 divide-y text-sm">
              {a.assignedTo.map((id) => (
                <li key={id} className="flex justify-between py-1">
                  <span>{nameOf(id)}</span>
                  <span className={a.submitted[id] ? 'text-emerald-700' : 'text-amber-700'}>
                    {a.submitted[id] ? 'Submitted' : 'Not submitted'}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <button className="btn" onClick={() => setEditing(a)}>Edit</button>
              <button className="btn text-red-700" onClick={() => setDeleting(a)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
      {editing && (
        <Modal title={editing.title ? 'Edit assignment' : 'Create assignment'} onClose={() => setEditing(null)}>
          <AssignmentForm initial={editing} onCancel={() => setEditing(null)}
            onSave={(item) => { store.save(item); setEditing(null) }} />
        </Modal>
      )}
      {deleting && (
        <Modal title="Delete assignment" onClose={() => setDeleting(null)}>
          <p className="mb-4">Delete “{deleting.title}” and its submission records?</p>
          <div className="flex justify-end gap-2">
            <button className="btn" onClick={() => setDeleting(null)}>Cancel</button>
            <button className="btn-primary" onClick={() => { store.remove(deleting.id); setDeleting(null) }}>Delete assignment</button>
          </div>
        </Modal>
      )}
    </>
  )
}
