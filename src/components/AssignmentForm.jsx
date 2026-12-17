import { useState } from 'react'
import { users } from '../data/seed'

const students = users.filter((u) => u.role === 'student')

export default function AssignmentForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial)
  const [error, setError] = useState('')
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  const allSelected = form.assignedTo.length === students.length

  const toggle = (id) =>
    setForm({ ...form, assignedTo: form.assignedTo.includes(id)
      ? form.assignedTo.filter((x) => x !== id) : [...form.assignedTo, id] })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.description.trim()) return setError('Add a title and a description.')
    if (!/^https:\/\/(drive|docs)\.google\.com\//.test(form.link)) return setError('Enter a Google Drive or Docs link starting with https://')
    if (!form.assignedTo.length) return setError('Select at least one student.')
    onSave(form)
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3">
      <label>Title<input className="field" value={form.title} onChange={set('title')} required /></label>
      <label>Description<textarea className="field" value={form.description} onChange={set('description')} required /></label>
      <label>Due date<input type="date" className="field" value={form.due} onChange={set('due')} required /></label>
      <label>Drive link<input type="url" className="field" value={form.link} onChange={set('link')} required /></label>
      <fieldset>
        <legend className="mb-1">Assign to</legend>
        <label className="mr-4 font-medium">
          <input type="checkbox" checked={allSelected}
            onChange={() => setForm({ ...form, assignedTo: allSelected ? [] : students.map((s) => s.id) })} /> All students
        </label>
        {students.map((s) => (
          <label key={s.id} className="mr-4 inline-block">
            <input type="checkbox" checked={form.assignedTo.includes(s.id)} onChange={() => toggle(s.id)} /> {s.name}
          </label>
        ))}
      </fieldset>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <div className="flex justify-end gap-2">
        <button type="button" className="btn" onClick={onCancel}>Cancel</button>
        <button className="btn-primary">Save assignment</button>
      </div>
    </form>
  )
}
