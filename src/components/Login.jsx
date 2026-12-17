import { users } from '../data/seed'

export default function Login({ onLogin }) {
  return (
    <main className="card mx-auto mt-10 max-w-sm">
      <h1 className="text-2xl font-bold text-indigo-800">Assignment desk</h1>
      <p className="mb-5 text-slate-600">Choose an account to continue.</p>
      {['admin', 'student'].map((role) => (
        <section key={role} className="mb-5">
          <h2 className="mb-2 font-semibold">{role === 'admin' ? 'Professors' : 'Students'}</h2>
          <div className="grid gap-2">
            {users.filter((u) => u.role === role).map((u) => (
              <button key={u.id} className="btn text-left" onClick={() => onLogin(u.id)}>
                <span className="mr-3 inline-grid h-8 w-8 place-items-center rounded-full bg-indigo-100 font-bold text-indigo-800" aria-hidden="true">
                  {u.name.replace('Prof. ', '')[0]}
                </span>{u.name}
              </button>
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}
