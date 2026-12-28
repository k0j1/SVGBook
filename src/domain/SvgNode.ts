/**
 * SVG図形プリミティブを表す値オブジェクトクラス。
 * React描画とXMLシリアライズの両方を安全に行うため、
 * dangerouslySetInnerHTML を使用せず構造化データとして保持する。
 */

export type SvgPrimitiveTag =
  | 'path'
  | 'circle'
  | 'rect'
  | 'line'
  | 'polyline'
  | 'polygon'
  | 'ellipse';

/** 描画ロール（輪郭線 / デュオトーン塗り / ソリッド塗り / 固有色塗り / 固有色ストローク） */
export type SvgNodeRole = 'stroke' | 'duotoneFill' | 'solidFill' | 'customFill' | 'customStroke';

export interface SvgPrimitiveAttributes {
  readonly d?: string;
  readonly cx?: number;
  readonly cy?: number;
  readonly r?: number;
  readonly rx?: number;
  readonly ry?: number;
  readonly x?: number;
  readonly y?: number;
  readonly width?: number;
  readonly height?: number;
  readonly x1?: number;
  readonly y1?: number;
  readonly x2?: number;
  readonly y2?: number;
  readonly points?: string;
  readonly transform?: string;
  readonly strokeDasharray?: string;
  readonly pathLength?: number;
  readonly opacity?: number;
  /** customFill ロール時に使用する明示的な塗り色（HEXカラー等） */
  readonly fill?: string;
  /** customStroke ロール時に使用する明示的なストローク色（HEXカラー等） */
  readonly stroke?: string;
}

export interface SvgNodeRenderContext {
  readonly color: string;
  readonly strokeWidth: number;
  readonly duotoneEnabled: boolean;
  readonly duotoneOpacity: number;
}

export class SvgPrimitiveNode {
  public readonly tag: SvgPrimitiveTag;
  public readonly attrs: SvgPrimitiveAttributes;
  public readonly role: SvgNodeRole;

  constructor(
    tag: SvgPrimitiveTag,
    attrs: SvgPrimitiveAttributes,
    role: SvgNodeRole = 'stroke'
  ) {
    this.tag = tag;
    this.attrs = Object.freeze({ ...attrs });
    this.role = role;
  }

  /**
   * 現在のレンダリング設定に基づき、ReactのSVG要素に渡すPropsオブジェクトを生成する。
   */
  public toReactProps(ctx: SvgNodeRenderContext): Record<string, string | number | undefined> | null {
    if (this.role === 'duotoneFill' && !ctx.duotoneEnabled) {
      return null;
    }

    const base: Record<string, string | number | undefined> = { ...this.attrs };

    if (this.role === 'duotoneFill') {
      base.fill = ctx.color;
      base.fillOpacity = this.attrs.opacity ?? ctx.duotoneOpacity;
      base.stroke = 'none';
    } else if (this.role === 'solidFill') {
      base.fill = ctx.color;
      base.stroke = 'none';
    } else if (this.role === 'customFill') {
      base.fill = SvgPrimitiveNode.sanitizeFillColor(this.attrs.fill, ctx.color);
      if (this.attrs.opacity !== undefined) {
        base.fillOpacity = this.attrs.opacity;
        delete base.opacity;
      }
      base.stroke = 'none';
    } else if (this.role === 'customStroke') {
      base.fill = 'none';
      base.stroke = SvgPrimitiveNode.sanitizeFillColor(this.attrs.stroke, ctx.color);
      base.strokeWidth = ctx.strokeWidth;
      if (this.attrs.opacity !== undefined) {
        base.strokeOpacity = this.attrs.opacity;
        delete base.opacity;
      }
    } else {
      base.fill = 'none';
      base.stroke = ctx.color;
      base.strokeWidth = ctx.strokeWidth;
    }

    return base;
  }

