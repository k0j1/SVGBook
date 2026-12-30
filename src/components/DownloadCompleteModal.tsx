import React, { useEffect, useRef } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { GLOBAL_THEME } from '../theme/theme';
import { AdSenseBanner } from './AdSenseBanner';

/**
 * SVGダウンロード・PNG保存完了時に「保存しました」のメッセージと
 * Google AdSense ディスプレイ広告を並べて表示するモーダルコンポーネント。
 */

export type SavedFileFormat = 'svg' | 'png';

export interface DownloadCompleteNotice {
  /** 保存操作ごとに一意となる識別子（広告スロットのクリーン再初期化に使用） */
  readonly id: string;
  /** 保存したアイコンの日本語名称 */
  readonly assetName: string;
  /** 保存されたファイル名 */
  readonly fileName: string;
  /** 保存形式（SVG / PNG） */
  readonly format: SavedFileFormat;
  /** 保存形式および解像度の補足表示ラベル */
  readonly formatLabel: string;
  /** ユーザー向けの保存完了メッセージ */
  readonly message: string;
}

export interface DownloadCompleteModalProps {
  readonly notice: DownloadCompleteNotice | null;
  readonly onClose: () => void;
}

export const DownloadCompleteModal: React.FC<DownloadCompleteModalProps> = ({
  notice,
  onClose,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  /** Escapeキーによるモーダル閉じ操作および初期フォーカス制御 */
  useEffect(() => {
    if (!notice) {
      return undefined;
    }

    try {
      closeButtonRef.current?.focus();
    } catch {
      // フォーカス操作が制限されている環境ではスキップ
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [notice, onClose]);

  if (!notice) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-complete-modal-title"
      className={GLOBAL_THEME.downloadModal.backdrop}
      onClick={onClose}
    >
      <div
        className={GLOBAL_THEME.downloadModal.panel}
        onClick={(event) => event.stopPropagation()}
      >
        {/* ヘッダー: 保存完了アイコン・見出し・閉じるボタン */}
        <div className={GLOBAL_THEME.downloadModal.header}>
          <div className={GLOBAL_THEME.downloadModal.titleGroup}>
            <div className={GLOBAL_THEME.downloadModal.successIconBox} aria-hidden="true">
              <CheckCircle2 size={20} />
            </div>
            <div className={GLOBAL_THEME.downloadModal.titleStack}>
              <h2
                id="download-complete-modal-title"
                className={`${GLOBAL_THEME.typography.sectionTitle} ${GLOBAL_THEME.text.primary}`}
              >
                保存しました
              </h2>
              <p className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary}`}>
                {notice.assetName} · {notice.formatLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="保存完了ダイアログを閉じる"
            className={GLOBAL_THEME.downloadModal.closeIconButton}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {/* 保存ファイル名・完了メッセージ */}
        <div className={GLOBAL_THEME.downloadModal.messageBox}>
          <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.primary}`}>
            {notice.message}
          </p>
          <p
            className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.typography.tabular} ${GLOBAL_THEME.text.muted}`}
          >
            ファイル名: {notice.fileName}
          </p>
        </div>

        {/* Google AdSense ディスプレイ広告エリア */}
        <div className={GLOBAL_THEME.downloadModal.adSection}>
          <span className={GLOBAL_THEME.downloadModal.adCaption}>スポンサー</span>
          <AdSenseBanner key={notice.id} placement="downloadModal" />
        </div>

        {/* 閉じるアクションボタン */}
        <div className={GLOBAL_THEME.downloadModal.footer}>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className={GLOBAL_THEME.downloadModal.primaryCloseButton}
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
};
