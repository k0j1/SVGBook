import {
  ColorPaletteSystemId,
  ColorSwatch,
  GLOBAL_THEME,
  PaletteShade,
  PaletteSwatch,
} from '../theme/theme';

/**
 * インスペクター用カラーパレット体系のドメインモデル。
 * 標準プリセット・Tailwind CSS・Material Design の色見本コレクションを
 * 厳格なOOPカプセル化により管理し、HEX正規化・トークン逆引き・階調フィルタを提供する。
 */

export interface PaletteSystemDescriptor {
  readonly id: ColorPaletteSystemId;
  readonly label: string;
  readonly fullName: string;
  readonly supportsShades: boolean;
}

export interface ResolvedColorInfo {
  readonly systemId: ColorPaletteSystemId | 'custom' | 'inherit';
  readonly systemLabel: string;
  readonly tokenLabel: string;
  readonly displayHex: string;
  readonly swatchClass?: string;
}

const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;

/**
 * 単一のカラーパレット体系（Tailwind CSS または Material Design）を表す不変ドメインクラス。
 */
export class ColorPaletteCollection {
  public readonly descriptor: PaletteSystemDescriptor;
  private readonly swatches: readonly PaletteSwatch[];
  private readonly byShadeMap: ReadonlyMap<PaletteShade, readonly PaletteSwatch[]>;
  private readonly byHexMap: ReadonlyMap<string, PaletteSwatch>;

  public constructor(
    descriptor: PaletteSystemDescriptor,
    swatches: readonly PaletteSwatch[]
  ) {
    this.descriptor = descriptor;
    this.swatches = swatches;

    const shadeBuckets = new Map<PaletteShade, PaletteSwatch[]>();
    const hexLookup = new Map<string, PaletteSwatch>();

    for (const swatch of swatches) {
      const normalized = ColorPaletteRegistry.normalizeHex(swatch.hex);
      if (normalized && !hexLookup.has(normalized)) {
        hexLookup.set(normalized, swatch);
      }
      const list = shadeBuckets.get(swatch.shade);
      if (list) {
        list.push(swatch);
      } else {
        shadeBuckets.set(swatch.shade, [swatch]);
      }
    }

    this.byShadeMap = shadeBuckets;
    this.byHexMap = hexLookup;
  }

  /** 指定した階調（300〜700）に属する色見本一覧を返す */
  public getSwatchesByShade(shade: PaletteShade): readonly PaletteSwatch[] {
    return this.byShadeMap.get(shade) ?? [];
  }

  /** 全色見本を返す */
  public getAllSwatches(): readonly PaletteSwatch[] {
    return this.swatches;
  }

  /** HEX値から一致する色見本をO(1)で検索する */
  public findByHex(hex: string): PaletteSwatch | undefined {
    const normalized = ColorPaletteRegistry.normalizeHex(hex);
    if (!normalized) {
      return undefined;
    }
    return this.byHexMap.get(normalized);
  }
}

/**
 * 標準プリセット・Tailwind CSS・Material Design の全カラーパレットを統括するレジストリクラス。
 */
export class ColorPaletteRegistry {
  private readonly systems: readonly PaletteSystemDescriptor[];
  private readonly presetSwatches: readonly ColorSwatch[];
  private readonly presetByHexMap: ReadonlyMap<string, ColorSwatch>;
  private readonly collections: ReadonlyMap<
    Exclude<ColorPaletteSystemId, 'preset'>,
    ColorPaletteCollection
  >;

  public constructor() {
    this.systems = [
      {
        id: 'preset',
        label: '基本',
        fullName: '標準プリセット',
        supportsShades: false,
      },
      {
        id: 'tailwind',
        label: 'Tailwind',
        fullName: 'Tailwind CSS',
        supportsShades: true,
      },
      {
        id: 'material',
        label: 'Material',
        fullName: 'Material Design',
        supportsShades: true,
      },
    ];

    this.presetSwatches = GLOBAL_THEME.svgColorSwatches;
    const presetMap = new Map<string, ColorSwatch>();
    for (const swatch of this.presetSwatches) {
      const normalized = ColorPaletteRegistry.normalizeHex(swatch.hex);
      if (normalized && !presetMap.has(normalized)) {
        presetMap.set(normalized, swatch);
      }
    }
    this.presetByHexMap = presetMap;

    const tailwindCollection = new ColorPaletteCollection(
      this.systems[1],
      GLOBAL_THEME.svgColorPalettes.tailwind
    );
    const materialCollection = new ColorPaletteCollection(
      this.systems[2],
      GLOBAL_THEME.svgColorPalettes.material
    );

    this.collections = new Map([
      ['tailwind', tailwindCollection],
      ['material', materialCollection],
    ]);
  }

