import { useEffect, useState } from 'react'
import { seedAssignments } from '../data/seed'

const KEY = 'joineazy:assignments:v2'

export function useStore() {
  const [assignments, setAssignments] = useState([])
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [saveError, setSaveError] = useState(false)

  // Mock API: a short delay, then read from localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(KEY)
        const data = saved ? JSON.parse(saved) : seedAssignments
        if (!Array.isArray(data)) throw new Error('Bad data')
        setAssignments(data)
        setStatus('ready')
      } catch {
        setStatus('error')
      }
    }, 400)
    return () => clearTimeout(timer)
  }, [])

  // Save only after loading, so the empty initial state never overwrites data
  useEffect(() => {
    if (status !== 'ready') return
    try {
      localStorage.setItem(KEY, JSON.stringify(assignments))
      setSaveError(false)
    } catch {
      setSaveError(true)
    }
  }, [assignments, status])

  const reset = () => {
    localStorage.removeItem(KEY)
    window.location.reload()
  }

  const save = (item) =>
    setAssignments((list) =>
      list.some((a) => a.id === item.id) ? list.map((a) => (a.id === item.id ? item : a)) : [...list, item])
  const remove = (id) => setAssignments((list) => list.filter((a) => a.id !== id))
  const submit = (id, userId) =>
    setAssignments((list) =>
      list.map((a) => (a.id === id ? { ...a, submitted: { ...a.submitted, [userId]: new Date().toISOString() } } : a)))

  return { assignments, status, saveError, reset, save, remove, submit }
}
