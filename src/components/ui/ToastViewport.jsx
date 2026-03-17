import { CheckCircle2, Info, TriangleAlert, X } from 'lucide-react'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { dismissToast } from '@/store/slices/uiSlice'

const toastIcons = {
  info: Info,
  success: CheckCircle2,
  warning: TriangleAlert,
}

function ToastItem({ toast }) {
  const dispatch = useDispatch()
  const Icon = toastIcons[toast.variant] ?? CheckCircle2

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      dispatch(dismissToast(toast.id))
    }, toast.duration ?? 4200)

    return () => window.clearTimeout(timeoutId)
  }, [dispatch, toast.duration, toast.id])

  return (
    <div className={`toast-card toast-${toast.variant}`} role="status" aria-live="polite">
      <div className="toast-icon-wrap">
        <Icon className="toast-icon" />
      </div>
      <div className="toast-copy">
        <strong>{toast.title}</strong>
        {toast.description ? <p>{toast.description}</p> : null}
      </div>
      <button
        type="button"
        className="toast-close"
        aria-label="Dismiss notification"
        onClick={() => dispatch(dismissToast(toast.id))}
      >
        <X className="toast-close-icon" />
      </button>
    </div>
  )
}

export function ToastViewport() {
  const toasts = useSelector((state) => state.ui.toasts)

  if (toasts.length === 0) return null

  return (
    <div className="toast-viewport">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  )
}