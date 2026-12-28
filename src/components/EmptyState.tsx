import React from 'react';
import { RotateCcw, SearchX } from 'lucide-react';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * 検索結果またはお気に入り一覧が0件のときに表示する空状態コンポーネント。
 */

export interface EmptyStateProps {
  readonly isFavoritesMode: boolean;
  readonly query: string;
  readonly onResetFilters: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  isFavoritesMode,
  query,
  onResetFilters,
}) => {
  return (
    <div
      className={`${GLOBAL_THEME.surfaces.panel} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.radii.lg} ${GLOBAL_THEME.spacing.panelPadding} py-14 flex flex-col items-center justify-center text-center gap-4`}
    >
      <div
        className={`w-12 h-12 ${GLOBAL_THEME.radii.full} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.text.muted} flex items-center justify-center`}
        aria-hidden="true"
      >
        <SearchX size={22} />
      </div>

      <div className="flex flex-col gap-1.5 max-w-md">
        <h2 className={`${GLOBAL_THEME.typography.sectionTitle} ${GLOBAL_THEME.text.primary}`}>
          {isFavoritesMode
            ? 'お気に入り登録されたアイコンがまだありません'
            : '条件に一致するSVGアイコンが見つかりませんでした'}
        </h2>
        <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}>
          {isFavoritesMode
            ? '各アイコンカードの栞ボタンからよく使うSVGを保存すると、ここから素早く参照・一括書き出しできます。'
            : query
              ? `「${query}」に一致する標本はありませんでした。別の日本語・英語キーワードかカテゴリーをお試しください。`
              : '現在のカテゴリーに該当する標本がありません。条件をリセットしてください。'}
        </p>
      </div>

      <button
        type="button"
        onClick={onResetFilters}
        className={`inline-flex items-center gap-2 ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.spacing.buttonPrimary} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.accentBg} ${GLOBAL_THEME.surfaces.accentBgHover} ${GLOBAL_THEME.text.inverse} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
      >
        <RotateCcw size={14} aria-hidden="true" />
        <span>すべてのアイコンを表示</span>
      </button>
    </div>
  );
};
