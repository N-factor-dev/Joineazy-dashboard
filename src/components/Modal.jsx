import { useEffect, useRef } from 'react'

// Native <dialog> gives focus trapping and Escape to close
export default function Modal({ title, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])
  return (
    <dialog ref={ref} onCancel={onClose} aria-label={title}
      className="m-auto w-[92%] max-w-md rounded-lg p-5 backdrop:bg-slate-900/50">
      <h2 className="mb-3 text-lg font-bold">{title}</h2>
      {children}
    </dialog>
  )
}
