import React from 'react';
import {
  Grid3X3,
  LayoutGrid,
  List,
  Pause,
  Play,
  Search,
  X,
} from 'lucide-react';
import { NavGroupId } from '../domain/SvgCategory';
import { ThemeMode } from '../services/PreferencesRepository';
import { CatalogViewLayout } from '../services/SvgCatalogService';
import { GLOBAL_THEME } from '../theme/theme';
import { IconTooltip } from './IconTooltip';
import { SvgBrandTitle } from './SvgBrandTitle';
import { ToolbarColorPicker } from './ToolbarColorPicker';

/**
 * タイトル見出し・コンパクトな検索バー・一覧アイコン用カラー選択・
 * アイコンのみの表示形式切替（ホバー／長押しツールチップ対応）および
 * 一覧アニメーション再生切替をまとめたワークスペース上部ツールバーコンポーネント。
 */

export interface FilterToolbarProps {
  readonly totalCount: number;
  readonly filteredCount: number;
  readonly favoriteCount: number;
  readonly query: string;
  readonly catalogColor: string;
  readonly viewLayout: CatalogViewLayout;
  readonly activeNavGroup: NavGroupId;
  readonly listAutoAnimate: boolean;
  readonly themeMode: ThemeMode;
  readonly onQueryChange: (value: string) => void;
  readonly onCatalogColorChange: (nextColor: string) => void;
  readonly onViewLayoutChange: (layout: CatalogViewLayout) => void;
  readonly onSelectNavGroup: (group: NavGroupId) => void;
  readonly onToggleListAutoAnimate: () => void;
}

const VIEW_LAYOUT_OPTIONS: readonly {
  readonly id: CatalogViewLayout;
  readonly tooltip: string;
}[] = [
  { id: 'grid', tooltip: 'グリッド表示' },
  { id: 'compact', tooltip: 'コンパクト表示' },
  { id: 'detail', tooltip: '詳細表示' },
];

const MOBILE_NAV_OPTIONS: readonly { readonly id: NavGroupId; readonly label: string }[] = [
  { id: 'all', label: 'すべて' },
  { id: 'favorites', label: 'お気に入り' },
];

