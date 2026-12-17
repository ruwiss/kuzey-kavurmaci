import { useEffect, useRef } from 'react'
import { CloseIcon } from './Icons.jsx'

export default function Modal({ title, onClose, className = '', variant = 'center', children }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    const previousFocus = document.activeElement
    const onKey = (event) => event.key === 'Escape' && closeRef.current()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previousFocus?.focus?.({ preventScroll: true })
    }
  }, [])

  return (
    <div className={`overlay overlay-${variant}`} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div ref={dialogRef} className={`dialog ${className}`} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}>
        <button type="button" className="dialog-close" onClick={onClose} aria-label="Kapat">
          <CloseIcon />
        </button>
        <div className="dialog-body">{children}</div>
      </div>
    </div>
  )
}
