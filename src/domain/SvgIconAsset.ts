import { SvgCategoryId } from './SvgCategory';
import { SvgPrimitiveNode } from './SvgNode';

/**
 * オリジナルSVGアイコン1点を表現するドメインエンティティクラス。
 * 検索照合、SVGコード生成、React JSX生成、Data URI生成、ファイル名決定などの
 * ドメインロジックをカプセル化する。
 */

export type SvgStyleVariant = 'line' | 'duotone' | 'solid';
export type SvgLinecap = 'round' | 'butt' | 'square';
export type SvgLinejoin = 'round' | 'miter' | 'bevel';
export type ExportCodeFormat = 'svg' | 'animatedSvg' | 'jsx' | 'dataUri';

export interface SvgRenderOptions {
  readonly size: number;
  readonly strokeWidth: number;
  readonly color: string;
  readonly linecap: SvgLinecap;
  readonly linejoin: SvgLinejoin;
  readonly duotoneEnabled: boolean;
  readonly duotoneOpacity: number;
}

export interface SvgIconAssetInit {
  readonly id: string;
  readonly specimenCode: string;
  readonly nameJa: string;
  readonly nameEn: string;
  readonly category: SvgCategoryId;
  readonly styleVariant: SvgStyleVariant;
  readonly tags: readonly string[];
  readonly description: string;
  readonly viewBox?: string;
  readonly nodes: readonly SvgPrimitiveNode[];
}

export class SvgIconAsset {
  public readonly id: string;
  public readonly specimenCode: string;
  public readonly nameJa: string;
  public readonly nameEn: string;
  public readonly category: SvgCategoryId;
  public readonly styleVariant: SvgStyleVariant;
  public readonly tags: readonly string[];
  public readonly description: string;
  public readonly viewBox: string;
  public readonly nodes: readonly SvgPrimitiveNode[];

  constructor(init: SvgIconAssetInit) {
    if (!init.id.trim()) {
      throw new Error('SvgIconAsset requires a non-empty id.');
    }
    if (init.nodes.length === 0) {
      throw new Error(`SvgIconAsset "${init.id}" must include at least one SVG primitive node.`);
    }

    this.id = init.id;
    this.specimenCode = init.specimenCode;
    this.nameJa = init.nameJa;
    this.nameEn = init.nameEn;
    this.category = init.category;
    this.styleVariant = init.styleVariant;
    this.tags = Object.freeze([...init.tags]);
    this.description = init.description;
    this.viewBox = init.viewBox ?? '0 0 24 24';
    this.nodes = Object.freeze([...init.nodes]);
  }

  /**
   * このアイコンがデュオトーン塗りレイヤーを持つかを返す。
   */
  public hasDuotoneLayer(): boolean {
    return this.nodes.some((node) => node.role === 'duotoneFill');
  }

  /**
   * 検索語句に一致するかを判定する（日本語名・英語名・タグ・標本コード・説明文を対象）。
   */
  public matchesQuery(rawQuery: string, categoryLabelJa = ''): boolean {
    const tokens = rawQuery
      .trim()
      .toLowerCase()
      .split(/[\s\u3000]+/)
      .filter(Boolean);

    if (tokens.length === 0) {
      return true;
    }

    const haystack = [
      this.id,
      this.specimenCode,
      this.nameJa,
      this.nameEn,
      this.description,
      categoryLabelJa,
      ...this.tags,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  }

  /**
   * スタンドアロンでそのまま利用できるSVGマークアップ文字列を生成する。
   */
  public toSvgMarkup(options: SvgRenderOptions): string {
    const safeColor = SvgIconAsset.sanitizeColor(options.color);
    const lines = this.nodes
      .map((node) =>
        node.toSvgXmlLine({
          color: safeColor,
          strokeWidth: options.strokeWidth,
          duotoneEnabled: options.duotoneEnabled,
          duotoneOpacity: options.duotoneOpacity,
        })
      )
      .filter((line): line is string => line !== null);

    return [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${options.size}" height="${options.size}" viewBox="${this.viewBox}" fill="none" stroke="${safeColor}" stroke-width="${options.strokeWidth}" stroke-linecap="${options.linecap}" stroke-linejoin="${options.linejoin}">`,
      ...lines,
      '</svg>',
    ].join('\n');
  }

  /**
   * React TypeScript コンポーネントとして貼り付け可能なJSXコードを生成する。
   */
  public toReactJsxMarkup(options: SvgRenderOptions): string {
    const componentName = this.toPascalComponentName();
    const safeColor = SvgIconAsset.sanitizeColor(options.color);
    const lines = this.nodes
      .map((node) =>
        node.toJsxLine({
          color: safeColor,
          strokeWidth: options.strokeWidth,
          duotoneEnabled: options.duotoneEnabled,
          duotoneOpacity: options.duotoneOpacity,
        })
      )
      .filter((line): line is string => line !== null);

    return [
      `export function ${componentName}(props: React.SVGProps<SVGSVGElement>) {`,
      '  return (',
      '    <svg',
      '      xmlns="http://www.w3.org/2000/svg"',
      `      width={${options.size}}`,
      `      height={${options.size}}`,
      `      viewBox="${this.viewBox}"`,
      '      fill="none"',
      `      stroke="${safeColor}"`,
      `      strokeWidth={${options.strokeWidth}}`,
      `      strokeLinecap="${options.linecap}"`,
      `      strokeLinejoin="${options.linejoin}"`,
      '      {...props}',
      '    >',
      ...lines,
      '    </svg>',
      '  );',
      '}',
    ].join('\n');
  }

  /**
   * CSS背景画像や img[src] に利用できる UTF-8 Data URI を生成する。
   */
  public toDataUri(options: SvgRenderOptions): string {
    const compactSvg = this.toSvgMarkup(options).replace(/\n\s*/g, '');
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(compactSvg)}`;
  }

  /**
   * 指定された出力形式に応じたコード文字列を返す。
   */
  public formatCode(format: ExportCodeFormat, options: SvgRenderOptions): string {
    switch (format) {
      case 'svg':
        return this.toSvgMarkup(options);
      case 'jsx':
        return this.toReactJsxMarkup(options);
      case 'dataUri':
        return this.toDataUri(options);
      default:
        return this.toSvgMarkup(options);
    }
  }

  /**
   * ダウンロード時の安全なファイル名を返す。
   */
  public getFileName(extension: 'svg' | 'png'): string {
    const safeSlug = this.id.replace(/[^a-z0-9-_]/gi, '-').toLowerCase();
    return `${safeSlug}.${extension}`;
  }

  /** 英語名からReactコンポーネント用のPascalCase名称を生成する */
  private toPascalComponentName(): string {
    const words = this.id.split(/[^a-zA-Z0-9]+/).filter(Boolean);
    const pascal = words
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join('');
    return `${pascal || 'Custom'}Icon`;
  }

  /** 色文字列のサニタイズ（不正な引用符等を除去） */
  private static sanitizeColor(color: string): string {
    const trimmed = color.trim();
    if (/^#[0-9a-fA-F]{3,8}$/.test(trimmed) || trimmed === 'currentColor') {
      return trimmed;
    }
    return 'currentColor';
  }
}
