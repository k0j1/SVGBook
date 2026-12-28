import React, { useMemo, useState } from 'react';
import { Bookmark, Check, Copy, Download } from 'lucide-react';
import { svgAnimationResolver } from '../data/svgAnimations';
import { SvgIconAsset, SvgRenderOptions } from '../domain/SvgIconAsset';
import { GLOBAL_THEME } from '../theme/theme';
import { SvgRenderer } from './SvgRenderer';

/**
 * SVGアイコンの説明・カテゴリー・スタイル・アニメーション仕様・タグまで一覧できる
 * 詳細リスト表示用の横型行コンポーネント。
 */

export interface SpecimenDetailRowProps {
  readonly asset: SvgIconAsset;
  readonly categoryLabel: string;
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

export const SpecimenDetailRow: React.FC<SpecimenDetailRowProps> = ({
  asset,
  categoryLabel,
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
  const [isRowHovered, setIsRowHovered] = useState<boolean>(false);
  const [clickTrigger, setClickTrigger] = useState<number>(0);

  const animationProfile = useMemo(() => svgAnimationResolver.resolve(asset), [asset]);

  const detailPreviewOptions: SvgRenderOptions = {
    ...renderOptions,
    size: 38,
  };

  const styleLabel =
    asset.styleVariant === 'duotone'
      ? 'デュオトーン'
      : asset.styleVariant === 'solid'
        ? 'ソリッド'
        : 'ライン';

  const handleRowSelect = (): void => {
    setClickTrigger((prev) => prev + 1);
    onSelect(asset);
  };

  return (
    <article
      onMouseEnter={() => setIsRowHovered(true)}
      onMouseLeave={() => setIsRowHovered(false)}
      className={`flex flex-col sm:flex-row sm:items-center gap-4 min-w-0 overflow-hidden ${GLOBAL_THEME.surfaces.panel} border ${
        isSelected ? GLOBAL_THEME.borders.accent : GLOBAL_THEME.borders.hairline
      } ${isSelected ? GLOBAL_THEME.surfaces.accentTint : ''} ${GLOBAL_THEME.radii.lg} ${GLOBAL_THEME.spacing.cardPadding} ${GLOBAL_THEME.motion.fast}`}
    >
      {/* 左側: インタラクティブSVGプレビュー枠 */}
      <button
        type="button"
        onClick={handleRowSelect}
        aria-label={`${asset.nameJa}を選択してアニメーションを再生`}
        className={`w-16 h-16 shrink-0 flex items-center justify-center ${GLOBAL_THEME.surfaces.canvas} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.text.primary} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
      >
        <SvgRenderer
          asset={asset}
          options={detailPreviewOptions}
          autoPlay={autoAnimate}
          isHovered={isRowHovered}
          clickTrigger={clickTrigger}
        />
      </button>

      {/* 中央: 名称・メタ情報・説明文・タグ */}
      <button
        type="button"
        onClick={handleRowSelect}
        className={`flex-1 min-w-0 text-left flex flex-col gap-1 ${GLOBAL_THEME.radii.sm} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
      >
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <h3 className={`${GLOBAL_THEME.typography.sectionTitle} ${GLOBAL_THEME.text.primary}`}>
            {asset.nameJa}
          </h3>
          <span className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted}`}>
            {asset.nameEn}
          </span>
        </div>

        <div
          className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 ${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary}`}
        >
          <span>{categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{styleLabel}</span>
          <span aria-hidden="true">·</span>
          <span>
            動き: {animationProfile.hoverLabelJa} / {animationProfile.clickLabelJa}
          </span>
        </div>

        <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary} mt-0.5`}>
          {asset.description}
        </p>

        <p className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted} truncate`}>
          キーワード: {asset.tags.join(' / ')}
        </p>
      </button>

      {/* 右側: お気に入り・コピー・ダウンロード */}
      <div className="flex sm:flex-col items-center sm:items-end justify-end gap-2 shrink-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleFavorite(asset.id)}
            aria-label={isFavorite ? `${asset.nameJa}をお気に入りから解除` : `${asset.nameJa}をお気に入りに登録`}
            aria-pressed={isFavorite}
            className={`inline-flex items-center justify-center ${GLOBAL_THEME.spacing.buttonIcon} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.surfaces.panelHover} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer ${
              isFavorite ? GLOBAL_THEME.text.favoriteActive : GLOBAL_THEME.text.secondary
            }`}
          >
            <Bookmark size={15} fill={isFavorite ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onCopySvg(asset)}
            aria-label={`${asset.nameJa}のSVGコードをコピー`}
            className={`inline-flex items-center justify-center gap-1.5 ${GLOBAL_THEME.spacing.buttonSecondary} ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.surfaces.panelHover} ${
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
            className={`inline-flex items-center justify-center ${GLOBAL_THEME.spacing.buttonIcon} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.surfaces.panelHover} ${GLOBAL_THEME.text.primary} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
          >
            <Download size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
