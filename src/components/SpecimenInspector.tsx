import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Download,
  Image as ImageIcon,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import { svgAnimationResolver } from '../data/svgAnimations';
import {
  ExportCodeFormat,
  SvgIconAsset,
  SvgLinecap,
  SvgRenderOptions,
} from '../domain/SvgIconAsset';
import { GLOBAL_THEME, PreviewBackdropId } from '../theme/theme';
import { ThemeMode } from '../services/PreferencesRepository';
import { AnimatedSvgCodeGenerator } from '../services/AnimatedSvgCodeGenerator';
import { AdSenseBanner } from './AdSenseBanner';
import { InspectorColorPicker } from './InspectorColorPicker';
import { SvgRenderer } from './SvgRenderer';

/**
 * 選択したSVGアイコンの詳細確認・リアルタイムカスタマイズ・コード表示・
 * コピー・SVG/PNGダウンロードを行う標本インスペクターパネル。
 */

export interface SpecimenInspectorProps {
  readonly asset: SvgIconAsset;
  readonly categoryLabel: string;
  readonly options: SvgRenderOptions;
  readonly themeMode: ThemeMode;
  readonly isFavorite: boolean;
  readonly isMobileOpen: boolean;
  readonly hasPreviewColorOverride: boolean;
  readonly onUpdateOptions: (partial: Partial<SvgRenderOptions>) => void;
  readonly onClearPreviewColorOverride: () => void;
  readonly onResetOptions: () => void;
  readonly onCopyCode: (asset: SvgIconAsset, format: ExportCodeFormat) => Promise<void>;
  readonly onDownloadSvg: (asset: SvgIconAsset) => void;
  readonly onDownloadPng: (asset: SvgIconAsset, pixelSize: number) => Promise<void>;
  readonly onToggleFavorite: (assetId: string) => void;
  readonly onCloseMobile: () => void;
}

const CODE_TABS: readonly { readonly id: ExportCodeFormat; readonly label: string }[] = [
  { id: 'svg', label: 'SVG' },
  { id: 'animatedSvg', label: 'アニメSVG' },
  { id: 'jsx', label: 'React JSX' },
  { id: 'dataUri', label: 'Data URI' },
];

/** 自己完結型アニメーションSVGコード生成インスタンス */
const animatedSvgCodeGenerator = new AnimatedSvgCodeGenerator();

const LINECAP_OPTIONS: readonly { readonly id: SvgLinecap; readonly label: string }[] = [
  { id: 'round', label: '丸端' },
  { id: 'butt', label: '平端' },
  { id: 'square', label: '角端' },
];

const PNG_SIZES: readonly number[] = [128, 256, 512];

const BACKDROP_LIST = Object.values(GLOBAL_THEME.previewBackdrops);

