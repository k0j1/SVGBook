import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Palette, X } from 'lucide-react';
import {
  colorPaletteRegistry,
  ColorPaletteRegistry,
} from '../domain/ColorPalette';
import { GLOBAL_THEME } from '../theme/theme';
import { IconTooltip } from './IconTooltip';
import { InspectorColorPicker } from './InspectorColorPicker';

/**
 * 検索バー付近に配置するアイコンのみの一覧カラー選択ボタンおよびパレットポップオーバー。
 * 選択した色でボタン内のパレットアイコン自体がリアルタイムに変化し、
 * モバイル画面でも画面幅からはみ出さないビューポート収容レイアウトで展開する。
 */

export interface ToolbarColorPickerProps {
  readonly color: string;
  readonly onSelectColor: (nextColor: string) => void;
}

export const ToolbarColorPicker: React.FC<ToolbarColorPickerProps> = ({
  color,
  onSelectColor,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  /** 選択中カラーの表示用ラベルおよびHEX正規化・明度区分を解決 */
  const resolvedColor = useMemo(
    () => colorPaletteRegistry.resolveColorInfo(color, 'tailwind'),
    [color]
  );

  const normalizedHex = useMemo(
    () => ColorPaletteRegistry.normalizeHex(color),
    [color]
  );

  const contrastTone = useMemo(
    () => (normalizedHex ? ColorPaletteRegistry.getContrastTone(normalizedHex) : 'neutral'),
    [normalizedHex]
  );

  /** ポップオーバー外側クリック・Escapeキー押下で自動的に閉じる */
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent): void => {
      const root = containerRef.current;
      if (root && !root.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  /** 選択色の明度に応じてアイコンが背景へ同化しないボタン背景トークンを解決 */
  const buttonSurfaceClass = useMemo(() => {
    if (normalizedHex !== null) {
      if (contrastTone === 'light') {
        return GLOBAL_THEME.controls.toolbarColorButtonOnLightHex;
      }
      if (contrastTone === 'dark') {
        return GLOBAL_THEME.controls.toolbarColorButtonOnDarkHex;
      }
      return `${GLOBAL_THEME.surfaces.panel} ${GLOBAL_THEME.surfaces.panelHover} ${GLOBAL_THEME.borders.accent}`;
    }
    if (isOpen) {
      return `${GLOBAL_THEME.surfaces.accentTint} ${GLOBAL_THEME.text.accent} ${GLOBAL_THEME.borders.accent}`;
    }
    return `${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.surfaces.panelHover} ${GLOBAL_THEME.text.secondary} ${GLOBAL_THEME.borders.hairline}`;
  }, [normalizedHex, contrastTone, isOpen]);

  const tooltipLabel =
    normalizedHex !== null
      ? `アイコン色: ${resolvedColor.tokenLabel}`
      : 'アイコン色を指定';

  return (
    <div ref={containerRef} className="relative shrink-0">
      <IconTooltip label={tooltipLabel} align="left">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          aria-label={`一覧アイコンのカラーを選択（現在: ${resolvedColor.tokenLabel}）`}
          className={`${GLOBAL_THEME.controls.iconButtonBox} ${GLOBAL_THEME.radii.md} border ${buttonSurfaceClass} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
        >
          <Palette
            size={17}
            strokeWidth={2}
            color={normalizedHex ?? undefined}
            aria-hidden="true"
          />
        </button>
      </IconTooltip>

      {isOpen && (
        <>
          {/* モバイル表示時の背景オーバーレイ（タップで閉じる） */}
          <div
            aria-hidden="true"
            onClick={() => setIsOpen(false)}
            className={`${GLOBAL_THEME.layout.toolbarColorMobileBackdrop} ${GLOBAL_THEME.surfaces.overlay}`}
          />

          <div
            role="dialog"
            aria-label="一覧アイコンのカラー選択パレット"
            className={`${GLOBAL_THEME.layout.toolbarColorPopover} ${GLOBAL_THEME.surfaces.panel} border ${GLOBAL_THEME.borders.hairlineStrong} ${GLOBAL_THEME.radii.lg} ${GLOBAL_THEME.spacing.panelCompact} ${GLOBAL_THEME.shadows.elevated}`}
          >
            <div
              className={`${GLOBAL_THEME.controls.toolbarPopoverHeader} ${GLOBAL_THEME.borders.hairline}`}
            >
              <span className={`${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.primary}`}>
                一覧アイコンのカラー指定
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="カラー選択パレットを閉じる"
                className={`inline-flex items-center justify-center ${GLOBAL_THEME.spacing.buttonCompactIcon} ${GLOBAL_THEME.radii.sm} ${GLOBAL_THEME.surfaces.panelSubtle} ${GLOBAL_THEME.surfaces.panelHover} ${GLOBAL_THEME.text.secondary} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
              >
                <X size={14} aria-hidden="true" />
              </button>
            </div>

            <InspectorColorPicker
              color={color}
              headingLabel="一覧カラー"
              onSelectColor={onSelectColor}
            />
          </div>
        </>
      )}
    </div>
  );
};
