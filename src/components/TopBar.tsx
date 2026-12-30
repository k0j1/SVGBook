import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import { AppViewMode, NavGroupId } from '../domain/SvgCategory';
import { ThemeMode } from '../services/PreferencesRepository';
import { GLOBAL_THEME } from '../theme/theme';
import { IconTooltip } from './IconTooltip';
import { SvgBrandTitle } from './SvgBrandTitle';

/**
 * 厳格な3ゾーン構造のトップタイトルバー。
 * ゾーン1: ブランドワードマーク＋セマンティックバージョン表示
 * ゾーン2: カテゴリー大分類ナビリンク（デスクトップ表示）
 * ゾーン3: ダークモード／ライトモード切替ボタン
 */

export interface TopBarProps {
  readonly activeViewMode: AppViewMode;
  readonly activeNavGroup: NavGroupId;
  readonly themeMode: ThemeMode;
  readonly onSelectNavGroup: (group: NavGroupId) => void;
  readonly onToggleThemeMode: () => void;
  readonly onResetHome: () => void;
}

interface NavItem {
  readonly id: NavGroupId;
  readonly label: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { id: 'all', label: 'すべて' },
  { id: 'favorites', label: 'お気に入り' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeViewMode,
  activeNavGroup,
  themeMode,
  onSelectNavGroup,
  onToggleThemeMode,
  onResetHome,
}) => {
  const isDark = themeMode === 'dark';
  const themeTooltip = isDark ? 'ライトモードへ切替' : 'ダークモードへ切替';

  return (
    <header
      className={`${GLOBAL_THEME.layout.stickyHeader} ${GLOBAL_THEME.surfaces.header} border-b ${GLOBAL_THEME.borders.hairline}`}
    >
      <div
        className={`${GLOBAL_THEME.spacing.pageContainer} ${GLOBAL_THEME.spacing.headerPadding} flex items-center justify-between ${GLOBAL_THEME.spacing.headerGap}`}
      >
        {/* ゾーン1: リッチSVGブランドワードマークおよびバージョン表示 */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onResetHome}
            aria-label={`${APP_CONFIG.appName} ホームへ戻る`}
            className={`inline-flex items-center ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} ${GLOBAL_THEME.radii.sm} cursor-pointer`}
          >
            <SvgBrandTitle variant="header" themeMode={themeMode} />
          </button>
          <span
            aria-label={`バージョン ${APP_CONFIG.version}`}
            className={GLOBAL_THEME.controls.versionBadge}
          >
            {APP_CONFIG.version}
          </span>
        </div>

        {/* ゾーン2: カテゴリー大分類テキストナビリンク */}
        <nav
          aria-label="メインナビゲーション"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeViewMode === 'catalog' && activeNavGroup === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectNavGroup(item.id)}
                className={`${GLOBAL_THEME.typography.navLink} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer ${
                  isActive
                    ? `${GLOBAL_THEME.text.primary} ${GLOBAL_THEME.controls.activeNavUnderline}`
                    : `${GLOBAL_THEME.text.secondary} hover:${GLOBAL_THEME.text.primary} ${GLOBAL_THEME.controls.inactiveNavUnderline}`
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* ゾーン3: ダークモード／ライトモード切替ボタン */}
        <div className="flex items-center shrink-0">
          <IconTooltip label={themeTooltip} align="right">
            <button
              type="button"
              onClick={onToggleThemeMode}
              aria-label={themeTooltip}
              aria-pressed={isDark}
              className={`inline-flex items-center gap-2 ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.spacing.buttonSecondary} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.surfaces.panelHover} ${GLOBAL_THEME.text.primary} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
            >
              {isDark ? (
                <>
                  <Sun size={16} aria-hidden="true" />
                  <span className="hidden sm:inline">ライトモード</span>
                </>
              ) : (
                <>
                  <Moon size={16} aria-hidden="true" />
                  <span className="hidden sm:inline">ダークモード</span>
                </>
              )}
            </button>
          </IconTooltip>
        </div>
      </div>
    </header>
  );
};
