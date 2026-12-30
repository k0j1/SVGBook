import React from 'react';
import { FileText, Mail, ShieldCheck } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import { AppViewMode } from '../domain/SvgCategory';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * アプリケーション共通フッターコンポーネント。
 * ブランド・バージョン表記、利用規約・プライバシーポリシー・お問い合わせへのリンク、
 * およびコピーライト表記（© 2026 k0j1（takahara-booK.com））を表示する。
 */

export interface SiteFooterProps {
  readonly activeViewMode: AppViewMode;
  readonly onSelectViewMode: (mode: AppViewMode) => void;
}

interface FooterLinkItem {
  readonly mode: AppViewMode;
  readonly label: string;
  readonly href: string;
}

const FOOTER_LINKS: readonly FooterLinkItem[] = [
  { mode: 'terms', label: '利用規約（ライセンス）', href: '#terms' },
  { mode: 'privacy', label: 'プライバシーポリシー', href: '#privacy' },
  { mode: 'contact', label: 'お問い合わせ', href: '#contact' },
];

export const SiteFooter: React.FC<SiteFooterProps> = ({
  activeViewMode,
  onSelectViewMode,
}) => {
  const renderLinkIcon = (mode: AppViewMode): React.ReactNode => {
    if (mode === 'terms') {
      return <FileText size={13} aria-hidden="true" />;
    }
    if (mode === 'privacy') {
      return <ShieldCheck size={13} aria-hidden="true" />;
    }
    return <Mail size={13} aria-hidden="true" />;
  };

  return (
    <footer className={GLOBAL_THEME.footer.wrapper}>
      <div className={GLOBAL_THEME.footer.inner}>
        {/* 上段: アプリ概要と法務・お問い合わせナビゲーション */}
        <div className={GLOBAL_THEME.footer.topRow}>
          <div className={GLOBAL_THEME.footer.brandBlock}>
            <span className={`${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.primary}`}>
              {APP_CONFIG.appName} — {APP_CONFIG.appSubtitle} ({APP_CONFIG.version})
            </span>
            <span className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted}`}>
              収録SVGはすべて viewBox 24×24 設計・コードコピー＆SVG/PNG書き出し対応
            </span>
          </div>

          <nav aria-label="フッターナビゲーション" className={GLOBAL_THEME.footer.nav}>
            {FOOTER_LINKS.map((item) => {
              const isActive = activeViewMode === item.mode;
              return (
                <a
                  key={item.mode}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    onSelectViewMode(item.mode);
                  }}
                  className={
                    isActive
                      ? GLOBAL_THEME.footer.navLinkActive
                      : GLOBAL_THEME.footer.navLink
                  }
                >
                  {renderLinkIcon(item.mode)}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* 下段: コピーライト表記 */}
        <div className={GLOBAL_THEME.footer.bottomRow}>
          <p className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary}`}>
            {APP_CONFIG.site.copyright}
          </p>
          <p className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted}`}>
            商用利用可・クレジット任意・加工改変自由
          </p>
        </div>
      </div>
    </footer>
  );
};
