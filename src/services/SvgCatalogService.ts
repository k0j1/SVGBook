import { NavGroupId, SvgCategoryDefinition, SvgCategoryId } from '../domain/SvgCategory';
import { SvgIconAsset } from '../domain/SvgIconAsset';

/**
 * SVG図鑑の検索・カテゴリー絞り込みを担当するカタログサービスクラス。
 */

/** 一覧の表示レイアウト種別（グリッド / コンパクト / 詳細リスト） */
export type CatalogViewLayout = 'grid' | 'compact' | 'detail';

export interface CatalogFilterCriteria {
  readonly query: string;
  readonly categoryId: SvgCategoryId | 'all';
  readonly navGroup: NavGroupId;
  readonly favoriteIds: ReadonlySet<string>;
}

export class SvgCatalogService {
  private readonly assets: readonly SvgIconAsset[];
  private readonly categories: readonly SvgCategoryDefinition[];
  private readonly categoryMap: ReadonlyMap<SvgCategoryId, SvgCategoryDefinition>;
  private readonly assetMap: ReadonlyMap<string, SvgIconAsset>;

  constructor(
    assets: readonly SvgIconAsset[],
    categories: readonly SvgCategoryDefinition[]
  ) {
    this.assets = Object.freeze([...assets]);
    this.categories = Object.freeze([...categories]);
    this.categoryMap = new Map(categories.map((cat) => [cat.id, cat]));
    this.assetMap = new Map(assets.map((asset) => [asset.id, asset]));
  }

  /** 全アイコン総数を返す */
  public getTotalCount(): number {
    return this.assets.length;
  }

  /** 全カテゴリー定義一覧を返す */
  public getCategories(): readonly SvgCategoryDefinition[] {
    return this.categories;
  }

  /** IDからカテゴリー定義を取得する */
  public getCategoryById(id: SvgCategoryId): SvgCategoryDefinition | undefined {
    return this.categoryMap.get(id);
  }

  /** IDからSVGアイコンアセットを取得する */
  public getAssetById(id: string): SvgIconAsset | undefined {
    return this.assetMap.get(id);
  }

  /** 先頭のアイコンアセットを取得する（初期選択用） */
  public getDefaultAsset(): SvgIconAsset | undefined {
    return this.assets[0];
  }

  /**
   * カテゴリーごとの収録件数マップを計算して返す。
   */
  public getCategoryCounts(): Record<SvgCategoryId, number> {
    const counts = {} as Record<SvgCategoryId, number>;
    for (const cat of this.categories) {
      counts[cat.id] = 0;
    }
    for (const asset of this.assets) {
      counts[asset.category] = (counts[asset.category] ?? 0) + 1;
    }
    return counts;
  }

  /**
   * 検索語・カテゴリー・お気に入り条件で絞り込んだ一覧を返す。
   */
  public filterAssets(criteria: CatalogFilterCriteria): readonly SvgIconAsset[] {
    return this.assets.filter((asset) => {
      // お気に入り絞り込み
      if (criteria.navGroup === 'favorites' && !criteria.favoriteIds.has(asset.id)) {
        return false;
      }

      // サイドバーカテゴリー絞り込み
      if (criteria.categoryId !== 'all' && asset.category !== criteria.categoryId) {
        return false;
      }

      // キーワード検索（日本語名・英語名・タグ・カテゴリー名・短縮名・説明）
      const categoryDef = this.categoryMap.get(asset.category);
      const categorySearchText = categoryDef
        ? `${categoryDef.labelJa} ${categoryDef.shortLabelJa}`
        : '';
      return asset.matchesQuery(criteria.query, categorySearchText);
    });
  }
}
