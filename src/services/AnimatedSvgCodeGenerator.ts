import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgIconAsset, SvgRenderOptions } from '../domain/SvgIconAsset';
import { GLOBAL_THEME } from '../theme/theme';
import rawAnimationStylesheet from '../index.css?raw';

/**
 * 1件のCSSルールブロックを表す内部構造。
 */
interface ParsedCssRule {
  readonly selectorList: readonly string[];
  readonly body: string;
}

/**
 * スタイルシートから抽出・索引化されたアニメーション定義キャッシュ。
 */
interface AnimationStyleIndex {
  readonly keyframes: ReadonlyMap<string, string>;
  readonly styleRules: readonly ParsedCssRule[];
}

/**
 * 任意の SvgIconAsset と SvgAnimationProfile から、
 * 外部CSS不要でそのまま動作する自己完結型アニメーションSVGコード（<style>同梱）を
 * 生成する専門サービスクラス。
 */
export class AnimatedSvgCodeGenerator {
  private readonly rawCss: string;
  private cachedIndex: AnimationStyleIndex | null = null;

  constructor(rawCss: string = rawAnimationStylesheet) {
    this.rawCss = rawCss;
  }

  /**
   * 選択アイコンとアニメーションプロファイルに対応する、
   * 必要な @keyframes およびクラス定義のみを抽出した自己完結型SVGコードを生成する。
   */
  public generate(
    asset: SvgIconAsset,
    profile: SvgAnimationProfile,
    options: SvgRenderOptions
  ): string {
    try {
      const safeColor = AnimatedSvgCodeGenerator.sanitizeColor(options.color);
      const usedClasses = new Set<string>();

      const rootClasses: string[] = [];
      const hoverRootClass = profile.getHoverClass();
      if (hoverRootClass) {
        rootClasses.push(hoverRootClass);
        usedClasses.add(hoverRootClass);
      }

      const contentMotionClass = profile.getContentMotionClass('hover');
      if (contentMotionClass) {
        this.collectClasses(contentMotionClass, usedClasses);
      }

      const nodeClasses = new Map<number, string>();
      asset.nodes.forEach((_node, idx) => {
        const cls = profile.getNodeClassName(idx, 'hover');
        if (cls) {
          nodeClasses.set(idx, cls);
          this.collectClasses(cls, usedClasses);
        }
      });

      const activeOverlays = profile.getActiveOverlays('hover');
      activeOverlays.forEach((overlay) => {
        const cls = overlay.resolveClassName('hover');
        if (cls) {
          this.collectClasses(cls, usedClasses);
        }
      });

      // 単発モーションも貼付け直後に分かりやすく連続再生されるよう、常時再生許可時のみ ambient ループを付与
      const hasAnyAnimation = usedClasses.size > 0;
      if (hasAnyAnimation) {
        if (profile.isAmbientAllowed()) {
          rootClasses.unshift(GLOBAL_THEME.svgAnimations.base, GLOBAL_THEME.svgAnimations.ambient);
          usedClasses.add(GLOBAL_THEME.svgAnimations.base);
          usedClasses.add(GLOBAL_THEME.svgAnimations.ambient);
        } else {
          rootClasses.unshift(GLOBAL_THEME.svgAnimations.base);
          usedClasses.add(GLOBAL_THEME.svgAnimations.base);
        }
      }

      const styleLines = hasAnyAnimation
        ? this.buildMinimalStyleBlock(usedClasses)
        : [];

      const clipRegion = profile.clipRegion;
      const clipId = clipRegion ? `clip-${asset.id.replace(/[^a-zA-Z0-9_-]/g, '')}` : null;
      const nodeIndent = contentMotionClass ? '    ' : '  ';

      const nodeLines: string[] = [];
      let clipBuffer: string[] = [];

      const flushClipBuffer = (): void => {
        if (clipBuffer.length === 0 || !clipId) {
          return;
        }
        nodeLines.push(`${nodeIndent}<g clip-path="url(#${clipId})">`);
        clipBuffer.forEach((line) => nodeLines.push(`  ${line}`));
        nodeLines.push(`${nodeIndent}</g>`);
        clipBuffer = [];
      };

      asset.nodes.forEach((node, idx) => {
        const cls = nodeClasses.get(idx);
        const xmlLine = node.toSvgXmlLine(
          {
            color: safeColor,
            strokeWidth: options.strokeWidth,
            duotoneEnabled: options.duotoneEnabled,
            duotoneOpacity: options.duotoneOpacity,
          },
          nodeIndent,
          cls ? { class: cls } : undefined
        );
        if (!xmlLine) {
          return;
        }
        if (clipRegion && clipRegion.includes(idx)) {
          clipBuffer.push(xmlLine);
        } else {
          flushClipBuffer();
          nodeLines.push(xmlLine);
        }
      });
      flushClipBuffer();

      const overlayLines: string[] = [];
      activeOverlays.forEach((overlay) => {
        const scaledStrokeWidth = Math.max(
          0.85,
          Number((options.strokeWidth * overlay.strokeScale).toFixed(2))
        );
        const cls = overlay.resolveClassName('hover');
        const overlayLine = overlay.node.toSvgXmlLine(
          {
            color: safeColor,
            strokeWidth: scaledStrokeWidth,
            duotoneEnabled: options.duotoneEnabled,
            duotoneOpacity: options.duotoneOpacity,
          },
          clipId && overlay.clipOverlay ? '    ' : '  ',
          {
            class: cls || undefined,
            'stroke-width': scaledStrokeWidth,
            'aria-hidden': 'true',
          }
        );
        if (!overlayLine) {
          return;
        }
        if (clipId && overlay.clipOverlay) {
          overlayLines.push(`  <g clip-path="url(#${clipId})">`);
          overlayLines.push(overlayLine);
          overlayLines.push('  </g>');
        } else {
          overlayLines.push(overlayLine);
        }
      });

      const rootAttrParts: string[] = [
        'xmlns="http://www.w3.org/2000/svg"',
        `width="${options.size}"`,
        `height="${options.size}"`,
        `viewBox="${asset.viewBox}"`,
      ];
      if (profile.shouldClipOverflow()) {
        rootAttrParts.push('overflow="hidden"');
      }
      rootAttrParts.push(
        'fill="none"',
        `stroke="${safeColor}"`,
        `stroke-width="${options.strokeWidth}"`,
        `stroke-linecap="${options.linecap}"`,
        `stroke-linejoin="${options.linejoin}"`
      );
      if (rootClasses.length > 0) {
        rootAttrParts.push(`class="${rootClasses.join(' ')}"`);
      }

      const output: string[] = [`<svg ${rootAttrParts.join(' ')}>`];

      if (styleLines.length > 0) {
        output.push('  <style>');
        styleLines.forEach((line) => output.push(line));
        output.push('  </style>');
      }

      if (clipRegion && clipId) {
        output.push('  <defs>');
        output.push(`    <clipPath id="${clipId}">`);
        output.push(
          `      <rect x="${clipRegion.x}" y="${clipRegion.y}" width="${clipRegion.width}" height="${clipRegion.height}" />`
        );
        output.push('    </clipPath>');
        output.push('  </defs>');
      }

      if (contentMotionClass) {
        output.push(`  <g class="${contentMotionClass}">`);
        nodeLines.forEach((line) => output.push(line));
        output.push('  </g>');
      } else {
        nodeLines.forEach((line) => output.push(line));
      }

      overlayLines.forEach((line) => output.push(line));
      output.push('</svg>');

      return output.join('\n');
    } catch {
      return asset.toSvgMarkup(options);
    }
  }

