import React from 'react';
import {
  AtSign,
  Bird,
  Briefcase,
  Coffee,
  Compass,
  Cpu,
  Gamepad2,
  GraduationCap,
  HeartPulse,
  LayoutGrid,
  MessageCircle,
  Navigation,
  PenTool,
  PlayCircle,
  ShieldCheck,
  ShoppingBag,
  Sun,
} from 'lucide-react';
import { SvgCategoryDefinition, SvgCategoryId } from '../domain/SvgCategory';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * アイコンと短縮ラベルでコンパクトに構成したカテゴリー別フィルターサイドバー
 * （モバイル時は横スクロール可能なチップバーとして機能する）。
 * 件数はすべて tabular-nums で揃えて視認性を確保する。
 */

export interface CategorySidebarProps {
  readonly categories: readonly SvgCategoryDefinition[];
  readonly selectedCategoryId: SvgCategoryId | 'all';
  readonly categoryCounts: Record<SvgCategoryId, number>;
  readonly totalCount: number;
  readonly onSelectCategory: (categoryId: SvgCategoryId | 'all') => void;
}

/** 各カテゴリーIDに対応するアイコンを返すマップ関数 */
function renderCategoryIcon(categoryId: SvgCategoryId | 'all'): React.ReactNode {
  const iconProps = { size: 15, 'aria-hidden': true as const, className: 'shrink-0' };

  switch (categoryId) {
    case 'all':
      return <LayoutGrid {...iconProps} />;
    case 'interface':
      return <Compass {...iconProps} />;
    case 'technology':
      return <Cpu {...iconProps} />;
    case 'ecommerce':
      return <ShoppingBag {...iconProps} />;
    case 'media':
      return <PlayCircle {...iconProps} />;
    case 'communication':
      return <MessageCircle {...iconProps} />;
    case 'social':
      return <AtSign {...iconProps} />;
    case 'security':
      return <ShieldCheck {...iconProps} />;
    case 'creative':
      return <PenTool {...iconProps} />;
    case 'business':
      return <Briefcase {...iconProps} />;
    case 'medical':
      return <HeartPulse {...iconProps} />;
    case 'education':
      return <GraduationCap {...iconProps} />;
    case 'nature':
      return <Sun {...iconProps} />;
    case 'creatures':
      return <Bird {...iconProps} />;
    case 'lifestyle':
      return <Coffee {...iconProps} />;
    case 'mobility':
      return <Navigation {...iconProps} />;
    case 'gaming':
      return <Gamepad2 {...iconProps} />;
    default:
      return <LayoutGrid {...iconProps} />;
  }
}

export const CategorySidebar: React.FC<CategorySidebarProps> = ({
  categories,
  selectedCategoryId,
  categoryCounts,
  totalCount,
  onSelectCategory,
}) => {
  return (
    <aside
      aria-label="カテゴリー一覧"
      className={`${GLOBAL_THEME.sizing.sidebarWidth} ${GLOBAL_THEME.layout.stickySidebar}`}
    >
      <div
        className={`${GLOBAL_THEME.surfaces.panel} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.radii.lg} ${GLOBAL_THEME.controls.sidebarCompactPadding}`}
      >
        <h2
          className={`${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.muted} mb-2 px-1.5`}
        >
          カテゴリー
        </h2>

        <div className={GLOBAL_THEME.layout.mobileCategoryStrip}>
          {/* すべて */}
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            aria-current={selectedCategoryId === 'all' ? 'true' : undefined}
            title="すべてのカテゴリー"
            className={`flex items-center justify-between gap-2 ${GLOBAL_THEME.controls.categoryItemPadding} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} shrink-0 cursor-pointer text-left ${
              selectedCategoryId === 'all'
                ? `${GLOBAL_THEME.surfaces.accentTint} ${GLOBAL_THEME.text.accent} font-semibold`
                : `${GLOBAL_THEME.text.secondary} ${GLOBAL_THEME.surfaces.panelHover}`
            }`}
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              {renderCategoryIcon('all')}
              <span className={`${GLOBAL_THEME.typography.bodySmall} font-medium whitespace-nowrap`}>
                すべて
              </span>
            </span>
            <span
              className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.typography.tabular}`}
            >
              {totalCount}
            </span>
          </button>

          {/* 16カテゴリー（アイコン＋短縮名＋件数） */}
          {categories.map((category) => {
            const isSelected = selectedCategoryId === category.id;
            const count = categoryCounts[category.id] ?? 0;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                aria-current={isSelected ? 'true' : undefined}
                aria-label={`${category.labelJa}（${count}点）`}
                title={category.labelJa}
                className={`flex items-center justify-between gap-2 ${GLOBAL_THEME.controls.categoryItemPadding} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} shrink-0 cursor-pointer text-left ${
                  isSelected
                    ? `${GLOBAL_THEME.surfaces.accentTint} ${GLOBAL_THEME.text.accent} font-semibold`
                    : `${GLOBAL_THEME.text.secondary} ${GLOBAL_THEME.surfaces.panelHover}`
                }`}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  {renderCategoryIcon(category.id)}
                  <span className={`${GLOBAL_THEME.typography.bodySmall} font-medium whitespace-nowrap`}>
                    {category.shortLabelJa}
                  </span>
                </span>
                <span
                  className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.typography.tabular}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
