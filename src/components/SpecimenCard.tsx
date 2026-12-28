import React, { useState } from 'react';
import { Bookmark, Check, Copy, Download } from 'lucide-react';
import { SvgIconAsset, SvgRenderOptions } from '../domain/SvgIconAsset';
import { GLOBAL_THEME } from '../theme/theme';
import { SvgRenderer } from './SvgRenderer';

/**
 * 図鑑グリッドに並べるオリジナルSVGアイコンカードコンポーネント。
 * 単一エレベーション・余白重視で構成し、カード上から直接コピー・ダウンロードが可能。
 * カード全体のホバーやクリックに合わせてSVGアニメーションを連動再生する。
 */

export interface SpecimenCardProps {
  readonly asset: SvgIconAsset;
  readonly renderOptions: SvgRenderOptions;
  readonly isSelected: boolean;
  readonly isFavorite: boolean;
  readonly isRecentlyCopied: boolean;
  readonly autoAnimate?: boolean;
  readonly onSelect: (asset: SvgIconAsset) => void;
  readonly onCopySvg: (asset: SvgIconAsset) => void;
  readonly onDownloadSvg: (asset: SvgIconAsset) => void;
  readonly onToggleFavorite: (assetId: string) => void;
}

export const SpecimenCard: React.FC<SpecimenCardProps> = ({
  asset,
  renderOptions,
  isSelected,
  isFavorite,
  isRecentlyCopied,
  autoAnimate = true,
  onSelect,
  onCopySvg,
  onDownloadSvg,
  onToggleFavorite,
}) => {
  const [isCardHovered, setIsCardHovered] = useState<boolean>(false);
  const [clickTrigger, setClickTrigger] = useState<number>(0);

  // グリッドカード上では視認性の高い36pxで統一プレビュー
  const cardPreviewOptions: SvgRenderOptions = {
    ...renderOptions,
    size: 36,
  };

  /** アイコンクリック時にクリックアニメーションを再生し詳細を選択する */
  const handleCardSelect = (): void => {
    setClickTrigger((prev) => prev + 1);
    onSelect(asset);
  };

  return (
    <article
      onMouseEnter={() => setIsCardHovered(true)}
      onMouseLeave={() => setIsCardHovered(false)}
      className={`group flex flex-col min-w-0 overflow-hidden ${GLOBAL_THEME.surfaces.panel} border ${
        isSelected ? GLOBAL_THEME.borders.accent : GLOBAL_THEME.borders.hairline
      } ${GLOBAL_THEME.radii.lg} ${GLOBAL_THEME.spacing.cardPadding} ${GLOBAL_THEME.motion.fast} ${
        isSelected ? GLOBAL_THEME.surfaces.accentTint : ''
      }`}
    >
      {/* 上段: 標本コード（クリーンなインラインテキスト）とお気に入りボタン */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <span
          className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.typography.tabular} ${GLOBAL_THEME.text.muted}`}
        >
          {asset.specimenCode}
        </span>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onToggleFavorite(asset.id);
          }}
          aria-label={isFavorite ? `${asset.nameJa}をお気に入りから解除` : `${asset.nameJa}をお気に入りに登録`}
          aria-pressed={isFavorite}
          className={`inline-flex items-center justify-center ${GLOBAL_THEME.radii.sm} p-1.5 ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer ${
            isFavorite
              ? GLOBAL_THEME.text.favoriteActive
              : `${GLOBAL_THEME.text.muted} hover:${GLOBAL_THEME.text.primary}`
          }`}
        >
          <Bookmark
            size={15}
            fill={isFavorite ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* 中央: クリック可能なSVGプレビュー領域（ホバー・クリックでアニメーション再生） */}
      <button
        type="button"
        onClick={handleCardSelect}
        aria-label={`${asset.nameJa}の詳細とコードを表示（クリックでアニメーション再生）`}
        className={`w-full flex flex-col items-center justify-center ${GLOBAL_THEME.sizing.cardPreviewHeight} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.text.primary} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
      >
        <SvgRenderer
          asset={asset}
          options={cardPreviewOptions}
          autoPlay={autoAnimate}
          isHovered={isCardHovered}
          clickTrigger={clickTrigger}
        />
      </button>

      {/* 名称・英語名 */}
      <button
        type="button"
        onClick={handleCardSelect}
        className={`w-full text-left mt-3 mb-3 ${GLOBAL_THEME.radii.sm} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
      >
        <h3 className={`${GLOBAL_THEME.typography.cardTitle} ${GLOBAL_THEME.text.primary}`}>
          {asset.nameJa}
        </h3>
        <p className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted} truncate mt-0.5`}>
          {asset.nameEn}
        </p>
      </button>

      {/* 下段: クイックコピー・ダウンロードアクション */}
      <div
        className={`mt-auto pt-2.5 border-t ${GLOBAL_THEME.borders.hairline} flex items-center gap-1.5`}
      >
        <button
          type="button"
          onClick={() => onCopySvg(asset)}
          aria-label={`${asset.nameJa}のSVGコードをコピー`}
          className={`flex-1 min-w-0 inline-flex items-center justify-center gap-1 py-2 px-2 ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.radii.sm} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.surfaces.panelHover} ${
            isRecentlyCopied ? GLOBAL_THEME.text.success : GLOBAL_THEME.text.primary
          } ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
        >
          {isRecentlyCopied ? (
            <>
              <Check size={14} aria-hidden="true" />
              <span>コピー済</span>
            </>
          ) : (
            <>
              <Copy size={14} aria-hidden="true" />
              <span>コピー</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onDownloadSvg(asset)}
          aria-label={`${asset.nameJa}をSVGファイルでダウンロード`}
          className={`inline-flex items-center justify-center ${GLOBAL_THEME.spacing.buttonIcon} ${GLOBAL_THEME.radii.sm} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.surfaces.panelHover} ${GLOBAL_THEME.text.primary} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
        >
          <Download size={14} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};
