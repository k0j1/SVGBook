import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { SvgCategoryDefinition, SvgCategoryId } from '../domain/SvgCategory';
import {
  CarouselScrollEdges,
  CategoryCarouselKey,
  CategoryCarouselService,
} from '../services/CategoryCarouselService';
import { ThemeMode } from '../services/PreferencesRepository';
import { GLOBAL_THEME } from '../theme/theme';
import { CategoryArtwork } from './CategoryArtwork';

/**
 * 各カテゴリーを「背表紙・図版表紙・小口（紙束）・栞リボン」を備えた
 * ハードカバー図鑑本として本棚風に並べ、横スライドで切り替えられるカルーセルコンポーネント。
 * タッチスワイプ・マウスドラッグ・左右ナビゲーションボタン・選択巻の自動表示追従に対応する。
 */

export interface CategoryCarouselProps {
  readonly categories: readonly SvgCategoryDefinition[];
  readonly selectedCategoryId: CategoryCarouselKey;
  readonly categoryCounts: Record<SvgCategoryId, number>;
  readonly totalCount: number;
  readonly themeMode: ThemeMode;
  readonly onSelectCategory: (categoryId: CategoryCarouselKey) => void;
}

export const CategoryCarousel: React.FC<CategoryCarouselProps> = ({
  categories,
  selectedCategoryId,
  categoryCounts,
  totalCount,
  themeMode,
  onSelectCategory,
}) => {
  const carouselService = useMemo(() => new CategoryCarouselService(), []);
  const items = useMemo(
    () => carouselService.buildItems(categories, categoryCounts, totalCount),
    [carouselService, categories, categoryCounts, totalCount]
  );
  const activeLabel = useMemo(
    () => carouselService.resolveActiveLabel(items, selectedCategoryId),
    [carouselService, items, selectedCategoryId]
  );

  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Map<CategoryCarouselKey, HTMLButtonElement>>(new Map());
  const dragStateRef = useRef<{
    isPointerDown: boolean;
    startX: number;
    startScrollLeft: number;
    hasDragged: boolean;
  }>({
    isPointerDown: false,
    startX: 0,
    startScrollLeft: 0,
    hasDragged: false,
  });

  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [edges, setEdges] = useState<CarouselScrollEdges>({
    canScrollPrev: false,
    canScrollNext: true,
  });

  /** スクロール左右端の到達状態を最新DOM寸法から再計算する */
  const syncScrollEdges = useCallback((): void => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const next = carouselService.computeScrollEdges(
      track.scrollLeft,
      track.scrollWidth,
      track.clientWidth
    );
    setEdges((prev) =>
      prev.canScrollPrev === next.canScrollPrev &&
      prev.canScrollNext === next.canScrollNext
        ? prev
        : next
    );
  }, [carouselService]);

  /** トラックのリサイズおよびスクロールに追従して矢印ボタンとフェード表示を更新 */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return undefined;
    }

    syncScrollEdges();

    const handleScroll = (): void => {
      syncScrollEdges();
    };
    track.addEventListener('scroll', handleScroll, { passive: true });

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      try {
        observer = new ResizeObserver(() => {
          syncScrollEdges();
        });
        observer.observe(track);
      } catch {
        observer = null;
      }
    }

    return () => {
      track.removeEventListener('scroll', handleScroll);
      if (observer) {
        observer.disconnect();
      }
    };
  }, [syncScrollEdges, items.length]);

  /** 選択中カテゴリーが変更された際、該当の図鑑本が画面内に見やすく収まるよう自動スライド */
  useEffect(() => {
    const activeCard = cardRefs.current.get(selectedCategoryId);
    if (!activeCard) {
      return;
    }
    try {
      activeCard.scrollIntoView({
        behavior: 'smooth',
        inline: 'nearest',
        block: 'nearest',
      });
    } catch {
      // scrollIntoView オプション非対応ブラウザでも安全にフォールバック
    }
  }, [selectedCategoryId]);

  /** 左右スライドボタン押下時のスムーズスクロール処理 */
  const handleSlideByDirection = useCallback(
    (direction: 'prev' | 'next'): void => {
      const track = trackRef.current;
      if (!track) {
        return;
      }
      const step = carouselService.computeScrollStep(track.clientWidth);
      const offset = direction === 'prev' ? -step : step;
      try {
        track.scrollBy({ left: offset, behavior: 'smooth' });
      } catch {
        track.scrollLeft += offset;
      }
    },
    [carouselService]
  );

  /** デスクトップ向けマウスドラッグによる横スライド開始 */
  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>): void => {
    if (event.pointerType !== 'mouse' || event.button !== 0) {
      return;
    }
    const track = trackRef.current;
    if (!track) {
      return;
    }
    dragStateRef.current = {
      isPointerDown: true,
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
      hasDragged: false,
    };
  };

  /** マウスドラッグ移動時のスクロール追従 */
  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>): void => {
    const state = dragStateRef.current;
    if (!state.isPointerDown) {
      return;
    }
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const deltaX = event.clientX - state.startX;
    if (!state.hasDragged && carouselService.isDragDistanceExceeded(deltaX)) {
      state.hasDragged = true;
      setIsDragging(true);
    }
    if (state.hasDragged) {
      track.scrollLeft = state.startScrollLeft - deltaX;
    }
  };

  /** マウスドラッグ終了時の状態クリーンアップ */
  const handlePointerEnd = (): void => {
    if (!dragStateRef.current.isPointerDown) {
      return;
    }
    const dragged = dragStateRef.current.hasDragged;
    dragStateRef.current.isPointerDown = false;
    if (dragged) {
      setIsDragging(false);
      // ドラッグ直後の誤クリックを抑止するため次フレームで解除
      window.requestAnimationFrame(() => {
        dragStateRef.current.hasDragged = false;
      });
    }
  };

  /** 図鑑本クリック時のカテゴリー選択（ドラッグ操作直後は抑止） */
  const handleCardClick = (categoryId: CategoryCarouselKey): void => {
    if (dragStateRef.current.hasDragged) {
      return;
    }
    onSelectCategory(categoryId);
  };

  /** カード参照をMapへ登録・解除するコールバック */
  const setCardRef = (id: CategoryCarouselKey, node: HTMLButtonElement | null): void => {
    if (node) {
      cardRefs.current.set(id, node);
    } else {
      cardRefs.current.delete(id);
    }
  };

  return (
    <section
      aria-label="カテゴリー一覧"
      className={GLOBAL_THEME.categoryCarousel.sectionOuter}
    >
      <div className={GLOBAL_THEME.spacing.pageContainer}>
        <div className={GLOBAL_THEME.categoryCarousel.panel}>
          {/* 本棚上部ヘッダー：見開きアイコン＋カテゴリー名＋左右スライド操作 */}
          <div className={GLOBAL_THEME.categoryCarousel.headerRow}>
            <div className={GLOBAL_THEME.categoryCarousel.headingGroup}>
              <BookOpen
                size={15}
                aria-hidden="true"
                className={GLOBAL_THEME.categoryCarousel.headingIcon}
              />
              <h2 className={GLOBAL_THEME.categoryCarousel.headingLabel}>
                カテゴリー
              </h2>
              <span aria-hidden="true" className={GLOBAL_THEME.categoryCarousel.headingDivider}>
                ·
              </span>
              <span className={GLOBAL_THEME.categoryCarousel.activeCaption}>
                {activeLabel}
              </span>
            </div>

            <div className={GLOBAL_THEME.categoryCarousel.navControls}>
              <button
                type="button"
                onClick={() => handleSlideByDirection('prev')}
                disabled={!edges.canScrollPrev}
                aria-label="カテゴリー本棚を左へスライド"
                title="左へスライド"
                className={`${GLOBAL_THEME.categoryCarousel.navButton} ${GLOBAL_THEME.motion.focusRing}`}
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleSlideByDirection('next')}
                disabled={!edges.canScrollNext}
                aria-label="カテゴリー本棚を右へスライド"
                title="右へスライド"
                className={`${GLOBAL_THEME.categoryCarousel.navButton} ${GLOBAL_THEME.motion.focusRing}`}
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 横スライド図鑑本トラック＋左右フェードインジケーター */}
          <div className={GLOBAL_THEME.categoryCarousel.viewport}>
            <div
              aria-hidden="true"
              className={`${GLOBAL_THEME.categoryCarousel.fadeLeft} ${
                edges.canScrollPrev
                  ? GLOBAL_THEME.categoryCarousel.fadeVisible
                  : GLOBAL_THEME.categoryCarousel.fadeHidden
              }`}
            />
            <div
              aria-hidden="true"
              className={`${GLOBAL_THEME.categoryCarousel.fadeRight} ${
                edges.canScrollNext
                  ? GLOBAL_THEME.categoryCarousel.fadeVisible
                  : GLOBAL_THEME.categoryCarousel.fadeHidden
              }`}
            />

            <div
              ref={trackRef}
              role="listbox"
              aria-label="カテゴリー選択カルーセル"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              onPointerLeave={handlePointerEnd}
              className={`${GLOBAL_THEME.categoryCarousel.track} ${
                isDragging
                  ? GLOBAL_THEME.categoryCarousel.trackDragging
                  : GLOBAL_THEME.categoryCarousel.trackIdle
              }`}
            >
              {items.map((item) => {
                const isSelected = selectedCategoryId === item.id;
                const artworkPalette =
                  GLOBAL_THEME.categoryArtworkPalettes[item.id] ??
                  GLOBAL_THEME.categoryArtworkPalettes.all;

                return (
                  <button
                    key={item.id}
                    ref={(node) => setCardRef(item.id, node)}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    aria-label={`${item.fullLabel}（${item.count}点）`}
                    title={item.fullLabel}
                    onClick={() => handleCardClick(item.id)}
                    className={`${GLOBAL_THEME.categoryCarousel.cardBase} ${
                      isSelected
                        ? GLOBAL_THEME.categoryCarousel.cardActive
                        : GLOBAL_THEME.categoryCarousel.cardIdle
                    } ${GLOBAL_THEME.motion.focusRing}`}
                  >
                    {/* 選択中の本に掛かる紅色の栞（しおり）リボン */}
                    {isSelected && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 14 20"
                        className={GLOBAL_THEME.categoryCarousel.bookmarkRibbon}
                      >
                        <path
                          d="M1 0H13V18.5L7 14.2L1 18.5V0Z"
                          className={`${GLOBAL_THEME.categoryCarousel.bookmarkRibbonFill} ${GLOBAL_THEME.categoryCarousel.bookmarkRibbonStroke}`}
                          strokeWidth="0.8"
                        />
                      </svg>
                    )}

                    {/* ハードカバー表紙本体（左端の布張り背表紙＋表紙面） */}
                    <div className={GLOBAL_THEME.categoryCarousel.bookBody}>
                      <span
                        aria-hidden="true"
                        className={`${GLOBAL_THEME.categoryCarousel.bookSpine} ${artworkPalette.spineClass}`}
                      >
                        <span className={GLOBAL_THEME.categoryCarousel.bookSpineHighlight} />
                      </span>

                      <div className={GLOBAL_THEME.categoryCarousel.bookCoverInner}>
                        {/* 表紙図版窓（カテゴリー専用SVGイラスト） */}
                        <div className={GLOBAL_THEME.categoryCarousel.artworkFrame}>
                          <CategoryArtwork categoryId={item.id} themeMode={themeMode} />
                        </div>

                        {/* 表紙タイトル＋収蔵件数 */}
                        <div className={GLOBAL_THEME.categoryCarousel.cardFooter}>
                          <span
                            className={
                              isSelected
                                ? GLOBAL_THEME.categoryCarousel.cardLabelActive
                                : GLOBAL_THEME.categoryCarousel.cardLabelIdle
                            }
                          >
                            {item.shortLabel}
                          </span>
                          <span
                            className={
                              isSelected
                                ? GLOBAL_THEME.categoryCarousel.cardCountActive
                                : GLOBAL_THEME.categoryCarousel.cardCountIdle
                            }
                          >
                            {item.count}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 本の下端に見える重なった紙束（小口） */}
                    <span
                      aria-hidden="true"
                      className={GLOBAL_THEME.categoryCarousel.bookPageEdges}
                    >
                      <span className={GLOBAL_THEME.categoryCarousel.bookPageLeafLine} />
                      <span className={GLOBAL_THEME.categoryCarousel.bookPageLeafLine} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ハードカバー図鑑の列を支える本棚の棚板 */}
          <div aria-hidden="true" className={GLOBAL_THEME.categoryCarousel.shelfLedge} />
        </div>
      </div>
    </section>
  );
};
