import React from 'react';
import { BookOpen, Home } from 'lucide-react';
import { AppViewMode } from '../domain/SvgCategory';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * 画面下部に固定配置するタブ式ボトムナビゲーションメニュー。
 * HOME（SVG一覧カタログ）と SVG特徴（解説ページ）をワンタップで切り替える。
 */

export interface BottomNavBarProps {
  readonly activeViewMode: AppViewMode;
  readonly onSelectViewMode: (mode: AppViewMode) => void;
}

interface BottomTabDefinition {
  readonly id: AppViewMode;
  readonly label: string;
  readonly ariaLabel: string;
}

const BOTTOM_TABS: readonly BottomTabDefinition[] = [
  { id: 'catalog', label: 'HOME', ariaLabel: 'HOME（SVG一覧）を表示' },
  { id: 'benefits', label: 'SVG特徴', ariaLabel: 'SVG特徴の解説ページを表示' },
];

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeViewMode,
  onSelectViewMode,
}) => {
  /** タブ識別子に応じたアイコン要素を返す */
  const renderTabIcon = (tabId: AppViewMode): React.ReactNode => {
    if (tabId === 'benefits') {
      return <BookOpen size={18} aria-hidden="true" />;
    }
    return <Home size={18} aria-hidden="true" />;
  };

  return (
    <nav
      aria-label="画面切替ナビゲーション"
      className={`${GLOBAL_THEME.layout.bottomNavBar} ${GLOBAL_THEME.surfaces.header} border-t ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.shadows.subtle}`}
    >
      <div className={GLOBAL_THEME.layout.bottomNavContainer}>
        <div role="tablist" aria-label="表示ページタブ" className={GLOBAL_THEME.layout.bottomNavList}>
          {BOTTOM_TABS.map((tab) => {
            const isActive = activeViewMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={tab.ariaLabel}
                onClick={() => onSelectViewMode(tab.id)}
                className={`${GLOBAL_THEME.controls.bottomTabBase} ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer ${
                  isActive
                    ? GLOBAL_THEME.text.accent
                    : `${GLOBAL_THEME.text.secondary} hover:${GLOBAL_THEME.text.primary}`
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={GLOBAL_THEME.controls.bottomTabActiveIndicator}
                  />
                )}
                {renderTabIcon(tab.id)}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
