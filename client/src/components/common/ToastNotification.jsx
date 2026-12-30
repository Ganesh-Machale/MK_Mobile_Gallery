import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function ToastNotification({ toast, onDismiss }) {
  if (!toast) return null;
  const isError = toast.type === 'error';

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm animate-fade-up">
      <div
        className={`glass-panel px-4 py-3 flex items-center gap-3 shadow-lg ${
          isError ? 'border-rose-500/40' : 'border-emerald-500/40'
        }`}
      >
        {isError ? (
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
        ) : (
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
        )}
        <p className="text-sm font-medium text-[#0B1730]">{toast.message}</p>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="text-[#475569] hover:text-[#0B1730] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
