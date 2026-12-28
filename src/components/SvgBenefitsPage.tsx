import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Check, Copy } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import {
  INLINE_SVG_SAMPLE_CODE,
  SVG_BENEFIT_ITEMS,
  SVG_COMPARISON_ROWS,
} from '../data/svgBenefitsData';
import { SvgIconAsset, SvgRenderOptions } from '../domain/SvgIconAsset';
import { GLOBAL_THEME } from '../theme/theme';
import { SvgRenderer } from './SvgRenderer';

/**
 * SVGをHTMLに直接描画（インラインSVG）することを含む「SVGの特徴」を、
 * 実演デモ・7つの技術解説・方式比較表・実装コード例でわかりやすく紹介する専用ページ。
 */

export interface SvgBenefitsPageProps {
  readonly sampleAsset: SvgIconAsset;
  readonly onBackToCatalog: () => void;
  readonly onCopySampleCode: (code: string, label: string) => Promise<void>;
}

const DEMO_COLORS = [
  GLOBAL_THEME.svgColorSwatches[0],
  GLOBAL_THEME.svgColorSwatches[1],
  GLOBAL_THEME.svgColorSwatches[2],
  GLOBAL_THEME.svgColorSwatches[4],
];

export const SvgBenefitsPage: React.FC<SvgBenefitsPageProps> = ({
  sampleAsset,
  onBackToCatalog,
  onCopySampleCode,
}) => {
  const [zoomScale, setZoomScale] = useState<number>(4);
  const [demoStroke, setDemoStroke] = useState<number>(1.75);
  const [demoColor, setDemoColor] = useState<string>(GLOBAL_THEME.svgColorSwatches[1].hex);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [demoHovered, setDemoHovered] = useState<boolean>(false);
  const [demoClickTrigger, setDemoClickTrigger] = useState<number>(0);
  const rasterCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const previewPixelSize = Math.round(24 * zoomScale);

  const demoOptions = useMemo<SvgRenderOptions>(
    () => ({
      size: previewPixelSize,
      strokeWidth: demoStroke,
      color: demoColor,
      linecap: 'round',
      linejoin: 'round',
      duotoneEnabled: true,
      duotoneOpacity: 0.16,
    }),
    [previewPixelSize, demoStroke, demoColor]
  );

  /**
   * 比較用の固定24×24ラスタ画像をオフスクリーンで生成し、
   * 拡大時のピクセル劣化（ジャギー）をリアルタイムで可視化する。
   */
  useEffect(() => {
    const canvas = rasterCanvasRef.current;
    if (!canvas) {
      return;
    }

    const basePx = 24;
    const svgMarkup = sampleAsset.toSvgMarkup({
      ...demoOptions,
      size: basePx,
    });
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    let cancelled = false;

    const img = new Image();
    img.onload = () => {
      if (cancelled) {
        URL.revokeObjectURL(url);
        return;
      }
      try {
        // まず24×24の固定解像度ビットマップに焼き込む
        const offscreen = document.createElement('canvas');
        offscreen.width = basePx;
        offscreen.height = basePx;
        const offCtx = offscreen.getContext('2d');
        const ctx = canvas.getContext('2d');
        if (offCtx && ctx) {
          offCtx.clearRect(0, 0, basePx, basePx);
          offCtx.drawImage(img, 0, 0, basePx, basePx);

          canvas.width = previewPixelSize;
          canvas.height = previewPixelSize;
          ctx.clearRect(0, 0, previewPixelSize, previewPixelSize);
          // 拡大時のラスタ画像劣化を忠実に再現するため補間をオフにする
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(offscreen, 0, 0, previewPixelSize, previewPixelSize);
        }
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
    };
    img.src = url;

    return () => {
      cancelled = true;
    };
  }, [sampleAsset, demoOptions, previewPixelSize]);

  const handleCopySnippet = async (): Promise<void> => {
    await onCopySampleCode(INLINE_SVG_SAMPLE_CODE, 'インラインSVG実装サンプル');
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1600);
  };

  return (
    <main className={`${GLOBAL_THEME.layout.articleContainer} w-full flex-1`}>
      {/* パンくず・図鑑へ戻るヘッダー */}
      <div className="flex flex-col gap-4">
        <div>
          <button
            type="button"
            onClick={onBackToCatalog}
            className={`inline-flex items-center gap-2 ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.spacing.buttonSecondary} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.panel} ${GLOBAL_THEME.surfaces.panelHover} ${GLOBAL_THEME.text.primary} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>SVG一覧へ戻る</span>
          </button>
        </div>

        <header className="flex flex-col gap-2">
          <h1 className={`${GLOBAL_THEME.typography.heroTitle} ${GLOBAL_THEME.text.primary}`}>
            SVGの特徴
          </h1>
          <div
            className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary}`}
          >
            <span className={GLOBAL_THEME.typography.tabular}>{APP_CONFIG.version}</span>
            <span aria-hidden="true">·</span>
            <span>インラインSVG特徴ガイド</span>
            <span aria-hidden="true">·</span>
            <span>直接描画・ベクター品質・CSS制御・容易なアニメーション追加</span>
          </div>
          <p className={`${GLOBAL_THEME.typography.body} ${GLOBAL_THEME.text.secondary} max-w-3xl mt-1`}>
            PNGなどの画像ファイルとして読み込むのではなく、HTML内に <code className={GLOBAL_THEME.typography.code}>&lt;svg&gt;</code> コードを直接記述（直接描画）できるのがSVGの大きな特徴です。表示速度・画質・デザイン柔軟性に加え、CSSだけで手軽にパーツ単位のアニメーションを追加できる優れた特性を備えています。
          </p>
        </header>
      </div>

      {/* インタラクティブ実演デモ: 直接描画ベクター vs 固定解像度ラスタ */}
      <section
        aria-label="インラインSVGとラスタ画像の拡大比較デモ"
        className={`${GLOBAL_THEME.surfaces.panel} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.radii.lg} ${GLOBAL_THEME.spacing.panelPadding} flex flex-col gap-5 min-w-0`}
      >
        <div className="flex flex-col gap-1">
          <h2 className={`${GLOBAL_THEME.typography.sectionTitle} ${GLOBAL_THEME.text.primary}`}>
            実演：拡大表示とCSS即時変更の違い
          </h2>
          <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}>
            スライダーで倍率や線幅・カラーを動かして、HTMLへ直接描画するSVG（左）と24px固定PNG相当の拡大表示（右）を比較してみてください。
          </p>
        </div>

        {/* 操作バー */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="demo-zoom-range"
                className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary}`}
              >
                拡大倍率
              </label>
              <span
                className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.typography.tabular} ${GLOBAL_THEME.text.primary}`}
              >
                {zoomScale}x ({previewPixelSize}px)
              </span>
            </div>
            <input
              id="demo-zoom-range"
              type="range"
              min={1}
              max={6}
              step={1}
              value={zoomScale}
              onChange={(event) => setZoomScale(Number(event.target.value))}
              className={GLOBAL_THEME.controls.rangeInput}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="demo-stroke-range"
                className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary}`}
              >
                SVG線幅（DOM即時反映）
              </label>
              <span
                className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.typography.tabular} ${GLOBAL_THEME.text.primary}`}
              >
                {demoStroke.toFixed(2)}px
              </span>
            </div>
            <input
              id="demo-stroke-range"
              type="range"
              min={1}
              max={2.75}
              step={0.25}
              value={demoStroke}
              onChange={(event) => setDemoStroke(Number(event.target.value))}
              className={GLOBAL_THEME.controls.rangeInput}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.secondary}`}>
              カラー（currentColor切替）
            </span>
            <div className="flex items-center gap-2 pt-0.5">
              {DEMO_COLORS.map((swatch) => {
                const active = demoColor === swatch.hex;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => setDemoColor(swatch.hex)}
                    aria-label={`デモカラーを${swatch.label}に変更`}
                    className={`w-7 h-7 ${GLOBAL_THEME.radii.full} ${swatch.swatchClass} border ${
                      active ? GLOBAL_THEME.borders.accent : GLOBAL_THEME.borders.hairlineStrong
                    } ${active ? GLOBAL_THEME.controls.activeSwatchRing : ''} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* 左右比較キャンバス */}
        <div className={GLOBAL_THEME.layout.comparisonSplit}>
          <div
            className={`flex flex-col gap-2.5 p-4 ${GLOBAL_THEME.radii.md} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.surfaces.canvas}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.accent}`}>
                インラインSVG（直接描画）
              </span>
              <span className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted}`}>
                数式で再描画・常に鮮明
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDemoClickTrigger((prev) => prev + 1)}
              onMouseEnter={() => setDemoHovered(true)}
              onMouseLeave={() => setDemoHovered(false)}
              aria-label="インラインSVGデモアイコンのアニメーションを再生"
              className={`w-full flex items-center justify-center ${GLOBAL_THEME.sizing.previewStageHeight} ${GLOBAL_THEME.radii.md} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.previewBackdrops.light.containerClass} ${GLOBAL_THEME.motion.focusRing} overflow-hidden cursor-pointer`}
            >
              <SvgRenderer
                asset={sampleAsset}
                options={demoOptions}
                isHovered={demoHovered}
                clickTrigger={demoClickTrigger}
              />
            </button>
          </div>

          <div
            className={`flex flex-col gap-2.5 p-4 ${GLOBAL_THEME.radii.md} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.surfaces.canvas}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.secondary}`}>
                固定24pxラスタ画像の拡大
              </span>
              <span className={`${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted}`}>
                拡大時にジャギーが発生
              </span>
            </div>
            <div
              className={`flex items-center justify-center ${GLOBAL_THEME.sizing.previewStageHeight} ${GLOBAL_THEME.radii.md} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.previewBackdrops.light.containerClass} overflow-hidden`}
            >
              <canvas
                ref={rasterCanvasRef}
                width={previewPixelSize}
                height={previewPixelSize}
                aria-label="固定24ピクセルラスタ画像を拡大した比較表示"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7つの主要特徴解説 */}
      <section aria-label="SVGの7つの特徴" className="flex flex-col gap-4">
        <h2 className={`${GLOBAL_THEME.typography.sectionTitle} ${GLOBAL_THEME.text.primary}`}>
          SVGが持つ7つの特徴
        </h2>

        <div className={GLOBAL_THEME.layout.benefitsGrid}>
          {SVG_BENEFIT_ITEMS.map((item) => (
            <article
              key={item.indexLabel}
              className={`${GLOBAL_THEME.surfaces.panel} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.radii.lg} ${GLOBAL_THEME.spacing.panelPadding} flex flex-col gap-2.5`}
            >
              <h3 className={`${GLOBAL_THEME.typography.sectionTitle} ${GLOBAL_THEME.text.primary}`}>
                {item.getFormattedHeading()}
              </h3>
              <p className={`${GLOBAL_THEME.typography.body} ${GLOBAL_THEME.text.primary}`}>
                {item.summary}
              </p>
              <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}>
                {item.mechanism}
              </p>
              <p
                className={`mt-auto pt-3 border-t ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.typography.meta} ${GLOBAL_THEME.text.muted}`}
              >
                実務ポイント: {item.practicalTip}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 方式比較表 */}
      <section aria-label="画像方式の比較表" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className={`${GLOBAL_THEME.typography.sectionTitle} ${GLOBAL_THEME.text.primary}`}>
            インラインSVG・外部SVG・ラスタ画像の比較
          </h2>
          <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}>
            UIアイコンにはHTML直接描画（またはSVGスプライト）、写真や複雑な絵画にはWebP/PNGを選ぶのがモダンWeb設計の基本です。
          </p>
        </div>

        <div
          className={`${GLOBAL_THEME.surfaces.panel} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.radii.lg} overflow-hidden`}
        >
          <div className={GLOBAL_THEME.layout.tableWrapper}>
            <table className={`w-full border-collapse divide-y ${GLOBAL_THEME.borders.divider}`}>
              <thead className={GLOBAL_THEME.surfaces.panelSubtle}>
                <tr>
                  <th
                    scope="col"
                    className={`${GLOBAL_THEME.layout.tableCell} ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.primary}`}
                  >
                    比較項目
                  </th>
                  <th
                    scope="col"
                    className={`${GLOBAL_THEME.layout.tableCell} ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.accent}`}
                  >
                    インラインSVG（直接描画）
                  </th>
                  <th
                    scope="col"
                    className={`${GLOBAL_THEME.layout.tableCell} ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.primary}`}
                  >
                    外部SVG（imgタグ）
                  </th>
                  <th
                    scope="col"
                    className={`${GLOBAL_THEME.layout.tableCell} ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.text.primary}`}
                  >
                    ラスタ画像（PNG / WebP）
                  </th>
                </tr>
              </thead>
              <tbody className={`divide-y ${GLOBAL_THEME.borders.divider}`}>
                {SVG_COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion}>
                    <th
                      scope="row"
                      className={`${GLOBAL_THEME.layout.tableCell} ${GLOBAL_THEME.typography.bodySmall} font-semibold ${GLOBAL_THEME.text.primary} whitespace-nowrap`}
                    >
                      {row.criterion}
                    </th>
                    <td
                      className={`${GLOBAL_THEME.layout.tableCell} ${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.primary}`}
                    >
                      {row.inlineSvg}
                    </td>
                    <td
                      className={`${GLOBAL_THEME.layout.tableCell} ${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}
                    >
                      {row.imgSvg}
                    </td>
                    <td
                      className={`${GLOBAL_THEME.layout.tableCell} ${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}
                    >
                      {row.rasterImage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 直接描画の実装サンプルコード */}
      <section
        aria-label="直接描画の実装サンプル"
        className={`${GLOBAL_THEME.surfaces.panel} border ${GLOBAL_THEME.borders.hairline} ${GLOBAL_THEME.radii.lg} ${GLOBAL_THEME.spacing.panelPadding} flex flex-col gap-4 min-w-0`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h2 className={`${GLOBAL_THEME.typography.sectionTitle} ${GLOBAL_THEME.text.primary}`}>
              HTML直接描画の実装例（currentColor・CSSアニメーション活用）
            </h2>
            <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}>
              図鑑ページからコピーしたSVGをそのままHTMLやReactコンポーネントへ貼り付け、パーツにCSSクラスを添えるだけで色継承・即時描画・アニメーションが簡単に動作します。
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopySnippet}
            className={`self-start sm:self-center inline-flex items-center gap-1.5 ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.spacing.buttonPrimary} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.accentBg} ${GLOBAL_THEME.surfaces.accentBgHover} ${GLOBAL_THEME.text.inverse} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
          >
            {copiedCode ? (
              <>
                <Check size={14} aria-hidden="true" />
                <span>コピー完了</span>
              </>
            ) : (
              <>
                <Copy size={14} aria-hidden="true" />
                <span>コード例をコピー</span>
              </>
            )}
          </button>
        </div>

        <pre
          className={`${GLOBAL_THEME.surfaces.codeBlock} ${GLOBAL_THEME.text.code} ${GLOBAL_THEME.typography.code} ${GLOBAL_THEME.radii.md} p-4 w-full max-w-full overflow-x-auto select-all`}
        >
          <code>{INLINE_SVG_SAMPLE_CODE}</code>
        </pre>
      </section>

      {/* 下部導線: 図鑑一覧へ戻る */}
      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={onBackToCatalog}
          className={`inline-flex items-center gap-2 ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.spacing.buttonPrimary} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.accentBg} ${GLOBAL_THEME.surfaces.accentBgHover} ${GLOBAL_THEME.text.inverse} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>SVG一覧に戻ってアイコンを探す</span>
        </button>
      </div>
    </main>
  );
};
