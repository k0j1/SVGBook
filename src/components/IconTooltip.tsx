import React, { useEffect, useId, useRef, useState } from 'react';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * マウスオーバー・キーボードフォーカス・タッチ長押し（モバイル対応）のすべてで
 * ラベル文字を表示できる再利用可能なアクセシブル・ツールチップコンポーネント。
 */

export interface IconTooltipProps {
  readonly label: string;
  readonly align?: 'left' | 'center' | 'right';
  readonly children: React.ReactElement;
}

/** タッチ長押し判定時間（ミリ秒） */
const LONG_PRESS_DELAY_MS = 420;
/** 長押し終了後にツールチップを視認しやすく残す時間（ミリ秒） */
const TOUCH_DISMISS_DELAY_MS = 1200;

export const IconTooltip: React.FC<IconTooltipProps> = ({
  label,
  align = 'center',
  children,
}) => {
  const tooltipId = useId();
  const [visible, setVisible] = useState<boolean>(false);
  const longPressTimerRef = useRef<number | null>(null);
  const dismissTimerRef = useRef<number | null>(null);

  /** 保持しているタイマーを安全にすべてクリアする */
  const clearAllTimers = (): void => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    if (dismissTimerRef.current !== null) {
      window.clearTimeout(dismissTimerRef.current);
      dismissTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearAllTimers();
    };
  }, []);

  const handleMouseEnter = (): void => {
    clearAllTimers();
    setVisible(true);
  };

  const handleMouseLeave = (): void => {
    clearAllTimers();
    setVisible(false);
  };

  const handleFocus = (): void => {
    clearAllTimers();
    setVisible(true);
  };

  const handleBlur = (): void => {
    clearAllTimers();
    setVisible(false);
  };

  const handleTouchStart = (): void => {
    clearAllTimers();
    longPressTimerRef.current = window.setTimeout(() => {
      setVisible(true);
      longPressTimerRef.current = null;
    }, LONG_PRESS_DELAY_MS);
  };

  const handleTouchEnd = (): void => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    if (visible) {
      dismissTimerRef.current = window.setTimeout(() => {
        setVisible(false);
        dismissTimerRef.current = null;
      }, TOUCH_DISMISS_DELAY_MS);
    }
  };

  const handleTouchCancel = (): void => {
    clearAllTimers();
    setVisible(false);
  };

  const alignClass =
    align === 'right'
      ? GLOBAL_THEME.tooltip.alignRight
      : align === 'left'
        ? GLOBAL_THEME.tooltip.alignLeft
        : GLOBAL_THEME.tooltip.alignCenter;

  return (
    <span
      className={GLOBAL_THEME.tooltip.wrapper}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
      aria-describedby={visible ? tooltipId : undefined}
    >
      {children}
      {visible && (
        <span
          id={tooltipId}
          role="tooltip"
          className={`${GLOBAL_THEME.tooltip.bubbleBase} ${alignClass}`}
        >
          {label}
        </span>
      )}
    </span>
  );
};