  /** スペース区切りクラス文字列をクラス名セットへ追加する */
  private collectClasses(classString: string, target: Set<string>): void {
    classString
      .split(/\s+/)
      .filter(Boolean)
      .forEach((token) => target.add(token));
  }

  /**
   * 実際に使用されているクラス群に対応するCSSルールおよび参照先 @keyframes のみを抽出する。
   */
  private buildMinimalStyleBlock(usedClasses: ReadonlySet<string>): string[] {
    const index = this.getStyleIndex();
    const matchedRules: string[] = [];
    const referencedKeyframes = new Set<string>();

    for (const rule of index.styleRules) {
      const matchingSelectors = rule.selectorList.filter((selector) =>
        this.selectorMatchesUsedClasses(selector, usedClasses)
      );
      if (matchingSelectors.length === 0) {
        continue;
      }

      const compactBody = rule.body.replace(/\s+/g, ' ').trim();
      if (!compactBody) {
        continue;
      }

      matchedRules.push(`    ${matchingSelectors.join(', ')} { ${compactBody} }`);

      // animation / animation-name プロパティから参照される @keyframes 名を収集
      const animMatches = compactBody.matchAll(/animation(?:-name)?\s*:\s*([^;]+)/g);
      for (const match of animMatches) {
        const value = match[1];
        const tokens = value.split(/[\s,]+/);
        for (const token of tokens) {
          if (index.keyframes.has(token)) {
            referencedKeyframes.add(token);
          }
        }
      }
    }

    const keyframeLines: string[] = [];
    for (const kfName of referencedKeyframes) {
      const kfBody = index.keyframes.get(kfName);
      if (!kfBody) {
        continue;
      }
      keyframeLines.push(`    @keyframes ${kfName} {`);
      kfBody
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .forEach((line) => keyframeLines.push(`      ${line}`));
      keyframeLines.push('    }');
    }

    return [...matchedRules, ...keyframeLines];
  }

