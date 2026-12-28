import { SvgBenefitItem, SvgComparisonRow } from '../domain/SvgBenefitArticle';

/**
 * SVGをHTML内へ直接描画（インラインSVG）する主なメリット6項目。
 */
export const SVG_BENEFIT_ITEMS: readonly SvgBenefitItem[] = [
  new SvgBenefitItem({
    indexLabel: '01',
    title: 'HTMLへ直接描画でき、追加のHTTPリクエストがゼロ',
    summary:
      '外部画像ファイルをネットワーク越しに取得する手間がなく、HTMLの解析と同時にUIアイコンが即座に表示されます。',
    mechanism:
      'ブラウザが <svg> タグをDOMの一部としてそのまま描画するため、画像読み込み待ちによるチラつきやレイアウトのズレ（CLS）が発生しません。',
    practicalTip:
      'ヘッダーロゴ・ナビゲーション・ボタン内アイコンなどファーストビューに現れる要素に特に効果的です。',
  }),
  new SvgBenefitItem({
    indexLabel: '02',
    title: '拡大しても劣化しない完全な解像度非依存',
    summary:
      'ピクセルの集合ではなく数式（座標と曲線パス）で図形を保持するため、Retina・4Kディスプレイや高倍率ズームでも常に輪郭が鮮明です。',
    mechanism:
      '表示デバイスの画素密度（DPR）に合わせて描画エンジンが都度ラスタライズを行うため、@2x / @3x といった複数サイズの画像書き出しが不要になります。',
    practicalTip:
      'レスポンシブ設計で画面幅に応じてアイコンサイズが変わるUIでも1つのSVGコードだけで完結します。',
  }),
  new SvgBenefitItem({
    indexLabel: '03',
    title: 'CSSと currentColor で色・線幅を自在に制御',
    summary:
      'HTML内に直接描画されたSVGは通常のDOM要素と同様にCSSでスタイルを当てられ、テーマ切替やホバー演出が驚くほどシンプルになります。',
    mechanism:
      'stroke="currentColor" や fill="currentColor" を指定しておくと、親要素の文字色（color）を自動継承するためダークモード対応も画像差し替え不要です。',
    practicalTip:
      'ボタンの活性／非活性・ホバー・エラー状態の色変更もCSSクラスだけで一貫して管理できます。',
  }),
  new SvgBenefitItem({
    indexLabel: '04',
    title: 'パーツ単位のアニメーションとJavaScript操作',
    summary:
      '<path> や <circle> といった内部要素ごとにクラスやイベントを付与でき、滑らかなマイクロインタラクションを実装できます。',
    mechanism:
      'stroke-dasharray を使った線画アニメーションや、状態変化に応じた部分的な変形・色変化が外部ライブラリなしでも動作します。',
    practicalTip:
      'お気に入り登録のハート演出やロード中インジケーター、インタラクティブな図解・グラフに最適です。',
  }),
  new SvgBenefitItem({
    indexLabel: '05',
    title: '軽量なテキスト形式と高いサーバー圧縮効率',
    summary:
      'SVGの正体は読みやすいXMLテキストです。単純な図形やアイコンではPNGより遥かに軽量で、GzipやBrotli圧縮との相性も抜群です。',
    mechanism:
      'テキストベースの構造なのでGitでの差分管理やコードレビューが可能で、不要なメタデータを除いた最適化も容易に行えます。',
    practicalTip:
      'アイコン数が多い大規模ページでは、共通コンポーネント化やSVGスプライト（<symbol>）による再利用設計も有効です。',
  }),
  new SvgBenefitItem({
    indexLabel: '06',
    title: 'アクセシビリティと検索エンジンに強い構造',
    summary:
      '画像ファイルと異なり、<title>・<desc>・ARIA属性をマークアップ内に直接記述できるため支援技術へ正確な意味を届けられます。',
    mechanism:
      '意味のある図形には role="img" と aria-label を設定し、純粋な装飾アイコンには aria-hidden="true" を付与して読み上げを最適化できます。',
    practicalTip:
      'アイコンのみのボタンでは必ず button 要素側に aria-label を設定すると、キーボード利用者にも親切なUIになります。',
  }),
  new SvgBenefitItem({
    indexLabel: '07',
    title: 'CSSだけでパーツ単位のアニメーション追加が容易',
    summary:
      'GIFや動画・大容量アニメーションライブラリを使わず、既存の <path> や <circle> に数行のCSS @keyframes を当てるだけで軽快な動きを追加できます。',
    mechanism:
      'インラインSVGは内部パーツがそのままDOM要素になるため、transform（回転・移動・拡縮）や stroke-dasharray（線画トレース・心電図走査）を自在に組み合わせられます。',
    practicalTip:
      'コンパスの針回転・歯車の駆動・荷物の配送・通知ベルの揺れなど、実物に合わせた動きを添えることでUIの状態を直感的に伝えられます。本図鑑のインスペクター画面では「アニメSVG」タブおよび「アニメをコピー」から、<style>と@keyframesを同梱した自己完結型アニメーションSVGコードをそのままコピーして導入できます。',
  }),
];

