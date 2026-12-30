/**
 * 単一のグローバルテーマ定義ファイル。
 * すべての色、フォント、余白、角丸、シャドウ、境界線、トランジション、
 * およびコンポーネント用トークンをここで一元管理する。
 * コンポーネント内にスタイルをハードコードせず、本オブジェクトを参照すること。
 */

export type PreviewBackdropId = 'checker' | 'light' | 'dark' | 'blueprint';

export type ColorPaletteSystemId = 'preset' | 'tailwind' | 'material';
export type PaletteShade = '300' | '400' | '500' | '600' | '700';

export interface ColorSwatch {
  readonly id: string;
  readonly label: string;
  readonly hex: string;
  /** プレビュー用ドット表示クラス */
  readonly swatchClass: string;
  /** 明るい色相かどうか（選択チェックマークの色切替に使用） */
  readonly isLight?: boolean;
}

export interface PaletteSwatch extends ColorSwatch {
  /** 所属するパレット体系 */
  readonly system: ColorPaletteSystemId;
  /** CSSトークン名またはMaterialトーン表記（例: blue-500 / Indigo 500） */
  readonly token: string;
  /** 色相ファミリー名 */
  readonly family: string;
  /** 階調レベル（300〜700） */
  readonly shade: PaletteShade;
}

