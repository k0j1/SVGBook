import React from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * コピー完了・ダウンロード完了・エラー発生を明示的なアイコンと文章で伝える
 * アクセシブルなトースト通知コンポーネント。色のみに依存せずアイコン＋文章で状態を伝達する。
 */

export interface ToastNotice {
  readonly id: number;
  readonly variant: 'success' | 'error';
  readonly message: string;
}

export interface FeedbackToastProps {
  readonly notice: ToastNotice | null;
  readonly onDismiss: () => void;
}

export const FeedbackToast: React.FC<FeedbackToastProps> = ({
  notice,
  onDismiss,
}) => {
  if (!notice) {
    return null;
  }

  const isError = notice.variant === 'error';

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      className={`${GLOBAL_THEME.layout.toastPosition} ${
        isError ? GLOBAL_THEME.surfaces.errorSurface : GLOBAL_THEME.surfaces.successSurface
      } border ${
        isError ? GLOBAL_THEME.borders.error : GLOBAL_THEME.borders.success
      } ${GLOBAL_THEME.radii.lg} ${GLOBAL_THEME.shadows.elevated} ${GLOBAL_THEME.spacing.panelCompact} flex items-start gap-3`}
    >
      <span
        className={`shrink-0 mt-0.5 ${
          isError ? GLOBAL_THEME.text.error : GLOBAL_THEME.text.success
        }`}
        aria-hidden="true"
      >
        {isError ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
      </span>

      <p
        className={`flex-1 ${GLOBAL_THEME.typography.bodySmall} ${
          isError ? GLOBAL_THEME.text.error : GLOBAL_THEME.text.success
        } font-medium`}
      >
        {notice.message}
      </p>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="通知を閉じる"
        className={`shrink-0 p-1 ${GLOBAL_THEME.radii.sm} ${
          isError ? GLOBAL_THEME.text.error : GLOBAL_THEME.text.success
        } ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
      >
        <X size={14} aria-hidden="true" />
      </button>
    </div>
  );
};
