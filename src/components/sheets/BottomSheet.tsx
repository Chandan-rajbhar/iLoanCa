import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useAppState } from '../../hooks/useAppState';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}) => {
  const { appShellRef } = useAppState();
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open || !appShellRef.current) return null;

  return createPortal(
    <div
      className="absolute inset-0 z-[70] flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Dimmed Backdrop (z-60 conceptual layer behind sheet) */}
      <div
        className="absolute inset-0 z-[60] bg-ink/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sheet Container */}
      <div
        onTouchStart={(e) => {
          touchStartY.current = e.touches[0].clientY;
        }}
        onTouchEnd={(e) => {
          if (touchStartY.current !== null) {
            const dy = e.changedTouches[0].clientY - touchStartY.current;
            if (dy > 70) onClose();
          }
          touchStartY.current = null;
        }}
        className="relative z-[70] w-full max-h-[92%] rounded-t-[24px] bg-surface border-t border-border shadow-float flex flex-col overflow-hidden"
      >
        {/* Fixed Top: Drag Handle + Header */}
        <div className="shrink-0 px-4 pt-2.5 pb-3 border-b border-border bg-surface">
          <div className="mx-auto w-10 h-1 rounded-full bg-border mb-2.5" aria-hidden="true" />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-serif text-lg font-bold text-primary leading-tight">
                {title}
              </h3>
              {subtitle && <p className="text-xs text-muted mt-0.5">{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sheet"
              className="min-w-[40px] min-h-[40px] rounded-full bg-tint hover:bg-primarySoft flex items-center justify-center text-primary shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Middle */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-4">
          {children}
        </div>

        {/* Fixed Footer */}
        {footer && (
          <div
            className="shrink-0 border-t border-border bg-surface px-4 pt-3"
            style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>,
    appShellRef.current
  );
};