  /**
   * 1つのCSSセレクターに含まれるすべてのクラス（.xxx）が usedClasses に含まれるかを判定する。
   */
  private selectorMatchesUsedClasses(
    selector: string,
    usedClasses: ReadonlySet<string>
  ): boolean {
    const classMatches = selector.match(/\.[a-zA-Z0-9_-]+/g);
    if (!classMatches || classMatches.length === 0) {
      return false;
    }
    return classMatches.every((clsWithDot) => usedClasses.has(clsWithDot.slice(1)));
  }

  /**
   * ソースCSSをブレース深度ベースで安全に解析し、@keyframes と .svg-* ルールを索引化する。
   */
  private getStyleIndex(): AnimationStyleIndex {
    if (this.cachedIndex) {
      return this.cachedIndex;
    }

    const cssWithoutComments = this.rawCss.replace(/\/\*[\s\S]*?\*\//g, '');
    const keyframes = new Map<string, string>();
    const styleRules: ParsedCssRule[] = [];

    let cursor = 0;
    const len = cssWithoutComments.length;

    while (cursor < len) {
      const openIdx = cssWithoutComments.indexOf('{', cursor);
      if (openIdx === -1) {
        break;
      }

      const header = cssWithoutComments.slice(cursor, openIdx).trim();

      // 対応する閉じ括弧をネスト深度カウントで正確に探索
      let depth = 1;
      let i = openIdx + 1;
      while (i < len && depth > 0) {
        const ch = cssWithoutComments[i];
        if (ch === '{') {
          depth += 1;
        } else if (ch === '}') {
          depth -= 1;
        }
        i += 1;
      }

      const body = cssWithoutComments.slice(openIdx + 1, i - 1).trim();
      cursor = i;

      if (!header) {
        continue;
      }

      if (header.startsWith('@keyframes')) {
        const nameMatch = header.match(/^@keyframes\s+([a-zA-Z0-9_-]+)/);
        if (nameMatch && nameMatch[1].startsWith('svg-')) {
          keyframes.set(nameMatch[1], body);
        }
        continue;
      }

      // 他の @media / @theme 等はトップレベルから除外
      if (header.startsWith('@')) {
        continue;
      }

      // .svg- 系のクラスを含むルールのみ索引化
      if (!header.includes('.svg-')) {
        continue;
      }

      const selectorList = header
        .split(',')
        .map((sel) => sel.trim())
        .filter((sel) => sel.includes('.svg-'));

      if (selectorList.length > 0) {
        styleRules.push({ selectorList, body });
      }
    }

    this.cachedIndex = { keyframes, styleRules };
    return this.cachedIndex;
  }

  /** 色文字列のサニタイズ */
  private static sanitizeColor(color: string): string {
    const trimmed = color.trim();
    if (/^#[0-9a-fA-F]{3,8}$/.test(trimmed) || trimmed === 'currentColor') {
      return trimmed;
    }
    return 'currentColor';
  }
}