export const SpecimenInspector: React.FC<SpecimenInspectorProps> = ({
  asset,
  categoryLabel,
  options,
  themeMode,
  isFavorite,
  isMobileOpen,
  hasPreviewColorOverride,
  onUpdateOptions,
  onClearPreviewColorOverride,
  onResetOptions,
  onCopyCode,
  onDownloadSvg,
  onDownloadPng,
  onToggleFavorite,
  onCloseMobile,
}) => {
  const [codeFormat, setCodeFormat] = useState<ExportCodeFormat>('svg');
  const [backdropId, setBackdropId] = useState<PreviewBackdropId>('checker');
  const [pngSize, setPngSize] = useState<number>(256);
  const [copiedLocal, setCopiedLocal] = useState<boolean>(false);
  const [copiedAnimLocal, setCopiedAnimLocal] = useState<boolean>(false);
  const [isExportingPng, setIsExportingPng] = useState<boolean>(false);
  const [isStageHovered, setIsStageHovered] = useState<boolean>(false);
  const [stageClickTrigger, setStageClickTrigger] = useState<number>(0);
  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return true;
    }
    try {
      return window.matchMedia('(min-width: 1024px)').matches;
    } catch {
      return true;
    }
  });

  /** デスクトップ固定表示とモバイルシートで広告ユニットが二重マウントされないよう画面幅を監視 */
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    let mediaQuery: MediaQueryList | null = null;
    try {
      mediaQuery = window.matchMedia('(min-width: 1024px)');
      const handleChange = (event: MediaQueryListEvent): void => {
        setIsDesktopViewport(event.matches);
      };
      setIsDesktopViewport(mediaQuery.matches);
      if (typeof mediaQuery.addEventListener === 'function') {
        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery?.removeEventListener('change', handleChange);
      }
      mediaQuery.addListener(handleChange);
      return () => mediaQuery?.removeListener(handleChange);
    } catch {
      return undefined;
    }
  }, []);

  const activeBackdrop = GLOBAL_THEME.previewBackdrops[backdropId];
  const animationProfile = useMemo(() => svgAnimationResolver.resolve(asset), [asset]);

  /** プレビュー背景および現在のダーク／ライトテーマに応じた表示色の解決 */
  const previewOptions = useMemo<SvgRenderOptions>(() => {
    const backdropDefaultColor =
      themeMode === 'dark'
        ? activeBackdrop.darkDefaultIconColor
        : activeBackdrop.defaultIconColor;
    const resolvedColor =
      options.color === 'currentColor' ? backdropDefaultColor : options.color;
    return {
      ...options,
      color: resolvedColor,
    };
  }, [options, themeMode, activeBackdrop.defaultIconColor, activeBackdrop.darkDefaultIconColor]);

  /** 現在のカスタマイズ設定に基づくリアルタイムコード文字列 */
  const formattedCode = useMemo(() => {
    try {
      if (codeFormat === 'animatedSvg') {
        return animatedSvgCodeGenerator.generate(asset, animationProfile, options);
      }
      return asset.formatCode(codeFormat, options);
    } catch {
      return '<!-- コードの生成中にエラーが発生しました -->';
    }
  }, [asset, animationProfile, codeFormat, options]);

  const handleCopyClick = async (): Promise<void> => {
    await onCopyCode(asset, codeFormat);
    setCopiedLocal(true);
    window.setTimeout(() => setCopiedLocal(false), 1600);
  };

  /** プレビューステージ直下から1クリックで自己完結型アニメーションSVGコードをコピー */
  const handleQuickCopyAnimatedSvg = async (): Promise<void> => {
    await onCopyCode(asset, 'animatedSvg');
    setCopiedAnimLocal(true);
    window.setTimeout(() => setCopiedAnimLocal(false), 1600);
  };

  const handlePngClick = async (): Promise<void> => {
    setIsExportingPng(true);
    try {
      await onDownloadPng(asset, pngSize);
    } finally {
      setIsExportingPng(false);
    }
  };

  const styleLabel =
    asset.styleVariant === 'duotone'
      ? 'デュオトーン'
      : asset.styleVariant === 'solid'
        ? 'ソリッド'
        : 'ライン';

  const renderInspectorBody = (adSlotKey: string): React.ReactElement => (
    <div
      className={`${GLOBAL_THEME.surfaces.panel} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.radii.sheet} ${GLOBAL_THEME.spacing.panelPadding} flex flex-col ${GLOBAL_THEME.spacing.stackLoose} min-w-0 max-w-full`}
    >
      {/* ヘッダー: 名称・メタデータ・お気に入り/閉じる */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className={`${GLOBAL_THEME.typography.sectionTitle} ${GLOBAL_THEME.text.primary}`}>
            {asset.nameJa}
          </h2>
          <div
            className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1 ${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary}`}
          >
            <span className={GLOBAL_THEME.typography.tabular}>{asset.specimenCode}</span>
            <span aria-hidden="true">·</span>
            <span>{categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{styleLabel}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onToggleFavorite(asset.id)}
            aria-label={isFavorite ? 'お気に入り解除' : 'お気に入り登録'}
            aria-pressed={isFavorite}
            className={`inline-flex items-center justify-center ${GLOBAL_THEME.spacing.buttonIcon} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.surfaces.panelHover} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer ${
              isFavorite ? GLOBAL_THEME.text.favoriteActive : GLOBAL_THEME.text.secondary
            }`}
          >
            <Bookmark
              size={16}
              fill={isFavorite ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="インスペクターを閉じる"
            className={`lg:hidden inline-flex items-center justify-center ${GLOBAL_THEME.spacing.buttonIcon} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.text.secondary} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* プレビューステージ + アニメーション再生 + 背景切替 */}
      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={() => setStageClickTrigger((prev) => prev + 1)}
          onMouseEnter={() => setIsStageHovered(true)}
          onMouseLeave={() => setIsStageHovered(false)}
          aria-label={`${asset.nameJa}のクリックアニメーションを再生`}
          className={`relative w-full flex items-center justify-center ${GLOBAL_THEME.sizing.previewStageHeight} ${GLOBAL_THEME.radii.md} border ${GLOBAL_THEME.borders.hairline} ${activeBackdrop.containerClass} ${GLOBAL_THEME.motion.focusRing} overflow-hidden cursor-pointer`}
        >
          <SvgRenderer
            asset={asset}
            options={previewOptions}
            isHovered={isStageHovered}
            clickTrigger={stageClickTrigger}
          />
          <span
            className={`absolute bottom-2.5 right-3 ${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.typography.tabular} ${
              backdropId === 'dark' ? GLOBAL_THEME.text.inverse : GLOBAL_THEME.text.muted
            }`}
          >
            {options.size}×{options.size}px · viewBox {asset.viewBox}
          </span>
        </button>

        {/* アニメーション仕様の明示と手動再生・アニメコードコピーボタン */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted} min-w-0`}>
            ホバー: {animationProfile.hoverLabelJa} · クリック: {animationProfile.clickLabelJa}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setStageClickTrigger((prev) => prev + 1)}
              className={`inline-flex items-center gap-1 ${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.accent} hover:underline ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} ${GLOBAL_THEME.radii.sm} px-1.5 py-1 whitespace-nowrap shrink-0 cursor-pointer`}
            >
              <Play size={12} aria-hidden="true" />
              <span>動きを再生</span>
            </button>
            <button
              type="button"
              onClick={handleQuickCopyAnimatedSvg}
              className={`inline-flex items-center gap-1 ${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.surfaces.panelHover} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.text.primary} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} ${GLOBAL_THEME.radii.sm} px-2 py-1 whitespace-nowrap shrink-0 cursor-pointer`}
            >
              {copiedAnimLocal ? (
                <>
                  <Check size={12} aria-hidden="true" />
                  <span>コピー済み</span>
                </>
              ) : (
                <>
                  <Copy size={12} aria-hidden="true" />
                  <span>アニメをコピー</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div
          role="group"
          aria-label="プレビュー背景の切替"
          className={`grid grid-cols-4 gap-1 p-1 ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.radii.md} border ${GLOBAL_THEME.borders.hairline}`}
        >
          {BACKDROP_LIST.map((bg) => {
            const active = backdropId === bg.id;
            return (
              <button
                key={bg.id}
                type="button"
                onClick={() => setBackdropId(bg.id)}
                className={`${GLOBAL_THEME.typography.meta} py-1.5 px-1.5 ${GLOBAL_THEME.radii.sm} whitespace-nowrap truncate ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer ${
                  active
                    ? `${GLOBAL_THEME.surfaces.panel} ${GLOBAL_THEME.text.primary} font-semibold ${GLOBAL_THEME.shadows.subtle}`
                    : `${GLOBAL_THEME.text.secondary} hover:${GLOBAL_THEME.text.primary}`
                }`}
              >
                {bg.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 説明文およびキーワード一覧（クリーンな非ピルテキスト） */}
      <div className="flex flex-col gap-1.5">
        <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}>
          {asset.description}
        </p>
        <p className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted}`}>
          検索語: {asset.tags.join(' / ')}
        </p>
      </div>

      {/* リアルタイムカスタマイズ設定 */}
      <div className={`pt-4 border-t ${GLOBAL_THEME.borders.hairline} flex flex-col gap-4`}>
        <div className="flex items-center justify-between">
          <h3 className={`${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.primary}`}>
            カスタマイズ設定
          </h3>
          <button
            type="button"
            onClick={onResetOptions}
            className={`inline-flex items-center gap-1 ${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary} hover:${GLOBAL_THEME.text.primary} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} ${GLOBAL_THEME.radii.sm} px-1.5 py-1 cursor-pointer`}
          >
            <RotateCcw size={12} aria-hidden="true" />
            <span>初期値に戻す</span>
          </button>
        </div>

        {/* サイズスライダー */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="inspector-size-range"
              className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary}`}
            >
              出力サイズ
            </label>
            <span
              className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.typography.tabular} ${GLOBAL_THEME.text.primary}`}
            >
              {options.size}px
            </span>
          </div>
          <input
            id="inspector-size-range"
            type="range"
            min={20}
            max={128}
            step={4}
            value={options.size}
            onChange={(event) => onUpdateOptions({ size: Number(event.target.value) })}
            className={GLOBAL_THEME.controls.rangeInput}
          />
        </div>

        {/* 線幅スライダー */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="inspector-stroke-range"
              className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary}`}
            >
              線幅（stroke-width）
            </label>
            <span
              className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.typography.tabular} ${GLOBAL_THEME.text.primary}`}
            >
              {options.strokeWidth.toFixed(2)}px
            </span>
          </div>
          <input
            id="inspector-stroke-range"
            type="range"
            min={1}
            max={2.75}
            step={0.25}
            value={options.strokeWidth}
            onChange={(event) =>
              onUpdateOptions({ strokeWidth: Number(event.target.value) })
            }
            className={GLOBAL_THEME.controls.rangeInput}
          />
        </div>

        {/* プレビュー専用カラースウォッチ（基本・Tailwind CSS・Material Design） + 任意カラー選択 */}
        <InspectorColorPicker
          color={options.color}
          headingLabel="プレビュー専用カラー"
          onSelectColor={(nextColor) => onUpdateOptions({ color: nextColor })}
          onSyncWithCatalog={
            hasPreviewColorOverride ? onClearPreviewColorOverride : undefined
          }
        />

        {/* 線端形状とデュオトーン切替 */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="線端形状"
            className={`inline-flex items-center p-1 gap-1 ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.radii.md} border ${GLOBAL_THEME.borders.hairline}`}
          >
            {LINECAP_OPTIONS.map((cap) => {
              const active = options.linecap === cap.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => onUpdateOptions({ linecap: cap.id })}
                  className={`${GLOBAL_THEME.typography.meta} px-2.5 py-1 ${GLOBAL_THEME.radii.sm} whitespace-nowrap ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer ${
                    active
                      ? `${GLOBAL_THEME.surfaces.panel} ${GLOBAL_THEME.text.primary} font-semibold ${GLOBAL_THEME.shadows.subtle}`
                      : GLOBAL_THEME.text.secondary
                  }`}
                >
                  {cap.label}
                </button>
              );
            })}
          </div>

          {asset.hasDuotoneLayer() && (
            <button
              type="button"
              role="switch"
              aria-checked={options.duotoneEnabled}
              onClick={() =>
                onUpdateOptions({ duotoneEnabled: !options.duotoneEnabled })
              }
              className={`inline-flex items-center gap-2 px-3 py-1.5 ${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.radii.md} border ${
                options.duotoneEnabled
                  ? `${GLOBAL_THEME.borders.accent} ${GLOBAL_THEME.surfaces.accentTint} ${GLOBAL_THEME.text.accent} font-semibold`
                  : `${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.text.secondary}`
              } ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer whitespace-nowrap`}
            >
              <span>面塗りレイヤー: {options.duotoneEnabled ? 'オン' : 'オフ'}</span>
            </button>
          )}
        </div>
      </div>

      {/* コードプレビュー（SVG / React JSX / Data URI） */}
      <div className={`pt-4 border-t ${GLOBAL_THEME.borders.hairline} flex flex-col gap-2.5 min-w-0`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="tablist"
            aria-label="コード形式の選択"
            className={`inline-flex items-center p-1 gap-1 ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.radii.md} border ${GLOBAL_THEME.borders.hairline} max-w-full overflow-x-auto`}
          >
            {CODE_TABS.map((tab) => {
              const active = codeFormat === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCodeFormat(tab.id)}
                  className={`${GLOBAL_THEME.typography.meta} px-2.5 py-1.5 ${GLOBAL_THEME.radii.sm} whitespace-nowrap ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer ${
                    active
                      ? `${GLOBAL_THEME.surfaces.panel} ${GLOBAL_THEME.text.primary} font-semibold ${GLOBAL_THEME.shadows.subtle}`
                      : GLOBAL_THEME.text.secondary
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCopyClick}
            className={`inline-flex items-center gap-1.5 ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.spacing.buttonSecondary} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.accentBg} ${GLOBAL_THEME.surfaces.accentBgHover} ${GLOBAL_THEME.text.inverse} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
          >
            {copiedLocal ? (
              <>
                <Check size={14} aria-hidden="true" />
                <span>コピー完了</span>
              </>
            ) : (
              <>
                <Copy size={14} aria-hidden="true" />
                <span>コードをコピー</span>
              </>
            )}
          </button>
        </div>

        <pre
          className={`${GLOBAL_THEME.surfaces.codeBlock} ${GLOBAL_THEME.text.code} ${GLOBAL_THEME.typography.code} ${GLOBAL_THEME.radii.md} p-3.5 w-full max-w-full max-h-44 overflow-auto select-all`}
        >
          <code>{formattedCode}</code>
        </pre>
      </div>

      {/* ファイルダウンロードアクション（SVG / PNG）＋ダウンロードボタン付近の横長広告枠 */}
      <div className={`pt-4 border-t ${GLOBAL_THEME.borders.hairline} flex flex-col ${GLOBAL_THEME.spacing.stackNormal}`}>
        {/* ダウンロードボタン直上の横長広告バナー */}
        <AdSenseBanner key={adSlotKey} placement="inspector" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onDownloadSvg(asset)}
            className={`inline-flex items-center justify-center gap-2 ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.spacing.buttonPrimary} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.surfaces.panelHover} ${GLOBAL_THEME.text.primary} border ${GLOBAL_THEME.borders.hairlineStrong} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
          >
            <Download size={15} aria-hidden="true" />
            <span>SVGダウンロード</span>
          </button>

          <button
            type="button"
            disabled={isExportingPng}
            onClick={handlePngClick}
            className={`inline-flex items-center justify-center gap-2 ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.spacing.buttonPrimary} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.surfaces.panelHover} ${GLOBAL_THEME.text.primary} border ${GLOBAL_THEME.borders.hairlineStrong} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer disabled:opacity-50`}
          >
            <ImageIcon size={15} aria-hidden="true" />
            <span>{isExportingPng ? 'PNG生成中...' : `PNG保存 (${pngSize}px)`}</span>
          </button>
        </div>

        {/* PNG書き出し解像度切替 */}
        <div className="flex items-center justify-between gap-2">
          <span className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted}`}>
            PNG書き出し解像度
          </span>
          <div className="flex items-center gap-1">
            {PNG_SIZES.map((size) => {
              const active = pngSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setPngSize(size)}
                  className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.typography.tabular} px-2 py-1 ${GLOBAL_THEME.radii.sm} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer ${
                    active
                      ? `${GLOBAL_THEME.surfaces.accentTint} ${GLOBAL_THEME.text.accent} font-semibold`
                      : `${GLOBAL_THEME.text.muted} hover:${GLOBAL_THEME.text.primary}`
                  }`}
                >
                  {size}px
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* デスクトップ固定インスペクター（デスクトップ表示時のみマウントし非表示広告スロットの競合を防止） */}
      {isDesktopViewport && (
        <aside
          aria-label="SVG標本インスペクター"
          className={`hidden lg:block ${GLOBAL_THEME.sizing.inspectorWidth} ${GLOBAL_THEME.layout.stickyInspector}`}
        >
          {renderInspectorBody('inspector-desktop')}
        </aside>
      )}

      {/* モバイル用ボトムシートインスペクター */}
      {!isDesktopViewport && isMobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${asset.nameJa}のインスペクター`}
          className={`${GLOBAL_THEME.layout.mobileSheetBackdrop} ${GLOBAL_THEME.surfaces.overlay}`}
          onClick={onCloseMobile}
        >
          <div
            className={`${GLOBAL_THEME.layout.mobileSheetBody} ${GLOBAL_THEME.shadows.elevated}`}
            onClick={(event) => event.stopPropagation()}
          >
            {renderInspectorBody(`inspector-mobile-${asset.id}`)}
          </div>
        </div>
      )}
    </>
  );
};
