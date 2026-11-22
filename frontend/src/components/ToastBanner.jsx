import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export function ToastBanner({ type = 'info', message, onClose }) {
  if (!message) return null;

  const styles = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    error: 'bg-rose-50 border-rose-200 text-rose-900',
    info: 'bg-sky-50 border-sky-200 text-sky-900',
    warning: 'bg-amber-50 border-amber-200 text-amber-900',
  }[type] || 'bg-stone-50 border-stone-200 text-stone-900';

  const IconComponent = {
    success: CheckCircle2,
    error: AlertCircle,
    info: Info,
    warning: AlertCircle,
  }[type] || Info;

  const iconColor = {
    success: 'text-emerald-600',
    error: 'text-rose-600',
    info: 'text-sky-600',
    warning: 'text-amber-600',
  }[type] || 'text-stone-600';

  return (
    <div className={`flex items-start gap-3 p-4 rounded-xl border ${styles} shadow-xs transition-all my-3`}>
      <IconComponent className={`w-5 h-5 flex-shrink-0 mt-0.5 ${iconColor}`} />
      <div className="flex-1 text-sm font-medium leading-relaxed">{message}</div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="text-stone-400 hover:text-stone-700 p-0.5 rounded transition-colors"
          aria-label="Dismiss message"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export default ToastBanner;
