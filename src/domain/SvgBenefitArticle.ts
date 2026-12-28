/**
 * SVGメリット解説ページを構成するOOPドメインモデル群。
 * 解説セクション・比較表行・実務ベストプラクティスを型安全に管理する。
 */

export interface SvgBenefitItemInit {
  readonly indexLabel: string;
  readonly title: string;
  readonly summary: string;
  readonly mechanism: string;
  readonly practicalTip: string;
}

export class SvgBenefitItem {
  public readonly indexLabel: string;
  public readonly title: string;
  public readonly summary: string;
  public readonly mechanism: string;
  public readonly practicalTip: string;

  constructor(init: SvgBenefitItemInit) {
    this.indexLabel = init.indexLabel;
    this.title = init.title;
    this.summary = init.summary;
    this.mechanism = init.mechanism;
    this.practicalTip = init.practicalTip;
  }

  /** 見出し用の整形タイトル（例: "01. HTMLへ直接描画でき..."）を返す */
  public getFormattedHeading(): string {
    return `${this.indexLabel}. ${this.title}`;
  }
}

export interface SvgComparisonRowInit {
  readonly criterion: string;
  readonly inlineSvg: string;
  readonly imgSvg: string;
  readonly rasterImage: string;
}

export class SvgComparisonRow {
  public readonly criterion: string;
  public readonly inlineSvg: string;
  public readonly imgSvg: string;
  public readonly rasterImage: string;

  constructor(init: SvgComparisonRowInit) {
    this.criterion = init.criterion;
    this.inlineSvg = init.inlineSvg;
    this.imgSvg = init.imgSvg;
    this.rasterImage = init.rasterImage;
  }
}
