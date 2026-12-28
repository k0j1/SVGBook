import { SvgIconAsset } from './SvgIconAsset';
import { SvgNodeRenderContext, SvgPrimitiveNode } from './SvgNode';
import {
  GLOBAL_THEME,
  SvgClickAnimationId,
  SvgDelayStep,
  SvgHoverAnimationId,
  SvgOriginId,
  SvgPartAnimationId,
} from '../theme/theme';

/**
 * SVG内の個別ノード（針・車輪・雨粒・羽・湯気など）に対する
 * ホバー／クリック時のモーション定義を表す値オブジェクトクラス。
 */

export type SvgAnimationPhase = 'idle' | 'hover' | 'click';
export type SvgOverlayActivePhase = 'hover' | 'click' | 'both';

export interface SvgNodeMotionInit {
  readonly hover?: SvgPartAnimationId;
  readonly click?: SvgPartAnimationId;
  readonly origin?: SvgOriginId;
  readonly delay?: SvgDelayStep;
}

export class SvgNodeMotionSpec {
  public readonly hover: SvgPartAnimationId;
  public readonly click: SvgPartAnimationId;
  public readonly origin: SvgOriginId;
  public readonly delay: SvgDelayStep;

  constructor(init: SvgNodeMotionInit) {
    this.hover = init.hover ?? 'none';
    this.click = init.click ?? 'none';
    this.origin = init.origin ?? 'self';
    this.delay = init.delay ?? 0;
  }

  /**
   * 現在の再生フェーズ（idle / hover / click）に応じたノード適用クラス文字列を返す。
   */
  public resolveClassName(phase: SvgAnimationPhase): string {
    if (phase === 'idle') {
      return GLOBAL_THEME.svgAnimations.origin[this.origin];
    }

    const animId = phase === 'click' ? this.click : this.hover;
    if (animId === 'none') {
      return GLOBAL_THEME.svgAnimations.origin[this.origin];
    }

    return [
      GLOBAL_THEME.svgAnimations.origin[this.origin],
      GLOBAL_THEME.svgAnimations.delay[this.delay],
      GLOBAL_THEME.svgAnimations.part[animId],
    ]
      .filter(Boolean)
      .join(' ');
  }
}

export interface SvgMotionOverlayInit {
  /** アニメーション再生中のみ追加描画するSVGプリミティブノード（羽ばたき弧・水しぶき・軌跡線など） */
  readonly node: SvgPrimitiveNode;
  /** 追加描画ノード自身のモーション定義 */
  readonly motion: SvgNodeMotionInit;
  /** 追加描画を有効にする再生フェーズ（既定: 'both'） */
  readonly activeOn?: SvgOverlayActivePhase;
  /** 本体線幅に対する細線倍率（既定: 0.72） */
  readonly strokeScale?: number;
  /** clipRegion による境界クリッピングをこのオーバーレイにも適用するか（既定: false） */
  readonly clipOverlay?: boolean;
}

/**
 * アニメーション再生中のみSVGへ追加描画するモーション効果線（残像弧・風切り線・波紋など）を
 * 表す値オブジェクトクラス。出力・コピーされる元のSVGマークアップは汚さない。
 */
export class SvgMotionOverlaySpec {
  public readonly node: SvgPrimitiveNode;
  public readonly motionSpec: SvgNodeMotionSpec;
  public readonly activeOn: SvgOverlayActivePhase;
  public readonly strokeScale: number;
  public readonly clipOverlay: boolean;

  constructor(init: SvgMotionOverlayInit) {
    this.node = init.node;
    this.motionSpec = new SvgNodeMotionSpec(init.motion);
    this.activeOn = init.activeOn ?? 'both';
    this.strokeScale = init.strokeScale ?? 0.72;
    this.clipOverlay = init.clipOverlay ?? false;
  }

  /** 指定フェーズでこの効果線を描画すべきかを判定する */
  public isVisible(phase: SvgAnimationPhase): boolean {
    if (phase === 'idle') {
      return false;
    }
    return this.activeOn === 'both' || this.activeOn === phase;
  }