export const GLOBAL_THEME = {
  /** ベース背景・サーフェス配色（60-30-10ルール準拠） */
  surfaces: {
    canvas: 'bg-[#F7F8FA] dark:bg-[#0B0F17]',
    panel: 'bg-[#FFFFFF] dark:bg-[#131926]',
    panelSubtle: 'bg-[#F1F4F8] dark:bg-[#1A2233]',
    panelHover: 'hover:bg-[#F3F6FA] dark:hover:bg-[#1B2436]',
    header: 'bg-[#FFFFFF]/95 dark:bg-[#0F1522]/95 backdrop-blur-sm',
    codeBlock: 'bg-[#0F172A] dark:bg-[#080C14]',
    overlay: 'bg-[#0F172A]/50 dark:bg-[#000000]/70 backdrop-blur-xs',
    accentBg: 'bg-[#2563EB] dark:bg-[#3B82F6]',
    accentBgHover: 'hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB]',
    accentTint: 'bg-[#EFF6FF] dark:bg-[#1E3A8A]/30',
    successSurface: 'bg-[#F0FDF4] dark:bg-[#052E16]',
    errorSurface: 'bg-[#FEF2F2] dark:bg-[#450A0A]',
  },

  /** テキスト配色（WCAG AA以上のコントラスト確保） */
  text: {
    primary: 'text-[#0F172A] dark:text-[#F1F5F9]',
    secondary: 'text-[#475569] dark:text-[#94A3B8]',
    muted: 'text-[#64748B] dark:text-[#64748B]',
    inverse: 'text-[#FFFFFF] dark:text-[#FFFFFF]',
    accent: 'text-[#2563EB] dark:text-[#60A5FA]',
    code: 'text-[#E2E8F0] dark:text-[#E2E8F0]',
    success: 'text-[#15803D] dark:text-[#4ADE80]',
    error: 'text-[#B91C1C] dark:text-[#F87171]',
    favoriteActive: 'text-[#D97706] dark:text-[#FBBF24]',
  },

  /** 境界線スタイル（単一階層のヘアライン境界） */
  borders: {
    hairline: 'border-[#E2E6EC] dark:border-[#242E42]',
    hairlineStrong: 'border-[#CBD5E1] dark:border-[#334155]',
    accent: 'border-[#2563EB] dark:border-[#3B82F6]',
    success: 'border-[#BBF7D0] dark:border-[#166534]',
    error: 'border-[#FECACA] dark:border-[#991B1B]',
    divider: 'divide-[#E2E6EC] dark:divide-[#242E42]',
  },

  /** タイポグラフィ定義（Display / Sans / Mono の 2+1 ルール） */
  typography: {
    brand: 'font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0',
    heroTitle: 'font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance',
    sectionTitle: 'font-display text-base font-semibold tracking-tight',
    cardTitle: 'font-sans text-sm font-semibold leading-snug truncate',
    body: 'font-sans text-sm leading-relaxed',
    bodySmall: 'font-sans text-xs leading-relaxed',
    meta: 'font-sans text-xs tracking-normal',
    navLink: 'font-sans text-sm font-medium whitespace-nowrap shrink-0',
    button: 'font-sans text-xs font-semibold whitespace-nowrap shrink-0',
    code: 'font-mono text-xs leading-relaxed',
    tabular: 'font-mono tabular-nums',
  },

  /** 余白・パディングスケール（外側余白 >= 内側余白） */
  spacing: {
    pageContainer: 'max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8',
    headerPadding: 'px-4 sm:px-6 lg:px-8 py-3.5',
    headerGap: 'gap-8',
    sectionPadding: 'py-6',
    toolbarCompactPadding: 'py-3.5',
    panelPadding: 'p-5',
    panelCompact: 'p-4',
    cardPadding: 'p-3 sm:p-4',
    buttonPrimary: 'px-4 py-2.5',
    buttonSecondary: 'px-3.5 py-2',
    buttonIcon: 'p-2.5',
    buttonCompactIcon: 'p-2',
    inputPadding: 'pl-9 pr-9 py-2',
    gridGap: 'gap-4',
    stackTight: 'gap-2',
    stackNormal: 'gap-3',
    stackLoose: 'gap-6',
  },

  /** 角丸スケール（外側と内側で整合する階層） */
  radii: {
    none: 'rounded-none',
    sm: 'rounded-md',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    sheet: 'rounded-t-2xl lg:rounded-xl',
    full: 'rounded-full',
  },

  /** シャドウ定義（単一エレベーションのみ） */
  shadows: {
    none: 'shadow-none',
    subtle: 'shadow-[0_1px_2px_rgba(15,23,42,0.05)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.3)]',
    elevated: 'shadow-[0_12px_32px_-8px_rgba(15,23,42,0.16)] dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.55)]',
  },

  /** トランジションおよびフォーカスリング（<=200ms, アクセシビリティ準拠） */
  motion: {
    fast: 'transition-colors duration-150 ease-out',
    transform: 'transition-transform duration-150 ease-out',
    interactive: 'transition-all duration-150 ease-out',
    focusRing:
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#0B0F17]',
  },

  /** 最小タッチターゲット（モバイル44px / デスクトップ40px基準） */
  sizing: {
    touchTarget: 'min-h-[40px] min-w-[40px]',
    mobileTouchTarget: 'min-h-[44px] min-w-[44px]',
    sidebarWidth: 'w-full lg:w-[196px] shrink-0',
    inspectorWidth: 'w-full lg:w-[392px] shrink-0',
    previewStageHeight: 'h-56',
    cardPreviewHeight: 'h-24',
  },

  /** プレビュー背景バリエーション */
  previewBackdrops: {
    checker: {
      id: 'checker' as PreviewBackdropId,
      label: '透過グリッド',
      containerClass: 'svg-checkerboard bg-[#F8FAFC] dark:bg-[#0F172A]',
      defaultIconColor: '#0F172A',
      darkDefaultIconColor: '#F1F5F9',
    },
    light: {
      id: 'light' as PreviewBackdropId,
      label: '白地',
      containerClass: 'bg-[#FFFFFF]',
      defaultIconColor: '#0F172A',
      darkDefaultIconColor: '#0F172A',
    },
    dark: {
      id: 'dark' as PreviewBackdropId,
      label: '濃色',
      containerClass: 'bg-[#0F172A]',
      defaultIconColor: '#F8FAFC',
      darkDefaultIconColor: '#F8FAFC',
    },
    blueprint: {
      id: 'blueprint' as PreviewBackdropId,
      label: '製図方眼',
      containerClass: 'svg-drafting-grid bg-[#F0F6FF] dark:bg-[#0C192E]',
      defaultIconColor: '#1D4ED8',
      darkDefaultIconColor: '#60A5FA',
    },
  },

  /** テーマモードごとのSVG基準ストローク色（ブラウザの再描画キャッシュ不整合を防止） */
  svgThemeColors: {
    light: '#0F172A',
    dark: '#F1F5F9',
  },

  /** SVGカラーカスタマイズ用プリセットスウォッチ */
  svgColorSwatches: [
    {
      id: 'ink',
      label: 'スレート墨',
      hex: '#0F172A',
      swatchClass: 'bg-[#0F172A]',
    },
    {
      id: 'cobalt',
      label: 'コバルト青',
      hex: '#2563EB',
      swatchClass: 'bg-[#2563EB]',
    },
    {
      id: 'emerald',
      label: '深緑',
      hex: '#059669',
      swatchClass: 'bg-[#059669]',
    },
    {
      id: 'amber',
      label: '琥珀',
      hex: '#D97706',
      swatchClass: 'bg-[#D97706]',
    },
    {
      id: 'crimson',
      label: '紅朱',
      hex: '#DC2626',
      swatchClass: 'bg-[#DC2626]',
    },
    {
      id: 'violet',
      label: '菫色',
      hex: '#7C3AED',
      swatchClass: 'bg-[#7C3AED]',
    },
    {
      id: 'paper',
      label: '白抜き',
      hex: '#F8FAFC',
      swatchClass: 'bg-[#F8FAFC]',
      isLight: true,
    },
  ] as readonly ColorSwatch[],

  /** パレット階調選択肢（Tailwind CSS / Material Design 共通の5階調） */
  svgPaletteShades: ['300', '400', '500', '600', '700'] as readonly PaletteShade[],

  /** Tailwind CSS / Material Design ワンクリック適用用カラー見本パレット */
  svgColorPalettes: {
    tailwind: [
      // Slate
      { id: 'tw-slate-300', system: 'tailwind', token: 'slate-300', family: 'Slate', shade: '300', label: 'スレート 300', hex: '#CBD5E1', swatchClass: 'bg-[#CBD5E1]', isLight: true },
      { id: 'tw-slate-400', system: 'tailwind', token: 'slate-400', family: 'Slate', shade: '400', label: 'スレート 400', hex: '#94A3B8', swatchClass: 'bg-[#94A3B8]', isLight: true },
      { id: 'tw-slate-500', system: 'tailwind', token: 'slate-500', family: 'Slate', shade: '500', label: 'スレート 500', hex: '#64748B', swatchClass: 'bg-[#64748B]' },
      { id: 'tw-slate-600', system: 'tailwind', token: 'slate-600', family: 'Slate', shade: '600', label: 'スレート 600', hex: '#475569', swatchClass: 'bg-[#475569]' },
      { id: 'tw-slate-700', system: 'tailwind', token: 'slate-700', family: 'Slate', shade: '700', label: 'スレート 700', hex: '#334155', swatchClass: 'bg-[#334155]' },
      // Zinc
      { id: 'tw-zinc-300', system: 'tailwind', token: 'zinc-300', family: 'Zinc', shade: '300', label: 'ジンク 300', hex: '#D4D4D8', swatchClass: 'bg-[#D4D4D8]', isLight: true },
      { id: 'tw-zinc-400', system: 'tailwind', token: 'zinc-400', family: 'Zinc', shade: '400', label: 'ジンク 400', hex: '#A1A1AA', swatchClass: 'bg-[#A1A1AA]', isLight: true },
      { id: 'tw-zinc-500', system: 'tailwind', token: 'zinc-500', family: 'Zinc', shade: '500', label: 'ジンク 500', hex: '#71717A', swatchClass: 'bg-[#71717A]' },
      { id: 'tw-zinc-600', system: 'tailwind', token: 'zinc-600', family: 'Zinc', shade: '600', label: 'ジンク 600', hex: '#52525B', swatchClass: 'bg-[#52525B]' },
      { id: 'tw-zinc-700', system: 'tailwind', token: 'zinc-700', family: 'Zinc', shade: '700', label: 'ジンク 700', hex: '#3F3F46', swatchClass: 'bg-[#3F3F46]' },
      // Red
      { id: 'tw-red-300', system: 'tailwind', token: 'red-300', family: 'Red', shade: '300', label: 'レッド 300', hex: '#FCA5A5', swatchClass: 'bg-[#FCA5A5]', isLight: true },
      { id: 'tw-red-400', system: 'tailwind', token: 'red-400', family: 'Red', shade: '400', label: 'レッド 400', hex: '#F87171', swatchClass: 'bg-[#F87171]' },
      { id: 'tw-red-500', system: 'tailwind', token: 'red-500', family: 'Red', shade: '500', label: 'レッド 500', hex: '#EF4444', swatchClass: 'bg-[#EF4444]' },
      { id: 'tw-red-600', system: 'tailwind', token: 'red-600', family: 'Red', shade: '600', label: 'レッド 600', hex: '#DC2626', swatchClass: 'bg-[#DC2626]' },
      { id: 'tw-red-700', system: 'tailwind', token: 'red-700', family: 'Red', shade: '700', label: 'レッド 700', hex: '#B91C1C', swatchClass: 'bg-[#B91C1C]' },
      // Orange
      { id: 'tw-orange-300', system: 'tailwind', token: 'orange-300', family: 'Orange', shade: '300', label: 'オレンジ 300', hex: '#FDBA74', swatchClass: 'bg-[#FDBA74]', isLight: true },
      { id: 'tw-orange-400', system: 'tailwind', token: 'orange-400', family: 'Orange', shade: '400', label: 'オレンジ 400', hex: '#FB923C', swatchClass: 'bg-[#FB923C]', isLight: true },
      { id: 'tw-orange-500', system: 'tailwind', token: 'orange-500', family: 'Orange', shade: '500', label: 'オレンジ 500', hex: '#F97316', swatchClass: 'bg-[#F97316]' },
      { id: 'tw-orange-600', system: 'tailwind', token: 'orange-600', family: 'Orange', shade: '600', label: 'オレンジ 600', hex: '#EA580C', swatchClass: 'bg-[#EA580C]' },
      { id: 'tw-orange-700', system: 'tailwind', token: 'orange-700', family: 'Orange', shade: '700', label: 'オレンジ 700', hex: '#C2410C', swatchClass: 'bg-[#C2410C]' },
      // Amber
      { id: 'tw-amber-300', system: 'tailwind', token: 'amber-300', family: 'Amber', shade: '300', label: 'アンバー 300', hex: '#FCD34D', swatchClass: 'bg-[#FCD34D]', isLight: true },
      { id: 'tw-amber-400', system: 'tailwind', token: 'amber-400', family: 'Amber', shade: '400', label: 'アンバー 400', hex: '#FBBF24', swatchClass: 'bg-[#FBBF24]', isLight: true },
      { id: 'tw-amber-500', system: 'tailwind', token: 'amber-500', family: 'Amber', shade: '500', label: 'アンバー 500', hex: '#F59E0B', swatchClass: 'bg-[#F59E0B]', isLight: true },
      { id: 'tw-amber-600', system: 'tailwind', token: 'amber-600', family: 'Amber', shade: '600', label: 'アンバー 600', hex: '#D97706', swatchClass: 'bg-[#D97706]' },
      { id: 'tw-amber-700', system: 'tailwind', token: 'amber-700', family: 'Amber', shade: '700', label: 'アンバー 700', hex: '#B45309', swatchClass: 'bg-[#B45309]' },
      // Yellow
      { id: 'tw-yellow-300', system: 'tailwind', token: 'yellow-300', family: 'Yellow', shade: '300', label: 'イエロー 300', hex: '#FDE047', swatchClass: 'bg-[#FDE047]', isLight: true },
      { id: 'tw-yellow-400', system: 'tailwind', token: 'yellow-400', family: 'Yellow', shade: '400', label: 'イエロー 400', hex: '#FACC15', swatchClass: 'bg-[#FACC15]', isLight: true },
      { id: 'tw-yellow-500', system: 'tailwind', token: 'yellow-500', family: 'Yellow', shade: '500', label: 'イエロー 500', hex: '#EAB308', swatchClass: 'bg-[#EAB308]', isLight: true },
      { id: 'tw-yellow-600', system: 'tailwind', token: 'yellow-600', family: 'Yellow', shade: '600', label: 'イエロー 600', hex: '#CA8A04', swatchClass: 'bg-[#CA8A04]' },
      { id: 'tw-yellow-700', system: 'tailwind', token: 'yellow-700', family: 'Yellow', shade: '700', label: 'イエロー 700', hex: '#A16207', swatchClass: 'bg-[#A16207]' },
      // Lime
      { id: 'tw-lime-300', system: 'tailwind', token: 'lime-300', family: 'Lime', shade: '300', label: 'ライム 300', hex: '#BEF264', swatchClass: 'bg-[#BEF264]', isLight: true },
      { id: 'tw-lime-400', system: 'tailwind', token: 'lime-400', family: 'Lime', shade: '400', label: 'ライム 400', hex: '#A3E635', swatchClass: 'bg-[#A3E635]', isLight: true },
      { id: 'tw-lime-500', system: 'tailwind', token: 'lime-500', family: 'Lime', shade: '500', label: 'ライム 500', hex: '#84CC16', swatchClass: 'bg-[#84CC16]', isLight: true },
      { id: 'tw-lime-600', system: 'tailwind', token: 'lime-600', family: 'Lime', shade: '600', label: 'ライム 600', hex: '#65A30D', swatchClass: 'bg-[#65A30D]' },
      { id: 'tw-lime-700', system: 'tailwind', token: 'lime-700', family: 'Lime', shade: '700', label: 'ライム 700', hex: '#4D7C0F', swatchClass: 'bg-[#4D7C0F]' },
      // Green
      { id: 'tw-green-300', system: 'tailwind', token: 'green-300', family: 'Green', shade: '300', label: 'グリーン 300', hex: '#86EFAC', swatchClass: 'bg-[#86EFAC]', isLight: true },
      { id: 'tw-green-400', system: 'tailwind', token: 'green-400', family: 'Green', shade: '400', label: 'グリーン 400', hex: '#4ADE80', swatchClass: 'bg-[#4ADE80]', isLight: true },
      { id: 'tw-green-500', system: 'tailwind', token: 'green-500', family: 'Green', shade: '500', label: 'グリーン 500', hex: '#22C55E', swatchClass: 'bg-[#22C55E]' },
      { id: 'tw-green-600', system: 'tailwind', token: 'green-600', family: 'Green', shade: '600', label: 'グリーン 600', hex: '#16A34A', swatchClass: 'bg-[#16A34A]' },
      { id: 'tw-green-700', system: 'tailwind', token: 'green-700', family: 'Green', shade: '700', label: 'グリーン 700', hex: '#15803D', swatchClass: 'bg-[#15803D]' },
      // Emerald
      { id: 'tw-emerald-300', system: 'tailwind', token: 'emerald-300', family: 'Emerald', shade: '300', label: 'エメラルド 300', hex: '#6EE7B7', swatchClass: 'bg-[#6EE7B7]', isLight: true },
      { id: 'tw-emerald-400', system: 'tailwind', token: 'emerald-400', family: 'Emerald', shade: '400', label: 'エメラルド 400', hex: '#34D399', swatchClass: 'bg-[#34D399]', isLight: true },
      { id: 'tw-emerald-500', system: 'tailwind', token: 'emerald-500', family: 'Emerald', shade: '500', label: 'エメラルド 500', hex: '#10B981', swatchClass: 'bg-[#10B981]' },
      { id: 'tw-emerald-600', system: 'tailwind', token: 'emerald-600', family: 'Emerald', shade: '600', label: 'エメラルド 600', hex: '#059669', swatchClass: 'bg-[#059669]' },
      { id: 'tw-emerald-700', system: 'tailwind', token: 'emerald-700', family: 'Emerald', shade: '700', label: 'エメラルド 700', hex: '#047857', swatchClass: 'bg-[#047857]' },
      // Teal
      { id: 'tw-teal-300', system: 'tailwind', token: 'teal-300', family: 'Teal', shade: '300', label: 'ティール 300', hex: '#5EEAD4', swatchClass: 'bg-[#5EEAD4]', isLight: true },
      { id: 'tw-teal-400', system: 'tailwind', token: 'teal-400', family: 'Teal', shade: '400', label: 'ティール 400', hex: '#2DD4BF', swatchClass: 'bg-[#2DD4BF]', isLight: true },
      { id: 'tw-teal-500', system: 'tailwind', token: 'teal-500', family: 'Teal', shade: '500', label: 'ティール 500', hex: '#14B8A6', swatchClass: 'bg-[#14B8A6]' },
      { id: 'tw-teal-600', system: 'tailwind', token: 'teal-600', family: 'Teal', shade: '600', label: 'ティール 600', hex: '#0D9488', swatchClass: 'bg-[#0D9488]' },
      { id: 'tw-teal-700', system: 'tailwind', token: 'teal-700', family: 'Teal', shade: '700', label: 'ティール 700', hex: '#0F766E', swatchClass: 'bg-[#0F766E]' },
      // Cyan
      { id: 'tw-cyan-300', system: 'tailwind', token: 'cyan-300', family: 'Cyan', shade: '300', label: 'シアン 300', hex: '#67E8F9', swatchClass: 'bg-[#67E8F9]', isLight: true },
      { id: 'tw-cyan-400', system: 'tailwind', token: 'cyan-400', family: 'Cyan', shade: '400', label: 'シアン 400', hex: '#22D3EE', swatchClass: 'bg-[#22D3EE]', isLight: true },
      { id: 'tw-cyan-500', system: 'tailwind', token: 'cyan-500', family: 'Cyan', shade: '500', label: 'シアン 500', hex: '#06B6D4', swatchClass: 'bg-[#06B6D4]' },
      { id: 'tw-cyan-600', system: 'tailwind', token: 'cyan-600', family: 'Cyan', shade: '600', label: 'シアン 600', hex: '#0891B2', swatchClass: 'bg-[#0891B2]' },
      { id: 'tw-cyan-700', system: 'tailwind', token: 'cyan-700', family: 'Cyan', shade: '700', label: 'シアン 700', hex: '#0E7490', swatchClass: 'bg-[#0E7490]' },
      // Sky
      { id: 'tw-sky-300', system: 'tailwind', token: 'sky-300', family: 'Sky', shade: '300', label: 'スカイ 300', hex: '#7DD3FC', swatchClass: 'bg-[#7DD3FC]', isLight: true },
      { id: 'tw-sky-400', system: 'tailwind', token: 'sky-400', family: 'Sky', shade: '400', label: 'スカイ 400', hex: '#38BDF8', swatchClass: 'bg-[#38BDF8]', isLight: true },
      { id: 'tw-sky-500', system: 'tailwind', token: 'sky-500', family: 'Sky', shade: '500', label: 'スカイ 500', hex: '#0EA5E9', swatchClass: 'bg-[#0EA5E9]' },
      { id: 'tw-sky-600', system: 'tailwind', token: 'sky-600', family: 'Sky', shade: '600', label: 'スカイ 600', hex: '#0284C7', swatchClass: 'bg-[#0284C7]' },
      { id: 'tw-sky-700', system: 'tailwind', token: 'sky-700', family: 'Sky', shade: '700', label: 'スカイ 700', hex: '#0369A1', swatchClass: 'bg-[#0369A1]' },
      // Blue
      { id: 'tw-blue-300', system: 'tailwind', token: 'blue-300', family: 'Blue', shade: '300', label: 'ブルー 300', hex: '#93C5FD', swatchClass: 'bg-[#93C5FD]', isLight: true },
      { id: 'tw-blue-400', system: 'tailwind', token: 'blue-400', family: 'Blue', shade: '400', label: 'ブルー 400', hex: '#60A5FA', swatchClass: 'bg-[#60A5FA]' },
      { id: 'tw-blue-500', system: 'tailwind', token: 'blue-500', family: 'Blue', shade: '500', label: 'ブルー 500', hex: '#3B82F6', swatchClass: 'bg-[#3B82F6]' },
      { id: 'tw-blue-600', system: 'tailwind', token: 'blue-600', family: 'Blue', shade: '600', label: 'ブルー 600', hex: '#2563EB', swatchClass: 'bg-[#2563EB]' },
      { id: 'tw-blue-700', system: 'tailwind', token: 'blue-700', family: 'Blue', shade: '700', label: 'ブルー 700', hex: '#1D4ED8', swatchClass: 'bg-[#1D4ED8]' },
      // Indigo
      { id: 'tw-indigo-300', system: 'tailwind', token: 'indigo-300', family: 'Indigo', shade: '300', label: 'インディゴ 300', hex: '#A5B4FC', swatchClass: 'bg-[#A5B4FC]', isLight: true },
      { id: 'tw-indigo-400', system: 'tailwind', token: 'indigo-400', family: 'Indigo', shade: '400', label: 'インディゴ 400', hex: '#818CF8', swatchClass: 'bg-[#818CF8]' },
      { id: 'tw-indigo-500', system: 'tailwind', token: 'indigo-500', family: 'Indigo', shade: '500', label: 'インディゴ 500', hex: '#6366F1', swatchClass: 'bg-[#6366F1]' },
      { id: 'tw-indigo-600', system: 'tailwind', token: 'indigo-600', family: 'Indigo', shade: '600', label: 'インディゴ 600', hex: '#4F46E5', swatchClass: 'bg-[#4F46E5]' },
      { id: 'tw-indigo-700', system: 'tailwind', token: 'indigo-700', family: 'Indigo', shade: '700', label: 'インディゴ 700', hex: '#4338CA', swatchClass: 'bg-[#4338CA]' },
      // Violet
      { id: 'tw-violet-300', system: 'tailwind', token: 'violet-300', family: 'Violet', shade: '300', label: 'バイオレット 300', hex: '#C4B5FD', swatchClass: 'bg-[#C4B5FD]', isLight: true },
      { id: 'tw-violet-400', system: 'tailwind', token: 'violet-400', family: 'Violet', shade: '400', label: 'バイオレット 400', hex: '#A78BFA', swatchClass: 'bg-[#A78BFA]' },
      { id: 'tw-violet-500', system: 'tailwind', token: 'violet-500', family: 'Violet', shade: '500', label: 'バイオレット 500', hex: '#8B5CF6', swatchClass: 'bg-[#8B5CF6]' },
      { id: 'tw-violet-600', system: 'tailwind', token: 'violet-600', family: 'Violet', shade: '600', label: 'バイオレット 600', hex: '#7C3AED', swatchClass: 'bg-[#7C3AED]' },
      { id: 'tw-violet-700', system: 'tailwind', token: 'violet-700', family: 'Violet', shade: '700', label: 'バイオレット 700', hex: '#6D28D9', swatchClass: 'bg-[#6D28D9]' },
      // Purple
      { id: 'tw-purple-300', system: 'tailwind', token: 'purple-300', family: 'Purple', shade: '300', label: 'パープル 300', hex: '#D8B4FE', swatchClass: 'bg-[#D8B4FE]', isLight: true },
      { id: 'tw-purple-400', system: 'tailwind', token: 'purple-400', family: 'Purple', shade: '400', label: 'パープル 400', hex: '#C084FC', swatchClass: 'bg-[#C084FC]' },
      { id: 'tw-purple-500', system: 'tailwind', token: 'purple-500', family: 'Purple', shade: '500', label: 'パープル 500', hex: '#A855F7', swatchClass: 'bg-[#A855F7]' },
      { id: 'tw-purple-600', system: 'tailwind', token: 'purple-600', family: 'Purple', shade: '600', label: 'パープル 600', hex: '#9333EA', swatchClass: 'bg-[#9333EA]' },
      { id: 'tw-purple-700', system: 'tailwind', token: 'purple-700', family: 'Purple', shade: '700', label: 'パープル 700', hex: '#7E22CE', swatchClass: 'bg-[#7E22CE]' },
      // Fuchsia
      { id: 'tw-fuchsia-300', system: 'tailwind', token: 'fuchsia-300', family: 'Fuchsia', shade: '300', label: 'フューシャ 300', hex: '#F0ABFC', swatchClass: 'bg-[#F0ABFC]', isLight: true },
      { id: 'tw-fuchsia-400', system: 'tailwind', token: 'fuchsia-400', family: 'Fuchsia', shade: '400', label: 'フューシャ 400', hex: '#E879F9', swatchClass: 'bg-[#E879F9]' },
      { id: 'tw-fuchsia-500', system: 'tailwind', token: 'fuchsia-500', family: 'Fuchsia', shade: '500', label: 'フューシャ 500', hex: '#D946EF', swatchClass: 'bg-[#D946EF]' },
      { id: 'tw-fuchsia-600', system: 'tailwind', token: 'fuchsia-600', family: 'Fuchsia', shade: '600', label: 'フューシャ 600', hex: '#C026D3', swatchClass: 'bg-[#C026D3]' },
      { id: 'tw-fuchsia-700', system: 'tailwind', token: 'fuchsia-700', family: 'Fuchsia', shade: '700', label: 'フューシャ 700', hex: '#A21CAF', swatchClass: 'bg-[#A21CAF]' },
      // Rose
      { id: 'tw-rose-300', system: 'tailwind', token: 'rose-300', family: 'Rose', shade: '300', label: 'ローズ 300', hex: '#FDA4AF', swatchClass: 'bg-[#FDA4AF]', isLight: true },
      { id: 'tw-rose-400', system: 'tailwind', token: 'rose-400', family: 'Rose', shade: '400', label: 'ローズ 400', hex: '#FB7185', swatchClass: 'bg-[#FB7185]' },
      { id: 'tw-rose-500', system: 'tailwind', token: 'rose-500', family: 'Rose', shade: '500', label: 'ローズ 500', hex: '#F43F5E', swatchClass: 'bg-[#F43F5E]' },
      { id: 'tw-rose-600', system: 'tailwind', token: 'rose-600', family: 'Rose', shade: '600', label: 'ローズ 600', hex: '#E11D48', swatchClass: 'bg-[#E11D48]' },
      { id: 'tw-rose-700', system: 'tailwind', token: 'rose-700', family: 'Rose', shade: '700', label: 'ローズ 700', hex: '#BE123C', swatchClass: 'bg-[#BE123C]' },
    ] as readonly PaletteSwatch[],
    material: [
      // Red
      { id: 'md-red-300', system: 'material', token: 'Red 300', family: 'Red', shade: '300', label: 'マテリアル レッド 300', hex: '#E57373', swatchClass: 'bg-[#E57373]', isLight: true },
      { id: 'md-red-400', system: 'material', token: 'Red 400', family: 'Red', shade: '400', label: 'マテリアル レッド 400', hex: '#EF5350', swatchClass: 'bg-[#EF5350]' },
      { id: 'md-red-500', system: 'material', token: 'Red 500', family: 'Red', shade: '500', label: 'マテリアル レッド 500', hex: '#F44336', swatchClass: 'bg-[#F44336]' },
      { id: 'md-red-600', system: 'material', token: 'Red 600', family: 'Red', shade: '600', label: 'マテリアル レッド 600', hex: '#E53935', swatchClass: 'bg-[#E53935]' },
      { id: 'md-red-700', system: 'material', token: 'Red 700', family: 'Red', shade: '700', label: 'マテリアル レッド 700', hex: '#D32F2F', swatchClass: 'bg-[#D32F2F]' },
      // Pink
      { id: 'md-pink-300', system: 'material', token: 'Pink 300', family: 'Pink', shade: '300', label: 'マテリアル ピンク 300', hex: '#F06292', swatchClass: 'bg-[#F06292]', isLight: true },
      { id: 'md-pink-400', system: 'material', token: 'Pink 400', family: 'Pink', shade: '400', label: 'マテリアル ピンク 400', hex: '#EC407A', swatchClass: 'bg-[#EC407A]' },
      { id: 'md-pink-500', system: 'material', token: 'Pink 500', family: 'Pink', shade: '500', label: 'マテリアル ピンク 500', hex: '#E91E63', swatchClass: 'bg-[#E91E63]' },
      { id: 'md-pink-600', system: 'material', token: 'Pink 600', family: 'Pink', shade: '600', label: 'マテリアル ピンク 600', hex: '#D81B60', swatchClass: 'bg-[#D81B60]' },
      { id: 'md-pink-700', system: 'material', token: 'Pink 700', family: 'Pink', shade: '700', label: 'マテリアル ピンク 700', hex: '#C2185B', swatchClass: 'bg-[#C2185B]' },
      // Purple
      { id: 'md-purple-300', system: 'material', token: 'Purple 300', family: 'Purple', shade: '300', label: 'マテリアル パープル 300', hex: '#BA68C8', swatchClass: 'bg-[#BA68C8]', isLight: true },
      { id: 'md-purple-400', system: 'material', token: 'Purple 400', family: 'Purple', shade: '400', label: 'マテリアル パープル 400', hex: '#AB47BC', swatchClass: 'bg-[#AB47BC]' },
      { id: 'md-purple-500', system: 'material', token: 'Purple 500', family: 'Purple', shade: '500', label: 'マテリアル パープル 500', hex: '#9C27B0', swatchClass: 'bg-[#9C27B0]' },
      { id: 'md-purple-600', system: 'material', token: 'Purple 600', family: 'Purple', shade: '600', label: 'マテリアル パープル 600', hex: '#8E24AA', swatchClass: 'bg-[#8E24AA]' },
      { id: 'md-purple-700', system: 'material', token: 'Purple 700', family: 'Purple', shade: '700', label: 'マテリアル パープル 700', hex: '#7B1FA2', swatchClass: 'bg-[#7B1FA2]' },
      // Deep Purple
      { id: 'md-deep-purple-300', system: 'material', token: 'Deep Purple 300', family: 'Deep Purple', shade: '300', label: 'ディープパープル 300', hex: '#9575CD', swatchClass: 'bg-[#9575CD]', isLight: true },
      { id: 'md-deep-purple-400', system: 'material', token: 'Deep Purple 400', family: 'Deep Purple', shade: '400', label: 'ディープパープル 400', hex: '#7E57C2', swatchClass: 'bg-[#7E57C2]' },
      { id: 'md-deep-purple-500', system: 'material', token: 'Deep Purple 500', family: 'Deep Purple', shade: '500', label: 'ディープパープル 500', hex: '#673AB7', swatchClass: 'bg-[#673AB7]' },
      { id: 'md-deep-purple-600', system: 'material', token: 'Deep Purple 600', family: 'Deep Purple', shade: '600', label: 'ディープパープル 600', hex: '#5E35B1', swatchClass: 'bg-[#5E35B1]' },
      { id: 'md-deep-purple-700', system: 'material', token: 'Deep Purple 700', family: 'Deep Purple', shade: '700', label: 'ディープパープル 700', hex: '#512DA8', swatchClass: 'bg-[#512DA8]' },
      // Indigo
      { id: 'md-indigo-300', system: 'material', token: 'Indigo 300', family: 'Indigo', shade: '300', label: 'マテリアル インディゴ 300', hex: '#7986CB', swatchClass: 'bg-[#7986CB]', isLight: true },
      { id: 'md-indigo-400', system: 'material', token: 'Indigo 400', family: 'Indigo', shade: '400', label: 'マテリアル インディゴ 400', hex: '#5C6BC0', swatchClass: 'bg-[#5C6BC0]' },
      { id: 'md-indigo-500', system: 'material', token: 'Indigo 500', family: 'Indigo', shade: '500', label: 'マテリアル インディゴ 500', hex: '#3F51B5', swatchClass: 'bg-[#3F51B5]' },
      { id: 'md-indigo-600', system: 'material', token: 'Indigo 600', family: 'Indigo', shade: '600', label: 'マテリアル インディゴ 600', hex: '#3949AB', swatchClass: 'bg-[#3949AB]' },
      { id: 'md-indigo-700', system: 'material', token: 'Indigo 700', family: 'Indigo', shade: '700', label: 'マテリアル インディゴ 700', hex: '#303F9F', swatchClass: 'bg-[#303F9F]' },
      // Blue
      { id: 'md-blue-300', system: 'material', token: 'Blue 300', family: 'Blue', shade: '300', label: 'マテリアル ブルー 300', hex: '#64B5F6', swatchClass: 'bg-[#64B5F6]', isLight: true },
      { id: 'md-blue-400', system: 'material', token: 'Blue 400', family: 'Blue', shade: '400', label: 'マテリアル ブルー 400', hex: '#42A5F5', swatchClass: 'bg-[#42A5F5]' },
      { id: 'md-blue-500', system: 'material', token: 'Blue 500', family: 'Blue', shade: '500', label: 'マテリアル ブルー 500', hex: '#2196F3', swatchClass: 'bg-[#2196F3]' },
      { id: 'md-blue-600', system: 'material', token: 'Blue 600', family: 'Blue', shade: '600', label: 'マテリアル ブルー 600', hex: '#1E88E5', swatchClass: 'bg-[#1E88E5]' },
      { id: 'md-blue-700', system: 'material', token: 'Blue 700', family: 'Blue', shade: '700', label: 'マテリアル ブルー 700', hex: '#1976D2', swatchClass: 'bg-[#1976D2]' },
      // Light Blue
      { id: 'md-light-blue-300', system: 'material', token: 'Light Blue 300', family: 'Light Blue', shade: '300', label: 'ライトブルー 300', hex: '#4FC3F7', swatchClass: 'bg-[#4FC3F7]', isLight: true },
      { id: 'md-light-blue-400', system: 'material', token: 'Light Blue 400', family: 'Light Blue', shade: '400', label: 'ライトブルー 400', hex: '#29B6F6', swatchClass: 'bg-[#29B6F6]', isLight: true },
      { id: 'md-light-blue-500', system: 'material', token: 'Light Blue 500', family: 'Light Blue', shade: '500', label: 'ライトブルー 500', hex: '#03A9F4', swatchClass: 'bg-[#03A9F4]' },
      { id: 'md-light-blue-600', system: 'material', token: 'Light Blue 600', family: 'Light Blue', shade: '600', label: 'ライトブルー 600', hex: '#039BE5', swatchClass: 'bg-[#039BE5]' },
      { id: 'md-light-blue-700', system: 'material', token: 'Light Blue 700', family: 'Light Blue', shade: '700', label: 'ライトブルー 700', hex: '#0288D1', swatchClass: 'bg-[#0288D1]' },
      // Cyan
      { id: 'md-cyan-300', system: 'material', token: 'Cyan 300', family: 'Cyan', shade: '300', label: 'マテリアル シアン 300', hex: '#4DD0E1', swatchClass: 'bg-[#4DD0E1]', isLight: true },
      { id: 'md-cyan-400', system: 'material', token: 'Cyan 400', family: 'Cyan', shade: '400', label: 'マテリアル シアン 400', hex: '#26C6DA', swatchClass: 'bg-[#26C6DA]', isLight: true },
      { id: 'md-cyan-500', system: 'material', token: 'Cyan 500', family: 'Cyan', shade: '500', label: 'マテリアル シアン 500', hex: '#00BCD4', swatchClass: 'bg-[#00BCD4]' },
      { id: 'md-cyan-600', system: 'material', token: 'Cyan 600', family: 'Cyan', shade: '600', label: 'マテリアル シアン 600', hex: '#00ACC1', swatchClass: 'bg-[#00ACC1]' },
      { id: 'md-cyan-700', system: 'material', token: 'Cyan 700', family: 'Cyan', shade: '700', label: 'マテリアル シアン 700', hex: '#0097A7', swatchClass: 'bg-[#0097A7]' },
      // Teal
      { id: 'md-teal-300', system: 'material', token: 'Teal 300', family: 'Teal', shade: '300', label: 'マテリアル ティール 300', hex: '#4DB6AC', swatchClass: 'bg-[#4DB6AC]', isLight: true },
      { id: 'md-teal-400', system: 'material', token: 'Teal 400', family: 'Teal', shade: '400', label: 'マテリアル ティール 400', hex: '#26A69A', swatchClass: 'bg-[#26A69A]' },
      { id: 'md-teal-500', system: 'material', token: 'Teal 500', family: 'Teal', shade: '500', label: 'マテリアル ティール 500', hex: '#009688', swatchClass: 'bg-[#009688]' },
      { id: 'md-teal-600', system: 'material', token: 'Teal 600', family: 'Teal', shade: '600', label: 'マテリアル ティール 600', hex: '#00897B', swatchClass: 'bg-[#00897B]' },
      { id: 'md-teal-700', system: 'material', token: 'Teal 700', family: 'Teal', shade: '700', label: 'マテリアル ティール 700', hex: '#00796B', swatchClass: 'bg-[#00796B]' },
      // Green
      { id: 'md-green-300', system: 'material', token: 'Green 300', family: 'Green', shade: '300', label: 'マテリアル グリーン 300', hex: '#81C784', swatchClass: 'bg-[#81C784]', isLight: true },
      { id: 'md-green-400', system: 'material', token: 'Green 400', family: 'Green', shade: '400', label: 'マテリアル グリーン 400', hex: '#66BB6A', swatchClass: 'bg-[#66BB6A]', isLight: true },
      { id: 'md-green-500', system: 'material', token: 'Green 500', family: 'Green', shade: '500', label: 'マテリアル グリーン 500', hex: '#4CAF50', swatchClass: 'bg-[#4CAF50]' },
      { id: 'md-green-600', system: 'material', token: 'Green 600', family: 'Green', shade: '600', label: 'マテリアル グリーン 600', hex: '#43A047', swatchClass: 'bg-[#43A047]' },
      { id: 'md-green-700', system: 'material', token: 'Green 700', family: 'Green', shade: '700', label: 'マテリアル グリーン 700', hex: '#388E3C', swatchClass: 'bg-[#388E3C]' },
      // Light Green
      { id: 'md-light-green-300', system: 'material', token: 'Light Green 300', family: 'Light Green', shade: '300', label: 'ライトグリーン 300', hex: '#AED581', swatchClass: 'bg-[#AED581]', isLight: true },
      { id: 'md-light-green-400', system: 'material', token: 'Light Green 400', family: 'Light Green', shade: '400', label: 'ライトグリーン 400', hex: '#9CCC65', swatchClass: 'bg-[#9CCC65]', isLight: true },
      { id: 'md-light-green-500', system: 'material', token: 'Light Green 500', family: 'Light Green', shade: '500', label: 'ライトグリーン 500', hex: '#8BC34A', swatchClass: 'bg-[#8BC34A]', isLight: true },
      { id: 'md-light-green-600', system: 'material', token: 'Light Green 600', family: 'Light Green', shade: '600', label: 'ライトグリーン 600', hex: '#7CB342', swatchClass: 'bg-[#7CB342]' },
      { id: 'md-light-green-700', system: 'material', token: 'Light Green 700', family: 'Light Green', shade: '700', label: 'ライトグリーン 700', hex: '#689F38', swatchClass: 'bg-[#689F38]' },
      // Lime
      { id: 'md-lime-300', system: 'material', token: 'Lime 300', family: 'Lime', shade: '300', label: 'マテリアル ライム 300', hex: '#DCE775', swatchClass: 'bg-[#DCE775]', isLight: true },
      { id: 'md-lime-400', system: 'material', token: 'Lime 400', family: 'Lime', shade: '400', label: 'マテリアル ライム 400', hex: '#D4E157', swatchClass: 'bg-[#D4E157]', isLight: true },
      { id: 'md-lime-500', system: 'material', token: 'Lime 500', family: 'Lime', shade: '500', label: 'マテリアル ライム 500', hex: '#CDDC39', swatchClass: 'bg-[#CDDC39]', isLight: true },
      { id: 'md-lime-600', system: 'material', token: 'Lime 600', family: 'Lime', shade: '600', label: 'マテリアル ライム 600', hex: '#C0CA33', swatchClass: 'bg-[#C0CA33]', isLight: true },
      { id: 'md-lime-700', system: 'material', token: 'Lime 700', family: 'Lime', shade: '700', label: 'マテリアル ライム 700', hex: '#AFB42B', swatchClass: 'bg-[#AFB42B]' },
      // Yellow
      { id: 'md-yellow-300', system: 'material', token: 'Yellow 300', family: 'Yellow', shade: '300', label: 'マテリアル イエロー 300', hex: '#FFF176', swatchClass: 'bg-[#FFF176]', isLight: true },
      { id: 'md-yellow-400', system: 'material', token: 'Yellow 400', family: 'Yellow', shade: '400', label: 'マテリアル イエロー 400', hex: '#FFEE58', swatchClass: 'bg-[#FFEE58]', isLight: true },
      { id: 'md-yellow-500', system: 'material', token: 'Yellow 500', family: 'Yellow', shade: '500', label: 'マテリアル イエロー 500', hex: '#FFEB3B', swatchClass: 'bg-[#FFEB3B]', isLight: true },
      { id: 'md-yellow-600', system: 'material', token: 'Yellow 600', family: 'Yellow', shade: '600', label: 'マテリアル イエロー 600', hex: '#FDD835', swatchClass: 'bg-[#FDD835]', isLight: true },
      { id: 'md-yellow-700', system: 'material', token: 'Yellow 700', family: 'Yellow', shade: '700', label: 'マテリアル イエロー 700', hex: '#FBC02D', swatchClass: 'bg-[#FBC02D]', isLight: true },
      // Amber
      { id: 'md-amber-300', system: 'material', token: 'Amber 300', family: 'Amber', shade: '300', label: 'マテリアル アンバー 300', hex: '#FFD54F', swatchClass: 'bg-[#FFD54F]', isLight: true },
      { id: 'md-amber-400', system: 'material', token: 'Amber 400', family: 'Amber', shade: '400', label: 'マテリアル アンバー 400', hex: '#FFCA28', swatchClass: 'bg-[#FFCA28]', isLight: true },
      { id: 'md-amber-500', system: 'material', token: 'Amber 500', family: 'Amber', shade: '500', label: 'マテリアル アンバー 500', hex: '#FFC107', swatchClass: 'bg-[#FFC107]', isLight: true },
      { id: 'md-amber-600', system: 'material', token: 'Amber 600', family: 'Amber', shade: '600', label: 'マテリアル アンバー 600', hex: '#FFB300', swatchClass: 'bg-[#FFB300]', isLight: true },
      { id: 'md-amber-700', system: 'material', token: 'Amber 700', family: 'Amber', shade: '700', label: 'マテリアル アンバー 700', hex: '#FFA000', swatchClass: 'bg-[#FFA000]' },
      // Orange
      { id: 'md-orange-300', system: 'material', token: 'Orange 300', family: 'Orange', shade: '300', label: 'マテリアル オレンジ 300', hex: '#FFB74D', swatchClass: 'bg-[#FFB74D]', isLight: true },
      { id: 'md-orange-400', system: 'material', token: 'Orange 400', family: 'Orange', shade: '400', label: 'マテリアル オレンジ 400', hex: '#FFA726', swatchClass: 'bg-[#FFA726]', isLight: true },
      { id: 'md-orange-500', system: 'material', token: 'Orange 500', family: 'Orange', shade: '500', label: 'マテリアル オレンジ 500', hex: '#FF9800', swatchClass: 'bg-[#FF9800]' },
      { id: 'md-orange-600', system: 'material', token: 'Orange 600', family: 'Orange', shade: '600', label: 'マテリアル オレンジ 600', hex: '#FB8C00', swatchClass: 'bg-[#FB8C00]' },
      { id: 'md-orange-700', system: 'material', token: 'Orange 700', family: 'Orange', shade: '700', label: 'マテリアル オレンジ 700', hex: '#F57C00', swatchClass: 'bg-[#F57C00]' },
      // Deep Orange
      { id: 'md-deep-orange-300', system: 'material', token: 'Deep Orange 300', family: 'Deep Orange', shade: '300', label: 'ディープオレンジ 300', hex: '#FF8A65', swatchClass: 'bg-[#FF8A65]', isLight: true },
      { id: 'md-deep-orange-400', system: 'material', token: 'Deep Orange 400', family: 'Deep Orange', shade: '400', label: 'ディープオレンジ 400', hex: '#FF7043', swatchClass: 'bg-[#FF7043]' },
      { id: 'md-deep-orange-500', system: 'material', token: 'Deep Orange 500', family: 'Deep Orange', shade: '500', label: 'ディープオレンジ 500', hex: '#FF5722', swatchClass: 'bg-[#FF5722]' },
      { id: 'md-deep-orange-600', system: 'material', token: 'Deep Orange 600', family: 'Deep Orange', shade: '600', label: 'ディープオレンジ 600', hex: '#F4511E', swatchClass: 'bg-[#F4511E]' },
      { id: 'md-deep-orange-700', system: 'material', token: 'Deep Orange 700', family: 'Deep Orange', shade: '700', label: 'ディープオレンジ 700', hex: '#E64A19', swatchClass: 'bg-[#E64A19]' },
      // Brown
      { id: 'md-brown-300', system: 'material', token: 'Brown 300', family: 'Brown', shade: '300', label: 'マテリアル ブラウン 300', hex: '#A1887F', swatchClass: 'bg-[#A1887F]', isLight: true },
      { id: 'md-brown-400', system: 'material', token: 'Brown 400', family: 'Brown', shade: '400', label: 'マテリアル ブラウン 400', hex: '#8D6E63', swatchClass: 'bg-[#8D6E63]' },
      { id: 'md-brown-500', system: 'material', token: 'Brown 500', family: 'Brown', shade: '500', label: 'マテリアル ブラウン 500', hex: '#795548', swatchClass: 'bg-[#795548]' },
      { id: 'md-brown-600', system: 'material', token: 'Brown 600', family: 'Brown', shade: '600', label: 'マテリアル ブラウン 600', hex: '#6D4C41', swatchClass: 'bg-[#6D4C41]' },
      { id: 'md-brown-700', system: 'material', token: 'Brown 700', family: 'Brown', shade: '700', label: 'マテリアル ブラウン 700', hex: '#5D4037', swatchClass: 'bg-[#5D4037]' },
      // Blue Grey
      { id: 'md-blue-grey-300', system: 'material', token: 'Blue Grey 300', family: 'Blue Grey', shade: '300', label: 'ブルーグレー 300', hex: '#90A4AE', swatchClass: 'bg-[#90A4AE]', isLight: true },
      { id: 'md-blue-grey-400', system: 'material', token: 'Blue Grey 400', family: 'Blue Grey', shade: '400', label: 'ブルーグレー 400', hex: '#78909C', swatchClass: 'bg-[#78909C]' },
      { id: 'md-blue-grey-500', system: 'material', token: 'Blue Grey 500', family: 'Blue Grey', shade: '500', label: 'ブルーグレー 500', hex: '#607D8B', swatchClass: 'bg-[#607D8B]' },
      { id: 'md-blue-grey-600', system: 'material', token: 'Blue Grey 600', family: 'Blue Grey', shade: '600', label: 'ブルーグレー 600', hex: '#546E7A', swatchClass: 'bg-[#546E7A]' },
      { id: 'md-blue-grey-700', system: 'material', token: 'Blue Grey 700', family: 'Blue Grey', shade: '700', label: 'ブルーグレー 700', hex: '#455A64', swatchClass: 'bg-[#455A64]' },
    ] as readonly PaletteSwatch[],
  },

  /** 多色表現を持つモチーフSVG用の意味論的カラーパレット */
  svgMotifColors: {
    koiWhite: '#FFFFFF',
    koiRed: '#DC2626',
    verifiedGreen: '#16A34A',
    snsLikeRed: '#F43F5E',
    warningYellowFill: '#FACC15',
    warningYellowStroke: '#CA8A04',
    warningYellowRay: '#EAB308',
    warningInk: '#1E293B',
    gameHeartBorder: '#E11D48',
    slimeBlueFill: '#38BDF8',
    slimeBlueStroke: '#0284C7',
    goblinGreenFill: '#4ADE80',
    goblinGreenStroke: '#15803D',
    manaBlueFill: '#3B82F6',
    manaBlueStroke: '#1D4ED8',
    gemVioletFill: '#A855F7',
    gemVioletStroke: '#7E22CE',
    flameOrange: '#F97316',
    rainbowRed: '#EF4444',
    rainbowOrange: '#F97316',
    rainbowYellow: '#EAB308',
    rainbowGreen: '#22C55E',
    rainbowCyan: '#06B6D4',
    rainbowBlue: '#3B82F6',
    rainbowViolet: '#8B5CF6',
    dangerRed: '#EF4444',
  },

  /** レイアウト・グリッド構成トークン */
  layout: {
    appShell: 'min-h-screen flex flex-col overflow-x-clip',
    mainWorkspace: 'flex-1 flex flex-col lg:flex-row items-start gap-6 py-6',
    specimenGrid: 'grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4',
    specimenCompactGrid: 'grid grid-cols-3 sm:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-2.5',
    specimenDetailList: 'flex flex-col gap-3',
    mobileCategoryStrip: 'flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0',
    stickyHeader: 'sticky top-0 z-30',
    stickySidebar: 'lg:sticky lg:top-[84px]',
    stickyInspector: 'lg:sticky lg:top-[84px] lg:max-h-[calc(100vh-104px)] lg:overflow-y-auto',
    toastPosition: 'fixed bottom-20 right-4 sm:right-5 z-50 max-w-sm w-[calc(100vw-2rem)]',
    bottomNavBar: 'fixed bottom-0 inset-x-0 z-30',
    bottomNavContainer: 'max-w-[520px] mx-auto px-4',
    bottomNavList: 'grid grid-cols-2 items-stretch',
    bottomNavOffset: 'pb-20',
    mobileSheetBackdrop: 'fixed inset-0 z-40 lg:hidden flex items-end justify-center',
    mobileSheetBody: 'w-full max-w-full overflow-x-hidden max-h-[88vh] overflow-y-auto',
    articleContainer: 'max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10 min-w-0',
    benefitsGrid: 'grid grid-cols-1 md:grid-cols-2 gap-6',
    comparisonSplit: 'grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch',
    tableWrapper: 'w-full overflow-x-auto',
    tableCell: 'px-4 py-3 text-left align-top',
    /** 検索バー付近のカラー選択ポップオーバー配置（モバイルは画面幅内に固定表示・PCはボタン直下） */
    toolbarColorMobileBackdrop: 'fixed inset-0 z-40 sm:hidden',
    toolbarColorPopover:
      'fixed inset-x-3 bottom-20 z-50 max-h-[calc(100dvh-6.5rem)] overflow-y-auto sm:absolute sm:inset-x-auto sm:bottom-auto sm:right-0 sm:top-full sm:mt-2 sm:w-[348px] sm:max-h-[calc(100dvh-9rem)]',
  },

  /** 共通インタラクティブコントロールスタイル */
  controls: {
    rangeInput: 'w-full h-1.5 accent-[#2563EB] dark:accent-[#3B82F6] cursor-pointer',
    colorPickerInput: 'w-7 h-7 cursor-pointer border-0 bg-transparent p-0',
    activeNavUnderline: 'border-b-2 border-[#2563EB] dark:border-[#60A5FA] pb-0.5',
    inactiveNavUnderline: 'border-b-2 border-transparent pb-0.5',
    activeSwatchRing: 'ring-2 ring-offset-2 ring-[#2563EB] dark:ring-[#60A5FA] ring-offset-[#FFFFFF] dark:ring-offset-[#131926]',
    iconButtonBox: 'inline-flex items-center justify-center w-10 h-10',
    categoryItemPadding: 'px-2.5 py-2',
    sidebarCompactPadding: 'p-3',
    bottomTabBase: 'relative flex flex-col items-center justify-center gap-1 py-2.5 min-h-[56px]',
    bottomTabActiveIndicator:
      'absolute top-0 inset-x-10 h-0.5 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]',
    versionBadge:
      'px-1.5 py-0.5 rounded bg-[#F1F4F8] dark:bg-[#1A2233] border border-[#E2E6EC] dark:border-[#242E42] text-[#475569] dark:text-[#94A3B8] font-mono text-[11px] font-medium tabular-nums leading-none',
    compactFavoriteButton:
      'absolute top-1.5 right-1.5 z-10 inline-flex items-center justify-center p-1.5',
    compactTileBody:
      'w-full flex-1 flex flex-col items-center justify-center gap-2 pt-6 pb-3.5 px-2.5 min-h-[104px]',
    /** カラーパレット選択UI（Tailwind CSS / Material Design スウォッチ） */
    paletteTabStrip: 'grid grid-cols-3 gap-1 p-1',
    paletteTabButton: 'py-1.5 px-2',
    paletteShadeStrip: 'grid grid-cols-5 gap-1 p-1 flex-1 max-w-[230px]',
    paletteShadeButton: 'py-1 px-1',
    paletteSwatchGrid: 'grid grid-cols-6 gap-1.5',
    paletteSwatchCell:
      'relative inline-flex items-center justify-center w-full h-8 hover:scale-[1.06] active:scale-[0.98]',
    palettePresetSwatch: 'inline-flex items-center justify-center w-8 h-8',
    paletteInheritButton: 'px-2.5 py-1.5',
    paletteCustomPickerLabel: 'inline-flex items-center gap-1.5 px-2 py-1',
    swatchCheckOnDark: 'text-[#FFFFFF]',
    swatchCheckOnLight: 'text-[#0F172A]',
    paletteMetaDot: 'w-3 h-3 shrink-0',
    paletteCaptionBar: 'flex items-center justify-between gap-2 min-h-[20px]',
    /** ツールバー用カラー選択ボタンおよびポップオーバー内部トークン */
    toolbarSearchContainer: 'relative w-full sm:w-auto sm:flex-1 sm:min-w-[200px]',
    toolbarActionsGroup: 'flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto',
    toolbarColorButtonOnLightHex:
      'bg-[#1E293B] hover:bg-[#334155] border-[#334155] dark:bg-[#1A2233] dark:hover:bg-[#242E42] dark:border-[#334155]',
    toolbarColorButtonOnDarkHex:
      'bg-[#F1F4F8] hover:bg-[#E2E8F0] border-[#CBD5E1] dark:bg-[#E2E8F0] dark:hover:bg-[#F1F5F9] dark:border-[#CBD5E1]',
    toolbarPopoverHeader: 'flex items-center justify-between gap-2 pb-2.5 mb-3 border-b',
    paletteSyncButton: 'px-1.5 py-0.5',
  },

  /** ツールチップ表示用トークン（マウスオーバー・フォーカス・長押し共通） */
  tooltip: {
    wrapper: 'relative inline-flex items-center',
    bubbleBase:
      'pointer-events-none absolute top-full mt-2 z-50 px-2.5 py-1.5 max-w-[calc(100vw-2rem)] truncate bg-[#0F172A] dark:bg-[#F1F5F9] text-[#FFFFFF] dark:text-[#0F172A] font-sans text-xs font-medium whitespace-nowrap rounded-md shadow-[0_8px_20px_-4px_rgba(15,23,42,0.28)] dark:shadow-[0_8px_20px_-4px_rgba(0,0,0,0.6)]',
    alignLeft: 'left-0',
    alignCenter: 'left-1/2 -translate-x-1/2',
    alignRight: 'right-0',
  },

  /** Google AdSense 広告スロット用レイアウトトークン */
  adSlot: {
    /** カテゴリー直上に配置する横長広告セクションコンテナ */
    categoryTopSection: 'w-full pt-4 pb-1',
    /** 上部横長バナー用ラッパー（スクエア化を防ぎ横長比率を維持） */
    categoryTopWrapper:
      'w-full max-w-[970px] mx-auto min-w-0 flex items-center justify-center overflow-hidden rounded-lg',
    catalogTopWrapper: 'w-full min-w-0 overflow-hidden',
    catalogBottomWrapper: 'w-full min-w-0 overflow-hidden pt-2',
    /** 詳細プレビュー画面のダウンロードボタン付近に配置する横長バナーラッパー */
    inspectorWrapper:
      'w-full min-w-0 shrink-0 flex items-center justify-center overflow-hidden rounded-lg bg-[#F1F4F8]/60 dark:bg-[#1A2233]/60 border border-[#E2E6EC] dark:border-[#242E42]',
    /** 保存完了モーダル内に配置するディスプレイ広告ラッパー */
    downloadModalWrapper:
      'w-full min-w-0 min-h-[250px] shrink-0 flex items-center justify-center overflow-hidden rounded-lg bg-[#F1F4F8]/60 dark:bg-[#1A2233]/60 border border-[#E2E6EC] dark:border-[#242E42]',
    insElement: 'adsbygoogle block w-full',
    /** 上部専用の横長バナーサイズ（モバイル 60px / デスクトップ 90px の横長固定高） */
    insElementHorizontal: 'adsbygoogle block w-full h-[60px] sm:h-[90px]',
    /** インスペクター内のダウンロードボタン付近用横長バナーサイズ（幅350〜400pxに最適化） */
    insElementInspectorHorizontal: 'adsbygoogle block w-full h-[60px] min-h-[60px]',
    /** 保存完了モーダル用のディスプレイ広告サイズ（標準レクタングル 250px以上を確保） */
    insElementDisplay: 'adsbygoogle block w-full min-h-[250px]',
  },

  /** SVG/PNG保存完了モーダル（メッセージ＋ディスプレイ広告）用トークン */
  downloadModal: {
    backdrop:
      'fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/50 dark:bg-[#000000]/70 backdrop-blur-xs',
    panel:
      'w-full max-w-[420px] max-h-[90dvh] overflow-y-auto bg-[#FFFFFF] dark:bg-[#131926] border border-[#E2E6EC] dark:border-[#242E42] rounded-xl shadow-[0_12px_32px_-8px_rgba(15,23,42,0.16)] dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.55)] p-5 flex flex-col gap-4',
    header: 'flex items-start justify-between gap-3',
    titleGroup: 'flex items-start gap-3 min-w-0',
    successIconBox:
      'inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-lg bg-[#F0FDF4] dark:bg-[#052E16] border border-[#BBF7D0] dark:border-[#166534] text-[#15803D] dark:text-[#4ADE80]',
    titleStack: 'min-w-0 flex flex-col gap-0.5',
    closeIconButton:
      'inline-flex items-center justify-center p-2 rounded-lg bg-[#F1F4F8] dark:bg-[#1A2233] hover:bg-[#F3F6FA] dark:hover:bg-[#1B2436] text-[#475569] dark:text-[#94A3B8] min-h-[40px] min-w-[40px] shrink-0 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#0B0F17] cursor-pointer',
    messageBox:
      'px-3.5 py-2.5 rounded-lg bg-[#F1F4F8] dark:bg-[#1A2233] border border-[#E2E6EC] dark:border-[#242E42] flex flex-col gap-1',
    adSection: 'flex flex-col gap-1.5 w-full min-w-0',
    adCaption:
      'font-sans text-[11px] font-medium tracking-wide text-[#64748B] dark:text-[#64748B] text-center',
    footer: 'pt-1 flex items-center justify-end',
    primaryCloseButton:
      'w-full inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] rounded-lg bg-[#2563EB] dark:bg-[#3B82F6] hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] text-[#FFFFFF] font-sans text-xs font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#0B0F17] cursor-pointer',
  },

  /** サイト共通フッター用トークン */
  footer: {
    wrapper: 'border-t border-[#E2E6EC] dark:border-[#242E42] bg-[#FFFFFF] dark:bg-[#131926] mt-8',
    inner: 'max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-4',
    topRow: 'flex flex-col md:flex-row md:items-center md:justify-between gap-4',
    brandBlock: 'flex flex-col gap-1',
    nav: 'flex flex-wrap items-center gap-x-5 gap-y-2',
    navLink:
      'inline-flex items-center gap-1.5 py-1 font-sans text-xs font-medium text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] rounded-md transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#0B0F17] cursor-pointer',
    navLinkActive:
      'inline-flex items-center gap-1.5 py-1 font-sans text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] underline underline-offset-4 rounded-md transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#0B0F17] cursor-pointer',
    bottomRow:
      'pt-4 border-t border-[#E2E6EC] dark:border-[#242E42] flex flex-col sm:flex-row items-center justify-between gap-2',
  },

  /** 利用規約・プライバシーポリシー・お問い合わせページ共通レイアウトトークン */
  legalPage: {
    container: 'max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6 min-w-0 w-full',
    backRow: 'flex items-center justify-between gap-3 flex-wrap',
    backButton:
      'inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg bg-[#FFFFFF] dark:bg-[#131926] hover:bg-[#F3F6FA] dark:hover:bg-[#1B2436] border border-[#E2E6EC] dark:border-[#242E42] text-[#0F172A] dark:text-[#F1F5F9] font-sans text-xs font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#0B0F17] cursor-pointer',
    heroCard:
      'bg-[#FFFFFF] dark:bg-[#131926] border border-[#E2E6EC] dark:border-[#242E42] rounded-xl p-6 sm:p-7 flex flex-col gap-3',
    heroHeader: 'flex items-start gap-3.5',
    heroIconBox:
      'inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-xl bg-[#EFF6FF] dark:bg-[#1E3A8A]/30 border border-[#BFDBFE] dark:border-[#1E40AF] text-[#2563EB] dark:text-[#60A5FA]',
    heroTitleStack: 'flex flex-col gap-1 min-w-0',
    summaryGrid: 'grid grid-cols-1 sm:grid-cols-2 gap-3.5',
    summaryCardAllowed:
      'bg-[#FFFFFF] dark:bg-[#131926] border border-[#BBF7D0] dark:border-[#166534] rounded-xl p-4 flex items-start gap-3',
    summaryCardInfo:
      'bg-[#FFFFFF] dark:bg-[#131926] border border-[#BFDBFE] dark:border-[#1E40AF] rounded-xl p-4 flex items-start gap-3',
    summaryCardProhibited:
      'bg-[#FFFFFF] dark:bg-[#131926] border border-[#FECACA] dark:border-[#991B1B] rounded-xl p-4 flex items-start gap-3',
    summaryIconAllowed:
      'inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-lg bg-[#F0FDF4] dark:bg-[#052E16] text-[#15803D] dark:text-[#4ADE80]',
    summaryIconInfo:
      'inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-lg bg-[#EFF6FF] dark:bg-[#1E3A8A]/30 text-[#2563EB] dark:text-[#60A5FA]',
    summaryIconProhibited:
      'inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-lg bg-[#FEF2F2] dark:bg-[#450A0A] text-[#B91C1C] dark:text-[#F87171]',
    documentCard:
      'bg-[#FFFFFF] dark:bg-[#131926] border border-[#E2E6EC] dark:border-[#242E42] rounded-xl p-6 sm:p-8 flex flex-col gap-7',
    articleSection:
      'flex flex-col gap-2.5 pb-6 border-b border-[#E2E6EC] dark:border-[#242E42] last:pb-0 last:border-b-0',
    bulletList: 'flex flex-col gap-2 pl-5 list-disc',
    creditBox:
      'mt-2 p-3.5 rounded-lg bg-[#F1F4F8] dark:bg-[#1A2233] border border-[#E2E6EC] dark:border-[#242E42] flex flex-col sm:flex-row sm:items-center justify-between gap-3',
    ctaBar:
      'bg-[#FFFFFF] dark:bg-[#131926] border border-[#E2E6EC] dark:border-[#242E42] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4',
    inlineLinkButton:
      'inline-flex items-center gap-1 font-sans text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer',
    externalLink:
      'inline-flex items-center gap-1 font-sans text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline break-all',
  },

  /** お問い合わせフォーム専用トークン */
  contactForm: {
    layoutGrid: 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start',
    formColumn: 'lg:col-span-8 flex flex-col gap-5',
    infoColumn: 'lg:col-span-4 flex flex-col gap-4',
    card: 'bg-[#FFFFFF] dark:bg-[#131926] border border-[#E2E6EC] dark:border-[#242E42] rounded-xl p-5 sm:p-6 flex flex-col gap-5',
    infoCard:
      'bg-[#FFFFFF] dark:bg-[#131926] border border-[#E2E6EC] dark:border-[#242E42] rounded-xl p-5 flex flex-col gap-3.5',
    fieldGroup: 'flex flex-col gap-1.5',
    labelRow: 'flex items-center justify-between gap-2',
    requiredMark: 'font-sans text-[11px] font-semibold text-[#B91C1C] dark:text-[#F87171]',
    optionalMark: 'font-sans text-[11px] font-medium text-[#64748B] dark:text-[#64748B]',
    categoryGrid: 'grid grid-cols-1 sm:grid-cols-2 gap-2.5',
    categoryOptionBase:
      'w-full text-left p-3 rounded-lg border flex flex-col gap-1 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#0B0F17] cursor-pointer',
    categoryOptionActive:
      'border-[#2563EB] dark:border-[#3B82F6] bg-[#EFF6FF] dark:bg-[#1E3A8A]/30',
    categoryOptionInactive:
      'border-[#E2E6EC] dark:border-[#242E42] bg-[#F7F8FA] dark:bg-[#0F1522] hover:bg-[#F3F6FA] dark:hover:bg-[#1B2436]',
    textInput:
      'w-full px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#FFFFFF] dark:bg-[#0F1522] border border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B] font-sans text-sm transition-colors duration-150 ease-out focus:outline-none focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:ring-2 focus:ring-[#2563EB]/20 dark:focus:ring-[#60A5FA]/20',
    textInputError:
      'w-full px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#FFFFFF] dark:bg-[#0F1522] border border-[#B91C1C] dark:border-[#F87171] text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B] font-sans text-sm transition-colors duration-150 ease-out focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20',
    textarea:
      'w-full px-3.5 py-2.5 min-h-[148px] rounded-lg bg-[#FFFFFF] dark:bg-[#0F1522] border border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B] font-sans text-sm leading-relaxed resize-y transition-colors duration-150 ease-out focus:outline-none focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:ring-2 focus:ring-[#2563EB]/20 dark:focus:ring-[#60A5FA]/20',
    textareaError:
      'w-full px-3.5 py-2.5 min-h-[148px] rounded-lg bg-[#FFFFFF] dark:bg-[#0F1522] border border-[#B91C1C] dark:border-[#F87171] text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B] font-sans text-sm leading-relaxed resize-y transition-colors duration-150 ease-out focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20',
    checkboxRow:
      'flex items-start gap-2.5 p-3 rounded-lg bg-[#F1F4F8] dark:bg-[#1A2233] border border-[#E2E6EC] dark:border-[#242E42]',
    checkboxInput:
      'mt-0.5 w-4 h-4 rounded accent-[#2563EB] dark:accent-[#3B82F6] cursor-pointer shrink-0',
    submitButton:
      'w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#2563EB] dark:bg-[#3B82F6] hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] text-[#FFFFFF] font-sans text-sm font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#0B0F17] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed',
    secondaryButton:
      'inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#F1F4F8] dark:bg-[#1A2233] hover:bg-[#F3F6FA] dark:hover:bg-[#1B2436] border border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F1F5F9] font-sans text-xs font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#0B0F17] cursor-pointer',
    emailAddressBox:
      'p-3 rounded-lg bg-[#F1F4F8] dark:bg-[#1A2233] border border-[#E2E6EC] dark:border-[#242E42] flex items-center justify-between gap-2',
    statusBannerSuccess:
      'p-4 rounded-xl bg-[#F0FDF4] dark:bg-[#052E16] border border-[#BBF7D0] dark:border-[#166534] flex flex-col gap-3',
    statusBannerError:
      'p-4 rounded-xl bg-[#FEF2F2] dark:bg-[#450A0A] border border-[#FECACA] dark:border-[#991B1B] flex flex-col gap-3',
    honeypotField: 'sr-only',
  },

  /** タイトル「SVG図鑑」本アイコン＋シンプルSVGワードマーク用トークン */
  brandSvg: {
    headerWrapper: 'inline-flex items-center shrink-0 select-none',
    headerSvg: 'h-7 w-auto block',
    heroWrapper: 'inline-flex items-center shrink-0 select-none',
    heroSvg: 'h-8 sm:h-9 w-auto block',
    palette: {
      light: {
        svgGradStart: '#1E3A8A',
        svgGradMid: '#2563EB',
        svgGradEnd: '#0284C7',
        kanjiGradStart: '#1C1917',
        kanjiGradEnd: '#44403C',
        kanjiShadow: 'rgba(120, 53, 15, 0.14)',
        frameStroke: '#93C5FD',
        anchorFill: '#FFFFFF',
        anchorStroke: '#2563EB',
        ruleGradStart: '#B45309',
        ruleGradEnd: '#2563EB',
        emblemBg: '#F5EFE6',
        emblemBorder: '#D6C7B2',
        /** 見開き図鑑・装丁プレート用カラー */
        paperStart: '#FFFDFA',
        paperEnd: '#F5EFE4',
        paperEdge: '#E5DAC8',
        bookCover: '#1E3A8A',
        bookCoverEdge: '#172554',
        spineCrease: '#D6C7B2',
        goldAccent: '#B45309',
        goldSoft: '#D97706',
        ribbonFill: '#DC2626',
        ribbonShadow: '#991B1B',
        subtitleInk: '#78716C',
      },
      dark: {
        svgGradStart: '#93C5FD',
        svgGradMid: '#60A5FA',
        svgGradEnd: '#38BDF8',
        kanjiGradStart: '#FAF7F2',
        kanjiGradEnd: '#D6D3D1',
        kanjiShadow: 'rgba(15, 23, 42, 0.65)',
        frameStroke: '#3B82F6',
        anchorFill: '#0F172A',
        anchorStroke: '#60A5FA',
        ruleGradStart: '#F59E0B',
        ruleGradEnd: '#60A5FA',
        emblemBg: '#1E293B',
        emblemBorder: '#334155',
        /** ダーク装丁・箔押しレザー図鑑用カラー */
        paperStart: '#1C2538',
        paperEnd: '#131A29',
        paperEdge: '#2D3A52',
        bookCover: '#2563EB',
        bookCoverEdge: '#1D4ED8',
        spineCrease: '#334155',
        goldAccent: '#F59E0B',
        goldSoft: '#FBBF24',
        ribbonFill: '#EF4444',
        ribbonShadow: '#B91C1C',
        subtitleInk: '#94A3B8',
      },
    },
  },

  /** カテゴリー横スライド・ハードカバー図鑑本棚カルーセル用トークン */
  categoryCarousel: {
    sectionOuter: 'w-full pt-3 pb-1',
    panel:
      'w-full bg-gradient-to-b from-[#FBF9F5] to-[#F6F2EA] dark:from-[#141B2B] dark:to-[#101624] border border-[#E5DEC9] dark:border-[#242E42] rounded-xl px-3 sm:px-4 pt-3 pb-3.5 shadow-[0_1px_3px_rgba(28,25,23,0.06)] dark:shadow-[0_2px_6px_rgba(0,0,0,0.35)]',
    headerRow: 'flex items-center justify-between gap-3 mb-2.5',
    headingGroup: 'flex items-center gap-2 min-w-0',
    headingIcon: 'text-[#B45309] dark:text-[#FBBF24] shrink-0',
    headingLabel: 'font-display text-xs font-semibold tracking-tight text-[#57534E] dark:text-[#94A3B8] shrink-0',
    headingDivider: 'text-[#D6CEBE] dark:text-[#334155] select-none shrink-0',
    activeCaption: 'font-sans text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9] truncate',
    volumeCountText: 'hidden sm:inline font-mono text-[11px] tabular-nums text-[#78716C] dark:text-[#64748B] shrink-0',
    navControls: 'flex items-center gap-1.5 shrink-0',
    navButton:
      'inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#E2D9C8] dark:border-[#242E42] bg-[#FFFFFF] dark:bg-[#1A2233] hover:bg-[#F3ECE0] dark:hover:bg-[#243047] text-[#1C1917] dark:text-[#F1F5F9] transition-colors duration-150 ease-out cursor-pointer disabled:opacity-35 disabled:hover:bg-[#FFFFFF] dark:disabled:hover:bg-[#1A2233] disabled:cursor-not-allowed',
    viewport: 'relative w-full',
    track:
      'no-scrollbar flex flex-row flex-nowrap items-end gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pt-2.5 pb-2 px-0.5 select-none',
    trackDragging: 'cursor-grabbing scroll-auto',
    trackIdle: 'cursor-grab',
    fadeLeft:
      'pointer-events-none absolute inset-y-0 left-0 w-7 z-20 bg-gradient-to-r from-[#F9F6F0] dark:from-[#121928] to-transparent transition-opacity duration-150',
    fadeRight:
      'pointer-events-none absolute inset-y-0 right-0 w-7 z-20 bg-gradient-to-l from-[#F9F6F0] dark:from-[#121928] to-transparent transition-opacity duration-150',
    fadeVisible: 'opacity-100',
    fadeHidden: 'opacity-0',
    /** 本棚の棚板ライン（本の列を視覚的に支える） */
    shelfLedge:
      'w-full h-2 rounded-full bg-gradient-to-b from-[#E7DEC9] via-[#D8CCB4] to-[#C8B99E] dark:from-[#263147] dark:via-[#1C2538] dark:to-[#121826] shadow-[0_2px_4px_rgba(28,25,23,0.12)] dark:shadow-[0_2px_6px_rgba(0,0,0,0.45)]',
    /** ハードカバー本カード（左側が背表紙・右側が角丸小口・下部にページ厚み） */
    cardBase:
      'group relative flex flex-col w-[118px] sm:w-[130px] shrink-0 snap-start rounded-r-xl rounded-l-[4px] border overflow-visible text-left transition-transform duration-150 ease-out cursor-pointer hover:-translate-y-1',
    cardActive:
      '-translate-y-1 bg-[#FFFFFF] dark:bg-[#182236] border-[#2563EB] dark:border-[#60A5FA] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.24),0_2px_4px_rgba(28,25,23,0.08)] dark:shadow-[0_8px_18px_-4px_rgba(59,130,246,0.34)]',
    cardIdle:
      'bg-[#FFFDFA] dark:bg-[#141B2B] border-[#DDD3C2] dark:border-[#2A354D] hover:border-[#B6A78E] dark:hover:border-[#475569] shadow-[0_2px_6px_rgba(28,25,23,0.08)] dark:shadow-[0_3px_8px_rgba(0,0,0,0.36)]',
    /** 本体の表紙コンテナ（背表紙ストリップ＋表紙本文） */
    bookBody: 'relative flex flex-row w-full rounded-tr-[11px] rounded-tl-[3px] overflow-hidden',
    /** 左端の布張り背表紙と折れ目グルーヴ */
    bookSpine:
      'relative w-[10px] shrink-0 border-r border-[#0F172A]/12 dark:border-[#000000]/35',
    bookSpineHighlight:
      'absolute inset-y-0 left-[2px] w-[1px] bg-[#FFFFFF]/45 dark:bg-[#FFFFFF]/18',
    /** 表紙コンテンツ内側 */
    bookCoverInner: 'flex-1 min-w-0 flex flex-col p-1.5',
    /** 表紙の図版窓（額縁ヘアライン付き） */
    artworkFrame:
      'relative w-full aspect-[120/68] rounded-[6px] overflow-hidden border border-[#E2D9C8] dark:border-[#2A354D] mb-1.5',
    artworkSvg:
      'w-full h-full block transition-transform duration-200 ease-out group-hover:scale-[1.04]',
    /** 表紙下部タイトル・件数帯 */
    cardFooter: 'flex items-center justify-between gap-1 px-0.5 pb-0.5 min-w-0',
    cardLabelActive:
      'font-sans text-xs font-bold text-[#1D4ED8] dark:text-[#93C5FD] truncate',
    cardLabelIdle:
      'font-sans text-xs font-semibold text-[#1C1917] dark:text-[#E2E8F0] truncate',
    cardCountActive:
      'font-mono text-[10px] font-semibold tabular-nums text-[#2563EB] dark:text-[#60A5FA] shrink-0',
    cardCountIdle:
      'font-mono text-[10px] tabular-nums text-[#78716C] dark:text-[#94A3B8] shrink-0',
    /** 本の下側に見える重なったページ小口（紙束の厚み表現） */
    bookPageEdges:
      'w-full h-[6px] rounded-br-[10px] rounded-bl-[2px] border-t border-[#E5DAC8] dark:border-[#2A354D] bg-gradient-to-b from-[#F5EFE2] via-[#FDFBF7] to-[#E6DBC8] dark:from-[#232E44] dark:via-[#2C3954] dark:to-[#1B2436] flex flex-col justify-evenly px-1.5',
    bookPageLeafLine: 'w-full h-[1px] bg-[#D6C7B2]/75 dark:bg-[#475569]/55',
    /** 選択中の本に掛かる栞（しおり）リボン */
    bookmarkRibbon:
      'pointer-events-none absolute -top-2 right-2.5 z-10 w-3.5 h-5 drop-shadow-[0_1px_2px_rgba(15,23,42,0.25)]',
    bookmarkRibbonFill: 'fill-[#DC2626] dark:fill-[#EF4444]',
    bookmarkRibbonStroke: 'stroke-[#991B1B] dark:stroke-[#FCA5A5]',
  },

  /** カテゴリー専用SVGアートワークおよびハードカバー背表紙用カラーパレット（全17種・ライト/ダーク対応） */
  categoryArtworkPalettes: {
    all: { bgStart: '#EFF6FF', bgEnd: '#DBEAFE', darkBgStart: '#172554', darkBgEnd: '#1E293B', primary: '#2563EB', secondary: '#0EA5E9', accent: '#F59E0B', stroke: '#1E3A8A', darkStroke: '#93C5FD', spineClass: 'bg-[#1D4ED8] dark:bg-[#2563EB]' },
    interface: { bgStart: '#EEF2FF', bgEnd: '#E0E7FF', darkBgStart: '#1E1B4B', darkBgEnd: '#1E293B', primary: '#4F46E5', secondary: '#6366F1', accent: '#38BDF8', stroke: '#312E81', darkStroke: '#A5B4FC', spineClass: 'bg-[#4338CA] dark:bg-[#4F46E5]' },
    technology: { bgStart: '#ECFEFF', bgEnd: '#CFFAFE', darkBgStart: '#083344', darkBgEnd: '#0F172A', primary: '#0891B2', secondary: '#06B6D4', accent: '#F59E0B', stroke: '#164E63', darkStroke: '#67E8F9', spineClass: 'bg-[#0E7490] dark:bg-[#0891B2]' },
    ecommerce: { bgStart: '#FFF7ED', bgEnd: '#FFEDD5', darkBgStart: '#431407', darkBgEnd: '#1E293B', primary: '#EA580C', secondary: '#F97316', accent: '#10B981', stroke: '#7C2D12', darkStroke: '#FDBA74', spineClass: 'bg-[#C2410C] dark:bg-[#EA580C]' },
    media: { bgStart: '#FDF2F8', bgEnd: '#FCE7F3', darkBgStart: '#500724', darkBgEnd: '#1E293B', primary: '#DB2777', secondary: '#EC4899', accent: '#8B5CF6', stroke: '#831843', darkStroke: '#F9A8D4', spineClass: 'bg-[#BE185D] dark:bg-[#DB2777]' },
    communication: { bgStart: '#F0F9FF', bgEnd: '#E0F2FE', darkBgStart: '#0C4A6E', darkBgEnd: '#0F172A', primary: '#0284C7', secondary: '#38BDF8', accent: '#22C55E', stroke: '#075985', darkStroke: '#7DD3FC', spineClass: 'bg-[#0369A1] dark:bg-[#0284C7]' },
    social: { bgStart: '#FFF1F2', bgEnd: '#FFE4E6', darkBgStart: '#4C0519', darkBgEnd: '#1E293B', primary: '#E11D48', secondary: '#FB7185', accent: '#3B82F6', stroke: '#881337', darkStroke: '#FDA4AF', spineClass: 'bg-[#BE123C] dark:bg-[#E11D48]' },
    security: { bgStart: '#ECFDF5', bgEnd: '#D1FAE5', darkBgStart: '#022C22', darkBgEnd: '#0F172A', primary: '#059669', secondary: '#10B981', accent: '#3B82F6', stroke: '#064E3B', darkStroke: '#6EE7B7', spineClass: 'bg-[#047857] dark:bg-[#059669]' },
    creative: { bgStart: '#F5F3FF', bgEnd: '#EDE9FE', darkBgStart: '#2E1065', darkBgEnd: '#1E293B', primary: '#7C3AED', secondary: '#A855F7', accent: '#F43F5E', stroke: '#4C1D95', darkStroke: '#C4B5FD', spineClass: 'bg-[#6D28D9] dark:bg-[#7C3AED]' },
    business: { bgStart: '#F8FAFC', bgEnd: '#E2E8F0', darkBgStart: '#1E293B', darkBgEnd: '#0F172A', primary: '#0F766E', secondary: '#2563EB', accent: '#D97706', stroke: '#1E293B', darkStroke: '#94A3B8', spineClass: 'bg-[#0F766E] dark:bg-[#0D9488]' },
    medical: { bgStart: '#FEF2F2', bgEnd: '#FEE2E2', darkBgStart: '#450A0A', darkBgEnd: '#1E293B', primary: '#DC2626', secondary: '#EF4444', accent: '#0EA5E9', stroke: '#7F1D1D', darkStroke: '#FCA5A5', spineClass: 'bg-[#B91C1C] dark:bg-[#DC2626]' },
    education: { bgStart: '#FEFCE8', bgEnd: '#FEF3C7', darkBgStart: '#422006', darkBgEnd: '#1E293B', primary: '#D97706', secondary: '#F59E0B', accent: '#2563EB', stroke: '#78350F', darkStroke: '#FCD34D', spineClass: 'bg-[#B45309] dark:bg-[#D97706]' },
    nature: { bgStart: '#F0FDF4', bgEnd: '#DCFCE7', darkBgStart: '#052E16', darkBgEnd: '#0F172A', primary: '#16A34A', secondary: '#22C55E', accent: '#F59E0B', stroke: '#14532D', darkStroke: '#86EFAC', spineClass: 'bg-[#15803D] dark:bg-[#16A34A]' },
    creatures: { bgStart: '#F0FDFA', bgEnd: '#CCFBF1', darkBgStart: '#042F2E', darkBgEnd: '#0F172A', primary: '#0D9488', secondary: '#14B8A6', accent: '#F97316', stroke: '#134E4A', darkStroke: '#5EEAD4', spineClass: 'bg-[#0F766E] dark:bg-[#14B8A6]' },
    lifestyle: { bgStart: '#FFFBEB', bgEnd: '#FDE68A', darkBgStart: '#451A03', darkBgEnd: '#1E293B', primary: '#B45309', secondary: '#D97706', accent: '#E11D48', stroke: '#78350F', darkStroke: '#FDE68A', spineClass: 'bg-[#92400E] dark:bg-[#B45309]' },
    mobility: { bgStart: '#EFF6FF', bgEnd: '#E0F2FE', darkBgStart: '#172554', darkBgEnd: '#0F172A', primary: '#1D4ED8', secondary: '#0284C7', accent: '#EF4444', stroke: '#1E3A8A', darkStroke: '#93C5FD', spineClass: 'bg-[#1E40AF] dark:bg-[#2563EB]' },
    gaming: { bgStart: '#FAF5FF', bgEnd: '#F3E8FF', darkBgStart: '#3B0764', darkBgEnd: '#0F172A', primary: '#9333EA', secondary: '#6366F1', accent: '#10B981', stroke: '#581C87', darkStroke: '#D8B4FE', spineClass: 'bg-[#7E22CE] dark:bg-[#9333EA]' },
  },

  /** ページネーションバー用デザイントークン（全画面幅で1行に収まるスマート設計） */
  pagination: {
    container:
      'w-full flex flex-row flex-nowrap items-center justify-between gap-2 px-3 py-1.5 bg-[#FFFFFF] dark:bg-[#131926] border border-[#E2E6EC] dark:border-[#242E42] rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.05)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.3)]',
    summaryGroup:
      'flex items-center gap-1 min-w-0 shrink-0 text-xs text-[#64748B] dark:text-[#94A3B8] whitespace-nowrap',
    summaryRange: 'font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#F1F5F9]',
    summaryDivider: 'text-[#CBD5E1] dark:text-[#334155] select-none',
    summaryTotal: 'font-mono tabular-nums',
    summaryUnit: 'hidden sm:inline font-sans ml-0.5',
    controlsGroup: 'flex items-center gap-1 shrink-0',
    arrowButton:
      'inline-flex items-center justify-center w-8 h-8 rounded-lg border border-transparent hover:border-[#E2E6EC] dark:hover:border-[#242E42] bg-transparent hover:bg-[#F1F4F8] dark:hover:bg-[#1A2233] text-[#0F172A] dark:text-[#F1F5F9] transition-colors duration-150 ease-out cursor-pointer disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:border-transparent disabled:cursor-not-allowed',
    prevButtonOrder: 'order-1',
    nextButtonOrder: 'order-3',
    pageStrip:
      'order-2 hidden sm:flex items-center gap-0.5 px-0.5 py-0.5 rounded-lg bg-[#F1F4F8]/80 dark:bg-[#0B0F17]/60 border border-[#E2E6EC]/80 dark:border-[#242E42]/80',
    pageButtonBase:
      'inline-flex items-center justify-center min-w-[28px] h-7 px-1.5 rounded-md font-mono text-xs tabular-nums transition-colors duration-150 ease-out cursor-pointer',
    pageButtonActive:
      'bg-[#2563EB] dark:bg-[#3B82F6] text-[#FFFFFF] font-semibold shadow-[0_1px_2px_rgba(37,99,235,0.28)]',
    pageButtonIdle:
      'bg-transparent hover:bg-[#FFFFFF] dark:hover:bg-[#1A2233] text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9]',
    ellipsis:
      'inline-flex items-center justify-center w-5 h-7 text-xs text-[#64748B] dark:text-[#64748B] select-none',
    jumpSelectWrapper:
      'relative inline-flex items-center order-2 sm:order-4 sm:ml-1',
    jumpSelect:
      'appearance-none h-8 pl-2.5 pr-6 rounded-lg border border-[#E2E6EC] dark:border-[#242E42] bg-[#F1F4F8] dark:bg-[#1A2233] hover:bg-[#E2E8F0] dark:hover:bg-[#243047] text-[#0F172A] dark:text-[#F1F5F9] font-mono text-xs font-medium tabular-nums transition-colors duration-150 ease-out cursor-pointer',
    jumpSelectIcon:
      'pointer-events-none absolute right-1.5 text-[#64748B] dark:text-[#94A3B8]',
  },

  /** SVGアイコン全体およびパーツ単位のホバー／クリック用アニメーションクラスマップ */
  svgAnimations: {
    base: 'svg-anim-base',
    ambient: 'svg-anim-ambient',
    hover: {
      none: '',
      bounce: 'svg-anim-hover-bounce',
      float: 'svg-anim-hover-float',
      wiggle: 'svg-anim-hover-wiggle',
      pulse: 'svg-anim-hover-pulse',
      spin: 'svg-anim-hover-spin',
      trace: 'svg-anim-hover-trace',
      cruiseRight: 'svg-anim-hover-cruise-right',
      sailCruise: 'svg-anim-hover-sail-cruise',
      glideNe: 'svg-anim-hover-glide-ne',
      trainCruise: 'svg-anim-hover-train-cruise',
      mapPan: 'svg-anim-hover-map-pan',
      pawStamp: 'svg-anim-hover-paw-stamp',
      horseGallop: 'svg-anim-hover-horse-gallop',
      elephantWalk: 'svg-anim-hover-elephant-walk',
      stagBound: 'svg-anim-hover-stag-bound',
      penguinWaddle: 'svg-anim-hover-penguin-waddle',
    },
    click: {
      none: '',
      pop: 'svg-anim-click-pop',
      spinFull: 'svg-anim-click-spin-full',
      flip180: 'svg-anim-click-flip-180',
      ring: 'svg-anim-click-ring',
      launch: 'svg-anim-click-launch',
      pulseBurst: 'svg-anim-click-pulse-burst',
      draw: 'svg-anim-click-draw',
      driveThroughRight: 'svg-anim-click-drive-through',
      flyThroughNe: 'svg-anim-click-fly-through-ne',
      expressSurge: 'svg-anim-click-express-surge',
      pinGuideDrop: 'svg-anim-click-pin-guide-drop',
    },
    part: {
      none: '',
      needleSeek: 'svg-part-needle-seek',
      spinCw: 'svg-part-spin-cw',
      spinCwOnce: 'svg-part-spin-cw-once',
      spinCcw: 'svg-part-spin-ccw',
      shutter: 'svg-part-shutter',
      liftUp: 'svg-part-lift-up',
      liftUpLoop: 'svg-part-lift-up-loop',
      dropDown: 'svg-part-drop-down',
      slideRight: 'svg-part-slide-right',
      slideLeft: 'svg-part-slide-left',
      steamRise: 'svg-part-steam-rise',
      rainFall: 'svg-part-rain-fall',
      waveSway: 'svg-part-wave-sway',
      flapLeft: 'svg-part-flap-left',
      flapRight: 'svg-part-flap-right',
      swing: 'svg-part-swing',
      swingOnce: 'svg-part-swing-once',
      seeSaw: 'svg-part-see-saw',
      heartbeat: 'svg-part-heartbeat',
      blink: 'svg-part-blink',
      cursorBlink: 'svg-part-cursor-blink',
      signalRipple: 'svg-part-signal-ripple',
      dotHop: 'svg-part-dot-hop',
      dartShoot: 'svg-part-dart-shoot',
      sparkle: 'svg-part-sparkle',
      expandOut: 'svg-part-expand-out',
      strokeDraw: 'svg-part-stroke-draw',
      scribble: 'svg-part-scribble',
      growY: 'svg-part-grow-y',
      keyTurn: 'svg-part-key-turn',
      trafficFlow: 'svg-part-traffic-flow',
      railFlow: 'svg-part-rail-flow',
      wheelRoll: 'svg-part-wheel-roll',
      exhaustStream: 'svg-part-exhaust-stream',
      beaconPulse: 'svg-part-beacon-pulse',
      motionArcLeft: 'svg-part-motion-arc-left',
      motionArcRight: 'svg-part-motion-arc-right',
      motionSplashUp: 'svg-part-motion-splash-up',
      motionTrailLeft: 'svg-part-motion-trail-left',
      motionRippleOut: 'svg-part-motion-ripple-out',
      lampGlow: 'svg-part-lamp-glow',
      lampBeam: 'svg-part-lamp-beam',
      heartRay: 'svg-part-heart-ray',
      pawSquish: 'svg-part-paw-squish',
      clawPeek: 'svg-part-claw-peek',
      pawStepA: 'svg-part-paw-step-a',
      pawStepB: 'svg-part-paw-step-b',
      gallopFront: 'svg-part-gallop-front',
      gallopHind: 'svg-part-gallop-hind',
      dolphinLeap: 'svg-part-dolphin-leap',
      eagleWingLeft: 'svg-part-eagle-wing-left',
      eagleWingRight: 'svg-part-eagle-wing-right',
      eagleBodyLift: 'svg-part-eagle-body-lift',
      elephantTrunk: 'svg-part-elephant-trunk',
      elephantEar: 'svg-part-elephant-ear',
      stagAntler: 'svg-part-stag-antler',
      koiUndulate: 'svg-part-koi-undulate',
      koiFinLeft: 'svg-part-koi-fin-left',
      koiFinRight: 'svg-part-koi-fin-right',
      koiSwimThrough: 'svg-part-koi-swim-through',
      koiTailWag: 'svg-part-koi-tail-wag',
      penguinFlipperL: 'svg-part-penguin-flipper-l',
      penguinFlipperR: 'svg-part-penguin-flipper-r',
      sunriseGrow: 'svg-part-sunrise-grow',
      sunriseRay: 'svg-part-sunrise-ray',
      snowSpin: 'svg-part-snow-spin',
      leafRustle: 'svg-part-leaf-rustle',
      breezeFlow: 'svg-part-breeze-flow',
      horseGallopThrough: 'svg-part-horse-gallop-through',
      ecgAfterglow: 'svg-part-ecg-afterglow',
      ecgSweepBeam: 'svg-part-ecg-sweep-beam',
      ecgSweepDot: 'svg-part-ecg-sweep-dot',
      gradCapToss: 'svg-part-grad-cap-toss',
      gradConfetti: 'svg-part-grad-confetti',
      bookPageFlip: 'svg-part-book-page-flip',
      bookLineRead: 'svg-part-book-line-read',
      atomElectronOrbit: 'svg-part-atom-electron-orbit',
      flaskBubbleRise: 'svg-part-flask-bubble-rise',
      flaskLiquidBoil: 'svg-part-flask-liquid-boil',
      bulbIgnite: 'svg-part-bulb-ignite',
      ideaRayBurst: 'svg-part-idea-ray-burst',
      pencilWriteMove: 'svg-part-pencil-write-move',
      pencilInkTrace: 'svg-part-pencil-ink-trace',
      awardStarGleam: 'svg-part-award-star-gleam',
      ribbonFlutterL: 'svg-part-ribbon-flutter-l',
      ribbonFlutterR: 'svg-part-ribbon-flutter-r',
      calcKeyPress: 'svg-part-calc-key-press',
      calcDisplayFlash: 'svg-part-calc-display-flash',
      focusLockIn: 'svg-part-focus-lock-in',
      scanBeamY: 'svg-part-scan-beam-y',
      faderSlideA: 'svg-part-fader-slide-a',
      faderSlideB: 'svg-part-fader-slide-b',
      toggleThumbSlide: 'svg-part-toggle-thumb-slide',
      gearSpinSlow: 'svg-part-gear-spin-slow',
      uploadStream: 'svg-part-upload-stream',
      circuitPulse: 'svg-part-circuit-pulse',
      batteryChargeBar: 'svg-part-battery-charge-bar',
      cartItemDrop: 'svg-part-cart-item-drop',
      cartBounceLoad: 'svg-part-cart-bounce-load',
      truckDriveThrough: 'svg-part-truck-drive-through',
      giftLidPop: 'svg-part-gift-lid-pop',
      receiptPrintLine: 'svg-part-receipt-print-line',
      coinDropSlot: 'svg-part-coin-drop-slot',
      cardScanSwipe: 'svg-part-card-scan-swipe',
      speakerThump: 'svg-part-speaker-thump',
      signalWaveOut: 'svg-part-signal-wave-out',
      eqBarA: 'svg-part-eq-bar-a',
      eqBarB: 'svg-part-eq-bar-b',
      eqBarC: 'svg-part-eq-bar-c',
      recLedBlink: 'svg-part-rec-led-blink',
      envelopeFlapOpen: 'svg-part-envelope-flap-open',
      letterPeekUp: 'svg-part-letter-peek-up',
      typingDotBounce: 'svg-part-typing-dot-bounce',
      phoneRingVib: 'svg-part-phone-ring-vib',
      globeMeridianSpin: 'svg-part-globe-meridian-spin',
      planeSendThrough: 'svg-part-plane-send-through',
      shackleLockSnap: 'svg-part-shackle-lock-snap',
      shackleUnlockOpen: 'svg-part-shackle-unlock-open',
      folderDocPeek: 'svg-part-folder-doc-peek',
      eyeLookAround: 'svg-part-eye-look-around',
      eyeBlinkNatural: 'svg-part-eye-blink-natural',
      trashLidOpen: 'svg-part-trash-lid-open',
      trashPaperDrop: 'svg-part-trash-paper-drop',
      keyUnlockTurn: 'svg-part-key-unlock-turn',
      apertureSnap: 'svg-part-aperture-snap',
      swatchFanMid: 'svg-part-swatch-fan-mid',
      swatchFanBack: 'svg-part-swatch-fan-back',
      prismRayOut: 'svg-part-prism-ray-out',
      brushSweep: 'svg-part-brush-sweep',
      scaleBeamTilt: 'svg-part-scale-beam-tilt',
      scalePanLeft: 'svg-part-scale-pan-left',
      scalePanRight: 'svg-part-scale-pan-right',
      ganttGrowX: 'svg-part-gantt-grow-x',
      arrowStrikeIn: 'svg-part-arrow-strike-in',
      barRiseLoop: 'svg-part-bar-rise-loop',
      hourglassFlip: 'svg-part-hourglass-flip',
      sandFall: 'svg-part-sand-fall',
      soundLeakLeft: 'svg-part-sound-leak-left',
      soundLeakRight: 'svg-part-sound-leak-right',
      noteCycle1: 'svg-part-note-cycle-1',
      noteCycle2: 'svg-part-note-cycle-2',
      noteCycle3: 'svg-part-note-cycle-3',
      noteCycle4: 'svg-part-note-cycle-4',
      envelopeBodySettle: 'svg-part-envelope-body-settle',
      envelopeFlapUnseal: 'svg-part-envelope-flap-unseal',
      envelopeLetterRise: 'svg-part-envelope-letter-rise',
      chatStaticHide: 'svg-part-chat-static-hide',
      chatScrollRightA: 'svg-part-chat-scroll-right-a',
      chatScrollLeftB: 'svg-part-chat-scroll-left-b',
      chatScrollRightC: 'svg-part-chat-scroll-right-c',
      chatScrollLeftD: 'svg-part-chat-scroll-left-d',
      bellDomeSwing: 'svg-part-bell-dome-swing',
      bellClapperSwing: 'svg-part-bell-clapper-swing',
      checkBaseHide: 'svg-part-check-base-hide',
      greenCheckDraw: 'svg-part-green-check-draw',
      growthLineDraw: 'svg-part-growth-line-draw',
      growthArrowHead: 'svg-part-growth-arrow-head',
      growthAreaReveal: 'svg-part-growth-area-reveal',
      snsLikePop: 'svg-part-sns-like-pop',
      snsLikeRay: 'svg-part-sns-like-ray',
      snsThumbPop: 'svg-part-sns-thumb-pop',
      snsRepostSpin: 'svg-part-sns-repost-spin',
      snsFollowPlusPop: 'svg-part-sns-follow-plus-pop',
      fountainNibCalligraphy: 'svg-part-fountain-nib-calligraphy',
      fountainInkStroke: 'svg-part-fountain-ink-stroke',
      gameDpadTilt: 'svg-part-game-dpad-tilt',
      gameSwordSlash: 'svg-part-game-sword-slash',
      gameSlashArc: 'svg-part-game-slash-arc',
      gameShieldGuard: 'svg-part-game-shield-guard',
      gameDiceRoll: 'svg-part-game-dice-roll',
      gameCoinSpin: 'svg-part-game-coin-spin',
      gameJoystickTilt: 'svg-part-game-joystick-tilt',
      gameGhostFloat: 'svg-part-game-ghost-float',
      gameSlimeBounce: 'svg-part-game-slime-bounce',
      gameArrowDraw: 'svg-part-game-arrow-draw',
      gameDragonRoar: 'svg-part-game-dragon-roar',
      gameSkullRattle: 'svg-part-game-skull-rattle',
      gameMimicChomp: 'svg-part-game-mimic-chomp',
      gameHeroSwordRaise: 'svg-part-game-hero-sword-raise',
      gameRogueDash: 'svg-part-game-rogue-dash',
      gameBombPulse: 'svg-part-game-bomb-pulse',
      gameAxeCleave: 'svg-part-game-axe-cleave',
      gameBootDash: 'svg-part-game-boot-dash',
      clapperSnap: 'svg-part-clapper-snap',
      scissorSnipUpper: 'svg-part-scissor-snip-upper',
      scissorSnipLower: 'svg-part-scissor-snip-lower',
      flameFlicker: 'svg-part-flame-flicker',
      syringePlunge: 'svg-part-syringe-plunge',
      syringeDrop: 'svg-part-syringe-drop',
      snailGlide: 'svg-part-snail-glide',
      alarmClockRing: 'svg-part-alarm-clock-ring',
      swordClashLeft: 'svg-part-sword-clash-left',
      swordClashRight: 'svg-part-sword-clash-right',
      viewportRectExpand: 'svg-part-viewport-rect-expand',
      expandArrowNe: 'svg-part-expand-arrow-ne',
      expandArrowSw: 'svg-part-expand-arrow-sw',
      translateSwapA: 'svg-part-translate-swap-a',
      translateSwapB: 'svg-part-translate-swap-b',
      cctvHeadPan: 'svg-part-cctv-head-pan',
      cctvLedPanBlink: 'svg-part-cctv-led-pan-blink',
      handshakePump: 'svg-part-handshake-pump',
      gondolaCableRide: 'svg-part-gondola-cable-ride',
      viewportRectShrink: 'svg-part-viewport-rect-shrink',
      minimizeArrowSw: 'svg-part-minimize-arrow-sw',
      minimizeArrowNe: 'svg-part-minimize-arrow-ne',
      cableElectricFlow: 'svg-part-cable-electric-flow',
      repeatLoopCycle: 'svg-part-repeat-loop-cycle',
      keyDocTurn: 'svg-part-key-doc-turn',
      paintRollerStroke: 'svg-part-paint-roller-stroke',
      birdEnterHouse: 'svg-part-bird-enter-house',
      birdhouseWelcome: 'svg-part-birdhouse-welcome',
      minusBlink: 'svg-part-minus-blink',
      indexTabPulse: 'svg-part-index-tab-pulse',
      drawerSheetExpand: 'svg-part-drawer-sheet-expand',
      drawerPullUp: 'svg-part-drawer-pull-up',
      shredStripFlow: 'svg-part-shred-strip-flow',
      gavelStrike: 'svg-part-gavel-strike',
      gavelImpactRay: 'svg-part-gavel-impact-ray',
      scatterDot1: 'svg-part-scatter-dot-1',
      scatterDot2: 'svg-part-scatter-dot-2',
      scatterDot3: 'svg-part-scatter-dot-3',
      scatterDot4: 'svg-part-scatter-dot-4',
      scatterDot5: 'svg-part-scatter-dot-5',
      toothGleamStar: 'svg-part-tooth-gleam-star',
      toothEnamelSheen: 'svg-part-tooth-enamel-sheen',
      globeSpinMeridian1: 'svg-part-globe-spin-meridian-1',
      globeSpinMeridian2: 'svg-part-globe-spin-meridian-2',
      globeSpinMeridian3: 'svg-part-globe-spin-meridian-3',
      jellyfishBellPulse: 'svg-part-jellyfish-bell-pulse',
      innerFillBlink: 'svg-part-inner-fill-blink',
      faderKnobUp: 'svg-part-fader-knob-up',
      faderKnobDown: 'svg-part-fader-knob-down',
      faderStemShrinkMid: 'svg-part-fader-stem-shrink-mid',
      faderStemGrowMid: 'svg-part-fader-stem-grow-mid',
      faderStemGrowShort: 'svg-part-fader-stem-grow-short',
      faderStemShrinkLong: 'svg-part-fader-stem-shrink-long',
      carouselSlideX: 'svg-part-carousel-slide-x',
      carouselSlideY: 'svg-part-carousel-slide-y',
      alignSnapRight: 'svg-part-align-snap-right',
      alignSnapLeft: 'svg-part-align-snap-left',
      alignSnapUp: 'svg-part-align-snap-up',
      alignSnapDown: 'svg-part-align-snap-down',
      rotateStep90: 'svg-part-rotate-step-90',
      resizeDiagPulse: 'svg-part-resize-diag-pulse',
      cloudGearSpin: 'svg-part-cloud-gear-spin',
      cornerGearBl: 'svg-part-corner-gear-bl',
      cornerGearBr: 'svg-part-corner-gear-br',
      cornerSyncBr: 'svg-part-corner-sync-br',
      metronomeTick: 'svg-part-metronome-tick',
      rockingChairSlow: 'svg-part-rocking-chair-slow',
      flagWaveLeft: 'svg-part-flag-wave-left',
      golfFlagSway: 'svg-part-golf-flag-sway',
      carouselStreamX1: 'svg-part-carousel-stream-x-1',
      carouselStreamX2: 'svg-part-carousel-stream-x-2',
      carouselStreamX3: 'svg-part-carousel-stream-x-3',
      carouselStreamY1: 'svg-part-carousel-stream-y-1',
      carouselStreamY2: 'svg-part-carousel-stream-y-2',
      carouselStreamY3: 'svg-part-carousel-stream-y-3',
      cornerExpandTl: 'svg-part-corner-expand-tl',
      cornerExpandTr: 'svg-part-corner-expand-tr',
      cornerExpandBl: 'svg-part-corner-expand-bl',
      cornerExpandBr: 'svg-part-corner-expand-br',
      cornerContractTl: 'svg-part-corner-contract-tl',
      cornerContractTr: 'svg-part-corner-contract-tr',
      cornerContractBl: 'svg-part-corner-contract-bl',
      cornerContractBr: 'svg-part-corner-contract-br',
    },
    origin: {
      self: 'svg-origin-self',
      viewbox: 'svg-origin-viewbox',
      top: 'svg-origin-top',
      bottom: 'svg-origin-bottom',
      left: 'svg-origin-left',
      right: 'svg-origin-right',
      topLeft: 'svg-origin-top-left',
      bottomLeft: 'svg-origin-bottom-left',
    },
    delay: {
      0: 'svg-delay-0',
      1: 'svg-delay-1',
      2: 'svg-delay-2',
      3: 'svg-delay-3',
    },
  },
} as const;

export type SvgHoverAnimationId = keyof typeof GLOBAL_THEME.svgAnimations.hover;
export type SvgClickAnimationId = keyof typeof GLOBAL_THEME.svgAnimations.click;
export type SvgPartAnimationId = keyof typeof GLOBAL_THEME.svgAnimations.part;
export type SvgOriginId = keyof typeof GLOBAL_THEME.svgAnimations.origin;
export type SvgDelayStep = keyof typeof GLOBAL_THEME.svgAnimations.delay;
