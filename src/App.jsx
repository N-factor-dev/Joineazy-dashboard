import { useState } from 'react'
import { users } from './data/seed'
import { useStore } from './hooks/useStore'
import StudentView from './components/StudentView'
import AdminView from './components/AdminView'
import Login from './components/Login'

export default function App() {
  const store = useStore()
  const [userId, setUserId] = useState(() => localStorage.getItem('joineazy:user'))
  const user = users.find((u) => u.id === userId)

  const login = (id) => {
    if (id) localStorage.setItem('joineazy:user', id)
    else localStorage.removeItem('joineazy:user')
    setUserId(id)
  }

  if (store.status === 'loading') return <p role="status" className="p-8 text-center">Loading assignments…</p>
  if (store.status === 'error')
    return (
      <div role="alert" className="p-8 text-center">
        <p className="mb-3">Saved data couldn’t be read.</p>
        <button className="btn" onClick={store.reset}>Reset to sample data</button>
      </div>
    )
  if (!user) return <Login onLogin={login} />

  return (
    <div className="mx-auto max-w-3xl p-4">
      <header className="mb-4 flex items-center justify-between gap-3 rounded-xl bg-indigo-800 p-5 text-white">
        <div>
          <h1 className="text-2xl font-bold">Hello, {user.name}</h1>
          <p className="text-indigo-200">{user.role === 'admin' ? 'Manage assignments and track your class' : 'Your assignments and deadlines'}</p>
        </div>
        <button className="btn shrink-0 text-slate-900" onClick={() => login(null)}>Switch user</button>
      </header>
      {store.saveError && <p role="alert" className="mb-4 text-red-700">Changes couldn’t be saved in this browser.</p>}
      <main>
        {user.role === 'admin' ? <AdminView user={user} store={store} /> : <StudentView user={user} store={store} />}
      </main>
    </div>
  )
}
