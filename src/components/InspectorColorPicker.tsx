import React, { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import {
  colorPaletteRegistry,
  ColorPaletteRegistry,
} from '../domain/ColorPalette';
import {
  ColorPaletteSystemId,
  GLOBAL_THEME,
  PaletteShade,
  PaletteSwatch,
} from '../theme/theme';

/**
 * インスペクター用のカラー選択コンポーネント。
 * 自動継承（currentColor）・基本スウォッチ・Tailwind CSSパレット・
 * Material Designパレット・任意カラーピッカーをワンクリックで切り替え適用できる。
 */

export interface InspectorColorPickerProps {
  readonly color: string;
  readonly onSelectColor: (nextColor: string) => void;
  /** セクション見出しラベル（未指定時は「カラー」） */
  readonly headingLabel?: string;
  /** プレビュー専用カラーを一覧カラーへ戻すための任意アクション */
  readonly onSyncWithCatalog?: () => void;
}

export const InspectorColorPicker: React.FC<InspectorColorPickerProps> = ({
  color,
  onSelectColor,
  headingLabel = 'カラー',
  onSyncWithCatalog,
}) => {
  const [activeSystem, setActiveSystem] = useState<ColorPaletteSystemId>('tailwind');
  const [activeShade, setActiveShade] = useState<PaletteShade>('500');
  const [hoveredSwatch, setHoveredSwatch] = useState<PaletteSwatch | null>(null);

  const systemDescriptors = useMemo(
    () => colorPaletteRegistry.getSystemDescriptors(),
    []
  );
  const presetSwatches = useMemo(
    () => colorPaletteRegistry.getPresetSwatches(),
    []
  );
  const availableShades = useMemo(
    () => colorPaletteRegistry.getAvailableShades(),
    []
  );

  /** 現在選択中パレット体系・階調のスウォッチ一覧 */
  const paletteSwatches = useMemo<readonly PaletteSwatch[]>(() => {
    if (activeSystem === 'preset') {
      return [];
    }
    return colorPaletteRegistry.getPaletteSwatches(activeSystem, activeShade);
  }, [activeSystem, activeShade]);

  /** 適用中カラーのトークン情報および正規化HEXを解決 */
  const resolvedColor = useMemo(
    () => colorPaletteRegistry.resolveColorInfo(color, activeSystem),
    [color, activeSystem]
  );

  const normalizedCurrentHex = useMemo(
    () => ColorPaletteRegistry.normalizeHex(color),
    [color]
  );

  /** 任意のカラー選択時のバリデーション付き適用ハンドラー */
  const handleCustomColorChange = (rawHex: string): void => {
    const normalized = ColorPaletteRegistry.normalizeHex(rawHex);
    if (!normalized) {
      return;
    }
    onSelectColor(normalized);
  };

  /** スウォッチクリック時のワンクリック適用ハンドラー */
  const handleSwatchSelect = (hex: string): void => {
    const normalized = ColorPaletteRegistry.normalizeHex(hex);
    if (!normalized) {
      return;
    }
    onSelectColor(normalized);
  };

  const nativePickerFallbackHex =
    normalizedCurrentHex ?? GLOBAL_THEME.svgColorSwatches[1].hex;

  const isInheritActive = color === 'currentColor';

  return (
    <div className={`flex flex-col ${GLOBAL_THEME.spacing.stackTight}`}>
      {/* セクション見出し + 現在の適用カラー表示（トークン名・HEX） */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary} whitespace-nowrap`}>
            {headingLabel}
          </span>
          {onSyncWithCatalog && (
            <button
              type="button"
              onClick={onSyncWithCatalog}
              className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.controls.paletteSyncButton} ${GLOBAL_THEME.text.accent} hover:underline ${GLOBAL_THEME.radii.sm} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer whitespace-nowrap`}
            >
              一覧色に戻す
            </button>
          )}
        </div>
        <div className="flex items-center gap-1.5 min-w-0">
          {resolvedColor.swatchClass && (
            <span
              aria-hidden="true"
              className={`${GLOBAL_THEME.controls.paletteMetaDot} ${GLOBAL_THEME.radii.full} ${resolvedColor.swatchClass} border ${GLOBAL_THEME.borders.hairlineStrong}`}
            />
          )}
          <span
            className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.typography.tabular} ${GLOBAL_THEME.text.primary} truncate`}
          >
            {resolvedColor.systemId === 'tailwind' || resolvedColor.systemId === 'material'
              ? `${resolvedColor.tokenLabel} · ${resolvedColor.displayHex}`
              : resolvedColor.displayHex}
          </span>
        </div>
      </div>

      {/* クイック操作行（自動継承トグル + 任意カラーピッカー） */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onSelectColor('currentColor')}
          aria-pressed={isInheritActive}
          className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.controls.paletteInheritButton} ${GLOBAL_THEME.radii.sm} border ${
            isInheritActive
              ? `${GLOBAL_THEME.borders.accent} ${GLOBAL_THEME.surfaces.accentTint} ${GLOBAL_THEME.text.accent} font-semibold`
              : `${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.text.secondary}`
          } ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer whitespace-nowrap`}
        >
          自動継承 (currentColor)
        </button>

        <label
          className={`${GLOBAL_THEME.controls.paletteCustomPickerLabel} ${GLOBAL_THEME.radii.sm} border ${GLOBAL_THEME.borders.hairlineStrong} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.surfaces.panelHover} ${GLOBAL_THEME.motion.fast} cursor-pointer`}
          title="任意のカラーを選択"
        >
          <span className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary} whitespace-nowrap`}>
            任意色
          </span>
          <input
            type="color"
            aria-label="カスタムカラーを選択"
            value={nativePickerFallbackHex}
            onChange={(event) => handleCustomColorChange(event.target.value)}
            className={GLOBAL_THEME.controls.colorPickerInput}
          />
        </label>
      </div>

      {/* パレット体系切替タブ（基本 / Tailwind / Material） */}
      <div
        role="tablist"
        aria-label="カラーパレット体系の切替"
        className={`${GLOBAL_THEME.controls.paletteTabStrip} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.radii.md} border ${GLOBAL_THEME.borders.hairline}`}
      >
        {systemDescriptors.map((system) => {
          const active = activeSystem === system.id;
          return (
            <button
              key={system.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveSystem(system.id);
                setHoveredSwatch(null);
              }}
              className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.controls.paletteTabButton} ${GLOBAL_THEME.radii.sm} whitespace-nowrap truncate ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer ${
                active
                  ? `${GLOBAL_THEME.surfaces.panel} ${GLOBAL_THEME.text.primary} font-semibold ${GLOBAL_THEME.shadows.subtle}`
                  : `${GLOBAL_THEME.text.secondary} hover:${GLOBAL_THEME.text.primary}`
              }`}
            >
              {system.label}
            </button>
          );
        })}
      </div>

      {/* パレット本体: 基本スウォッチ OR Tailwind / Material 色見本グリッド */}
      {activeSystem === 'preset' ? (
        <div
          role="group"
          aria-label="標準プリセットカラー"
          className="flex flex-wrap items-center gap-2 pt-0.5"
        >
          {presetSwatches.map((swatch) => {
            const active =
              normalizedCurrentHex !== null &&
              normalizedCurrentHex === swatch.hex.toUpperCase();
            return (
              <button
                key={swatch.id}
                type="button"
                onClick={() => handleSwatchSelect(swatch.hex)}
                aria-label={`カラーを${swatch.label}（${swatch.hex}）に変更`}
                aria-pressed={active}
                title={`${swatch.label} (${swatch.hex})`}
                className={`${GLOBAL_THEME.controls.palettePresetSwatch} ${GLOBAL_THEME.radii.full} ${swatch.swatchClass} border ${
                  active ? GLOBAL_THEME.borders.accent : GLOBAL_THEME.borders.hairlineStrong
                } ${active ? GLOBAL_THEME.controls.activeSwatchRing : ''} ${GLOBAL_THEME.motion.interactive} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
              >
                {active && (
                  <Check
                    size={13}
                    strokeWidth={2.75}
                    aria-hidden="true"
                    className={
                      swatch.isLight
                        ? GLOBAL_THEME.controls.swatchCheckOnLight
                        : GLOBAL_THEME.controls.swatchCheckOnDark
                    }
                  />
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div className={`flex flex-col ${GLOBAL_THEME.spacing.stackTight}`}>
          {/* 階調セレクター（300 / 400 / 500 / 600 / 700） */}
          <div className="flex items-center justify-between gap-2">
            <span className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted} whitespace-nowrap`}>
              階調トーン
            </span>
            <div
              role="group"
              aria-label="パレット階調の切替"
              className={`${GLOBAL_THEME.controls.paletteShadeStrip} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.radii.md} border ${GLOBAL_THEME.borders.hairline}`}
            >
              {availableShades.map((shade) => {
                const active = activeShade === shade;
                return (
                  <button
                    key={shade}
                    type="button"
                    onClick={() => {
                      setActiveShade(shade);
                      setHoveredSwatch(null);
                    }}
                    aria-pressed={active}
                    className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.typography.tabular} ${GLOBAL_THEME.controls.paletteShadeButton} ${GLOBAL_THEME.radii.sm} whitespace-nowrap ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer ${
                      active
                        ? `${GLOBAL_THEME.surfaces.panel} ${GLOBAL_THEME.text.accent} font-semibold ${GLOBAL_THEME.shadows.subtle}`
                        : `${GLOBAL_THEME.text.secondary} hover:${GLOBAL_THEME.text.primary}`
                    }`}
                  >
                    {shade}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 18色ワンクリック色見本グリッド */}
          <div
            role="group"
            aria-label={`${
              activeSystem === 'tailwind' ? 'Tailwind CSS' : 'Material Design'
            } ${activeShade} カラー見本`}
            className={GLOBAL_THEME.controls.paletteSwatchGrid}
          >
            {paletteSwatches.map((swatch) => {
              const active =
                normalizedCurrentHex !== null &&
                normalizedCurrentHex === swatch.hex.toUpperCase();
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => handleSwatchSelect(swatch.hex)}
                  onMouseEnter={() => setHoveredSwatch(swatch)}
                  onMouseLeave={() => setHoveredSwatch(null)}
                  onFocus={() => setHoveredSwatch(swatch)}
                  onBlur={() => setHoveredSwatch(null)}
                  aria-label={`${swatch.token}（${swatch.hex}）を適用`}
                  aria-pressed={active}
                  title={`${swatch.token} · ${swatch.hex}`}
                  className={`${GLOBAL_THEME.controls.paletteSwatchCell} ${GLOBAL_THEME.radii.sm} ${swatch.swatchClass} border ${
                    active ? GLOBAL_THEME.borders.accent : GLOBAL_THEME.borders.hairlineStrong
                  } ${active ? GLOBAL_THEME.controls.activeSwatchRing : ''} ${GLOBAL_THEME.motion.interactive} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
                >
                  {active && (
                    <Check
                      size={13}
                      strokeWidth={2.75}
                      aria-hidden="true"
                      className={
                        swatch.isLight
                          ? GLOBAL_THEME.controls.swatchCheckOnLight
                          : GLOBAL_THEME.controls.swatchCheckOnDark
                      }
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* ホバー／選択中トークン名ガイド（1行の静かなメタテキスト） */}
          <div className={GLOBAL_THEME.controls.paletteCaptionBar}>
            <span className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted} truncate`}>
              {hoveredSwatch
                ? `${hoveredSwatch.token} (${hoveredSwatch.label})`
                : `${
                    activeSystem === 'tailwind' ? 'Tailwind CSS' : 'Material Design'
                  } · クリックで即時適用`}
            </span>
            <span
              className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.typography.tabular} ${GLOBAL_THEME.text.secondary} shrink-0`}
            >
              {hoveredSwatch ? hoveredSwatch.hex : `${paletteSwatches.length}色`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