  /**
   * 現在のレンダリング設定に基づき、整形済みのSVG XML要素文字列を生成する。
   */
  public toSvgXmlLine(
    ctx: SvgNodeRenderContext,
    indent = '  ',
    extraAttrs?: Readonly<Record<string, string | number | undefined>>
  ): string | null {
    if (this.role === 'duotoneFill' && !ctx.duotoneEnabled) {
      return null;
    }

    const attrPairs: string[] = [];

    if (extraAttrs) {
      for (const [key, value] of Object.entries(extraAttrs)) {
        if (value === undefined || value === null || value === '') {
          continue;
        }
        attrPairs.push(`${key}="${SvgPrimitiveNode.escapeXmlAttr(String(value))}"`);
      }
    }

    for (const [key, value] of Object.entries(this.attrs)) {
      if (value === undefined || value === null) {
        continue;
      }
      if (this.role === 'customFill' && (key === 'fill' || key === 'opacity')) {
        continue;
      }
      if (this.role === 'customStroke' && (key === 'stroke' || key === 'opacity')) {
        continue;
      }
      // camelCase属性をSVG XML属性名（kebab-case）へ変換
      const xmlKey = key === 'strokeDasharray' ? 'stroke-dasharray' : key;
      attrPairs.push(`${xmlKey}="${SvgPrimitiveNode.escapeXmlAttr(String(value))}"`);
    }

    if (this.role === 'duotoneFill') {
      const opacity = this.attrs.opacity ?? ctx.duotoneOpacity;
      attrPairs.push(`fill="${SvgPrimitiveNode.escapeXmlAttr(ctx.color)}"`);
      attrPairs.push(`fill-opacity="${opacity}"`);
      attrPairs.push('stroke="none"');
    } else if (this.role === 'solidFill') {
      attrPairs.push(`fill="${SvgPrimitiveNode.escapeXmlAttr(ctx.color)}"`);
      attrPairs.push('stroke="none"');
    } else if (this.role === 'customFill') {
      const safeFill = SvgPrimitiveNode.sanitizeFillColor(this.attrs.fill, ctx.color);
      attrPairs.push(`fill="${SvgPrimitiveNode.escapeXmlAttr(safeFill)}"`);
      if (this.attrs.opacity !== undefined) {
        attrPairs.push(`fill-opacity="${this.attrs.opacity}"`);
      }
      attrPairs.push('stroke="none"');
    } else if (this.role === 'customStroke') {
      const safeStroke = SvgPrimitiveNode.sanitizeFillColor(this.attrs.stroke, ctx.color);
      attrPairs.push('fill="none"');
      attrPairs.push(`stroke="${SvgPrimitiveNode.escapeXmlAttr(safeStroke)}"`);
      if (this.attrs.opacity !== undefined) {
        attrPairs.push(`stroke-opacity="${this.attrs.opacity}"`);
      }
    }

    return `${indent}<${this.tag} ${attrPairs.join(' ')} />`;
  }

  /**
   * React JSX用の要素文字列を生成する。
   */
  public toJsxLine(ctx: SvgNodeRenderContext, indent = '    '): string | null {
    if (this.role === 'duotoneFill' && !ctx.duotoneEnabled) {
      return null;
    }

    const attrPairs: string[] = [];

    for (const [key, value] of Object.entries(this.attrs)) {
      if (value === undefined || value === null) {
        continue;
      }
      if (this.role === 'customFill' && (key === 'fill' || key === 'opacity')) {
        continue;
      }
      if (this.role === 'customStroke' && (key === 'stroke' || key === 'opacity')) {
        continue;
      }
      if (typeof value === 'number') {
        attrPairs.push(`${key}={${value}}`);
      } else {
        attrPairs.push(`${key}="${SvgPrimitiveNode.escapeXmlAttr(value)}"`);
      }
    }

    if (this.role === 'duotoneFill') {
      const opacity = this.attrs.opacity ?? ctx.duotoneOpacity;
      attrPairs.push(`fill="${SvgPrimitiveNode.escapeXmlAttr(ctx.color)}"`);
      attrPairs.push(`fillOpacity={${opacity}}`);
      attrPairs.push('stroke="none"');
    } else if (this.role === 'solidFill') {
      attrPairs.push(`fill="${SvgPrimitiveNode.escapeXmlAttr(ctx.color)}"`);
      attrPairs.push('stroke="none"');
    } else if (this.role === 'customFill') {
      const safeFill = SvgPrimitiveNode.sanitizeFillColor(this.attrs.fill, ctx.color);
      attrPairs.push(`fill="${SvgPrimitiveNode.escapeXmlAttr(safeFill)}"`);
      if (this.attrs.opacity !== undefined) {
        attrPairs.push(`fillOpacity={${this.attrs.opacity}}`);
      }
      attrPairs.push('stroke="none"');
    } else if (this.role === 'customStroke') {
      const safeStroke = SvgPrimitiveNode.sanitizeFillColor(this.attrs.stroke, ctx.color);
      attrPairs.push('fill="none"');
      attrPairs.push(`stroke="${SvgPrimitiveNode.escapeXmlAttr(safeStroke)}"`);
      if (this.attrs.opacity !== undefined) {
        attrPairs.push(`strokeOpacity={${this.attrs.opacity}}`);
      }
    }

    return `${indent}<${this.tag} ${attrPairs.join(' ')} />`;
  }

  /** customFill 用カラー値のサニタイズ（安全なHEXまたはcurrentColorのみ許可） */
  private static sanitizeFillColor(raw: string | undefined, fallback: string): string {
    if (!raw) {
      return fallback;
    }
    const trimmed = raw.trim();
    if (/^#[0-9a-fA-F]{3,8}$/.test(trimmed) || trimmed === 'currentColor') {
      return trimmed;
    }
    return fallback;
  }

  /** XML属性値のエスケープ処理 */
  private static escapeXmlAttr(raw: string): string {
    return raw
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }
}
