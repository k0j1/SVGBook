import React, { useId } from 'react';
import { CategoryCarouselKey } from '../services/CategoryCarouselService';
import { ThemeMode } from '../services/PreferencesRepository';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * 全17カテゴリー（「すべて」＋16公式カテゴリー）それぞれに最適化された
 * オリジナルのマルチレイヤーSVGイラストを描画する再利用可能コンポーネント。
 * 配色はすべて GLOBAL_THEME.categoryArtworkPalettes で一元管理し、ライト／ダーク双方に対応する。
 */

export interface CategoryArtworkProps {
  readonly categoryId: CategoryCarouselKey;
  readonly themeMode: ThemeMode;
}

export const CategoryArtwork: React.FC<CategoryArtworkProps> = ({
  categoryId,
  themeMode,
}) => {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');
  const palette =
    GLOBAL_THEME.categoryArtworkPalettes[categoryId] ??
    GLOBAL_THEME.categoryArtworkPalettes.all;

  const isDark = themeMode === 'dark';
  const bgStart = isDark ? palette.darkBgStart : palette.bgStart;
  const bgEnd = isDark ? palette.darkBgEnd : palette.bgEnd;
  const ink = isDark ? palette.darkStroke : palette.stroke;
  const cardSurface = isDark ? 'rgba(15, 23, 42, 0.72)' : 'rgba(255, 255, 255, 0.88)';
  const subtleGrid = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.06)';
  const bgGradId = `cat-bg-${categoryId}-${uid}`;

  /** カテゴリー別の固有ベクターモチーフを描画する */
  const renderScene = (): React.ReactNode => {
    switch (categoryId) {
      case 'all':
        return (
          <>
            {/* 標本グリッド2×2タイル構成 */}
            <rect x="18" y="10" width="38" height="22" rx="5" fill={cardSurface} stroke={palette.primary} strokeWidth="1.4" />
            <circle cx="31" cy="21" r="5" fill={palette.primary} opacity="0.2" stroke={palette.primary} strokeWidth="1.5" />
            <path d="M41 17L47 21L41 25Z" fill={palette.secondary} />
            <rect x="64" y="10" width="38" height="22" rx="5" fill={cardSurface} stroke={palette.secondary} strokeWidth="1.4" />
            <path d="M73 25C77 15 87 25 91 15" stroke={palette.secondary} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="73" cy="25" r="2" fill={palette.accent} />
            <circle cx="91" cy="15" r="2" fill={palette.primary} />
            <rect x="18" y="37" width="38" height="22" rx="5" fill={cardSurface} stroke={palette.accent} strokeWidth="1.4" />
            <polygon points="37,41 39.2,45.8 44.5,46.4 40.5,49.8 41.6,55 37,52.3 32.4,55 33.5,49.8 29.5,46.4 34.8,45.8" fill={palette.accent} opacity="0.9" />
            <rect x="64" y="37" width="38" height="22" rx="5" fill={cardSurface} stroke={ink} strokeOpacity="0.4" strokeWidth="1.4" />
            <rect x="72" y="43" width="10" height="10" rx="2" fill={palette.primary} opacity="0.85" />
            <rect x="85" y="44" width="10" height="3.2" rx="1.6" fill={palette.secondary} />
            <rect x="85" y="49.5" width="7" height="3.2" rx="1.6" fill={ink} opacity="0.4" />
          </>
        );

      case 'interface':
        return (
          <>
            {/* アプリウィンドウ枠＋トグル・スライダー・カーソル */}
            <rect x="16" y="10" width="88" height="48" rx="7" fill={cardSurface} stroke={palette.primary} strokeWidth="1.5" />
            <line x1="16" y1="21" x2="104" y2="21" stroke={palette.primary} strokeOpacity="0.28" strokeWidth="1.2" />
            <circle cx="24" cy="15.5" r="2" fill={palette.accent} />
            <circle cx="31" cy="15.5" r="2" fill={palette.secondary} />
            <circle cx="38" cy="15.5" r="2" fill={palette.primary} opacity="0.45" />
            {/* トグルスイッチ */}
            <rect x="25" y="28" width="26" height="12" rx="6" fill={palette.primary} />
            <circle cx="45" cy="34" r="4" fill="#FFFFFF" />
            {/* スライダーバー */}
            <line x1="25" y1="48" x2="68" y2="48" stroke={ink} strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
            <line x1="25" y1="48" x2="49" y2="48" stroke={palette.accent} strokeWidth="3" strokeLinecap="round" />
            <circle cx="49" cy="48" r="4" fill={cardSurface} stroke={palette.primary} strokeWidth="1.8" />
            {/* ポインターカーソル */}
            <path d="M77 29L93 37L85.5 39.5L83 47L77 29Z" fill={palette.secondary} stroke={ink} strokeWidth="1.3" strokeLinejoin="round" />
          </>
        );

      case 'technology':
        return (
          <>
            {/* 回路トレース線 */}
            <path d="M16 24H36M16 44H36M84 24H104M84 44H104M48 8V18M72 8V18M48 50V60M72 50V60" stroke={palette.secondary} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
            <circle cx="16" cy="24" r="2.2" fill={palette.accent} />
            <circle cx="104" cy="44" r="2.2" fill={palette.accent} />
            <circle cx="16" cy="44" r="2" fill={palette.primary} />
            <circle cx="104" cy="24" r="2" fill={palette.primary} />
            {/* マイクロチップ本体 */}
            <rect x="38" y="16" width="44" height="36" rx="7" fill={cardSurface} stroke={palette.primary} strokeWidth="1.8" />
            <rect x="46" y="23" width="28" height="22" rx="4" fill={palette.primary} opacity="0.16" stroke={palette.secondary} strokeWidth="1.4" />
            {/* コアパターン */}
            <path d="M53 34H58L60.5 29L63.5 39L66 34H68" stroke={palette.primary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="60" cy="12" r="2" fill={palette.secondary} />
            <circle cx="60" cy="56" r="2" fill={palette.secondary} />
          </>
        );

      case 'ecommerce':
        return (
          <>
            {/* ショッピングバッグ本体 */}
            <path d="M36 23H74L71 57H39L36 23Z" fill={cardSurface} stroke={palette.primary} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M46 23V18C46 13.5 50 10.5 55 10.5C60 10.5 64 13.5 64 18V23" stroke={palette.primary} strokeWidth="2" strokeLinecap="round" />
            <path d="M44 34H66M47 41H63" stroke={palette.secondary} strokeWidth="1.7" strokeLinecap="round" opacity="0.7" />
            {/* プライスタグ */}
            <path d="M77 21L94 21L100 32L86 46L71 31L77 21Z" fill={palette.secondary} opacity="0.22" stroke={palette.primary} strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="83" cy="27" r="2" fill={palette.primary} />
            {/* コインアクセント */}
            <circle cx="28" cy="46" r="9.5" fill={palette.accent} opacity="0.22" stroke={palette.accent} strokeWidth="1.6" />
            <text x="28" y="49.5" textAnchor="middle" fill={ink} fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">¥</text>
          </>
        );

      case 'media':
        return (
          <>
            {/* 波形イコライザーバー */}
            <rect x="16" y="31" width="5" height="18" rx="2.5" fill={palette.secondary} opacity="0.55" />
            <rect x="24" y="21" width="5" height="32" rx="2.5" fill={palette.primary} opacity="0.75" />
            <rect x="32" y="26" width="5" height="24" rx="2.5" fill={palette.accent} opacity="0.75" />
            <rect x="83" y="25" width="5" height="25" rx="2.5" fill={palette.accent} opacity="0.75" />
            <rect x="91" y="19" width="5" height="34" rx="2.5" fill={palette.primary} opacity="0.75" />
            <rect x="99" y="30" width="5" height="19" rx="2.5" fill={palette.secondary} opacity="0.55" />
            {/* 中央再生ディスク＆プレイボタン */}
            <circle cx="60" cy="34" r="19" fill={cardSurface} stroke={palette.primary} strokeWidth="1.8" />
            <circle cx="60" cy="34" r="13" fill={palette.primary} opacity="0.14" />
            <polygon points="56,26 70,34 56,42" fill={palette.primary} stroke={palette.primary} strokeWidth="1.2" strokeLinejoin="round" />
          </>
        );

      case 'communication':
        return (
          <>
            {/* 背面チャット吹き出し */}
            <rect x="52" y="11" width="48" height="26" rx="8" fill={palette.secondary} opacity="0.22" stroke={palette.secondary} strokeWidth="1.5" />
            <line x1="62" y1="21" x2="90" y2="21" stroke={palette.primary} strokeWidth="1.8" strokeLinecap="round" />
            <line x1="62" y1="27" x2="80" y2="27" stroke={palette.primary} strokeOpacity="0.6" strokeWidth="1.8" strokeLinecap="round" />
            {/* 前面チャット吹き出し */}
            <path d="M20 26H66C69.3 26 72 28.7 72 32V46C72 49.3 69.3 52 66 52H34L24 59V52H20C16.7 52 14 49.3 14 46V32C14 28.7 16.7 26 20 26Z" fill={cardSurface} stroke={palette.primary} strokeWidth="1.7" strokeLinejoin="round" />
            <circle cx="34" cy="39" r="2.6" fill={palette.primary} />
            <circle cx="43" cy="39" r="2.6" fill={palette.secondary} />
            <circle cx="52" cy="39" r="2.6" fill={palette.accent} />
            {/* 送信紙飛行機と軌道 */}
            <path d="M77 50C83 49 88 46 92 42" stroke={palette.accent} strokeWidth="1.4" strokeDasharray="3 2.5" strokeLinecap="round" />
            <path d="M89 41L104 35L97 50L94 44L89 41Z" fill={palette.primary} />
          </>
        );

      case 'social':
        return (
          <>
            {/* ネットワーク接続ライン */}
            <line x1="34" y1="24" x2="60" y2="35" stroke={palette.secondary} strokeWidth="1.5" strokeDasharray="3 2.5" />
            <line x1="87" y1="23" x2="60" y2="35" stroke={palette.accent} strokeWidth="1.5" strokeDasharray="3 2.5" />
            <line x1="38" y1="51" x2="60" y2="35" stroke={palette.primary} strokeWidth="1.5" strokeDasharray="3 2.5" />
            {/* 周辺ユーザーノード */}
            <circle cx="31" cy="22" r="8" fill={cardSurface} stroke={palette.secondary} strokeWidth="1.5" />
            <circle cx="31" cy="20" r="2.5" fill={palette.secondary} />
            <path d="M26 27C27.4 24.8 34.6 24.8 36 27" stroke={palette.secondary} strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="90" cy="22" r="8" fill={cardSurface} stroke={palette.accent} strokeWidth="1.5" />
            <path d="M87 22H93M90 19V25" stroke={palette.accent} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="35" cy="52" r="6.5" fill={cardSurface} stroke={palette.primary} strokeWidth="1.4" />
            <circle cx="35" cy="52" r="2.3" fill={palette.primary} />
            {/* 中央ハートカード */}
            <circle cx="62" cy="36" r="16" fill={cardSurface} stroke={palette.primary} strokeWidth="1.8" />
            <path d="M62 45C62 45 51.5 38.6 51.5 32.5C51.5 29.2 54 27 57 27C59.2 27 61 28.2 62 30C63 28.2 64.8 27 67 27C70 27 72.5 29.2 72.5 32.5C72.5 38.6 62 45 62 45Z" fill={palette.primary} />
          </>
        );

      case 'security':
        return (
          <>
            {/* 背景暗号グリッドリング */}
            <circle cx="60" cy="34" r="25" stroke={palette.secondary} strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="4 3" />
            {/* 保護シールド */}
            <path d="M60 10L82 18V33C82 45.5 72.5 54.8 60 59C47.5 54.8 38 45.5 38 33V18L60 10Z" fill={cardSurface} stroke={palette.primary} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M60 15L77 21.2V33C77 42.5 69.8 49.8 60 53.3C50.2 49.8 43 42.5 43 33V21.2L60 15Z" fill={palette.primary} opacity="0.14" />
            {/* チェックマーク */}
            <path d="M51 34.5L57.5 41L70 27.5" stroke={palette.primary} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            {/* 右下ミニ南京錠 */}
            <rect x="85" y="39" width="16" height="13" rx="3" fill={cardSurface} stroke={palette.accent} strokeWidth="1.5" />
            <path d="M89 39V35.5C89 33.2 90.8 31.5 93 31.5C95.2 31.5 97 33.2 97 35.5V39" stroke={palette.accent} strokeWidth="1.5" strokeLinecap="round" />
          </>
        );

      case 'creative':
        return (
          <>
            {/* 色見本スウォッチ扇 */}
            <rect x="18" y="16" width="16" height="38" rx="4" fill={palette.accent} opacity="0.26" stroke={palette.accent} strokeWidth="1.4" transform="rotate(-14 26 48)" />
            <rect x="24" y="14" width="16" height="38" rx="4" fill={cardSurface} stroke={palette.primary} strokeWidth="1.5" />
            <circle cx="32" cy="45" r="2.2" fill={palette.primary} />
            {/* ベジェ曲線と接線ハンドル */}
            <path d="M51 48C56 18 82 48 97 19" stroke={palette.primary} strokeWidth="2.2" strokeLinecap="round" />
            <line x1="51" y1="22" x2="88" y2="44" stroke={palette.secondary} strokeWidth="1.2" strokeDasharray="3 2" />
            <circle cx="51" cy="22" r="2.5" fill={palette.accent} />
            <circle cx="88" cy="44" r="2.5" fill={palette.accent} />
            <rect x="48" y="45" width="6" height="6" rx="1.2" fill={cardSurface} stroke={palette.primary} strokeWidth="1.5" />
            <rect x="94" y="16" width="6" height="6" rx="1.2" fill={cardSurface} stroke={palette.primary} strokeWidth="1.5" />
            {/* ペン先モチーフ */}
            <path d="M72 28L82 22L79 34L72 28Z" fill={palette.secondary} stroke={ink} strokeWidth="1.2" strokeLinejoin="round" />
          </>
        );

      case 'business':
        return (
          <>
            {/* グラフベースカード */}
            <rect x="16" y="11" width="88" height="47" rx="7" fill={cardSurface} stroke={palette.secondary} strokeOpacity="0.45" strokeWidth="1.4" />
            {/* 棒グラフ */}
            <rect x="26" y="38" width="9" height="14" rx="2" fill={palette.secondary} opacity="0.32" />
            <rect x="40" y="31" width="9" height="21" rx="2" fill={palette.secondary} opacity="0.55" />
            <rect x="54" y="25" width="9" height="27" rx="2" fill={palette.primary} opacity="0.78" />
            <rect x="68" y="19" width="9" height="33" rx="2" fill={palette.primary} />
            {/* 成長トレンドライン */}
            <path d="M27 34L44 26L58 21L75 15L94 17" stroke={palette.accent} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="75" cy="15" r="2.8" fill={cardSurface} stroke={palette.accent} strokeWidth="1.8" />
            <circle cx="91" cy="40" r="8" fill={palette.accent} opacity="0.18" stroke={palette.accent} strokeWidth="1.5" />
            <path d="M91 32V40H99" stroke={palette.accent} strokeWidth="1.5" strokeLinecap="round" />
          </>
        );

      case 'medical':
        return (
          <>
            {/* 医療クロスエンブレム */}
            <circle cx="42" cy="34" r="18" fill={cardSurface} stroke={palette.primary} strokeWidth="1.7" />
            <path d="M38.5 23H45.5V30.5H53V37.5H45.5V45H38.5V37.5H31V30.5H38.5V23Z" fill={palette.primary} opacity="0.9" />
            {/* ECG 心電図波形 */}
            <rect x="65" y="17" width="40" height="34" rx="6" fill={cardSurface} stroke={palette.accent} strokeOpacity="0.6" strokeWidth="1.4" />
            <path d="M69 35H76L79.5 24L84 44L88.5 31L91.5 35H101" stroke={palette.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="101" cy="35" r="2.2" fill={palette.accent} />
          </>
        );

      case 'education':
        return (
          <>
            {/* 開いた教科書 */}
            <path d="M22 25C30 22 40 23 47 28V52C40 48 30 47 22 50V25Z" fill={cardSurface} stroke={palette.primary} strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M72 25C64 22 54 23 47 28V52C54 48 64 47 72 50V25Z" fill={cardSurface} stroke={palette.primary} strokeWidth="1.6" strokeLinejoin="round" />
            <line x1="28" y1="33" x2="41" y2="34" stroke={palette.secondary} strokeWidth="1.4" strokeLinecap="round" />
            <line x1="28" y1="39" x2="39" y2="40" stroke={palette.secondary} strokeWidth="1.4" strokeLinecap="round" />
            {/* 卒業帽モチーフ */}
            <polygon points="47,10 66,17 47,23 28,17" fill={palette.primary} opacity="0.88" />
            {/* 原子軌道 */}
            <ellipse cx="92" cy="36" rx="13" ry="5.5" stroke={palette.accent} strokeWidth="1.4" transform="rotate(35 92 36)" />
            <ellipse cx="92" cy="36" rx="13" ry="5.5" stroke={palette.accent} strokeWidth="1.4" transform="rotate(-35 92 36)" />
            <circle cx="92" cy="36" r="3" fill={palette.accent} />
          </>
        );

      case 'nature':
        return (
          <>
            {/* 太陽と光線 */}
            <circle cx="88" cy="20" r="8.5" fill={palette.accent} opacity="0.85" />
            <path d="M88 7V10M101 20H98M78 20H75M97 11L95 13M79 11L81 13" stroke={palette.accent} strokeWidth="1.6" strokeLinecap="round" />
            {/* 雲シルエット */}
            <path d="M22 25H44C47 25 49 23 49 20.5C49 18 47 16 44.5 16C43.7 13 41 11 37.8 11C34.2 11 31.3 13.7 31 17.2C27.4 17.4 25 19.8 25 22.5" fill={cardSurface} stroke={palette.secondary} strokeWidth="1.4" strokeLinecap="round" />
            {/* 山並みレイヤー */}
            <path d="M12 58L40 28L62 58H12Z" fill={palette.primary} opacity="0.28" stroke={palette.primary} strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M44 58L74 25L108 58H44Z" fill={cardSurface} stroke={palette.primary} strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M66 34L74 25L82 34L77 32L74 35L71 32L66 34Z" fill={palette.primary} opacity="0.2" />
            {/* 水面の波ライン */}
            <path d="M18 62C28 59 38 64 48 61C58 58 68 64 78 61C88 58 98 63 105 60" stroke={palette.secondary} strokeWidth="1.5" strokeLinecap="round" />
          </>
        );

      case 'creatures':
        return (
          <>
            {/* 優雅に飛翔する鳥のシルエット */}
            <path d="M22 39C31 24 46 22 57 31C65 20 82 17 97 24C86 29 79 37 74 44C62 42 52 46 42 54C43 44 34 40 22 39Z" fill={cardSurface} stroke={palette.primary} strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M42 36C51 31 61 32 70 36" stroke={palette.secondary} strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="84" cy="24.5" r="1.6" fill={ink} />
            {/* 肉球モチーフアクセント */}
            <circle cx="29" cy="21" r="4" fill={palette.accent} opacity="0.75" />
            <circle cx="23" cy="15" r="1.8" fill={palette.accent} />
            <circle cx="28" cy="13" r="1.8" fill={palette.accent} />
            <circle cx="34" cy="14" r="1.8" fill={palette.accent} />
            {/* 波紋 */}
            <path d="M58 56C68 53 80 58 96 54" stroke={palette.secondary} strokeWidth="1.6" strokeLinecap="round" />
          </>
        );

      case 'lifestyle':
        return (
          <>
            {/* 湯気 */}
            <path d="M42 18C40 14 44 12 42 8M52 17C50 13 54 11 52 7M62 18C60 14 64 12 62 8" stroke={palette.secondary} strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
            {/* コーヒーカップ＆ソーサー */}
            <path d="M30 24H72V38C72 47 64.5 53 51 53C37.5 53 30 47 30 38V24Z" fill={cardSurface} stroke={palette.primary} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M72 28H79C83 28 85.5 31 85.5 34.5C85.5 38 83 41 79 41H72" stroke={palette.primary} strokeWidth="1.8" strokeLinecap="round" />
            <ellipse cx="51" cy="56" rx="28" ry="3.5" fill={palette.primary} opacity="0.22" />
            {/* ハートラテアート */}
            <path d="M51 43C51 43 44.5 39 44.5 35.3C44.5 33.4 46 32 47.8 32C49.2 32 50.3 32.8 51 34C51.7 32.8 52.8 32 54.2 32C56 32 57.5 33.4 57.5 35.3C57.5 39 51 43 51 43Z" fill={palette.accent} opacity="0.85" />
            {/* ミニランプシェード */}
            <line x1="97" y1="6" x2="97" y2="16" stroke={palette.primary} strokeWidth="1.5" />
            <path d="M89 24L93 16H101L105 24H89Z" fill={palette.secondary} opacity="0.35" stroke={palette.primary} strokeWidth="1.4" strokeLinejoin="round" />
          </>
        );

      case 'mobility':
        return (
          <>
            {/* マップルート曲線 */}
            <path d="M16 54C30 54 34 32 50 32C66 32 68 50 86 48C94 47 100 42 104 35" stroke={palette.secondary} strokeWidth="2.4" strokeDasharray="4.5 3" strokeLinecap="round" />
            {/* 出発点 */}
            <circle cx="18" cy="54" r="4" fill={cardSurface} stroke={palette.primary} strokeWidth="2" />
            {/* ロケーションピン */}
            <path d="M50 11C43.4 11 38 16.4 38 23C38 31.5 50 42 50 42C50 42 62 31.5 62 23C62 16.4 56.6 11 50 11Z" fill={cardSurface} stroke={palette.accent} strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="50" cy="23" r="4.5" fill={palette.accent} />
            {/* 飛行機シルエット */}
            <path d="M82 18L102 14L93 30L89 23L82 18Z" fill={palette.primary} />
            <circle cx="96" cy="48" r="4.5" fill={palette.primary} opacity="0.2" stroke={palette.primary} strokeWidth="1.5" />
          </>
        );

      case 'gaming':
        return (
          <>
            {/* ゲームコントローラー */}
            <path d="M27 25H77C84 25 89 31 90 39L92 50C92.5 54 89 57 85 56L75 49H29L19 56C15 57 11.5 54 12 50L14 39C15 31 20 25 27 25Z" fill={cardSurface} stroke={palette.primary} strokeWidth="1.8" strokeLinejoin="round" />
            {/* 十字キー */}
            <path d="M31 32V42M26 37H36" stroke={palette.primary} strokeWidth="2.6" strokeLinecap="round" />
            {/* アクションボタン */}
            <circle cx="71" cy="33" r="2.6" fill={palette.accent} />
            <circle cx="77" cy="38" r="2.6" fill={palette.secondary} />
            <circle cx="65" cy="38" r="2.6" fill={palette.primary} />
            <circle cx="71" cy="43" r="2.6" fill={palette.accent} opacity="0.7" />
            {/* RPG クリスタルジェム */}
            <polygon points="101,10 109,20 101,31 93,20" fill={palette.accent} opacity="0.28" stroke={palette.accent} strokeWidth="1.5" strokeLinejoin="round" />
            <line x1="101" y1="10" x2="101" y2="31" stroke={palette.accent} strokeWidth="1.1" />
          </>
        );

      default:
        return null;
    }
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={GLOBAL_THEME.categoryCarousel.artworkSvg}
    >
      <defs>
        <linearGradient id={bgGradId} x1="0" y1="0" x2="120" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={bgStart} />
          <stop offset="100%" stopColor={bgEnd} />
        </linearGradient>
      </defs>

      {/* カテゴリー固有グラデーション背景＋繊細な製図方眼ガイド */}
      <rect width="120" height="68" fill={`url(#${bgGradId})`} />
      <path
        d="M0 17H120M0 34H120M0 51H120M30 0V68M60 0V68M90 0V68"
        stroke={subtleGrid}
        strokeWidth="0.75"
      />

      {renderScene()}

      {/* 図鑑プレート風の四隅コーナー装飾罫線 */}
      <path
        d="M4.5 10V4.5H10M115.5 10V4.5H110M4.5 58V63.5H10M115.5 58V63.5H110"
        stroke={ink}
        strokeOpacity="0.24"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
};