  /** 入力文字列が有効な6桁HEXカラーか検証し、大文字正規化文字列を返す */
  public static normalizeHex(raw: string): string | null {
    if (typeof raw !== 'string') {
      return null;
    }
    const trimmed = raw.trim();
    if (!HEX_COLOR_PATTERN.test(trimmed)) {
      return null;
    }
    return trimmed.toUpperCase();
  }

  /** HEXカラーのWCAG相対輝度（0.0〜1.0）を算出する */
  public static getRelativeLuminance(rawHex: string): number | null {
    const normalized = ColorPaletteRegistry.normalizeHex(rawHex);
    if (!normalized) {
      return null;
    }
    const toLinear = (channelHex: string): number => {
      const value = Number.parseInt(channelHex, 16) / 255;
      return value <= 0.03928
        ? value / 12.92
        : Math.pow((value + 0.055) / 1.055, 2.4);
    };
    const r = toLinear(normalized.slice(1, 3));
    const g = toLinear(normalized.slice(3, 5));
    const b = toLinear(normalized.slice(5, 7));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  /** アイコンボタン上で背景との視認性を保つための明度区分を返す */
  public static getContrastTone(rawHex: string): 'light' | 'dark' | 'neutral' {
    const luminance = ColorPaletteRegistry.getRelativeLuminance(rawHex);
    if (luminance === null) {
      return 'neutral';
    }
    if (luminance >= 0.72) {
      return 'light';
    }
    if (luminance <= 0.12) {
      return 'dark';
    }
    return 'neutral';
  }

  /** 利用可能なパレット体系メタデータ一覧を返す */
  public getSystemDescriptors(): readonly PaletteSystemDescriptor[] {
    return this.systems;
  }

  /** 標準プリセットスウォッチ一覧を返す */
  public getPresetSwatches(): readonly ColorSwatch[] {
    return this.presetSwatches;
  }

  /** 利用可能な階調選択肢（300〜700）を返す */
  public getAvailableShades(): readonly PaletteShade[] {
    return GLOBAL_THEME.svgPaletteShades;
  }

  /** 指定されたパレット体系・階調の色見本一覧を取得する */
  public getPaletteSwatches(
    system: Exclude<ColorPaletteSystemId, 'preset'>,
    shade: PaletteShade
  ): readonly PaletteSwatch[] {
    const collection = this.collections.get(system);
    if (!collection) {
      return [];
    }
    return collection.getSwatchesByShade(shade);
  }

  /**
   * 現在適用中のカラー値（currentColor または HEX）から、
   * 該当するパレット名・トークン名・表示用HEXを解決する。
   * 選択中タブを優先して検索することで、同一HEXを持つ体系間の表示揺れを防ぐ。
   */
  public resolveColorInfo(
    colorValue: string,
    preferredSystem: ColorPaletteSystemId
  ): ResolvedColorInfo {
    if (colorValue === 'currentColor') {
      return {
        systemId: 'inherit',
        systemLabel: '自動継承',
        tokenLabel: 'currentColor',
        displayHex: 'currentColor',
      };
    }

    const normalized = ColorPaletteRegistry.normalizeHex(colorValue);
    if (!normalized) {
      return {
        systemId: 'custom',
        systemLabel: 'カスタム',
        tokenLabel: colorValue,
        displayHex: colorValue,
      };
    }

    // 1. 現在開いているパレット体系を最優先で照合
    if (preferredSystem === 'tailwind' || preferredSystem === 'material') {
      const preferredCollection = this.collections.get(preferredSystem);
      const hit = preferredCollection?.findByHex(normalized);
      if (hit && preferredCollection) {
        return {
          systemId: preferredSystem,
          systemLabel: preferredCollection.descriptor.fullName,
          tokenLabel: hit.token,
          displayHex: hit.hex,
          swatchClass: hit.swatchClass,
        };
      }
    }

    // 2. 標準プリセットを照合
    const presetHit = this.presetByHexMap.get(normalized);
    if (presetHit) {
      return {
        systemId: 'preset',
        systemLabel: '基本',
        tokenLabel: presetHit.label,
        displayHex: presetHit.hex,
        swatchClass: presetHit.swatchClass,
      };
    }

    // 3. 残りの体系（Tailwind / Material）を横断照合
    for (const [systemId, collection] of this.collections.entries()) {
      const hit = collection.findByHex(normalized);
      if (hit) {
        return {
          systemId,
          systemLabel: collection.descriptor.fullName,
          tokenLabel: hit.token,
          displayHex: hit.hex,
          swatchClass: hit.swatchClass,
        };
      }
    }

    // 4. どのパレットにも該当しない場合はカスタムHEXとして返却
    return {
      systemId: 'custom',
      systemLabel: 'カスタム',
      tokenLabel: normalized,
      displayHex: normalized,
    };
  }
}

/** アプリ全体で共有する不変カラーパレットレジストリインスタンス */
export const colorPaletteRegistry = new ColorPaletteRegistry();
