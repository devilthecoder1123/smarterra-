import { useEffect } from 'react';
import { useUiStore } from '@/store/uiStore';

const AUTO_DISMISS_MS = 4000;

const INTENT_STYLES = {
  success: 'bg-emerald-600',
  danger: 'bg-red-600',
  info: 'bg-teal-600',
};

function Toast({ toast, onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <button
      type="button"
      onClick={() => onDismiss(toast.id)}
      className={`max-w-sm rounded-md px-4 py-3 text-left text-[13px] font-medium text-white shadow-pop ${INTENT_STYLES[toast.intent] ?? INTENT_STYLES.info}`}
    >
      {toast.message}
    </button>
  );
}

export function Toaster() {
  const toasts = useUiStore((s) => s.toasts);
  const dismiss = useUiStore((s) => s.dismissToast);

  return (
    <div className="fixed bottom-6 right-6 z-[2100] flex flex-col gap-2">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onDismiss={dismiss} />
      ))}
    </div>
  );
}