export const FilterToolbar: React.FC<FilterToolbarProps> = ({
  totalCount,
  filteredCount,
  favoriteCount,
  query,
  catalogColor,
  viewLayout,
  activeNavGroup,
  listAutoAnimate,
  themeMode,
  onQueryChange,
  onCatalogColorChange,
  onViewLayoutChange,
  onSelectNavGroup,
  onToggleListAutoAnimate,
}) => {
  /** 一覧表示形式に対応するアイコン要素を返す */
  const renderViewIcon = (layoutId: CatalogViewLayout): React.ReactNode => {
    if (layoutId === 'compact') {
      return <Grid3X3 size={16} aria-hidden="true" />;
    }
    if (layoutId === 'detail') {
      return <List size={16} aria-hidden="true" />;
    }
    return <LayoutGrid size={16} aria-hidden="true" />;
  };

  const autoAnimateTooltip = listAutoAnimate
    ? '一覧アニメーションを一時停止'
    : '一覧アニメーションを再生';

  return (
    <section
      aria-label="図鑑タイトルおよび検索フィルター"
      className={`border-b ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.surfaces.panel}`}
    >
      <div
        className={`${GLOBAL_THEME.spacing.pageContainer} ${GLOBAL_THEME.spacing.toolbarCompactPadding} flex flex-col ${GLOBAL_THEME.spacing.stackNormal}`}
      >
        {/* 上段: リッチSVGタイトル・簡潔な件数メタ情報 */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <h1 className="inline-flex items-center">
            <SvgBrandTitle variant="hero" themeMode={themeMode} />
          </h1>
          <div
            className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 ${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary}`}
          >
            <span className={GLOBAL_THEME.typography.tabular}>
              {filteredCount}/{totalCount}点
            </span>
            {favoriteCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className={GLOBAL_THEME.typography.tabular}>★{favoriteCount}</span>
              </>
            )}
          </div>
        </div>

        {/* モバイル用大分類切替タブ */}
        <div className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-0.5">
          {MOBILE_NAV_OPTIONS.map((item) => {
            const active = activeNavGroup === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectNavGroup(item.id)}
                className={`${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.spacing.buttonSecondary} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer ${
                  active
                    ? `${GLOBAL_THEME.surfaces.accentBg} ${GLOBAL_THEME.text.inverse}`
                    : `${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.text.secondary}`
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* 下段: コンパクト検索入力 + アイコン式カラー選択・表示形式・アニメーション切替 */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className={GLOBAL_THEME.controls.toolbarSearchContainer}>
            <Search
              size={15}
              aria-hidden="true"
              className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 ${GLOBAL_THEME.text.muted}`}
            />
            <label htmlFor="svg-search-input" className="sr-only">
              SVGを検索
            </label>
            <input
              id="svg-search-input"
              type="text"
              inputMode="search"
              enterKeyHint="search"
              role="searchbox"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="SVGを検索..."
              className={`w-full ${GLOBAL_THEME.typography.body} ${GLOBAL_THEME.spacing.inputPadding} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.canvas} ${GLOBAL_THEME.text.primary} border ${GLOBAL_THEME.borders.hairlineStrong} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing}`}
            />
            {query.length > 0 && (
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                <IconTooltip label="検索をクリア" align="right">
                  <button
                    type="button"
                    onClick={() => onQueryChange('')}
                    aria-label="検索をクリア"
                    className={`p-1.5 ${GLOBAL_THEME.radii.sm} ${GLOBAL_THEME.text.muted} hover:${GLOBAL_THEME.text.primary} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </IconTooltip>
              </div>
            )}
          </div>

          <div className={GLOBAL_THEME.controls.toolbarActionsGroup}>
            {/* 検索バー付近のアイコン一覧カラー選択（アイコンのみ・選択色に連動） */}
            <ToolbarColorPicker
              color={catalogColor}
              onSelectColor={onCatalogColorChange}
            />

            <div className="flex items-center gap-2">
              {/* 一覧表示形式切替（アイコンのみ＋マウスオーバー・長押しツールチップ） */}
              <div
                role="group"
                aria-label="アイコン一覧の表示形式切替"
                className={`inline-flex items-center p-1 gap-0.5 ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.radii.md} border ${GLOBAL_THEME.borders.hairline}`}
              >
                {VIEW_LAYOUT_OPTIONS.map((opt) => {
                  const isSelected = viewLayout === opt.id;
                  return (
                    <IconTooltip key={opt.id} label={opt.tooltip} align="center">
                      <button
                        type="button"
                        aria-label={opt.tooltip}
                        aria-pressed={isSelected}
                        onClick={() => onViewLayoutChange(opt.id)}
                        className={`${GLOBAL_THEME.controls.iconButtonBox} ${GLOBAL_THEME.radii.sm} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer ${
                          isSelected
                            ? `${GLOBAL_THEME.surfaces.panel} ${GLOBAL_THEME.text.accent} ${GLOBAL_THEME.shadows.subtle}`
                            : `${GLOBAL_THEME.text.secondary} hover:${GLOBAL_THEME.text.primary}`
                        }`}
                      >
                        {renderViewIcon(opt.id)}
                      </button>
                    </IconTooltip>
                  );
                })}
              </div>

              {/* 一覧アニメーション常時再生トグル（アイコンのみ＋ツールチップ） */}
              <IconTooltip label={autoAnimateTooltip} align="right">
                <button
                  type="button"
                  onClick={onToggleListAutoAnimate}
                  aria-label={autoAnimateTooltip}
                  aria-pressed={listAutoAnimate}
                  className={`${GLOBAL_THEME.controls.iconButtonBox} ${GLOBAL_THEME.radii.md} border ${
                    listAutoAnimate
                      ? `${GLOBAL_THEME.surfaces.accentTint} ${GLOBAL_THEME.text.accent} ${GLOBAL_THEME.borders.accent}`
                      : `${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.surfaces.panelHover} ${GLOBAL_THEME.text.secondary} ${GLOBAL_THEME.borders.hairline}`
                  } ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
                >
                  {listAutoAnimate ? (
                    <Pause size={15} aria-hidden="true" />
                  ) : (
                    <Play size={15} aria-hidden="true" />
                  )}
                </button>
              </IconTooltip>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
