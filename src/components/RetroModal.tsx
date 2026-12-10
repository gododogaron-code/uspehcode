import React, { useEffect } from 'react';

interface RetroModalProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'primary' | 'success' | 'danger' | 'purple';
  alertOnly?: boolean;
  onConfirm: () => void;
  onCancel?: () => void;
}

export const RetroModal: React.FC<RetroModalProps> = ({
  open,
  title,
  message,
  confirmLabel = 'Подтвердить',
  cancelLabel = 'Отмена',
  variant = 'primary',
  alertOnly = false,
  onConfirm,
  onCancel,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (alertOnly) onConfirm();
        else onCancel?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, alertOnly, onConfirm, onCancel]);

  if (!open) return null;

  const btnVariant =
    variant === 'danger'
      ? 'retro-btn-danger'
      : variant === 'success'
      ? 'retro-btn-success'
      : variant === 'purple'
      ? 'retro-btn-purple'
      : 'retro-btn-primary';

  const barVariant =
    variant === 'purple'
      ? 'retro-titlebar-purple'
      : variant === 'success'
      ? 'retro-titlebar-teal'
      : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65"
      onClick={() => (alertOnly ? onConfirm() : onCancel?.())}
    >
      <div
        className="retro-window w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`retro-titlebar ${barVariant}`}>
          <span>{title}</span>
          <button
            type="button"
            onClick={() => (alertOnly ? onConfirm() : onCancel?.())}
            className="retro-win-ctrl cursor-pointer"
            aria-label="Закрыть"
          >
            ×
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div className="retro-inset p-3 text-sm leading-relaxed whitespace-pre-line">
            {message}
          </div>

          <div className="flex justify-end gap-2">
            {!alertOnly && onCancel && (
              <button type="button" onClick={onCancel} className="retro-btn min-h-[40px] px-4">
                {cancelLabel}
              </button>
            )}
            <button
              type="button"
              onClick={onConfirm}
              className={`retro-btn ${btnVariant} min-h-[40px] px-5`}
              autoFocus
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
