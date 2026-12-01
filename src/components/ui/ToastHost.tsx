import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useAppState } from '../../hooks/useAppState';

export const ToastHost: React.FC = () => {
  const { toasts, dismissToast } = useAppState();

  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none absolute inset-x-3 top-16 z-[80] flex flex-col gap-2"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => {
        const tone = toast.tone ?? 'info';
        const Icon =
          tone === 'success'
            ? CheckCircle2
            : tone === 'warning'
              ? AlertTriangle
              : Info;
        const badgeStyle =
          tone === 'success'
            ? 'bg-success text-onPrimary'
            : tone === 'warning'
              ? 'bg-accent text-onAccent'
              : 'bg-primary text-onPrimary';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold shadow-float ${badgeStyle}`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{toast.text}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="p-1 rounded-lg hover:opacity-80 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

