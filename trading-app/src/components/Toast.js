import { useEffect } from 'react';

function Toast({ toast, onDismiss }) {
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      onDismiss(toast.id);
    }, 4200);

    return () => window.clearTimeout(timeoutId);
  }, [onDismiss, toast.id]);

  return (
    <div className={`toast ${toast.tone}`} role="status" aria-live="polite">
      <strong>{toast.tone === 'success' ? 'Success' : 'Attention'}</strong>
      <p>{toast.message}</p>
      <button type="button" onClick={() => onDismiss(toast.id)}>
        Dismiss
      </button>
    </div>
  );
}

export default function ToastStack({ toasts, onDismiss }) {
  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
