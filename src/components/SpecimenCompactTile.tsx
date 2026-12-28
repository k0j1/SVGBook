import React, { useState } from 'react';
import { Bookmark } from 'lucide-react';
import { SvgIconAsset, SvgRenderOptions } from '../domain/SvgIconAsset';
import { GLOBAL_THEME } from '../theme/theme';
import { SvgRenderer } from './SvgRenderer';

/**
 * 多くのSVGアイコンを一望できる高密度コンパクトタイルコンポーネント。
 * マウスオーバー・クリック時のアニメーション再生とお気に入り表示に対応する。
 */

export interface SpecimenCompactTileProps {
  readonly asset: SvgIconAsset;
  readonly renderOptions: SvgRenderOptions;
  readonly isSelected: boolean;
  readonly isFavorite: boolean;
  readonly autoAnimate?: boolean;
  readonly onSelect: (asset: SvgIconAsset) => void;
  readonly onToggleFavorite: (assetId: string) => void;
}

export const SpecimenCompactTile: React.FC<SpecimenCompactTileProps> = ({
  asset,
  renderOptions,
  isSelected,
  isFavorite,
  autoAnimate = true,
  onSelect,
  onToggleFavorite,
}) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [clickTrigger, setClickTrigger] = useState<number>(0);

  const compactPreviewOptions: SvgRenderOptions = {
    ...renderOptions,
    size: 28,
  };

  /** タイル選択時にクリックアニメーションを再生し詳細インスペクターへ反映する */
  const handleClick = (): void => {
    setClickTrigger((prev) => prev + 1);
    onSelect(asset);
  };

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative flex flex-col min-w-0 overflow-hidden ${GLOBAL_THEME.surfaces.panel} border ${
        isSelected ? GLOBAL_THEME.borders.accent : GLOBAL_THEME.borders.hairline
      } ${isSelected ? GLOBAL_THEME.surfaces.accentTint : GLOBAL_THEME.surfaces.panelHover} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.text.primary} ${GLOBAL_THEME.motion.fast}`}
    >
      {/* コンパクト表示時も常時操作可能なお気に入り登録・解除ボタン */}
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onToggleFavorite(asset.id);
        }}
        aria-label={
          isFavorite
            ? `${asset.nameJa}をお気に入りから解除`
            : `${asset.nameJa}をお気に入りに登録`
        }
        aria-pressed={isFavorite}
        title={isFavorite ? 'お気に入り解除' : 'お気に入り登録'}
        className={`${GLOBAL_THEME.controls.compactFavoriteButton} ${GLOBAL_THEME.radii.sm} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer ${
          isFavorite
            ? GLOBAL_THEME.text.favoriteActive
            : `${GLOBAL_THEME.text.muted} hover:${GLOBAL_THEME.text.primary}`
        }`}
      >
        <Bookmark
          size={13}
          fill={isFavorite ? 'currentColor' : 'none'}
          aria-hidden="true"
        />
      </button>

      {/* メインのSVGアイコン選択領域 */}
      <button
        type="button"
        onClick={handleClick}
        aria-label={`${asset.nameJa}（${asset.nameEn}）を選択`}
        className={`${GLOBAL_THEME.controls.compactTileBody} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.text.primary} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
      >
        <SvgRenderer
          asset={asset}
          options={compactPreviewOptions}
          autoPlay={autoAnimate}
          isHovered={isHovered}
          clickTrigger={clickTrigger}
        />

        <span
          className={`w-full text-center ${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.primary} truncate font-medium`}
        >
          {asset.nameJa}
        </span>
      </button>
    </article>
  );
};
