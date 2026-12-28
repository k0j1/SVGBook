import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第4弾キュレーション（UI・ナビゲーション / テクノロジー / 安全・管理 / デザイン：計102点）。
 * すべて24×24光学フレーム・パーツ分離済みデュオトーン設計のオリジナルSVGとして再構築。
 */
export const ICONS0_PACK4_UI_TECH_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // UI・ナビゲーション (UI-37 〜 UI-62: 26点)
  // =========================================================================

  // UI-37 — 参考: icons0.dev (lucide/panel-top)
  new SvgIconAsset({
    id: 'ui-i4-panel-top',
    specimenCode: 'UI-37',
    nameJa: 'トップヘッダー枠',
    nameEn: 'Top Header Panel',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['ヘッダー', '上部パネル', 'ナビ枠', 'panel', 'top'],
    description: '画面上部に固定ヘッダー領域を区切るトップパネルレイアウトSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M3.54 9.18 h16.92' }),
    ],
  }),

  // UI-38 — 参考: icons0.dev (lucide/panel-right)
  new SvgIconAsset({
    id: 'ui-i4-panel-right',
    specimenCode: 'UI-38',
    nameJa: '右サイドバー枠',
    nameEn: 'Right Sidebar Panel',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['右サイドバー', 'インスペクター', '枠', 'panel', 'right'],
    description: '画面右側に詳細インスペクター領域を配置する右サイドバーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M14.82 3.54 v16.92' }),
    ],
  }),

  // UI-39 — 参考: icons0.dev (lucide/panel-left-close)
  new SvgIconAsset({
    id: 'ui-i4-panel-left-close',
    specimenCode: 'UI-39',
    nameJa: '左パネル格納',
    nameEn: 'Collapse Left Panel',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['パネル閉じる', '格納', 'サイドバー', 'collapse', 'sidebar'],
    description: '左矢印でサイドメニューを折り畳むパネル格納操作SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M9.18 3.54 v16.92' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 14.82 l-2.82 -2.82 l2.82 -2.82' }),
    ],
  }),

  // UI-40 — 参考: icons0.dev (lucide/panel-right-open)
  new SvgIconAsset({
    id: 'ui-i4-panel-right-open',
    specimenCode: 'UI-40',
    nameJa: '右パネル展開',
    nameEn: 'Expand Right Panel',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['パネル開く', '展開', 'ドロワー', 'expand', 'sidebar'],
    description: '右側の補助パネルを広げる展開コントロールSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M14.82 3.54 v16.92' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 14.82 l-2.82 -2.82 l2.82 -2.82' }),
    ],
  }),

  // UI-41 — 参考: icons0.dev (lucide/panel-bottom-open)
  new SvgIconAsset({
    id: 'ui-i4-panel-bottom-open',
    specimenCode: 'UI-41',
    nameJa: 'ボトムシート展開',
    nameEn: 'Open Bottom Sheet',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['ボトムシート', '上向き展開', 'パネル', 'bottom', 'open'],
    description: '下から上向き矢印でボトムシートを引き出す操作SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M3.54 14.82 h16.92' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 10.12 l2.82 -2.82 l2.82 2.82' }),
    ],
  }),

  // UI-42 — 参考: icons0.dev (lucide/rows-2)
  new SvgIconAsset({
    id: 'ui-i4-rows-two',
    specimenCode: 'UI-42',
    nameJa: '上下2段レイアウト',
    nameEn: 'Two-Row Split Layout',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['2段分割', '上下分割', 'レイアウト', 'rows', 'split'],
    description: '画面を上下2段に等分する水平スプリットレイアウトSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 h16.92' }),
    ],
  }),

  // UI-43 — 参考: icons0.dev (lucide/rows-3)
  new SvgIconAsset({
    id: 'ui-i4-rows-three',
    specimenCode: 'UI-43',
    nameJa: '3段リストレイアウト',
    nameEn: 'Three-Row Stack',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['3段', '行レイアウト', '一覧', 'rows', 'stack'],
    description: '均等な3段ブロックで情報一覧を整理するスタックレイアウトSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M20.46 9.18 H3.54' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 14.82 H3.54' }),
    ],
  }),

  // UI-44 — 参考: icons0.dev (lucide/columns-3)
  new SvgIconAsset({
    id: 'ui-i4-columns-three',
    specimenCode: 'UI-44',
    nameJa: '3カラムグリッド',
    nameEn: 'Three-Column Grid',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['3列', 'カラム', 'マルチカラム', 'columns', 'grid'],
    description: '縦3列に均等分割したデスクトップ向け3カラムレイアウトSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M9.18 3.54 v16.92' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 3.54 v16.92' }),
    ],
  }),

  // UI-45 — 参考: icons0.dev (lucide/layout-grid)
  new SvgIconAsset({
    id: 'ui-i4-layout-grid',
    specimenCode: 'UI-45',
    nameJa: '4分割タイルグリッド',
    nameEn: 'Quad Tile Grid',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['タイル表示', 'グリッド', '一覧切替', 'grid', 'tiles'],
    description: '均等な4枚のカードタイルでギャラリー表示を切り替えるグリッドSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 6.58, height: 6.58, rx: 0.94 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 6.58, height: 6.58, rx: 0.94 }),
      new SvgPrimitiveNode('rect', { x: 13.88, y: 3.54, width: 6.58, height: 6.58, rx: 0.94 }),
      new SvgPrimitiveNode('rect', { x: 13.88, y: 13.88, width: 6.58, height: 6.58, rx: 0.94 }),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 13.88, width: 6.58, height: 6.58, rx: 0.94 }),
    ],
  }),

  // UI-46 — 参考: icons0.dev (lucide/layout-list)
  new SvgIconAsset({
    id: 'ui-i4-layout-list',
    specimenCode: 'UI-46',
    nameJa: 'サムネイル付きリスト',
    nameEn: 'Media List Layout',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['リスト表示', '行一覧', 'サムネイル', 'list', 'view'],
    description: '小さなサムネイル枠とテキスト行を組み合わせたリスト表示切替SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 6.58, height: 6.58, rx: 0.94 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 6.58, height: 6.58, rx: 0.94 }),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 13.88, width: 6.58, height: 6.58, rx: 0.94 }),
      new SvgPrimitiveNode('path', { d: 'M13.88 4.48 h6.58' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 9.18 h6.58' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 14.82 h6.58' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 19.52 h6.58' }),
    ],
  }),

  // UI-47 — 参考: icons0.dev (lucide/table-2)
  new SvgIconAsset({
    id: 'ui-i4-data-table',
    specimenCode: 'UI-47',
    nameJa: 'データテーブル表',
    nameEn: 'Data Table Grid',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['テーブル', '表組み', 'マトリクス', 'table', 'data'],
    description: 'ヘッダー行と格子セルを備えたデータテーブル表示SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9.18 3.54 H5.42 a1.88 1.88 0 0 0 -1.88 1.88 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 3.54 h9.4 a1.88 1.88 0 0 1 1.88 1.88 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 3.54 v16.92' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 20.46 h9.4 a1.88 1.88 0 0 0 1.88 -1.88 V9.18' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 20.46 H5.42 a1.88 1.88 0 0 1 -1.88 -1.88 V9.18' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 9.18 h16.92' }),
    ],
  }),

  // UI-48 — 参考: icons0.dev (lucide/maximize)
  new SvgIconAsset({
    id: 'ui-i4-fullscreen-corners',
    specimenCode: 'UI-48',
    nameJa: 'コーナー全画面枠',
    nameEn: 'Corner Fullscreen',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['全画面', 'フルスクリーン', '四隅', 'fullscreen', 'maximize'],
    description: '四隅のブラケットで全画面表示モードへの切替を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.24 3.54 H5.42 a1.88 1.88 0 0 0 -1.88 1.88 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 8.24 V5.42 a1.88 1.88 0 0 0 -1.88 -1.88 h-2.82' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 15.76 v2.82 a1.88 1.88 0 0 0 1.88 1.88 h2.82' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 20.46 h2.82 a1.88 1.88 0 0 0 1.88 -1.88 v-2.82' }),
    ],
  }),

  // UI-49 — 参考: icons0.dev (lucide/minimize)
  new SvgIconAsset({
    id: 'ui-i4-exit-fullscreen',
    specimenCode: 'UI-49',
    nameJa: 'コーナー全画面解除',
    nameEn: 'Exit Fullscreen',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['全画面解除', '標準画面', '縮小', 'minimize', 'restore'],
    description: '中央へ向き合う四隅ブラケットで全画面解除を示すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.24 3.54 v2.82 a1.88 1.88 0 0 1 -1.88 1.88 H3.54' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 8.24 h-2.82 a1.88 1.88 0 0 1 -1.88 -1.88 V3.54' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 15.76 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 20.46 v-2.82 a1.88 1.88 0 0 1 1.88 -1.88 h2.82' }),
    ],
  }),

  // UI-50 — 参考: icons0.dev (lucide/move)
  new SvgIconAsset({
    id: 'ui-i4-move-fourway',
    specimenCode: 'UI-50',
    nameJa: '4方向移動ハンドル',
    nameEn: 'Four-Way Move Tool',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['移動', 'パン', 'ドラッグ', 'move', 'pan'],
    description: '上下左右4方向へ伸びる矢印で自由移動・キャンバスパンを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 2.6 v18.8' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 18.58 l-2.82 2.82 l-2.82 -2.82' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 9.18 l2.82 2.82 l-2.82 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 12 h18.8' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 9.18 l-2.82 2.82 l2.82 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 5.42 l2.82 -2.82 l2.82 2.82' }),
    ],
  }),

  // UI-51 — 参考: icons0.dev (lucide/scaling)
  new SvgIconAsset({
    id: 'ui-i4-resize-scale',
    specimenCode: 'UI-51',
    nameJa: 'サイズ拡縮リサイズ',
    nameEn: 'Scale Resize Frame',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['リサイズ', 'サイズ変更', '拡縮', 'scale', 'resize'],
    description: '基準枠から斜め右上へサイズを広げるリサイズ操作SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.54 H5.42 a1.88 1.88 0 0 0 -1.88 1.88 v13.16 a1.88 1.88 0 0 0 1.88 1.88 h13.16 a1.88 1.88 0 0 0 1.88 -1.88 v-6.58' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 14.82 H9.18 v-4.7' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 3.54 h4.7 v4.7' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 3.54 L9.18 14.82' }),
    ],
  }),

  // UI-52 — 参考: icons0.dev (lucide/sliders-vertical)
  new SvgIconAsset({
    id: 'ui-i4-sliders-vertical',
    specimenCode: 'UI-52',
    nameJa: '縦型フェーダー調整',
    nameEn: 'Vertical Sliders',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['縦スライダー', 'フェーダー', '調整', 'sliders', 'vertical'],
    description: '3本の縦型スライダーで微調整パラメータを操作するUIアイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.12 8.24 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12 20.46 v-8.46' }),
      new SvgPrimitiveNode('path', { d: 'M12 8.24 V3.54' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 15.76 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 12 V3.54' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 20.46 v-4.7' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 13.88 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 10.12 V3.54' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 20.46 v-6.58' }),
    ],
  }),

  // UI-53 — 参考: icons0.dev (lucide/toggle-left)
  new SvgIconAsset({
    id: 'ui-i4-toggle-off',
    specimenCode: 'UI-53',
    nameJa: 'オフ状態トグル',
    nameEn: 'Toggle Switch Off',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['トグルオフ', '無効化', 'スイッチ', 'toggle', 'off'],
    description: 'ノブが左側へ収まった設定オフ状態のトグルスイッチSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.6, y: 5.42, width: 18.8, height: 13.16, rx: 6.58 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 9.18, cy: 12, r: 2.82 }),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 5.42, width: 18.8, height: 13.16, rx: 6.58 }),
    ],
  }),

  // UI-54 — 参考: icons0.dev (lucide/list-ordered)
  new SvgIconAsset({
    id: 'ui-i4-list-numbered',
    specimenCode: 'UI-54',
    nameJa: '番号付きリスト',
    nameEn: 'Ordered Number List',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['番号リスト', '手順', '箇条書き', 'ordered', 'list'],
    description: '1・2・3の連番と項目行で手順リストを表すエディタUIアイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11.06 5.42 h9.4' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 12 h9.4' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 18.58 h9.4' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 4.48 h0.94 v4.7' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 9.18 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M6.83 19.52 H3.92 c0 -0.94 2.44 -1.81 2.44 -3.29 a1.41 1.41 0 0 0 -2.44 -0.96' }),
    ],
  }),

  // UI-55 — 参考: icons0.dev (lucide/list-filter)
  new SvgIconAsset({
    id: 'ui-i4-list-filter',
    specimenCode: 'UI-55',
    nameJa: '段階絞り込みフィルター',
    nameEn: 'Step Filter Lines',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['絞り込み', '条件フィルター', '検索', 'filter', 'refine'],
    description: '長さの異なる3段バーでリストの段階的絞り込みを示すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 5.42 h18.8' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 12 h11.28' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 18.58 h5.64' }),
    ],
  }),

  // UI-56 — 参考: icons0.dev (lucide/ellipsis)
  new SvgIconAsset({
    id: 'ui-i4-more-horizontal',
    specimenCode: 'UI-56',
    nameJa: '横三点リーダーメニュー',
    nameEn: 'More Options Dots',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['その他', '三点リーダー', 'メニュー', 'ellipsis', 'more'],
    description: '横並びの3ドットで追加アクションメニューを表す定番UIアイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 0.94 }),
      new SvgPrimitiveNode('circle', { cx: 18.58, cy: 12, r: 0.94 }),
      new SvgPrimitiveNode('circle', { cx: 5.42, cy: 12, r: 0.94 }),
    ],
  }),

  // UI-57 — 参考: icons0.dev (lucide/ellipsis-vertical)
  new SvgIconAsset({
    id: 'ui-i4-more-vertical',
    specimenCode: 'UI-57',
    nameJa: '縦三点ケバブメニュー',
    nameEn: 'Vertical Kebab Menu',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['ケバブメニュー', '詳細設定', '三点', 'kebab', 'options'],
    description: '縦並びの3ドットでカードや行のコンテキスト操作を開くSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 0.94 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 5.42, r: 0.94 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 18.58, r: 0.94 }),
    ],
  }),

  // UI-58 — 参考: icons0.dev (lucide/chevrons-up-down)
  new SvgIconAsset({
    id: 'ui-i4-select-chevrons',
    specimenCode: 'UI-58',
    nameJa: 'セレクト上下開閉',
    nameEn: 'Select Dropdown Arrows',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['セレクトボックス', 'ドロップダウン', '選択', 'select', 'chevrons'],
    description: '上下向きの小山型矢印でドロップダウン選択欄を示すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.58 14.1 l4.7 4.7 l4.7 -4.7' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 9.18 l4.7 -4.7 l4.7 4.7' }),
    ],
  }),

  // UI-59 — 参考: icons0.dev (lucide/arrow-left-right)
  new SvgIconAsset({
    id: 'ui-i4-swap-horizontal',
    specimenCode: 'UI-59',
    nameJa: '左右スワップ切替',
    nameEn: 'Horizontal Swap',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['入れ替え', 'スワップ', '双方向', 'swap', 'exchange'],
    description: '左右逆向きの2本矢印で値や通貨の入れ替え操作を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.24 3.54 L4.48 7.3 l3.76 3.76' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 7.3 h15.04' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 20.46 l3.76 -3.76 l-3.76 -3.76' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 16.7 H4.48' }),
    ],
  }),

  // UI-60 — 参考: icons0.dev (lucide/corner-down-right)
  new SvgIconAsset({
    id: 'ui-i4-indent-return',
    specimenCode: 'UI-60',
    nameJa: '階層インデント矢印',
    nameEn: 'Nested Indent Arrow',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['インデント', '子階層', '返信先', 'indent', 'nested'],
    description: '直角に折れて右へ向かう矢印で下位階層・返信先を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.1 9.4 l4.7 4.7 l-4.7 4.7' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 4.48 v6.58 a3.76 3.76 0 0 0 3.76 3.76 h11.28' }),
    ],
  }),

  // UI-61 — 参考: icons0.dev (lucide/gallery-horizontal)
  new SvgIconAsset({
    id: 'ui-i4-carousel-horiz',
    specimenCode: 'UI-61',
    nameJa: '横カルーセル表示',
    nameEn: 'Horizontal Carousel',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['カルーセル', '横スライド', 'ギャラリー', 'carousel', 'gallery'],
    description: '中央メインカードと左右プレビューで構成する横スライドギャラリーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 6.36, y: 3.54, width: 11.28, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 3.54 v16.92' }),
      new SvgPrimitiveNode('rect', { x: 6.36, y: 3.54, width: 11.28, height: 16.92, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M21.4 3.54 v16.92' }),
    ],
  }),

  // UI-62 — 参考: icons0.dev (lucide/gallery-vertical)
  new SvgIconAsset({
    id: 'ui-i4-carousel-vert',
    specimenCode: 'UI-62',
    nameJa: '縦ストーリー送り',
    nameEn: 'Vertical Feed Cards',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['縦フィード', 'ストーリー', 'スワイプ', 'vertical', 'feed'],
    description: '上下にカードが連なるモバイル向け縦スワイプギャラリーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 6.36, width: 16.92, height: 11.28, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 2.6 h16.92' }),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 6.36, width: 16.92, height: 11.28, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M3.54 21.4 h16.92' }),
    ],
  }),

  // =========================================================================
  // テクノロジー・開発 (TC-37 〜 TC-62: 26点)
  // =========================================================================

  // TC-37 — 参考: icons0.dev (lucide/circuit-board)
  new SvgIconAsset({
    id: 'tech-i4-circuit-board',
    specimenCode: 'TC-37',
    nameJa: '電子プリント基板',
    nameEn: 'Printed Circuit Board',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['プリント基板', '電子回路', 'PCB', 'circuit', 'pcb'],
    description: '精密な配線パターンと接続ノードを収めた電子プリント基板SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M11.06 9.18 h3.76 a1.88 1.88 0 0 0 1.88 -1.88 V3.54' }),
      new SvgPrimitiveNode('circle', { cx: 9.18, cy: 9.18, r: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M7.3 20.46 v-3.76 a1.88 1.88 0 0 1 1.88 -1.88 h3.76' }),
      new SvgPrimitiveNode('circle', { cx: 14.82, cy: 14.82, r: 1.88 }),
    ],
  }),

  // TC-38 — 参考: icons0.dev (lucide/hard-drive-download)
  new SvgIconAsset({
    id: 'tech-i4-hdd-download',
    specimenCode: 'TC-38',
    nameJa: 'ローカルドライブ保存',
    nameEn: 'Save to Local Drive',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['ドライブ保存', 'ダウンロード', 'バックアップ', 'hdd', 'download'],
    description: 'ローカルストレージへデータを書き込むドライブ保存SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.6, y: 13.88, width: 18.8, height: 7.52, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 2.6 v7.52' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 6.36 l-3.76 3.76 l-3.76 -3.76' }),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 13.88, width: 18.8, height: 7.52, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M6.36 17.64 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 17.64 h0.01' }),
    ],
  }),

  // TC-39 — 参考: icons0.dev (lucide/hard-drive-upload)
  new SvgIconAsset({
    id: 'tech-i4-hdd-upload',
    specimenCode: 'TC-39',
    nameJa: 'ドライブデータ転送',
    nameEn: 'Upload from Drive',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['ドライブ転送', 'アップロード', '書き出し', 'hdd', 'upload'],
    description: 'ストレージドライブから外部へデータを送信する転送SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.6, y: 13.88, width: 18.8, height: 7.52, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.04 5.64 l-3.76 -3.76 l-3.76 3.76' }),
      new SvgPrimitiveNode('path', { d: 'M11.28 1.88 v7.52' }),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 13.88, width: 18.8, height: 7.52, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M6.36 17.64 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 17.64 h0.01' }),
    ],
  }),

  // TC-40 — 参考: icons0.dev (lucide/database-backup)
  new SvgIconAsset({
    id: 'tech-i4-db-backup',
    specimenCode: 'TC-40',
    nameJa: 'データベース復元',
    nameEn: 'Database Backup',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['DB復元', 'ロールバック', 'バックアップ', 'database', 'backup'],
    description: '円筒データベースに復元矢印を重ねたバックアップ・復旧SVG。',
    nodes: [
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 5.42, rx: 8.46, ry: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 5.42, rx: 8.46, ry: 2.82 }),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 2.82 0 0 0 4.7 2.53' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 9.46 V5.42' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 5.42 v13.16 a8.46 2.82 0 0 0 6.08 2.71' }),
      new SvgPrimitiveNode('path', { d: 'M12 12 v3.76 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12.94 19.52 a4.7 4.7 0 0 0 8.46 -2.82 a4.23 4.23 0 0 0 -4.23 -4.23 c-1.25 0 -2.39 0.51 -3.21 1.33 L12 15.76' }),
    ],
  }),

  // TC-41 — 参考: icons0.dev (lucide/database-zap)
  new SvgIconAsset({
    id: 'tech-i4-db-fast',
    specimenCode: 'TC-41',
    nameJa: '高速キャッシュDB',
    nameEn: 'High-Speed Cache DB',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['高速DB', 'キャッシュ', 'インメモリ', 'database', 'fast'],
    description: '稲妻マークで超高速クエリ処理・キャッシュDBを象徴するSVG。',
    nodes: [
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 5.42, rx: 8.46, ry: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 5.42, rx: 8.46, ry: 2.82 }),
      new SvgPrimitiveNode('path', { d: 'M3.54 5.42 v13.16 a8.46 2.82 0 0 0 11.28 2.67' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 5.42 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 12 l-2.82 4.7 h3.76 l-2.82 4.7' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 2.82 0 0 0 10.89 2.7' }),
    ],
  }),

  // TC-42 — 参考: icons0.dev (lucide/cloud-download)
  new SvgIconAsset({
    id: 'tech-i4-cloud-download',
    specimenCode: 'TC-42',
    nameJa: 'クラウドダウンロード',
    nameEn: 'Cloud Download',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['クラウド取得', 'ダウンロード', '同期', 'cloud', 'download'],
    description: 'クラウドから端末へ最新ファイルを取得するダウンロードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 12.94 v7.52 l-3.76 -3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12 20.46 l3.76 -3.76' }),
      new SvgPrimitiveNode('path', { d: 'M4.85 15.07 A6.58 6.58 0 1 1 15.49 8.24 h1.68 a4.23 4.23 0 0 1 2.29 7.79' }),
    ],
  }),

  // TC-43 — 参考: icons0.dev (lucide/cloud-upload)
  new SvgIconAsset({
    id: 'tech-i4-cloud-upload',
    specimenCode: 'TC-43',
    nameJa: 'クラウドバックアップ',
    nameEn: 'Cloud Upload',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['クラウド保存', 'アップロード', 'デプロイ', 'cloud', 'upload'],
    description: '端末からクラウド環境へデータを送信するアップロードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 12.94 v7.52' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 14.73 A6.58 6.58 0 1 1 15.49 8.24 h1.68 a4.23 4.23 0 0 1 2.35 7.75' }),
      new SvgPrimitiveNode('path', { d: 'M7.52 15.98 l3.76 -3.76 l3.76 3.76' }),
    ],
  }),

  // TC-44 — 参考: icons0.dev (lucide/cloud-cog)
  new SvgIconAsset({
    id: 'tech-i4-cloud-ops',
    specimenCode: 'TC-44',
    nameJa: 'クラウド運用設定',
    nameEn: 'Cloud Operations Gear',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['クラウド設定', 'DevOps', 'インフラ', 'cloud', 'devops'],
    description: 'クラウドと歯車を組み合わせたインフラ運用・設定管理SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 11.8, cy: 16.4, r: 2.5 }),
      new SvgPrimitiveNode('path', { d: 'M11.8 13.9 V12.5' }),
      new SvgPrimitiveNode('path', { d: 'M11.8 18.9 V20.3' }),
      new SvgPrimitiveNode('path', { d: 'M9.3 16.4 H7.9' }),
      new SvgPrimitiveNode('path', { d: 'M14.3 16.4 H15.7' }),
      new SvgPrimitiveNode('path', { d: 'M10.03 14.63 L9.04 13.64 M13.57 18.17 L14.56 19.16' }),
      new SvgPrimitiveNode('path', { d: 'M4.67 14.91 a6.58 6.58 0 1 1 9.33 -9.27 A6.58 6.58 0 0 1 15.49 8.24 h1.68 a4.23 4.23 0 0 1 2.35 7.71' }),
      new SvgPrimitiveNode('path', { d: 'M13.57 14.63 L14.56 13.64 M10.03 18.17 L9.04 19.16' }),
      new SvgPrimitiveNode('circle', { cx: 11.8, cy: 16.4, r: 0.75 }, 'solidFill'),
    ],
  }),

  // TC-45 — 参考: icons0.dev (lucide/git-commit-horizontal)
  new SvgIconAsset({
    id: 'tech-i4-git-commit',
    specimenCode: 'TC-45',
    nameJa: 'Gitコミット履歴',
    nameEn: 'Git Commit Node',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['コミット', 'バージョン管理', '履歴', 'git', 'commit'],
    description: 'タイムライン上の単一コミットノードを表すGit履歴SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 2.82 }),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 12 h5.64' }),
    ],
  }),

  // TC-46 — 参考: icons0.dev (lucide/git-pull-request)
  new SvgIconAsset({
    id: 'tech-i4-git-pr',
    specimenCode: 'TC-46',
    nameJa: 'Gitプルリクエスト',
    nameEn: 'Git Pull Request',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['プルリク', 'PR', 'コードレビュー', 'git', 'pr'],
    description: '変更ブランチからメインへの統合提案を示すプルリクエストSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 17.64, cy: 17.64, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 17.64, cy: 17.64, r: 2.82 }),
      new SvgPrimitiveNode('circle', { cx: 6.36, cy: 6.36, r: 2.82 }),
      new SvgPrimitiveNode('path', { d: 'M12.94 6.36 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v6.58' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 9.18 v11.28' }),
    ],
  }),

  // TC-47 — 参考: icons0.dev (lucide/git-compare)
  new SvgIconAsset({
    id: 'tech-i4-git-compare',
    specimenCode: 'TC-47',
    nameJa: 'Git差分比較',
    nameEn: 'Git Diff Compare',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['差分比較', 'Diff', 'コード比較', 'git', 'compare'],
    description: '2つのブランチノード間で双方向に変更点を比較するGit差分SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 17.64, cy: 17.64, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 17.64, cy: 17.64, r: 2.82 }),
      new SvgPrimitiveNode('circle', { cx: 6.36, cy: 6.36, r: 2.82 }),
      new SvgPrimitiveNode('path', { d: 'M12.94 6.36 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v6.58' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 17.64 H8.24 a1.88 1.88 0 0 1 -1.88 -1.88 V9.18' }),
    ],
  }),

  // TC-48 — 参考: icons0.dev (lucide/git-fork)
  new SvgIconAsset({
    id: 'tech-i4-git-fork',
    specimenCode: 'TC-48',
    nameJa: 'Gitリポジトリ分岐',
    nameEn: 'Git Repository Fork',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['フォーク', 'リポジトリ複製', '分岐', 'git', 'fork'],
    description: '親リポジトリから独立した派生プロジェクトを分岐するフォークSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 17.64, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 17.64, r: 2.82 }),
      new SvgPrimitiveNode('circle', { cx: 6.36, cy: 6.36, r: 2.82 }),
      new SvgPrimitiveNode('circle', { cx: 17.64, cy: 6.36, r: 2.82 }),
      new SvgPrimitiveNode('path', { d: 'M17.64 9.18 v1.88 c0 0.56 -0.38 0.94 -0.94 0.94 H7.3 c-0.56 0 -0.94 -0.38 -0.94 -0.94 V9.18' }),
      new SvgPrimitiveNode('path', { d: 'M12 12 v2.82' }),
    ],
  }),

  // TC-49 — 参考: icons0.dev (lucide/braces)
  new SvgIconAsset({
    id: 'tech-i4-json-braces',
    specimenCode: 'TC-49',
    nameJa: 'JSONオブジェクト括弧',
    nameEn: 'JSON Curly Braces',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['JSON', '波括弧', 'オブジェクト', 'json', 'braces'],
    description: '左右の波括弧で構造化データ・JSON設定ファイルを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.24 3.54 H7.3 a1.88 1.88 0 0 0 -1.88 1.88 v4.7 a1.88 1.88 0 0 1 -1.88 1.88 a1.88 1.88 0 0 1 1.88 1.88 v4.7 c0 1.03 0.85 1.88 1.88 1.88 h0.94' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 20.46 h0.94 a1.88 1.88 0 0 0 1.88 -1.88 v-4.7 c0 -1.03 0.85 -1.88 1.88 -1.88 a1.88 1.88 0 0 1 -1.88 -1.88 V5.42 a1.88 1.88 0 0 0 -1.88 -1.88 h-0.94' }),
    ],
  }),

  // TC-50 — 参考: icons0.dev (lucide/brackets)
  new SvgIconAsset({
    id: 'tech-i4-array-brackets',
    specimenCode: 'TC-50',
    nameJa: '配列角括弧データ',
    nameEn: 'Array Square Brackets',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['配列', '角括弧', 'データ構造', 'array', 'brackets'],
    description: '端正な角括弧ペアでプログラミング配列・リスト構造を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.76 3.54 h2.82 a0.94 0.94 0 0 1 0.94 0.94 v15.04 a0.94 0.94 0 0 1 -0.94 0.94 h-2.82' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 20.46 H5.42 a0.94 0.94 0 0 1 -0.94 -0.94 V4.48 a0.94 0.94 0 0 1 0.94 -0.94 h2.82' }),
    ],
  }),

  // TC-51 — 参考: icons0.dev (lucide/container)
  new SvgIconAsset({
    id: 'tech-i4-docker-container',
    specimenCode: 'TC-51',
    nameJa: '仮想コンテナ環境',
    nameEn: 'Virtual App Container',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['コンテナ', 'Docker', '仮想化', 'container', 'docker'],
    description: '堅牢なリブ構造のコンテナ筐体でクラウド仮想実行環境を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M21.4 7.96 c0 -0.56 -0.38 -1.13 -0.75 -1.41 l-5.92 -3.67 a1.62 1.62 0 0 0 -1.6 0 l-9.68 5.64 c-0.47 0.19 -0.85 0.75 -0.85 1.32 v6.2 c0 0.47 0.38 1.13 0.75 1.41 l5.92 3.67 a1.62 1.62 0 0 0 1.6 0 l9.68 -5.64 c0.47 -0.28 0.85 -0.94 0.85 -1.41 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M21.4 7.96 c0 -0.56 -0.38 -1.13 -0.75 -1.41 l-5.92 -3.67 a1.62 1.62 0 0 0 -1.6 0 l-9.68 5.64 c-0.47 0.19 -0.85 0.75 -0.85 1.32 v6.2 c0 0.47 0.38 1.13 0.75 1.41 l5.92 3.67 a1.62 1.62 0 0 0 1.6 0 l9.68 -5.64 c0.47 -0.28 0.85 -0.94 0.85 -1.41 Z' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 21.31 V13.88 L2.69 9.27' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 13.88 l11.19 -6.49' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 19.33 v-7.61' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 17.17 V9.56' }),
    ],
  }),

  // TC-52 — 参考: icons0.dev (lucide/smartphone-charging)
  new SvgIconAsset({
    id: 'tech-i4-phone-charging',
    specimenCode: 'TC-52',
    nameJa: 'スマホ急速充電',
    nameEn: 'Smartphone Charging',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['スマホ充電', 'モバイル', '急速充電', 'smartphone', 'charging'],
    description: 'スマートフォン画面中央に充電インジケーターを備えた充電中SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5.42, y: 2.6, width: 13.16, height: 18.8, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 5.42, y: 2.6, width: 13.16, height: 18.8, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M12.63 8.24 L10.12 12 h3.76 l-2.51 3.76' }),
    ],
  }),

  // TC-53 — 参考: icons0.dev (lucide/tablet)
  new SvgIconAsset({
    id: 'tech-i4-tablet-device',
    specimenCode: 'TC-53',
    nameJa: 'タブレット端末',
    nameEn: 'Tablet Slate Device',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['タブレット', 'iPad', '端末', 'tablet', 'device'],
    description: 'ワイド画面と下部ホームバーを備えたタブレットデバイスSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.48, y: 2.6, width: 15.04, height: 18.8, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.48, y: 2.6, width: 15.04, height: 18.8, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M12 17.64 h0.01' }),
    ],
  }),

  // TC-54 — 参考: icons0.dev (lucide/monitor)
  new SvgIconAsset({
    id: 'tech-i4-desktop-monitor',
    specimenCode: 'TC-54',
    nameJa: 'デスクトップモニター',
    nameEn: 'Desktop Display Monitor',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['モニター', 'ディスプレイ', 'PC画面', 'monitor', 'desktop'],
    description: 'スリムスタンド付きワイド液晶ディスプレイのデスクトップ画面SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.6, y: 3.54, width: 18.8, height: 13.16, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 3.54, width: 18.8, height: 13.16, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M8.24 20.46 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M12 16.7 v3.76' }),
    ],
  }),

  // TC-55 — 参考: icons0.dev (lucide/battery-full)
  new SvgIconAsset({
    id: 'tech-i4-battery-full',
    specimenCode: 'TC-55',
    nameJa: '満充電バッテリー',
    nameEn: 'Full Charge Battery',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['満充電', 'バッテリー100%', '電源', 'battery', 'full'],
    description: '全セルが満たされたフルチャージ状態のバッテリーアイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.6, y: 6.36, width: 15.04, height: 11.28, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.12 10.12 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 10.12 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 13.88 v-3.76' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 10.12 v3.76' }),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 6.36, width: 15.04, height: 11.28, rx: 1.88 }),
    ],
  }),

  // TC-56 — 参考: icons0.dev (lucide/power)
  new SvgIconAsset({
    id: 'tech-i4-power-switch',
    specimenCode: 'TC-56',
    nameJa: '電源オンオフスイッチ',
    nameEn: 'Power Switch Button',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['電源', 'シャットダウン', '起動', 'power', 'switch'],
    description: '円弧と中央縦棒で構成された世界共通の電源スイッチシンボルSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 2.6 v9.4' }),
      new SvgPrimitiveNode('path', { d: 'M18.02 6.92 a8.46 8.46 0 1 1 -12 0.04' }),
    ],
  }),

  // TC-57 — 参考: icons0.dev (lucide/plug)
  new SvgIconAsset({
    id: 'tech-i4-ac-plug',
    specimenCode: 'TC-57',
    nameJa: 'AC電源コネクタ',
    nameEn: 'AC Power Plug',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['電源プラグ', 'コンセント', '接続', 'plug', 'power'],
    description: '2本ピンを備えたシンプルなAC電源接続プラグSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M16.7 8.24 a0.94 0.94 0 0 1 0.94 0.94 v3.76 a3.76 3.76 0 0 1 -3.76 3.76 h-3.76 a3.76 3.76 0 0 1 -3.76 -3.76 V9.18 a0.94 0.94 0 0 1 0.94 -0.94 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 21.4 v-4.7' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 8.24 V2.6' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 8.24 a0.94 0.94 0 0 1 0.94 0.94 v3.76 a3.76 3.76 0 0 1 -3.76 3.76 h-3.76 a3.76 3.76 0 0 1 -3.76 -3.76 V9.18 a0.94 0.94 0 0 1 0.94 -0.94 z' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 8.24 V2.6' }),
    ],
  }),

  // TC-58 — 参考: icons0.dev (lucide/antenna)
  new SvgIconAsset({
    id: 'tech-i4-signal-antenna',
    specimenCode: 'TC-58',
    nameJa: '無線通信アンテナ',
    nameEn: 'Wireless Signal Antenna',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['アンテナ', '基地局', '無線', 'antenna', 'signal'],
    description: '送信ポールから放射状に電波を届けるワイヤレス通信アンテナSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 12 L7.3 2.6' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 12 l4.7 -9.4' }),
      new SvgPrimitiveNode('path', { d: 'M12 12 l4.7 -9.4' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 12 l4.7 -9.4' }),
      new SvgPrimitiveNode('path', { d: 'M4.95 7.3 h14.1' }),
      new SvgPrimitiveNode('path', { d: 'M12 15.76 v5.64' }),
    ],
  }),

  // TC-59 — 参考: icons0.dev (lucide/radio-receiver)
  new SvgIconAsset({
    id: 'tech-i4-settop-box',
    specimenCode: 'TC-59',
    nameJa: 'チューナー受信端末',
    nameEn: 'Media Receiver Box',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['受信機', 'チューナー', 'セットトップ', 'receiver', 'hardware'],
    description: 'LEDランプとインジケーターを備えた据置型受信ボックスSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.6, y: 8.24, width: 18.8, height: 7.52, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.42 15.76 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 15.76 v1.88' }),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 8.24, width: 18.8, height: 7.52, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M17.64 12 h0.01' }),
    ],
  }),

  // TC-60 — 参考: icons0.dev (lucide/scan-line)
  new SvgIconAsset({
    id: 'tech-i4-optical-scan',
    specimenCode: 'TC-60',
    nameJa: '光学ラインスキャナー',
    nameEn: 'Optical Line Scanner',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['スキャナー', '光学読取', 'OCR', 'scan', 'ocr'],
    description: '四隅フレームの中央を走査ラインが横切る光学スキャンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 7.3 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 3.54 h1.88 a1.88 1.88 0 0 1 1.88 1.88 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 16.7 v1.88 a1.88 1.88 0 0 1 -1.88 1.88 h-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 20.46 H5.42 a1.88 1.88 0 0 1 -1.88 -1.88 v-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 12 h9.4' }),
    ],
  }),

  // TC-61 — 参考: icons0.dev (lucide/bluetooth-connected)
  new SvgIconAsset({
    id: 'tech-i4-bt-connected',
    specimenCode: 'TC-61',
    nameJa: 'Bluetooth接続完了',
    nameEn: 'Bluetooth Connected',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['Bluetooth接続中', '無線接続', 'ペアリング済', 'bluetooth', 'connected'],
    description: '左右にアクティブ三角ドットを添えたBluetooth接続確立状態SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.58 6.58 l9.4 9.4 l-4.7 4.7 V2.6 l4.7 4.7 L7.3 16.7' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 12 h2.82' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 h2.82' }),
    ],
  }),

  // TC-62 — 参考: icons0.dev (lucide/wifi-high)
  new SvgIconAsset({
    id: 'tech-i4-wifi-strong',
    specimenCode: 'TC-62',
    nameJa: '強電波Wi-Fi受信',
    nameEn: 'Strong Wi-Fi Signal',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['Wi-Fi強', '無線LAN', '良好電波', 'wifi', 'strong'],
    description: '安定した多層ウェーブで良好な無線LAN受信状態を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 19.52 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 12.81 a9.4 9.4 0 0 1 13.16 0' }),
      new SvgPrimitiveNode('path', { d: 'M8.71 16.17 a4.7 4.7 0 0 1 6.58 0' }),
    ],
  }),

  // =========================================================================
  // 安全・管理 (SC-37 〜 SC-61: 25点)
  // =========================================================================

  // SC-37 — 参考: icons0.dev (lucide/lock-keyhole-open)
  new SvgIconAsset({
    id: 'sec-i4-keyhole-unlock',
    specimenCode: 'SC-37',
    nameJa: '鍵穴オープン解錠',
    nameEn: 'Keyhole Unlocked',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['解錠', 'アンロック', '鍵穴', 'unlock', 'keyhole'],
    description: '中央鍵穴付き南京錠が開いたアクセス許可状態のSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 10.12, width: 16.92, height: 11.28, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 15.76, r: 0.94 }),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 10.12, width: 16.92, height: 11.28, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M7.3 10.12 V7.3 a4.7 4.7 0 0 1 8.77 -2.35' }),
    ],
  }),

  // SC-38 — 参考: icons0.dev (lucide/shield-x)
  new SvgIconAsset({
    id: 'sec-i4-shield-reject',
    specimenCode: 'SC-38',
    nameJa: '不正アクセス拒否盾',
    nameEn: 'Blocked Threat Shield',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['拒否', '防御失敗', '不正遮断', 'shield-x', 'reject'],
    description: '盾の中央に×印を配した不正アクセス拒否・危険検出SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M19.52 12.94 c0 4.7 -3.29 7.05 -7.2 8.41 a0.94 0.94 0 0 1 -0.63 -0.01 C7.77 19.99 4.48 17.64 4.48 12.94 V6.36 a0.94 0.94 0 0 1 0.94 -0.94 c1.88 0 4.23 -1.13 5.87 -2.56 a1.1 1.1 0 0 1 1.43 0 C14.36 4.3 16.7 5.42 18.58 5.42 a0.94 0.94 0 0 1 0.94 0.94 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.52 12.94 c0 4.7 -3.29 7.05 -7.2 8.41 a0.94 0.94 0 0 1 -0.63 -0.01 C7.77 19.99 4.48 17.64 4.48 12.94 V6.36 a0.94 0.94 0 0 1 0.94 -0.94 c1.88 0 4.23 -1.13 5.87 -2.56 a1.1 1.1 0 0 1 1.43 0 C14.36 4.3 16.7 5.42 18.58 5.42 a0.94 0.94 0 0 1 0.94 0.94 z' }),
      new SvgPrimitiveNode('path', { d: 'M14.35 9.65 l-4.7 4.7' }),
      new SvgPrimitiveNode('path', { d: 'M9.65 9.65 l4.7 4.7' }),
    ],
  }),

  // SC-39 — 参考: icons0.dev (lucide/shield-off)
  new SvgIconAsset({
    id: 'sec-i4-shield-disabled',
    specimenCode: 'SC-39',
    nameJa: '保護無効化シールド',
    nameEn: 'Protection Disabled',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['保護オフ', 'セキュリティ無効', '警告', 'shield-off', 'disabled'],
    description: '斜線を重ねて保護機能の一時停止状態を示すシールドSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.4 1.74 L21.4 18.74', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M5.42 5.42 a0.94 0.94 0 0 0 -0.94 0.94 v6.58 c0 4.7 3.29 7.05 7.21 8.4 a0.94 0.94 0 0 0 0.63 0.01 c2.21 -0.77 4.21 -1.85 5.55 -3.49' }),
      new SvgPrimitiveNode('path', { d: 'M9.47 4.15 A11.56 11.56 0 0 0 11.29 2.86 a1.1 1.1 0 0 1 1.43 0 C14.36 4.3 16.7 5.42 18.58 5.42 a0.94 0.94 0 0 1 0.94 0.94 v6.58 a9.4 9.4 0 0 1 -0.08 1.19' }),
    ],
  }),

  // SC-40 — 参考: icons0.dev (lucide/shield-question-mark)
  new SvgIconAsset({
    id: 'sec-i4-shield-unknown',
    specimenCode: 'SC-40',
    nameJa: '未検証セキュリティ盾',
    nameEn: 'Unverified Trust Shield',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['未検証', '不明サイト', '要確認', 'shield', 'unknown'],
    description: '疑問符を刻んだ証明未確認・審査待ちセキュリティ盾SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M19.52 12.94 c0 4.7 -3.29 7.05 -7.2 8.41 a0.94 0.94 0 0 1 -0.63 -0.01 C7.77 19.99 4.48 17.64 4.48 12.94 V6.36 a0.94 0.94 0 0 1 0.94 -0.94 c1.88 0 4.23 -1.13 5.87 -2.56 a1.1 1.1 0 0 1 1.43 0 C14.36 4.3 16.7 5.42 18.58 5.42 a0.94 0.94 0 0 1 0.94 0.94 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.52 12.94 c0 4.7 -3.29 7.05 -7.2 8.41 a0.94 0.94 0 0 1 -0.63 -0.01 C7.77 19.99 4.48 17.64 4.48 12.94 V6.36 a0.94 0.94 0 0 1 0.94 -0.94 c1.88 0 4.23 -1.13 5.87 -2.56 a1.1 1.1 0 0 1 1.43 0 C14.36 4.3 16.7 5.42 18.58 5.42 a0.94 0.94 0 0 1 0.94 0.94 z' }),
      new SvgPrimitiveNode('path', { d: 'M9.27 9.18 a2.82 2.82 0 0 1 5.47 0.94 c0 1.88 -2.82 2.82 -2.82 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M12 16.7 h0.01' }),
    ],
  }),

  // SC-41 — 参考: icons0.dev (lucide/shield-user)
  new SvgIconAsset({
    id: 'sec-i4-identity-shield',
    specimenCode: 'SC-41',
    nameJa: '本人保護アイデンティティ盾',
    nameEn: 'User Identity Shield',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['個人情報保護', 'プライバシー', '本人防御', 'identity', 'shield'],
    description: '盾の中にユーザーシルエットを収めた個人情報保護SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 11.06, r: 3.76 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.52 12.94 c0 4.7 -3.29 7.05 -7.2 8.41 a0.94 0.94 0 0 1 -0.63 -0.01 C7.77 19.99 4.48 17.64 4.48 12.94 V6.36 a0.94 0.94 0 0 1 0.94 -0.94 c1.88 0 4.23 -1.13 5.87 -2.56 a1.1 1.1 0 0 1 1.43 0 C14.36 4.3 16.7 5.42 18.58 5.42 a0.94 0.94 0 0 1 0.94 0.94 z' }),
      new SvgPrimitiveNode('path', { d: 'M6.71 18.5 a5.64 5.64 0 0 1 10.57 0' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 11.06, r: 3.76 }),
    ],
  }),

  // SC-42 — 参考: icons0.dev (lucide/shield-half)
  new SvgIconAsset({
    id: 'sec-i4-partial-shield',
    specimenCode: 'SC-42',
    nameJa: '部分保護ハイブリッド盾',
    nameEn: 'Partial Protection Shield',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['部分保護', '段階防御', 'ハイブリッド', 'shield-half', 'partial'],
    description: '左右半塗りで段階的セキュリティ保護レベルを表す盾SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M19.52 12.94 c0 4.7 -3.29 7.05 -7.2 8.41 a0.94 0.94 0 0 1 -0.63 -0.01 C7.77 19.99 4.48 17.64 4.48 12.94 V6.36 a0.94 0.94 0 0 1 0.94 -0.94 c1.88 0 4.23 -1.13 5.87 -2.56 a1.1 1.1 0 0 1 1.43 0 C14.36 4.3 16.7 5.42 18.58 5.42 a0.94 0.94 0 0 1 0.94 0.94 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.52 12.94 c0 4.7 -3.29 7.05 -7.2 8.41 a0.94 0.94 0 0 1 -0.63 -0.01 C7.77 19.99 4.48 17.64 4.48 12.94 V6.36 a0.94 0.94 0 0 1 0.94 -0.94 c1.88 0 4.23 -1.13 5.87 -2.56 a1.1 1.1 0 0 1 1.43 0 C14.36 4.3 16.7 5.42 18.58 5.42 a0.94 0.94 0 0 1 0.94 0.94 z' }),
      new SvgPrimitiveNode('path', { d: 'M12 21.4 V2.6' }),
    ],
  }),

  // SC-43 — 参考: icons0.dev (lucide/file-warning)
  new SvgIconAsset({
    id: 'sec-i4-file-warning',
    specimenCode: 'SC-43',
    nameJa: '破損・警告ファイル',
    nameEn: 'Warning Alert File',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['ファイル警告', '破損注意', '検疫', 'file-warning', 'alert'],
    description: '書類内に警告マークを添えた検疫対象・破損警告ファイルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M14.82 2.6 H6.36 a1.88 1.88 0 0 0 -1.88 1.88 v15.04 a1.88 1.88 0 0 0 1.88 1.88 h11.28 a1.88 1.88 0 0 0 1.88 -1.88 V7.3 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.82 2.6 H6.36 a1.88 1.88 0 0 0 -1.88 1.88 v15.04 a1.88 1.88 0 0 0 1.88 1.88 h11.28 a1.88 1.88 0 0 0 1.88 -1.88 V7.3 Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 9.18 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12 16.7 h0.01' }),
    ],
  }),

  // SC-44 — 参考: icons0.dev (lucide/file-x-2)
  new SvgIconAsset({
    id: 'sec-i4-file-rejected',
    specimenCode: 'SC-44',
    nameJa: '却下・削除済みファイル',
    nameEn: 'Rejected File Document',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['ファイル却下', '削除', 'エラー', 'file-x', 'rejected'],
    description: '×印を添えた承認却下・読み込みエラーファイルSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 21.4 h13.16 a1.88 1.88 0 0 0 1.88 -1.88 V7.3 l-4.7 -4.7 H6.36 a1.88 1.88 0 0 0 -1.88 1.88 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v3.76 a1.88 1.88 0 0 0 1.88 1.88 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 12.47 l-4.7 4.7' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 12.47 l4.7 4.7' }),
    ],
  }),

  // SC-45 — 参考: icons0.dev (lucide/file-minus-2)
  new SvgIconAsset({
    id: 'sec-i4-file-remove',
    specimenCode: 'SC-45',
    nameJa: 'ファイル除外マイナス',
    nameEn: 'Remove File Item',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['ファイル除外', '削除', '整理', 'file-minus', 'remove'],
    description: 'マイナス印を添えたリスト除外・アーカイブ削除ファイルSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 21.4 h13.16 a1.88 1.88 0 0 0 1.88 -1.88 V7.3 l-4.7 -4.7 H6.36 a1.88 1.88 0 0 0 -1.88 1.88 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v3.76 a1.88 1.88 0 0 0 1.88 1.88 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 14.82 h5.64' }),
    ],
  }),

  // SC-46 — 参考: icons0.dev (lucide/file-plus-2)
  new SvgIconAsset({
    id: 'sec-i4-file-create',
    specimenCode: 'SC-46',
    nameJa: '新規ドキュメント作成',
    nameEn: 'Create New File',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['新規作成', 'ファイル追加', '文書', 'file-plus', 'create'],
    description: 'プラス印を添えた新規セキュアドキュメント作成SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 21.4 h13.16 a1.88 1.88 0 0 0 1.88 -1.88 V7.3 l-4.7 -4.7 H6.36 a1.88 1.88 0 0 0 -1.88 1.88 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v3.76 a1.88 1.88 0 0 0 1.88 1.88 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 14.82 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 12 v5.64' }),
    ],
  }),

  // SC-47 — 参考: icons0.dev (lucide/file-search-2)
  new SvgIconAsset({
    id: 'sec-i4-file-audit',
    specimenCode: 'SC-47',
    nameJa: '文書スキャン検索',
    nameEn: 'Audit File Search',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['文書検索', 'ウイルス検査', '監査', 'file-search', 'audit'],
    description: '虫眼鏡を重ねた機密文書検索・マルウェア監査SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M14.82 2.6 H6.36 a1.88 1.88 0 0 0 -1.88 1.88 v15.04 a1.88 1.88 0 0 0 1.88 1.88 h11.28 a1.88 1.88 0 0 0 1.88 -1.88 V7.3 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.82 2.6 H6.36 a1.88 1.88 0 0 0 -1.88 1.88 v15.04 a1.88 1.88 0 0 0 1.88 1.88 h11.28 a1.88 1.88 0 0 0 1.88 -1.88 V7.3 Z' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v3.76 a1.88 1.88 0 0 0 1.88 1.88 h3.76' }),
      new SvgPrimitiveNode('circle', { cx: 11.53, cy: 14.35, r: 2.35 }),
      new SvgPrimitiveNode('path', { d: 'M13.22 16.04 L14.82 17.64' }),
    ],
  }),

  // SC-48 — 参考: icons0.dev (lucide/file-code-2)
  new SvgIconAsset({
    id: 'sec-i4-source-file',
    specimenCode: 'SC-48',
    nameJa: 'ソースコード文書',
    nameEn: 'Source Code File',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['ソースファイル', 'スクリプト', 'コード', 'file-code', 'source'],
    description: 'コードタグを添えたプログラムソースファイルSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 21.4 h13.16 a1.88 1.88 0 0 0 1.88 -1.88 V7.3 l-4.7 -4.7 H6.36 a1.88 1.88 0 0 0 -1.88 1.88 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v3.76 a1.88 1.88 0 0 0 1.88 1.88 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 12 l-2.82 2.82 l2.82 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 17.64 l2.82 -2.82 l-2.82 -2.82' }),
    ],
  }),

  // SC-49 — 参考: icons0.dev (lucide/file-cog)
  new SvgIconAsset({
    id: 'sec-i4-config-file',
    specimenCode: 'SC-49',
    nameJa: 'システム設定ファイル',
    nameEn: 'System Config File',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['設定ファイル', 'env', 'コンフィグ', 'file-cog', 'config'],
    description: '歯車を添えたシステム環境設定・ポリシーファイルSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 7.3, cy: 17.64, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.82 8.24 a0.94 0.94 0 0 1 -0.94 -0.94 V2.6 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 z' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 h-3.93' }),
      new SvgPrimitiveNode('path', { d: 'M3.83 19.08 l0.87 -0.36' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 10.68 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M4.69 16.56 l-0.87 -0.36' }),
      new SvgPrimitiveNode('path', { d: 'M6.22 15.03 l-0.36 -0.87' }),
      new SvgPrimitiveNode('path', { d: 'M6.22 20.24 l-0.36 0.87' }),
      new SvgPrimitiveNode('path', { d: 'M8.38 15.03 l0.36 -0.87' }),
      new SvgPrimitiveNode('path', { d: 'M8.74 21.11 l-0.36 -0.87' }),
      new SvgPrimitiveNode('path', { d: 'M9.91 16.56 l0.87 -0.36' }),
      new SvgPrimitiveNode('path', { d: 'M9.91 18.72 l0.87 0.36' }),
      new SvgPrimitiveNode('circle', { cx: 7.3, cy: 17.64, r: 2.82 }),
    ],
  }),

  // SC-50 — 参考: icons0.dev (lucide/file-diff)
  new SvgIconAsset({
    id: 'sec-i4-file-diff',
    specimenCode: 'SC-50',
    nameJa: '改ざん差分検証文書',
    nameEn: 'File Integrity Diff',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['改ざん検知', 'ファイル差分', '比較', 'file-diff', 'integrity'],
    description: 'プラス・マイナス記号で文書の変更差分を検知するSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.36 21.4 a1.88 1.88 0 0 1 -1.88 -1.88 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.36 21.4 a1.88 1.88 0 0 1 -1.88 -1.88 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 z' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 10.12 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M12 12.94 V7.3' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 16.7 h5.64' }),
    ],
  }),

  // SC-51 — 参考: icons0.dev (lucide/file-digit)
  new SvgIconAsset({
    id: 'sec-i4-binary-file',
    specimenCode: 'SC-51',
    nameJa: 'デジタル署名バイナリ',
    nameEn: 'Digital Binary File',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['バイナリ', '01データ', 'ハッシュ', 'file-digit', 'binary'],
    description: '0と1のビット表記を収めたバイナリ・ハッシュ検証ファイルSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.6, y: 15.76, width: 3.76, height: 5.64, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 12 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v4.7 a0.94 0.94 0 0 0 0.94 0.94 h4.7' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 15.76 h1.88 v5.64' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 21.4 h3.76' }),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 15.76, width: 3.76, height: 5.64, rx: 1.88 }),
    ],
  }),

  // SC-52 — 参考: icons0.dev (lucide/file-down)
  new SvgIconAsset({
    id: 'sec-i4-file-export',
    specimenCode: 'SC-52',
    nameJa: '暗号化ファイル出力',
    nameEn: 'Export File Down',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['エクスポート', 'ファイル保存', '書き出し', 'file-down', 'export'],
    description: '下向き矢印で文書を安全に書き出すダウンロードファイルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.36 21.4 a1.88 1.88 0 0 1 -1.88 -1.88 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.36 21.4 a1.88 1.88 0 0 1 -1.88 -1.88 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 z' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v4.7 a0.94 0.94 0 0 0 0.94 0.94 h4.7' }),
      new SvgPrimitiveNode('path', { d: 'M12 17.64 v-5.64' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 14.82 l2.82 2.82 l2.82 -2.82' }),
    ],
  }),

  // SC-53 — 参考: icons0.dev (lucide/file-up)
  new SvgIconAsset({
    id: 'sec-i4-file-import',
    specimenCode: 'SC-53',
    nameJa: 'セキュアファイル取込',
    nameEn: 'Import File Up',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['インポート', '提出', 'アップロード', 'file-up', 'import'],
    description: '上向き矢印で書類をサーバーへ安全登録するインポートSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.36 21.4 a1.88 1.88 0 0 1 -1.88 -1.88 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.36 21.4 a1.88 1.88 0 0 1 -1.88 -1.88 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 z' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v4.7 a0.94 0.94 0 0 0 0.94 0.94 h4.7' }),
      new SvgPrimitiveNode('path', { d: 'M12 12 v5.64' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 14.82 l-2.82 -2.82 l-2.82 2.82' }),
    ],
  }),

  // SC-54 — 参考: icons0.dev (lucide/file-symlink)
  new SvgIconAsset({
    id: 'sec-i4-file-shortcut',
    specimenCode: 'SC-54',
    nameJa: 'ショートカットリンク文書',
    nameEn: 'Symlink Shortcut File',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['シンボリックリンク', 'ショートカット', '参照', 'symlink', 'shortcut'],
    description: '折れ矢印で元ファイルへの安全参照を示すショートカットSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 11.06 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 H6.36 a1.88 1.88 0 0 1 -1.88 -1.88 v-2.82 a1.88 1.88 0 0 1 1.88 -1.88 h6.58' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v4.7 a0.94 0.94 0 0 0 0.94 0.94 h4.7' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 17.64 l2.82 -2.82 l-2.82 -2.82' }),
    ],
  }),

  // SC-55 — 参考: icons0.dev (lucide/folder-check)
  new SvgIconAsset({
    id: 'sec-i4-folder-verified',
    specimenCode: 'SC-55',
    nameJa: '監査済み安全フォルダ',
    nameEn: 'Verified Safe Folder',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['検査済み', '安全フォルダ', '承認', 'folder-check', 'safe'],
    description: 'チェックマーク入りのセキュリティスキャン完了フォルダSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M19.52 19.52 a1.88 1.88 0 0 0 1.88 -1.88 V8.24 a1.88 1.88 0 0 0 -1.88 -1.88 h-7.43 a1.88 1.88 0 0 1 -1.59 -0.85 L9.74 4.39 A1.88 1.88 0 0 0 8.17 3.54 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v12.22 a1.88 1.88 0 0 0 1.88 1.88 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.52 19.52 a1.88 1.88 0 0 0 1.88 -1.88 V8.24 a1.88 1.88 0 0 0 -1.88 -1.88 h-7.43 a1.88 1.88 0 0 1 -1.59 -0.85 L9.74 4.39 A1.88 1.88 0 0 0 8.17 3.54 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v12.22 a1.88 1.88 0 0 0 1.88 1.88 Z' }),
      new SvgPrimitiveNode('path', { d: 'M8.46 12.22 l1.88 1.88 l3.76 -3.76' }),
    ],
  }),

  // SC-56 — 参考: icons0.dev (lucide/folder-clock)
  new SvgIconAsset({
    id: 'sec-i4-folder-history',
    specimenCode: 'SC-56',
    nameJa: '履歴保管タイムフォルダ',
    nameEn: 'Archive History Folder',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['変更履歴', '保管期限', 'アーカイブ', 'folder-clock', 'history'],
    description: '時計を添えた世代管理・保管期限付きアーカイブフォルダSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 15.76, cy: 15.76, r: 5.64 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.76 13.88 v2.07 l1.5 0.94' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 19.52 H4.48 a1.88 1.88 0 0 1 -1.88 -1.88 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h3.67 a1.88 1.88 0 0 1 1.59 0.85 l0.76 1.13 a1.88 1.88 0 0 0 1.57 0.85 H19.52 a1.88 1.88 0 0 1 1.88 1.88' }),
      new SvgPrimitiveNode('circle', { cx: 15.76, cy: 15.76, r: 5.64 }),
    ],
  }),

  // SC-57 — 参考: icons0.dev (lucide/folder-code)
  new SvgIconAsset({
    id: 'sec-i4-folder-repo',
    specimenCode: 'SC-57',
    nameJa: 'コードリポジトリフォルダ',
    nameEn: 'Code Repo Folder',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['リポジトリ', 'ソース管理', 'フォルダ', 'folder-code', 'repo'],
    description: 'コード記号を刻んだ開発ソース格納ディレクトリSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M19.52 19.52 a1.88 1.88 0 0 0 1.88 -1.88 V8.24 a1.88 1.88 0 0 0 -1.88 -1.88 h-7.43 a1.88 1.88 0 0 1 -1.59 -0.85 L9.74 4.39 A1.88 1.88 0 0 0 8.17 3.54 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v12.22 a1.88 1.88 0 0 0 1.88 1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.12 10.59 L8.24 12.94 l1.88 2.35' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 10.59 l1.88 2.35 l-1.88 2.35' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 19.52 a1.88 1.88 0 0 0 1.88 -1.88 V8.24 a1.88 1.88 0 0 0 -1.88 -1.88 h-7.43 a1.88 1.88 0 0 1 -1.59 -0.85 L9.74 4.39 A1.88 1.88 0 0 0 8.17 3.54 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v12.22 a1.88 1.88 0 0 0 1.88 1.88 z' }),
    ],
  }),

  // SC-58 — 参考: icons0.dev (lucide/folder-cog)
  new SvgIconAsset({
    id: 'sec-i4-folder-perms',
    specimenCode: 'SC-58',
    nameJa: '権限管理システムフォルダ',
    nameEn: 'Folder Permissions',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['アクセス権限', 'フォルダ設定', '管理', 'folder-cog', 'perms'],
    description: '歯車を添えたアクセス権限・共有設定管理フォルダSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 17.64, cy: 17.64, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.4 19.52 H4.48 a1.88 1.88 0 0 1 -1.88 -1.88 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h3.74 a1.88 1.88 0 0 1 1.59 0.85 l0.62 1.13 A1.88 1.88 0 0 0 12 6.36 h7.52 a1.88 1.88 0 0 1 1.88 1.88 v3.1' }),
      new SvgPrimitiveNode('path', { d: 'M14.17 19.08 l0.87 -0.36' }),
      new SvgPrimitiveNode('path', { d: 'M15.04 16.56 l-0.87 -0.36' }),
      new SvgPrimitiveNode('path', { d: 'M16.56 15.03 l-0.36 -0.87' }),
      new SvgPrimitiveNode('path', { d: 'M16.56 20.24 l-0.36 0.87' }),
      new SvgPrimitiveNode('path', { d: 'M18.72 15.03 l0.36 -0.87' }),
      new SvgPrimitiveNode('path', { d: 'M19.08 21.11 l-0.36 -0.87' }),
      new SvgPrimitiveNode('path', { d: 'M20.25 16.56 l0.87 -0.36' }),
      new SvgPrimitiveNode('path', { d: 'M20.25 18.72 l0.87 0.36' }),
      new SvgPrimitiveNode('circle', { cx: 17.64, cy: 17.64, r: 2.82 }),
    ],
  }),

  // SC-59 — 参考: icons0.dev (lucide/folder-key)
  new SvgIconAsset({
    id: 'sec-i4-folder-key',
    specimenCode: 'SC-59',
    nameJa: '暗号鍵保管フォルダ',
    nameEn: 'Key Vault Folder',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['暗号鍵', '証明書保管', 'キー管理', 'folder-key', 'vault'],
    description: '鍵マークを添えたSSH鍵・SSL証明書保管フォルダSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12.94 19.52 H4.48 a1.88 1.88 0 0 1 -1.88 -1.88 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h3.67 a1.88 1.88 0 0 1 1.59 0.85 l0.76 1.13 a1.88 1.88 0 0 0 1.57 0.85 H19.52 a1.88 1.88 0 0 1 1.88 1.88 v1.28' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 12 v5.64' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 13.88 h1.88' }),
      new SvgPrimitiveNode('circle', { cx: 18.58, cy: 19.52, r: 1.88 }),
    ],
  }),

  // SC-60 — 参考: icons0.dev (lucide/folder-sync)
  new SvgIconAsset({
    id: 'sec-i4-folder-sync',
    specimenCode: 'SC-60',
    nameJa: '暗号化同期フォルダ',
    nameEn: 'Encrypted Sync Folder',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['自動同期', 'ミラーリング', 'バックアップ', 'folder-sync', 'sync'],
    description: '循環矢印を添えたクラウド自動暗号化同期フォルダSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9.18 19.52 H4.48 a1.88 1.88 0 0 1 -1.88 -1.88 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h3.67 a1.88 1.88 0 0 1 1.59 0.85 l0.76 1.13 a1.88 1.88 0 0 0 1.57 0.85 H19.52 a1.88 1.88 0 0 1 1.88 1.88 v0.47' }),
      new SvgPrimitiveNode('path', { d: 'M17.5 14.6 H19.9 V12.2' }),
      new SvgPrimitiveNode('path', { d: 'M13.5 16.0 A3.3 3.3 0 0 1 19.7 14.6' }),
      new SvgPrimitiveNode('path', { d: 'M15.9 17.8 H13.5 V20.2' }),
      new SvgPrimitiveNode('path', { d: 'M19.9 16.4 A3.3 3.3 0 0 1 13.7 17.8' }),
    ],
  }),

  // SC-61 — 参考: icons0.dev (lucide/octagon-alert)
  new SvgIconAsset({
    id: 'sec-i4-critical-stop',
    specimenCode: 'SC-61',
    nameJa: '緊急停止アラート八角形',
    nameEn: 'Critical Stop Alert',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['緊急停止', '重大警告', 'アラート', 'octagon', 'critical'],
    description: '視認性の高い八角形標識に感嘆符を刻んだ重大警告SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M15.11 2.6 a1.88 1.88 0 0 1 1.33 0.55 l4.41 4.41 A1.88 1.88 0 0 1 21.4 8.89 v6.23 a1.88 1.88 0 0 1 -0.55 1.33 l-4.41 4.41 a1.88 1.88 0 0 1 -1.33 0.55 H8.89 a1.88 1.88 0 0 1 -1.33 -0.55 l-4.41 -4.41 A1.88 1.88 0 0 1 2.6 15.11 V8.89 a1.88 1.88 0 0 1 0.55 -1.33 l4.41 -4.41 A1.88 1.88 0 0 1 8.89 2.6 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 15.76 h0.01', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M12 8.24 v3.76', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M15.11 2.6 a1.88 1.88 0 0 1 1.33 0.55 l4.41 4.41 A1.88 1.88 0 0 1 21.4 8.89 v6.23 a1.88 1.88 0 0 1 -0.55 1.33 l-4.41 4.41 a1.88 1.88 0 0 1 -1.33 0.55 H8.89 a1.88 1.88 0 0 1 -1.33 -0.55 l-4.41 -4.41 A1.88 1.88 0 0 1 2.6 15.11 V8.89 a1.88 1.88 0 0 1 0.55 -1.33 l4.41 -4.41 A1.88 1.88 0 0 1 8.89 2.6 z' }),
    ],
  }),

  // =========================================================================
  // デザイン・表現 (CR-36 〜 CR-60: 25点)
  // =========================================================================

  // CR-36 — 参考: icons0.dev (lucide/pen-line)
  new SvgIconAsset({
    id: 'creative-i4-pen-sketch',
    specimenCode: 'CR-36',
    nameJa: 'ラインスケッチペン',
    nameEn: 'Sketch Line Pen',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['スケッチ', '線画', 'ペン', 'pen-line', 'sketch'],
    description: '基準線の上を滑らかに描くイラスト・線画スケッチペンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M20.62 7.12 a0.94 0.94 0 0 0 -3.75 -3.75 L4.33 15.92 a1.88 1.88 0 0 0 -0.47 0.78 l-1.24 4.09 a0.47 0.47 0 0 0 0.59 0.58 l4.09 -1.24 a1.88 1.88 0 0 0 0.78 -0.47 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12.94 20.46 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M20.62 7.12 a0.94 0.94 0 0 0 -3.75 -3.75 L4.33 15.92 a1.88 1.88 0 0 0 -0.47 0.78 l-1.24 4.09 a0.47 0.47 0 0 0 0.59 0.58 l4.09 -1.24 a1.88 1.88 0 0 0 0.78 -0.47 z' }),
    ],
  }),

  // CR-37 — 参考: icons0.dev (lucide/paintbrush-vertical)
  new SvgIconAsset({
    id: 'creative-i4-flat-brush',
    specimenCode: 'CR-37',
    nameJa: '平筆ペイントブラシ',
    nameEn: 'Flat Paint Brush',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['平筆', 'ハケ', '塗装', 'paintbrush', 'flat'],
    description: '幅広の毛先を備えた垂直デザインの平筆ペイントブラシSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M16.7 2.6 a0.94 0.94 0 0 1 0.94 0.94 v8.46 H6.36 V3.54 a0.94 0.94 0 0 1 0.94 -0.94 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.12 2.6 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 2.6 a0.94 0.94 0 0 1 0.94 0.94 v8.46 H6.36 V3.54 a0.94 0.94 0 0 1 0.94 -0.94 z' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 12 a0.94 0.94 0 0 0 -0.94 0.94 v0.94 a1.88 1.88 0 0 0 1.88 1.88 h1.88 a0.94 0.94 0 0 1 0.94 0.94 v2.73 a1.88 1.88 0 1 0 3.76 0 V16.7 a0.94 0.94 0 0 1 0.94 -0.94 h1.88 a1.88 1.88 0 0 0 1.88 -1.88 v-0.94 a0.94 0.94 0 0 0 -0.94 -0.94' }),
    ],
  }),

  // CR-38 — 参考: icons0.dev (lucide/brush-cleaning)
  new SvgIconAsset({
    id: 'creative-i4-clean-brush',
    specimenCode: 'CR-38',
    nameJa: '仕上げダストブラシ',
    nameEn: 'Finishing Dust Brush',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['仕上げブラシ', 'レタッチ', 'クリーニング', 'brush', 'retouch'],
    description: '繊細な仕上げ・レタッチワークを表すハンドブラシSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M18.58 13.88 H5.42 l-1.85 6.36 A0.94 0.94 0 0 0 4.48 21.4 h15.04 a0.94 0.94 0 0 0 0.91 -1.16 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.04 20.68 l-0.94 -3.76' }),
      new SvgPrimitiveNode('path', { d: 'M17.86 13.16 a0.94 0.94 0 0 0 0.94 -0.94 v-0.94 a1.88 1.88 0 0 0 -1.88 -1.88 h-2.82 a0.94 0.94 0 0 1 -0.94 -0.94 V4.48 a1.88 1.88 0 0 0 -3.76 0 v4.7 a0.94 0.94 0 0 1 -0.94 0.94 H6.36 a1.88 1.88 0 0 0 -1.88 1.88 v0.94 a0.94 0.94 0 0 0 0.94 0.94' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 13.88 H5.42 l-1.85 6.36 A0.94 0.94 0 0 0 4.48 21.4 h15.04 a0.94 0.94 0 0 0 0.91 -1.16 z' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 21.4 l0.94 -3.76' }),
    ],
  }),

  // CR-39 — 参考: icons0.dev (lucide/layers-2)
  new SvgIconAsset({
    id: 'creative-i4-dual-layers',
    specimenCode: 'CR-39',
    nameJa: '2層レイヤー合成',
    nameEn: 'Dual Layer Stack',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['2層レイヤー', '合成', '重なり', 'layers', 'stack'],
    description: '2枚の透過平面が重なる基本的なレイヤー構造アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12.94 13.64 a1.88 1.88 0 0 1 -1.88 0 L3.07 9.06 a0.94 0.94 0 0 1 0 -1.64 L11.06 2.84 a1.88 1.88 0 0 1 1.88 0 l7.99 4.58 a0.94 0.94 0 0 1 0 1.64 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12.94 13.64 a1.88 1.88 0 0 1 -1.88 0 L3.07 9.06 a0.94 0.94 0 0 1 0 -1.64 L11.06 2.84 a1.88 1.88 0 0 1 1.88 0 l7.99 4.58 a0.94 0.94 0 0 1 0 1.64 z' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 14.15 l1.41 0.79 a0.94 0.94 0 0 1 0 1.64 L12.94 21.16 a1.88 1.88 0 0 1 -1.88 0 l-7.99 -4.58 a0.94 0.94 0 0 1 0 -1.64 l1.41 -0.79' }),
    ],
  }),

  // CR-40 — 参考: icons0.dev (lucide/layers-3)
  new SvgIconAsset({
    id: 'creative-i4-triple-layers',
    specimenCode: 'CR-40',
    nameJa: '多層3段レイヤー',
    nameEn: 'Triple Layer Stack',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['多層レイヤー', '階層構造', '3D構成', 'layers-3', 'depth'],
    description: '3層に積み重なるプロ向けマルチレイヤー合成アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12.78 2.77 a1.88 1.88 0 0 0 -1.56 0 L3.16 6.44 a0.94 0.94 0 0 0 0 1.72 l8.07 3.68 a1.88 1.88 0 0 0 1.56 0 l8.07 -3.67 a0.94 0.94 0 0 0 0 -1.72 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12.78 2.77 a1.88 1.88 0 0 0 -1.56 0 L3.16 6.44 a0.94 0.94 0 0 0 0 1.72 l8.07 3.68 a1.88 1.88 0 0 0 1.56 0 l8.07 -3.67 a0.94 0.94 0 0 0 0 -1.72 Z' }),
      new SvgPrimitiveNode('path', { d: 'M5.72 8.93 l-3.29 1.5 a0.94 0.94 0 0 0 0 1.7 l8.08 3.68 a1.88 1.88 0 0 0 1.55 0 l8.07 -3.67 a0.94 0.94 0 0 0 0 -1.72 l-3.29 -1.49' }),
      new SvgPrimitiveNode('path', { d: 'M5.72 13.63 l-3.29 1.5 a0.94 0.94 0 0 0 0 1.7 l8.08 3.68 a1.88 1.88 0 0 0 1.55 0 l8.07 -3.67 a0.94 0.94 0 0 0 0 -1.72 l-3.29 -1.49' }),
    ],
  }),

  // CR-41 — 参考: icons0.dev (lucide/component)
  new SvgIconAsset({
    id: 'creative-i4-design-component',
    specimenCode: 'CR-41',
    nameJa: 'デザインシステム部品',
    nameEn: 'UI Design Component',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['コンポーネント', '部品', 'デザインシステム', 'component', 'module'],
    description: '4つのひし形が精密に噛み合う再利用UIコンポーネントSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M2.88 11.34 a0.94 0.94 0 0 0 0 1.33 l2.23 2.23 a0.94 0.94 0 0 0 1.33 0 l2.23 -2.23 a0.94 0.94 0 0 0 0 -1.33 L6.44 9.1 a0.94 0.94 0 0 0 -1.33 0 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.32 11.34 a0.94 0.94 0 0 0 0 1.33 l2.23 2.23 a0.94 0.94 0 0 0 1.33 0 l2.23 -2.23 a0.94 0.94 0 0 0 0 -1.33 l-2.23 -2.23 a0.94 0.94 0 0 0 -1.33 0 z' }),
      new SvgPrimitiveNode('path', { d: 'M2.88 11.34 a0.94 0.94 0 0 0 0 1.33 l2.23 2.23 a0.94 0.94 0 0 0 1.33 0 l2.23 -2.23 a0.94 0.94 0 0 0 0 -1.33 L6.44 9.1 a0.94 0.94 0 0 0 -1.33 0 z' }),
      new SvgPrimitiveNode('path', { d: 'M9.1 17.56 a0.94 0.94 0 0 0 0 1.33 l2.23 2.23 a0.94 0.94 0 0 0 1.33 0 l2.23 -2.23 a0.94 0.94 0 0 0 0 -1.33 l-2.23 -2.23 a0.94 0.94 0 0 0 -1.33 0 z' }),
      new SvgPrimitiveNode('path', { d: 'M9.1 5.12 a0.94 0.94 0 0 0 0 1.33 l2.23 2.23 a0.94 0.94 0 0 0 1.33 0 l2.23 -2.23 a0.94 0.94 0 0 0 0 -1.33 l-2.23 -2.23 a0.94 0.94 0 0 0 -1.33 0 z' }),
    ],
  }),

  // CR-42 — 参考: icons0.dev (lucide/flip-vertical-2)
  new SvgIconAsset({
    id: 'creative-i4-flip-vertical',
    specimenCode: 'CR-42',
    nameJa: '垂直上下ミラー反転',
    nameEn: 'Vertical Flip Mirror',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['上下反転', '垂直ミラー', '対称', 'flip-vertical', 'mirror'],
    description: '水平軸を挟んで上下に対称反転させるグラフィック変形SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M15.98 2.82 l-4.7 4.7 l-4.7 -4.7 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.98 2.82 l-4.7 4.7 l-4.7 -4.7 z' }),
      new SvgPrimitiveNode('path', { d: 'M15.98 19.74 l-4.7 -4.7 l-4.7 4.7 z' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 12 H2.6' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 12 H8.24' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 12 h-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 12 h-1.88' }),
    ],
  }),

  // CR-43 — 参考: icons0.dev (lucide/rotate-cw-square)
  new SvgIconAsset({
    id: 'creative-i4-rotate-cw',
    specimenCode: 'CR-43',
    nameJa: '右90度キャンバス回転',
    nameEn: 'Rotate Clockwise Canvas',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['右回転', '時計回り', 'キャンバス', 'rotate-cw', 'canvas'],
    description: 'アートボードを時計回りへ回転させる画像編集ツールSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 5.42 H6.36 a1.88 1.88 0 0 0 -1.88 1.88 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M8.46 7.52 l2.82 -2.82 l-2.82 -2.82' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 13.88 v3.76 a1.88 1.88 0 0 0 1.88 1.88 h11.28 a1.88 1.88 0 0 0 1.88 -1.88 V7.3 a1.88 1.88 0 0 0 -1.88 -1.88 h-1.88' }),
    ],
  }),

  // CR-44 — 参考: icons0.dev (lucide/align-center-vertical)
  new SvgIconAsset({
    id: 'creative-i4-align-v-center',
    specimenCode: 'CR-44',
    nameJa: '垂直中央ライン整列',
    nameEn: 'Vertical Center Align',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['垂直中央揃え', '整列', 'レイアウト', 'align', 'vertical'],
    description: '縦の基準軸に沿って複数オブジェクトを中央整列するSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 2.6 v18.8' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 10.12 H4.48 a1.88 1.88 0 0 1 -1.88 -1.88 V6.36 c0 -1.03 0.85 -1.88 1.88 -1.88 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 10.12 h3.76 a1.88 1.88 0 0 0 1.88 -1.88 V6.36 a1.88 1.88 0 0 0 -1.88 -1.88 h-3.76' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 19.52 H7.3 a1.88 1.88 0 0 1 -1.88 -1.88 v-1.88 c0 -1.03 0.85 -1.88 1.88 -1.88 h0.94' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 13.88 h0.94 a1.88 1.88 0 0 1 1.88 1.88 v1.88 a1.88 1.88 0 0 1 -1.88 1.88 h-0.94' }),
    ],
  }),

  // CR-45 — 参考: icons0.dev (lucide/align-start-horizontal)
  new SvgIconAsset({
    id: 'creative-i4-align-top',
    specimenCode: 'CR-45',
    nameJa: '上端揃えオブジェクト',
    nameEn: 'Align Objects Top',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['上揃え', 'トップ整列', '配置', 'align-top', 'layout'],
    description: '上辺の基準ガイドへ図形群をぴたりと揃える配置ツールSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.48, y: 6.36, width: 5.64, height: 15.04, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.48, y: 6.36, width: 5.64, height: 15.04, rx: 1.88 }),
      new SvgPrimitiveNode('rect', { x: 13.88, y: 6.36, width: 5.64, height: 8.46, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M21.4 2.6 H2.6' }),
    ],
  }),

  // CR-46 — 参考: icons0.dev (lucide/align-end-horizontal)
  new SvgIconAsset({
    id: 'creative-i4-align-bottom',
    specimenCode: 'CR-46',
    nameJa: '下端揃えオブジェクト',
    nameEn: 'Align Objects Bottom',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['下揃え', 'ボトム整列', '配置', 'align-bottom', 'layout'],
    description: '下辺の基準ガイドへ要素を美しく揃えるレイアウトツールSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.48, y: 2.6, width: 5.64, height: 15.04, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.48, y: 2.6, width: 5.64, height: 15.04, rx: 1.88 }),
      new SvgPrimitiveNode('rect', { x: 13.88, y: 9.18, width: 5.64, height: 8.46, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M21.4 21.4 H2.6' }),
    ],
  }),

  // CR-47 — 参考: icons0.dev (lucide/align-horizontal-distribute-center)
  new SvgIconAsset({
    id: 'creative-i4-distribute-even',
    specimenCode: 'CR-47',
    nameJa: '等間隔オブジェクト配置',
    nameEn: 'Distribute Evenly',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['等間隔配置', '均等割り付け', '整列', 'distribute', 'spacing'],
    description: '要素間の余白を均等に割り付ける精密デザイン整列SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.48, y: 5.42, width: 5.64, height: 13.16, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.48, y: 5.42, width: 5.64, height: 13.16, rx: 1.88 }),
      new SvgPrimitiveNode('rect', { x: 13.88, y: 7.3, width: 5.64, height: 9.4, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M16.7 21.4 v-4.7' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 7.3 V2.6' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 21.4 v-2.82' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 5.42 V2.6' }),
    ],
  }),

  // CR-48 — 参考: icons0.dev (lucide/radius)
  new SvgIconAsset({
    id: 'creative-i4-corner-radius',
    specimenCode: 'CR-48',
    nameJa: '角丸コーナー半径',
    nameEn: 'Corner Radius Curve',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['角丸', 'ベジェ半径', 'R調整', 'radius', 'corner'],
    description: '角の曲率ハンドルを操作して滑らかな角丸を作るツールSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.84 17.19 a9.4 9.4 0 1 0 -2.65 2.65' }),
      new SvgPrimitiveNode('circle', { cx: 18.58, cy: 18.58, r: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M12.61 12.61 l3.93 3.93' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 1.88 }),
    ],
  }),

  // CR-49 — 参考: icons0.dev (lucide/squircle)
  new SvgIconAsset({
    id: 'creative-i4-squircle-shape',
    specimenCode: 'CR-49',
    nameJa: 'スーパー楕円スクワークル',
    nameEn: 'Superellipse Squircle',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['スクワークル', 'スーパー楕円', 'アイコン枠', 'squircle', 'shape'],
    description: 'アプリアイコンに多用される滑らかな連続曲率スクワークルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.54 c6.77 0 8.46 1.69 8.46 8.46 s-1.69 8.46 -8.46 8.46 s-8.46 -1.69 -8.46 -8.46 s1.69 -8.46 8.46 -8.46' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.54 c6.77 0 8.46 1.69 8.46 8.46 s-1.69 8.46 -8.46 8.46 s-8.46 -1.69 -8.46 -8.46 s1.69 -8.46 8.46 -8.46' }),
    ],
  }),

  // CR-50 — 参考: icons0.dev (lucide/pentagon)
  new SvgIconAsset({
    id: 'creative-i4-pentagon',
    specimenCode: 'CR-50',
    nameJa: '正五角形ペンタゴン',
    nameEn: 'Geometric Pentagon',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['五角形', 'ポリゴン', '図形', 'pentagon', 'polygon'],
    description: '端正な五辺が均等に並ぶ基本ベクター正五角形SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M10.9 2.96 a1.88 1.88 0 0 1 2.2 0 l7.52 5.4 a1.88 1.88 0 0 1 0.69 2.11 l-2.86 8.7 a1.88 1.88 0 0 1 -1.79 1.29 H7.34 a1.88 1.88 0 0 1 -1.79 -1.29 L2.69 10.47 a1.88 1.88 0 0 1 0.69 -2.11 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.9 2.96 a1.88 1.88 0 0 1 2.2 0 l7.52 5.4 a1.88 1.88 0 0 1 0.69 2.11 l-2.86 8.7 a1.88 1.88 0 0 1 -1.79 1.29 H7.34 a1.88 1.88 0 0 1 -1.79 -1.29 L2.69 10.47 a1.88 1.88 0 0 1 0.69 -2.11 z' }),
    ],
  }),

  // CR-51 — 参考: icons0.dev (lucide/hexagon)
  new SvgIconAsset({
    id: 'creative-i4-hexagon',
    specimenCode: 'CR-51',
    nameJa: '正六角形ヘキサゴン',
    nameEn: 'Geometric Hexagon',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['六角形', 'ハニカム', 'ポリゴン', 'hexagon', 'honeycomb'],
    description: 'ハニカム構造やバッジ土台に最適な幾何学正六角形SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M20.46 15.76 V8.24 a1.88 1.88 0 0 0 -0.94 -1.63 l-6.58 -3.76 a1.88 1.88 0 0 0 -1.88 0 l-6.58 3.76 A1.88 1.88 0 0 0 3.54 8.24 v7.52 a1.88 1.88 0 0 0 0.94 1.63 l6.58 3.76 a1.88 1.88 0 0 0 1.88 0 l6.58 -3.76 A1.88 1.88 0 0 0 20.46 15.76' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M20.46 15.76 V8.24 a1.88 1.88 0 0 0 -0.94 -1.63 l-6.58 -3.76 a1.88 1.88 0 0 0 -1.88 0 l-6.58 3.76 A1.88 1.88 0 0 0 3.54 8.24 v7.52 a1.88 1.88 0 0 0 0.94 1.63 l6.58 3.76 a1.88 1.88 0 0 0 1.88 0 l6.58 -3.76 A1.88 1.88 0 0 0 20.46 15.76' }),
    ],
  }),

  // CR-52 — 参考: icons0.dev (lucide/octagon)
  new SvgIconAsset({
    id: 'creative-i4-octagon',
    specimenCode: 'CR-52',
    nameJa: '正八角形オクタゴン',
    nameEn: 'Geometric Octagon',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['八角形', 'ポリゴン', '幾何学', 'octagon', 'shape'],
    description: '重厚で均整の取れた8辺シルエットの正八角形図形SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.15 16.44 A1.88 1.88 0 0 1 2.6 15.11 V8.89 a1.88 1.88 0 0 1 0.55 -1.33 l4.41 -4.41 A1.88 1.88 0 0 1 8.89 2.6 h6.23 a1.88 1.88 0 0 1 1.33 0.55 l4.41 4.41 A1.88 1.88 0 0 1 21.4 8.89 v6.23 a1.88 1.88 0 0 1 -0.55 1.33 l-4.41 4.41 a1.88 1.88 0 0 1 -1.33 0.55 H8.89 a1.88 1.88 0 0 1 -1.33 -0.55 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.15 16.44 A1.88 1.88 0 0 1 2.6 15.11 V8.89 a1.88 1.88 0 0 1 0.55 -1.33 l4.41 -4.41 A1.88 1.88 0 0 1 8.89 2.6 h6.23 a1.88 1.88 0 0 1 1.33 0.55 l4.41 4.41 A1.88 1.88 0 0 1 21.4 8.89 v6.23 a1.88 1.88 0 0 1 -0.55 1.33 l-4.41 4.41 a1.88 1.88 0 0 1 -1.33 0.55 H8.89 a1.88 1.88 0 0 1 -1.33 -0.55 z' }),
    ],
  }),

  // CR-53 — 参考: icons0.dev (lucide/cylinder)
  new SvgIconAsset({
    id: 'creative-i4-3d-cylinder',
    specimenCode: 'CR-53',
    nameJa: '立体円柱シリンダー',
    nameEn: '3D Cylinder Mesh',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['円柱', '3Dプリミティブ', '立体造形', 'cylinder', '3d'],
    description: 'モデリングの基本形状となる立体円柱プリミティブSVG。',
    nodes: [
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 5.42, rx: 8.46, ry: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 5.42, rx: 8.46, ry: 2.82 }),
      new SvgPrimitiveNode('path', { d: 'M3.54 5.42 v13.16 a8.46 2.82 0 0 0 16.92 0 V5.42' }),
    ],
  }),

  // CR-54 — 参考: icons0.dev (lucide/cone)
  new SvgIconAsset({
    id: 'creative-i4-3d-cone',
    specimenCode: 'CR-54',
    nameJa: '立体円錐コーン',
    nameEn: '3D Cone Primitive',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['円錐', '3Dモデル', '立体', 'cone', '3d'],
    description: '鋭い頂点と楕円底面で構成された3D円錐プリミティブSVG。',
    nodes: [
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 18.58, rx: 8.46, ry: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.65 17.44 l-7.52 -15.02 a0.94 0.94 0 0 0 -1.69 0 l-7.52 15.02' }),
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 18.58, rx: 8.46, ry: 2.82 }),
    ],
  }),

  // CR-55 — 参考: icons0.dev (lucide/pyramid)
  new SvgIconAsset({
    id: 'creative-i4-3d-pyramid',
    specimenCode: 'CR-55',
    nameJa: '立体四角錐ピラミッド',
    nameEn: '3D Pyramid Shape',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['ピラミッド', '三角錐', '3D造形', 'pyramid', '3d'],
    description: '稜線パースが際立つ幾何学3Dピラミッド造形SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.07 16.59 a0.94 0.94 0 0 1 -0.3 -1.34 l8.46 -12.24 a0.94 0.94 0 0 1 1.54 0 l8.46 12.23 a0.94 0.94 0 0 1 -0.3 1.35 l-8 4.57 a1.88 1.88 0 0 1 -1.86 0 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.07 16.59 a0.94 0.94 0 0 1 -0.3 -1.34 l8.46 -12.24 a0.94 0.94 0 0 1 1.54 0 l8.46 12.23 a0.94 0.94 0 0 1 -0.3 1.35 l-8 4.57 a1.88 1.88 0 0 1 -1.86 0 Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 2.6 v18.8' }),
    ],
  }),

  // CR-56 — 参考: icons0.dev (lucide/torus)
  new SvgIconAsset({
    id: 'creative-i4-3d-torus',
    specimenCode: 'CR-56',
    nameJa: '立体トーラスリング',
    nameEn: '3D Torus Ring',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['トーラス', 'リング造形', '3D', 'torus', '3d'],
    description: '3DCGモデリング定番の立体ドーナツ曲面トーラスSVG。',
    nodes: [
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 12.47, rx: 9.4, ry: 7.99 }, 'duotoneFill'),
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 11.06, rx: 2.82, ry: 1.88 }),
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 12.47, rx: 9.4, ry: 7.99 }),
    ],
  }),

  // CR-57 — 参考: icons0.dev (lucide/bold)
  new SvgIconAsset({
    id: 'creative-i4-text-bold',
    specimenCode: 'CR-57',
    nameJa: '太字ボールド書体',
    nameEn: 'Bold Typography',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['太字', 'ボールド', '文字装飾', 'bold', 'text'],
    description: '力強いウェイト表現を切り替えるエディタ太字BアイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.36 12 h8.46 a3.76 3.76 0 0 1 0 7.52 H7.3 a0.94 0.94 0 0 1 -0.94 -0.94 V5.42 a0.94 0.94 0 0 1 0.94 -0.94 h6.58 a3.76 3.76 0 0 1 0 7.52' }),
    ],
  }),

  // CR-58 — 参考: icons0.dev (lucide/italic)
  new SvgIconAsset({
    id: 'creative-i4-text-italic',
    specimenCode: 'CR-58',
    nameJa: '斜体イタリック書体',
    nameEn: 'Italic Typography',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['斜体', 'イタリック', '文字装飾', 'italic', 'text'],
    description: '優雅な傾きで強調表現を行う斜体イタリックIアイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M18.58 4.48 h-8.46' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 19.52 H5.42' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 4.48 L9.18 19.52' }),
    ],
  }),

  // CR-59 — 参考: icons0.dev (lucide/underline)
  new SvgIconAsset({
    id: 'creative-i4-text-underline',
    specimenCode: 'CR-59',
    nameJa: '下線アンダーライン',
    nameEn: 'Underline Text',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['下線', 'アンダーライン', '見出し', 'underline', 'text'],
    description: '文字の下に明確な強調線を引くアンダーラインUアイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.36 4.48 v5.64 a5.64 5.64 0 0 0 11.28 0 V4.48' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 19.52 h15.04' }),
    ],
  }),

  // CR-60 — 参考: icons0.dev (lucide/images)
  new SvgIconAsset({
    id: 'creative-i4-photo-stack',
    specimenCode: 'CR-60',
    nameJa: 'ギャラリー写真スタック',
    nameEn: 'Photo Gallery Stack',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['アルバム', '複数写真', 'ギャラリー', 'images', 'gallery'],
    description: '複数枚の写真カードが重なるフォトギャラリーアイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 8.24, y: 2.6, width: 13.16, height: 13.16, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M20.68 10.34 l-1.22 -1.22 a2.26 2.26 0 0 0 -3.2 0 L11.06 15.76' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 8.24 a1.88 1.88 0 0 0 -1.88 1.88 v9.4 a1.88 1.88 0 0 0 1.88 1.88 h9.4 a1.88 1.88 0 0 0 1.88 -1.88' }),
      new SvgPrimitiveNode('circle', { cx: 12.94, cy: 7.3, r: 0.94 }, 'solidFill'),
      new SvgPrimitiveNode('rect', { x: 8.24, y: 2.6, width: 13.16, height: 13.16, rx: 1.88 }),
    ],
  }),

];