  /** 現在フェーズのアニメーション適用クラスを返す */
  public resolveClassName(phase: SvgAnimationPhase): string {
    return this.motionSpec.resolveClassName(phase);
  }

  /** 本体よりわずかに繊細な線幅でReact描画用Propsを生成する */
  public toReactProps(
    ctx: SvgNodeRenderContext
  ): Record<string, string | number | undefined> | null {
    const scaledStrokeWidth = Math.max(
      0.85,
      Number((ctx.strokeWidth * this.strokeScale).toFixed(2))
    );
    return this.node.toReactProps({
      ...ctx,
      strokeWidth: scaledStrokeWidth,
    });
  }
}

export interface SvgClipRegionInit {
  /** クリップ矩形の座標とサイズ（viewBox座標系） */
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  /** このクリップ領域内に収めるノードのインデックス配列 */
  readonly targetNodeIndices: readonly number[];
}

/**
 * アニメーション再生中に海面や地平線などで対象ノードを綺麗にクリッピングするための
 * 値オブジェクトクラス。元の静的SVGマークアップには一切影響しない。
 */
export class SvgClipRegionSpec {
  public readonly x: number;
  public readonly y: number;
  public readonly width: number;
  public readonly height: number;
  private readonly targetIndexSet: ReadonlySet<number>;

  constructor(init: SvgClipRegionInit) {
    this.x = init.x;
    this.y = init.y;
    this.width = init.width;
    this.height = init.height;
    this.targetIndexSet = new Set(init.targetNodeIndices);
  }

  /** 指定ノードインデックスがクリッピング対象かを判定する */
  public includes(nodeIndex: number): boolean {
    return this.targetIndexSet.has(nodeIndex);
  }
}

export interface SvgAnimationProfileInit {
  readonly hoverId?: SvgHoverAnimationId;
  readonly hoverLabelJa: string;
  readonly clickId?: SvgClickAnimationId;
  readonly clickLabelJa: string;
  /** SVG内のノードインデックスごとの個別モーション定義 */
  readonly nodeMotions?: Readonly<Record<number, SvgNodeMotionInit>>;
  /** アニメーション再生中のみ追加描画するモーション効果線定義 */
  readonly overlayNodes?: readonly SvgMotionOverlayInit[];
  /** アニメーション再生中のみ適用するクリッピング領域（海面・地平線等） */
  readonly clipRegion?: SvgClipRegionInit;
  /** viewBox内の全ノードをまとめて移動させるグループモーション（サイズ外からの出入表現等） */
  readonly contentMotion?: SvgNodeMotionInit;
  /** 再生中にSVG viewBox外へはみ出す要素（スクロール吹き出し等）をクリップするか */
  readonly clipOverflow?: boolean;
  /** アイドル状態（一覧の常時再生）でのアニメーションを無効化し、ホバー／クリック時のみ再生するか */
  readonly disableAmbient?: boolean;
}

/**
 * 1つのSVGアイコンに対する全体・パーツ単位のアニメーション設計書を表すドメインクラス。
 */
export class SvgAnimationProfile {
  public readonly hoverId: SvgHoverAnimationId;
  public readonly hoverLabelJa: string;
  public readonly clickId: SvgClickAnimationId;
  public readonly clickLabelJa: string;
  public readonly clipRegion: SvgClipRegionSpec | null;
  private readonly nodeSpecs: ReadonlyMap<number, SvgNodeMotionSpec>;
  private readonly overlaySpecs: readonly SvgMotionOverlaySpec[];
  private readonly contentMotionSpec: SvgNodeMotionSpec | null;
  private readonly clipOverflow: boolean;
  private readonly disableAmbient: boolean;

