import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { svgAnimationResolver } from '../data/svgAnimations';
import { SvgAnimationPhase } from '../domain/SvgAnimation';
import { SvgIconAsset, SvgRenderOptions } from '../domain/SvgIconAsset';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * SvgIconAsset を安全にインラインSVGとして描画するコンポーネント。
 * dangerouslySetInnerHTML を一切使用せず、構造化ノードから React 要素を生成する。
 * ホバー時およびクリック時のインタラクティブアニメーション再生にも対応する。
 */
export interface SvgRendererProps {
  readonly asset: SvgIconAsset;
  readonly options: SvgRenderOptions;
  readonly className?: string;
  readonly title?: string;
  /** ホバー／クリックアニメーションを有効にするか（既定: true） */
  readonly interactive?: boolean;
  /** 一覧表示中などホバーしていない状態でも常時アニメーション再生するか（既定: false） */
  readonly autoPlay?: boolean;
  /** 親要素（カードやステージ等）からのホバー状態連動 */
  readonly isHovered?: boolean;
  /** クリックアニメーションを再トリガーするための連番カウンタ */
  readonly clickTrigger?: number;
}

export const SvgRenderer: React.FC<SvgRendererProps> = ({
  asset,
  options,
  className = '',
  title,
  interactive = true,
  autoPlay = false,
  isHovered = false,
  clickTrigger,
}) => {
  const [localHovered, setLocalHovered] = useState<boolean>(false);
  const [clickAnimSeq, setClickAnimSeq] = useState<number>(0);
  const [isClickPlaying, setIsClickPlaying] = useState<boolean>(false);
  const [isInViewport, setIsInViewport] = useState<boolean>(true);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const clickTimerRef = useRef<number | null>(null);
  const prevTriggerRef = useRef<number>(clickTrigger ?? 0);
  const reactInstanceId = useId();

  const profile = useMemo(() => svgAnimationResolver.resolve(asset), [asset]);
  const isParentClickControlled = clickTrigger !== undefined;

  /** 常時再生時は画面内にあるSVGのみアニメーションさせ、スクロール時の描画負荷を最適化 */
  useEffect(() => {
    if (!interactive || !autoPlay) {
      setIsInViewport(true);
      return;
    }
    const target = svgRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      setIsInViewport(true);
      return;
    }

    try {
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setIsInViewport(entry.isIntersecting);
          }
        },
        { rootMargin: '80px' }
      );
      observer.observe(target);
      return () => observer.disconnect();
    } catch {
      setIsInViewport(true);
      return undefined;
    }
  }, [interactive, autoPlay, asset.id]);

  /** クリックアニメーション再生を安全に開始（連打時は即座に再起動） */
  const startClickPlayback = (): void => {
    if (!interactive) {
      return;
    }
    if (clickTimerRef.current !== null) {
      window.clearTimeout(clickTimerRef.current);
    }
    setIsClickPlaying(true);
    setClickAnimSeq((seq) => seq + 1);
    clickTimerRef.current = window.setTimeout(() => {
      setIsClickPlaying(false);
      clickTimerRef.current = null;
    }, 900);
  };

  /** アイコン切替時に前回のクリック再生状態をクリーンに初期化 */
  useEffect(() => {
    if (clickTimerRef.current !== null) {
      window.clearTimeout(clickTimerRef.current);
      clickTimerRef.current = null;
    }
    setIsClickPlaying(false);
  }, [asset.id]);

  /** 親コンポーネントからの clickTrigger 更新を検知してクリックアニメーションを再生 */
  useEffect(() => {
    const nextTrigger = clickTrigger ?? 0;
    if (nextTrigger > prevTriggerRef.current) {
      startClickPlayback();
    }
    prevTriggerRef.current = nextTrigger;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clickTrigger]);

  /** アンマウント時にタイマーを解放 */
  useEffect(() => {
    return () => {
      if (clickTimerRef.current !== null) {
        window.clearTimeout(clickTimerRef.current);
      }
    };
  }, []);

  const effectiveHovered = interactive && (isHovered || localHovered);
  const isAmbientActive =
    interactive &&
    autoPlay &&
    profile.isAmbientAllowed() &&
    isInViewport &&
    !isClickPlaying &&
    !effectiveHovered;

  const phase: SvgAnimationPhase = !interactive
    ? 'idle'
    : isClickPlaying
      ? 'click'
      : effectiveHovered || isAmbientActive
        ? 'hover'
        : 'idle';

  const activeAnimClass =
    phase === 'click'
      ? profile.getClickClass()
      : phase === 'hover'
        ? profile.getHoverClass()
        : '';

  const activeClipRegion =
    interactive && phase !== 'idle' ? profile.clipRegion : null;
  const clipPathId = `svg-clip-${reactInstanceId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const contentMotionClass = interactive
    ? profile.getContentMotionClass(phase)
    : undefined;

  const mergedClassName = [
    GLOBAL_THEME.svgAnimations.base,
    isAmbientActive ? GLOBAL_THEME.svgAnimations.ambient : '',
    activeAnimClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  /** 描画順を保ったまま、クリップ対象ノードの連続区間のみ <g clipPath> で包む */
  const renderAssetNodes = (): React.ReactNode[] => {
    const rendered: React.ReactNode[] = [];
    let clipBuffer: React.ReactNode[] = [];
    let clipRunIndex = 0;

    const flushClipBuffer = (): void => {
      if (clipBuffer.length === 0) {
        return;
      }
      rendered.push(
        <g
          key={`${asset.id}-clip-run-${clipRunIndex}`}
          clipPath={`url(#${clipPathId})`}
        >
          {clipBuffer}
        </g>
      );
      clipBuffer = [];
      clipRunIndex += 1;
    };

    asset.nodes.forEach((node, index) => {
      const nodeProps = node.toReactProps({
        color: options.color,
        strokeWidth: options.strokeWidth,
        duotoneEnabled: options.duotoneEnabled,
        duotoneOpacity: options.duotoneOpacity,
      });

      if (!nodeProps) {
        return;
      }

      const nodeAnimClass = interactive
        ? profile.getNodeClassName(index, phase)
        : undefined;

      const element = React.createElement(node.tag, {
        key: `${asset.id}-node-${index}`,
        ...nodeProps,
        className: nodeAnimClass,
      });

      if (activeClipRegion && activeClipRegion.includes(index)) {
        clipBuffer.push(element);
      } else {
        flushClipBuffer();
        rendered.push(element);
      }
    });

    flushClipBuffer();
    return rendered;
  };

  const renderedAssetNodes = renderAssetNodes();

  return (
    <svg
      ref={svgRef}
      key={isClickPlaying ? `${asset.id}-click-${clickAnimSeq}` : asset.id}
      xmlns="http://www.w3.org/2000/svg"
      width={options.size}
      height={options.size}
      viewBox={asset.viewBox}
      overflow={profile.shouldClipOverflow() ? 'hidden' : undefined}
      fill="none"
      stroke={options.color}
      strokeWidth={options.strokeWidth}
      strokeLinecap={options.linecap}
      strokeLinejoin={options.linejoin}
      className={mergedClassName}
      role="img"
      aria-label={title ?? asset.nameJa}
      onMouseEnter={interactive ? () => setLocalHovered(true) : undefined}
      onMouseLeave={interactive ? () => setLocalHovered(false) : undefined}
      onClick={
        interactive && !isParentClickControlled
          ? () => startClickPlayback()
          : undefined
      }
    >
      {/* 海面・地平線などアニメーション中の境界クリッピング定義 */}
      {activeClipRegion && (
        <defs>
          <clipPath id={clipPathId}>
            <rect
              x={activeClipRegion.x}
              y={activeClipRegion.y}
              width={activeClipRegion.width}
              height={activeClipRegion.height}
            />
          </clipPath>
        </defs>
      )}

      {profile.hasContentMotion() ? (
        <g className={contentMotionClass}>{renderedAssetNodes}</g>
      ) : (
        renderedAssetNodes
      )}

      {/* アニメーション再生中のみ追加描画するモーション効果線（羽ばたき弧・水しぶき・軌跡線等） */}
      {interactive &&
        profile.getActiveOverlays(phase).map((overlay, index) => {
          const overlayProps = overlay.toReactProps({
            color: options.color,
            strokeWidth: options.strokeWidth,
            duotoneEnabled: options.duotoneEnabled,
            duotoneOpacity: options.duotoneOpacity,
          });

          if (!overlayProps) {
            return null;
          }

          const overlayEl = React.createElement(overlay.node.tag, {
            key: `${asset.id}-fx-${index}`,
            ...overlayProps,
            className: overlay.resolveClassName(phase),
            'aria-hidden': true,
          });

          if (activeClipRegion && overlay.clipOverlay) {
            return (
              <g key={`${asset.id}-fx-clip-${index}`} clipPath={`url(#${clipPathId})`}>
                {overlayEl}
              </g>
            );
          }

          return overlayEl;
        })}
    </svg>
  );
};