/**
 * インラインSVG・外部SVG・ラスタ画像（PNG/WebP）の比較表データ。
 */
export const SVG_COMPARISON_ROWS: readonly SvgComparisonRow[] = [
  new SvgComparisonRow({
    criterion: '追加HTTPリクエスト',
    inlineSvg: '不要（HTMLに同梱・即時描画）',
    imgSvg: '1ファイルごとに発生',
    rasterImage: '1ファイルごとに発生',
  }),
  new SvgComparisonRow({
    criterion: '拡大・高解像度ディスプレイ',
    inlineSvg: '完全に鮮明（劣化なし）',
    imgSvg: '完全に鮮明（劣化なし）',
    rasterImage: '拡大すると輪郭がぼやける・ジャギー発生',
  }),
  new SvgComparisonRow({
    criterion: 'CSSによる色・線幅変更',
    inlineSvg: '自在に制御可能（currentColor対応）',
    imgSvg: '不可（画像全体のみ）',
    rasterImage: '不可（別ファイルが必要）',
  }),
  new SvgComparisonRow({
    criterion: '内部パーツのアニメーション',
    inlineSvg: 'CSS / JSでパーツ単位に制御可能',
    imgSvg: '不可（セキュリティ境界で隔離）',
    rasterImage: '不可（APNGやGIF等で容量増）',
  }),
  new SvgComparisonRow({
    criterion: 'アニメーション追加の容易さ',
    inlineSvg: '非常に容易（CSS数行で即座に動きを付与）',
    imgSvg: '困難（内部要素へ外部CSSが届かない）',
    rasterImage: '手間が大きい（動画やGIFの再書き出しが必要）',
  }),
  new SvgComparisonRow({
    criterion: 'キャッシュと使い分け',
    inlineSvg: 'HTMLと一緒にキャッシュ（UIアイコン推奨）',
    imgSvg: '独立キャッシュ（大きなイラスト向け）',
    rasterImage: '独立キャッシュ（写真・複雑な絵画向け）',
  }),
];

/**
 * 直接描画の実装サンプルコード（HTML + CSS currentColor 継承 + 簡易パーツアニメーション）。
 */
export const INLINE_SVG_SAMPLE_CODE = `<style>
  /* 内部パーツへクラスを1行足すだけで滑らかなアニメーションを追加できます */
  .compass-btn:hover .compass-needle {
    transform-box: fill-box;
    transform-origin: center;
    animation: needle-seek 0.8s ease-in-out infinite;
  }
  @keyframes needle-seek {
    0%, 100% { transform: rotate(0deg); }
    35% { transform: rotate(32deg); }
    70% { transform: rotate(-22deg); }
  }
</style>

<button class="compass-btn text-slate-700 hover:text-blue-600 transition-colors">
  <!-- HTMLへ直接描画することで追加リクエストなしで即座に表示され、
       stroke="currentColor" によりホバー時の文字色を自動継承します -->
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9.25" />
    <polygon class="compass-needle" points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2" />
  </svg>
  <span>探索する</span>
</button>`;
