import { SvgCategoryDefinition, SvgCategoryId } from '../domain/SvgCategory';

/**
 * カテゴリー横スライドカルーセルの表示データ生成・スクロール量計算・端判定・
 * ドラッグ操作しきい値管理を担う OOP ドメインサービスクラス。
 */

export type CategoryCarouselKey = SvgCategoryId | 'all';

/** カルーセルに描画する1冊分の不変データ構造 */
export interface CategoryCarouselItem {
  readonly id: CategoryCarouselKey;
  readonly shortLabel: string;
  readonly fullLabel: string;
  readonly description: string;
  readonly count: number;
}

/** スクロール左右端の到達状態 */
export interface CarouselScrollEdges {
  readonly canScrollPrev: boolean;
  readonly canScrollNext: boolean;
}

export class CategoryCarouselService {
  /** ドラッグとクリックを区別するための移動量しきい値（px） */
  private static readonly DRAG_THRESHOLD_PX = 6;

  /** スクロール端のサブピクセル誤差を吸収する許容値（px） */
  private static readonly EDGE_EPSILON_PX = 4;

  /** 1回の矢印クリックで進める可視幅に対する比率 */
  private static readonly STEP_RATIO = 0.72;

  /** 矢印クリック時の最小移動距離（px） */
  private static readonly MIN_STEP_PX = 240;

  /**
   * 「すべて」＋16公式カテゴリーをカルーセル用の統一配列へ変換する。
   */
  public buildItems(
    categories: readonly SvgCategoryDefinition[],
    categoryCounts: Record<SvgCategoryId, number>,
    totalCount: number
  ): readonly CategoryCarouselItem[] {
    const safeTotal = Number.isFinite(totalCount) && totalCount >= 0 ? Math.floor(totalCount) : 0;

    const allItem: CategoryCarouselItem = {
      id: 'all',
      shortLabel: 'すべて',
      fullLabel: 'すべてのカテゴリー',
      description: '全16カテゴリーのSVGアイコンを一覧表示',
      count: safeTotal,
    };

    const categoryItems: CategoryCarouselItem[] = categories.map((category) => {
      const rawCount = categoryCounts[category.id] ?? 0;
      const safeCount = Number.isFinite(rawCount) && rawCount >= 0 ? Math.floor(rawCount) : 0;
      return {
        id: category.id,
        shortLabel: category.shortLabelJa,
        fullLabel: category.labelJa,
        description: category.description,
        count: safeCount,
      };
    });

    return [allItem, ...categoryItems];
  }

  /**
   * 現在選択中カテゴリーの見出しラベルを安全に解決する。
   */
  public resolveActiveLabel(
    items: readonly CategoryCarouselItem[],
    selectedCategoryId: CategoryCarouselKey
  ): string {
    const matched = items.find((item) => item.id === selectedCategoryId);
    return matched ? matched.fullLabel : 'すべてのカテゴリー';
  }

  /**
   * 可視トラック幅から1回分の滑らかなスライド距離を算出する。
   */
  public computeScrollStep(clientWidth: number): number {
    if (!Number.isFinite(clientWidth) || clientWidth <= 0) {
      return CategoryCarouselService.MIN_STEP_PX;
    }
    return Math.max(
      CategoryCarouselService.MIN_STEP_PX,
      Math.round(clientWidth * CategoryCarouselService.STEP_RATIO)
    );
  }

  /**
   * トラックの現在スクロール位置から左右ボタンの有効状態を計算する。
   */
  public computeScrollEdges(
    scrollLeft: number,
    scrollWidth: number,
    clientWidth: number
  ): CarouselScrollEdges {
    if (
      !Number.isFinite(scrollLeft) ||
      !Number.isFinite(scrollWidth) ||
      !Number.isFinite(clientWidth) ||
      scrollWidth <= clientWidth + CategoryCarouselService.EDGE_EPSILON_PX
    ) {
      return { canScrollPrev: false, canScrollNext: false };
    }

    const canScrollPrev = scrollLeft > CategoryCarouselService.EDGE_EPSILON_PX;
    const canScrollNext =
      scrollLeft + clientWidth < scrollWidth - CategoryCarouselService.EDGE_EPSILON_PX;

    return { canScrollPrev, canScrollNext };
  }

  /**
   * ポインター移動量がドラッグ判定しきい値を超えたかを判定する。
   */
  public isDragDistanceExceeded(deltaX: number): boolean {
    if (!Number.isFinite(deltaX)) {
      return false;
    }
    return Math.abs(deltaX) >= CategoryCarouselService.DRAG_THRESHOLD_PX;
  }
}
