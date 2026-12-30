/**
 * SVG図鑑のカテゴリー定義を表すドメインクラス。
 */

export type SvgCategoryId =
  | 'interface'
  | 'technology'
  | 'creative'
  | 'business'
  | 'ecommerce'
  | 'media'
  | 'communication'
  | 'social'
  | 'security'
  | 'nature'
  | 'creatures'
  | 'lifestyle'
  | 'mobility'
  | 'medical'
  | 'education'
  | 'gaming';

/** ナビゲーション上部グループ用の表示切替識別子 */
export type NavGroupId = 'all' | 'favorites';

/** アプリ全体の表示ページ識別子 */
export type AppViewMode = 'catalog' | 'benefits' | 'terms' | 'privacy' | 'contact';

export interface SvgCategoryInit {
  readonly id: SvgCategoryId;
  readonly labelJa: string;
  /** サイドバーやモバイル帯でコンパクトに表示するための短縮ラベル */
  readonly shortLabelJa: string;
  readonly labelEn: string;
  readonly description: string;
  readonly navGroup: 'ui-tech' | 'nature-life';
}

export class SvgCategoryDefinition {
  public readonly id: SvgCategoryId;
  public readonly labelJa: string;
  public readonly shortLabelJa: string;
  public readonly labelEn: string;
  public readonly description: string;
  public readonly navGroup: 'ui-tech' | 'nature-life';

  constructor(init: SvgCategoryInit) {
    this.id = init.id;
    this.labelJa = init.labelJa;
    this.shortLabelJa = init.shortLabelJa;
    this.labelEn = init.labelEn;
    this.description = init.description;
    this.navGroup = init.navGroup;
  }

  /**
   * 検索クエリにカテゴリー名が一致するかを判定する。
   */
  public matchesText(normalizedQuery: string): boolean {
    if (!normalizedQuery) {
      return false;
    }
    return (
      this.labelJa.toLowerCase().includes(normalizedQuery) ||
      this.shortLabelJa.toLowerCase().includes(normalizedQuery) ||
      this.labelEn.toLowerCase().includes(normalizedQuery)
    );
  }
}
