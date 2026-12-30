import { svgAnimationResolver } from '../data/svgAnimations';
import { SvgAnimationResolver } from '../domain/SvgAnimation';
import { ExportCodeFormat, SvgIconAsset, SvgRenderOptions } from '../domain/SvgIconAsset';
import { AnimatedSvgCodeGenerator } from './AnimatedSvgCodeGenerator';

/**
 * SVGコードのコピーおよび単体SVG/PNGダウンロードを担当する
 * エクスポートサービスクラス。すべてのI/O操作で例外処理を行う。
 */

export interface OperationResult {
  readonly ok: boolean;
  readonly message: string;
  /** 保存処理成功時の出力ファイル名 */
  readonly fileName?: string;
}

export class SvgExporterService {
  private readonly animationResolver: SvgAnimationResolver;
  private readonly animatedSvgGenerator: AnimatedSvgCodeGenerator;

  constructor(
    animationResolver: SvgAnimationResolver = svgAnimationResolver,
    animatedSvgGenerator: AnimatedSvgCodeGenerator = new AnimatedSvgCodeGenerator()
  ) {
    this.animationResolver = animationResolver;
    this.animatedSvgGenerator = animatedSvgGenerator;
  }

  /**
   * 任意のテキストをクリップボードへコピーする。
   * Clipboard API が利用不可または制限されている環境ではフォールバック経路を実行する。
   */
  public async copyText(text: string, label: string): Promise<OperationResult> {
    if (!text) {
      return {
        ok: false,
        message: 'コピー対象のコードが空のため処理を中断しました。',
      };
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return {
          ok: true,
          message: `${label}をクリップボードにコピーしました。`,
        };
      }
      const fallbackOk = this.copyWithTextareaFallback(text);
      if (fallbackOk) {
        return {
          ok: true,
          message: `${label}をクリップボードにコピーしました。`,
        };
      }
      return {
        ok: false,
        message: 'クリップボードへのアクセスがブラウザにより拒否されました。',
      };
    } catch {
      // Clipboard API失敗時にもフォールバックを試行する
      const fallbackOk = this.copyWithTextareaFallback(text);
      if (fallbackOk) {
        return {
          ok: true,
          message: `${label}をクリップボードにコピーしました。`,
        };
      }
      return {
        ok: false,
        message: 'コピーに失敗しました。コード欄から手動で選択してください。',
      };
    }
  }

  /**
   * 指定されたフォーマット（SVG / アニメーションSVG / React JSX / Data URI）のコード文字列を生成する。
   */
  public formatAssetCode(
    asset: SvgIconAsset,
    format: ExportCodeFormat,
    options: SvgRenderOptions
  ): string {
    if (format === 'animatedSvg') {
      const profile = this.animationResolver.resolve(asset);
      return this.animatedSvgGenerator.generate(asset, profile, options);
    }
    return asset.formatCode(format, options);
  }

  /**
   * 指定されたフォーマット（SVG / アニメーションSVG / React JSX / Data URI）のコードをコピーする。
   */
  public async copyAssetCode(
    asset: SvgIconAsset,
    format: ExportCodeFormat,
    options: SvgRenderOptions
  ): Promise<OperationResult> {
    try {
      const code = this.formatAssetCode(asset, format, options);
      const formatLabel =
        format === 'svg'
          ? `「${asset.nameJa}」のSVGコード`
          : format === 'animatedSvg'
            ? `「${asset.nameJa}」のアニメーションSVGコード`
            : format === 'jsx'
              ? `「${asset.nameJa}」のReact JSXコード`
              : `「${asset.nameJa}」のData URI`;
      return await this.copyText(code, formatLabel);
    } catch {
      return {
        ok: false,
        message: 'コード生成中にエラーが発生しました。設定を見直してください。',
      };
    }
  }

  /**
   * 単一のSVGファイルを生成してブラウザダウンロードを実行する。
   */
  public downloadSvgFile(
    asset: SvgIconAsset,
    options: SvgRenderOptions
  ): OperationResult {
    try {
      const markup = asset.toSvgMarkup(options);
      const blob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' });
      const fileName = asset.getFileName('svg');
      this.triggerBlobDownload(blob, fileName);
      return {
        ok: true,
        fileName,
        message: `${fileName} を保存しました。`,
      };
    } catch {
      return {
        ok: false,
        message: 'SVGファイルの書き出しに失敗しました。',
      };
    }
  }

  /**
   * オフスクリーンCanvasを使用してSVGを高解像度PNG画像へ変換しダウンロードする。
   */
  public async downloadPngFile(
    asset: SvgIconAsset,
    options: SvgRenderOptions,
    exportPixelSize = 256
  ): Promise<OperationResult> {
    const safeSize = Math.min(Math.max(exportPixelSize, 32), 1024);

    try {
      const resolvedColor =
        options.color === 'currentColor' ? '#0F172A' : options.color;
      const svgMarkup = asset.toSvgMarkup({
        ...options,
        size: safeSize,
        color: resolvedColor,
      });

      const svgBlob = new Blob([svgMarkup], {
        type: 'image/svg+xml;charset=utf-8',
      });
      const objectUrl = URL.createObjectURL(svgBlob);

      try {
        const img = await this.loadImage(objectUrl);
        const canvas = document.createElement('canvas');
        canvas.width = safeSize;
        canvas.height = safeSize;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          throw new Error('Canvas 2D context is unavailable.');
        }

        ctx.clearRect(0, 0, safeSize, safeSize);
        ctx.drawImage(img, 0, 0, safeSize, safeSize);

        const pngBlob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob((blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error('PNG blob generation failed.'));
            }
          }, 'image/png');
        });

        const fileName = asset.getFileName('png');
        this.triggerBlobDownload(pngBlob, fileName);

        return {
          ok: true,
          fileName,
          message: `${fileName}（${safeSize}×${safeSize}px）を保存しました。`,
        };
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    } catch {
      return {
        ok: false,
        message: 'PNG画像の生成に失敗しました。SVG形式でのダウンロードをお試しください。',
      };
    }
  }

  /** テキストエリアを利用した安全なクリップボードコピーフォールバック */
  private copyWithTextareaFallback(text: string): boolean {
    let textarea: HTMLTextAreaElement | null = null;
    try {
      textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', 'true');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      textarea.style.pointerEvents = 'none';
      document.body.appendChild(textarea);
      textarea.select();
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      if (textarea && textarea.parentNode) {
        textarea.parentNode.removeChild(textarea);
      }
    }
  }

  /** Blobから一時ダウンロードリンクを生成して保存ダイアログを起動する */
  private triggerBlobDownload(blob: Blob, fileName: string): void {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = fileName;
    anchor.rel = 'noopener';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    // ブラウザがダウンロード処理を開始する猶予を確保した後にURLを解放
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /** Object URL から HTMLImageElement を非同期ロードする */
  private loadImage(url: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('SVG image failed to decode.'));
      img.src = url;
    });
  }
}