  constructor(init: SvgAnimationProfileInit) {
    this.hoverId = init.hoverId ?? 'none';
    this.hoverLabelJa = init.hoverLabelJa;
    this.clickId = init.clickId ?? 'none';
    this.clickLabelJa = init.clickLabelJa;
    this.clipRegion = init.clipRegion ? new SvgClipRegionSpec(init.clipRegion) : null;
    this.contentMotionSpec = init.contentMotion
      ? new SvgNodeMotionSpec(init.contentMotion)
      : null;
    this.clipOverflow = init.clipOverflow ?? false;
    this.disableAmbient = init.disableAmbient ?? false;

    const map = new Map<number, SvgNodeMotionSpec>();
    if (init.nodeMotions) {
      for (const [indexKey, specInit] of Object.entries(init.nodeMotions)) {
        const idx = Number(indexKey);
        if (!Number.isNaN(idx)) {
          map.set(idx, new SvgNodeMotionSpec(specInit));
        }
      }
    }
    this.nodeSpecs = map;

    this.overlaySpecs = Object.freeze(
      (init.overlayNodes ?? []).map((overlayInit) => new SvgMotionOverlaySpec(overlayInit))
    );
  }

  /** ルートSVG要素に適用するホバークラスを返す */
  public getHoverClass(): string {
    return GLOBAL_THEME.svgAnimations.hover[this.hoverId];
  }

  /** ルートSVG要素に適用するクリッククラスを返す */
  public getClickClass(): string {
    return GLOBAL_THEME.svgAnimations.click[this.clickId];
  }

  /** viewBox内グループに適用する全体軌道モーションクラスを返す */
  public getContentMotionClass(phase: SvgAnimationPhase): string | undefined {
    if (!this.contentMotionSpec || phase === 'idle') {
      return undefined;
    }
    const cls = this.contentMotionSpec.resolveClassName(phase);
    return cls || undefined;
  }

  /** グループ全体軌道モーションが設定されているかを返す */
  public hasContentMotion(): boolean {
    return this.contentMotionSpec !== null;
  }

  /** SVG viewBox 外へのはみ出し要素をクリップすべきかを返す */
  public shouldClipOverflow(): boolean {
    return this.contentMotionSpec !== null || this.clipOverflow;
  }

  /** アイドル状態（一覧の常時再生）でアニメーションを許可するかを返す */
  public isAmbientAllowed(): boolean {
    return !this.disableAmbient;
  }

  /** 指定ノードインデックスに対する現在フェーズのクラス文字列を返す */
  public getNodeClassName(nodeIndex: number, phase: SvgAnimationPhase): string | undefined {
    const spec = this.nodeSpecs.get(nodeIndex);
    if (!spec) {
      return undefined;
    }
    const cls = spec.resolveClassName(phase);
    return cls || undefined;
  }

  /** 指定フェーズで表示されるアニメーション専用の効果線リストを返す */
  public getActiveOverlays(phase: SvgAnimationPhase): readonly SvgMotionOverlaySpec[] {
    if (phase === 'idle' || this.overlaySpecs.length === 0) {
      return [];
    }
    return this.overlaySpecs.filter((spec) => spec.isVisible(phase));
  }
}

/**
 * 全SVGアイコンごとに定義された固有アニメーションプロファイルを解決するクラス。
 * 外部レジストリを注入可能にすることで循環参照を防ぎ、テスト容易性を高める。
 */
export class SvgAnimationResolver {
  private readonly registry: Readonly<Record<string, SvgAnimationProfile>>;
  private readonly fallbackProfile: SvgAnimationProfile;

  constructor(registry: Readonly<Record<string, SvgAnimationProfile>>) {
    this.registry = registry;
    this.fallbackProfile = new SvgAnimationProfile({
      hoverId: 'bounce',
      hoverLabelJa: '軽快バウンス',
      clickId: 'pop',
      clickLabelJa: 'ポップ弾み',
    });
  }

  /** 任意の SvgIconAsset に対応する固有アニメーションプロファイルを返す */
  public resolve(asset: SvgIconAsset): SvgAnimationProfile {
    return this.registry[asset.id] ?? this.fallbackProfile;
  }
}
