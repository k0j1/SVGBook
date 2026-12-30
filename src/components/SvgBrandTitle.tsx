import React, { useId } from 'react';
import { APP_CONFIG } from '../config/appConfig';
import { ThemeMode } from '../services/PreferencesRepository';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * 左側にコンパクトな本のアイコンを添え、シンプルかつ明瞭なベクター文字で
 * 「SVG図鑑」を描画するタイトルSVGコンポーネント。
 * 「SVG」部分は Bricolage Grotesque（Gの先端の特徴的な造形）を維持する。
 */

export interface SvgBrandTitleProps {
  /** 表示サイズバリエーション（ヘッダー用／メイン見出し用） */
  readonly variant: 'header' | 'hero';
  /** 現在のライト／ダークテーマに応じたSVGパレット切替 */
  readonly themeMode: ThemeMode;
}

export const SvgBrandTitle: React.FC<SvgBrandTitleProps> = ({
  variant,
  themeMode,
}) => {
  const rawUid = useId();
  // SVGのurl(#...)参照で不正文字にならないよう英数字のみに正規化
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');
  const palette = GLOBAL_THEME.brandSvg.palette[themeMode];

  const svgGradId = `brand-svg-grad-${uid}`;
  const kanjiGradId = `brand-kanji-grad-${uid}`;
  const paperGradId = `brand-paper-grad-${uid}`;

  const isHeader = variant === 'header';

  return (
    <span
      className={
        isHeader
          ? GLOBAL_THEME.brandSvg.headerWrapper
          : GLOBAL_THEME.brandSvg.heroWrapper
      }
    >
      <span className="sr-only">{APP_CONFIG.appName}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 148 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={
          isHeader
            ? GLOBAL_THEME.brandSvg.headerSvg
            : GLOBAL_THEME.brandSvg.heroSvg
        }
      >
        <defs>
          <linearGradient id={svgGradId} x1="40" y1="5" x2="90" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.svgGradStart} />
            <stop offset="55%" stopColor={palette.svgGradMid} />
            <stop offset="100%" stopColor={palette.svgGradEnd} />
          </linearGradient>
          <linearGradient id={kanjiGradId} x1="115" y1="5" x2="115" y2="29" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.kanjiGradStart} />
            <stop offset="100%" stopColor={palette.kanjiGradEnd} />
          </linearGradient>
          <linearGradient id={paperGradId} x1="4" y1="6" x2="32" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.paperStart} />
            <stop offset="100%" stopColor={palette.paperEnd} />
          </linearGradient>
        </defs>

        {/* 左側：見開きハードカバー本のアイコン */}
        <rect
          x="1.5"
          y="6.5"
          width="31"
          height="22"
          rx="3.5"
          fill={palette.bookCover}
        />
        <path
          d="M4 8.2C8.4 7.1 13 7.7 17 9.8V26.2C13 24.5 8.4 24.1 4 25.1V8.2Z"
          fill={`url(#${paperGradId})`}
          stroke={palette.paperEdge}
          strokeWidth="0.85"
        />
        <path
          d="M30 8.2C25.6 7.1 21 7.7 17 9.8V26.2C21 24.5 25.6 24.1 30 25.1V8.2Z"
          fill={`url(#${paperGradId})`}
          stroke={palette.paperEdge}
          strokeWidth="0.85"
        />
        <line x1="17" y1="9.6" x2="17" y2="26.2" stroke={palette.spineCrease} strokeWidth="0.95" />
        {/* 本の上端から覗く紅色の栞リボン */}
        <path
          d="M21.2 5H24.8V13.8L23 12.2L21.2 13.8V5Z"
          fill={palette.ribbonFill}
        />
        {/* ページ内の簡潔な線画ディテール */}
        <line x1="7.2" y1="14" x2="13.8" y2="14" stroke={palette.svgGradMid} strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
        <line x1="7.2" y1="17.8" x2="12.6" y2="17.8" stroke={palette.svgGradMid} strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <line x1="20.4" y1="17.8" x2="26.8" y2="17.8" stroke={palette.goldAccent} strokeWidth="1.15" strokeLinecap="round" opacity="0.7" />
        <line x1="20.4" y1="21.2" x2="25.2" y2="21.2" stroke={palette.goldAccent} strokeWidth="1.15" strokeLinecap="round" opacity="0.45" />

        {/* 「SVG」コンパクトなベクター文字（Gの先端造形を維持） */}
        <text
          x="39.5"
          y="25.2"
          fill={`url(#${svgGradId})`}
          fontFamily="var(--font-display)"
          fontSize="22"
          fontWeight="700"
          letterSpacing="0.03em"
        >
          SVG
        </text>

        {/* 「図鑑」シンプルで引き締まったタイトル表記 */}
        <text
          x="93"
          y="25"
          fill={`url(#${kanjiGradId})`}
          fontFamily="var(--font-sans)"
          fontSize="21.5"
          fontWeight="700"
          letterSpacing="0.05em"
        >
          図鑑
        </text>
      </svg>
    </span>
  );
};
