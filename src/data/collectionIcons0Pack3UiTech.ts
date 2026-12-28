import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第3弾キュレーション（UI・ナビゲーション / テクノロジー / 安全・管理 / デザイン：計26点）。
 * すべて24×24デュオトーン設計のオリジナルSVGとしてゼロから再構築。
 */
export const ICONS0_PACK3_UI_TECH_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // UI・ナビゲーション (UI-31 〜 UI-36: 6点)
  // =========================================================================

  // UI-31 — 参考: icons0.dev (lucide/columns-2)
  new SvgIconAsset({
    id: 'ui-i3-columns-split',
    specimenCode: 'UI-31',
    nameJa: '2カラム分割画面',
    nameEn: 'Split Columns View',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['カラム', '分割', 'レイアウト', '2列', '比較', 'columns', 'split', 'layout'],
    description: '左右2ペインに均等分割されたウィンドウ枠でマルチカラム表示を示すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 4.2, width: 8.6, height: 15.6, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 4.2, width: 17.2, height: 15.6, rx: 2.2 }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 4.2, x2: 12, y2: 19.8 }),
    ],
  }),

  // UI-32 — 参考: icons0.dev (lucide/panel-bottom)
  new SvgIconAsset({
    id: 'ui-i3-panel-bottom',
    specimenCode: 'UI-32',
    nameJa: 'ボトムドロワー枠',
    nameEn: 'Bottom Drawer Panel',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['ドロワー', 'ボトムシート', '下部パネル', 'コンソール', 'UI', 'panel', 'bottom', 'drawer'],
    description: '画面下部に展開する補助パネル領域を明快に区切ったボトムドロワーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 14.4, width: 17.2, height: 5.4, rx: 1.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 4.2, width: 17.2, height: 15.6, rx: 2.2 }),
      new SvgPrimitiveNode('line', { x1: 3.4, y1: 14.4, x2: 20.6, y2: 14.4 }),
      new SvgPrimitiveNode('line', { x1: 9.6, y1: 17.1, x2: 14.4, y2: 17.1 }),
    ],
  }),

  // UI-33 — 参考: icons0.dev (lucide/grip-vertical)
  new SvgIconAsset({
    id: 'ui-i3-grip-handle',
    specimenCode: 'UI-33',
    nameJa: 'ドラッグ並び替えグリップ',
    nameEn: 'Drag Grip Handle',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['ドラッグ', '並び替え', 'ハンドル', 'グリップ', '移動', 'grip', 'drag', 'reorder'],
    description: '2列×3段の等間隔ドットでドラッグ＆ドロップの掴みどころを示すグリップSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5.6, y: 3.4, width: 12.8, height: 17.2, rx: 3.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 6.8, r: 1.1 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 14.8, cy: 6.8, r: 1.1 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 12, r: 1.1 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 14.8, cy: 12, r: 1.1 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 17.2, r: 1.1 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 14.8, cy: 17.2, r: 1.1 }, 'solidFill'),
    ],
  }),

  // UI-34 — 参考: icons0.dev (lucide/mouse)
  new SvgIconAsset({
    id: 'ui-i3-mouse-scroll',
    specimenCode: 'UI-34',
    nameJa: 'スクロールマウス',
    nameEn: 'Scroll Wheel Mouse',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['マウス', 'スクロール', 'ホイール', '操作', '誘導', 'mouse', 'scroll', 'wheel'],
    description: '滑らかなカプセル筐体と中央スクロールホイールで画面送り操作を示すマウスSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 6.4, y: 3.2, width: 11.2, height: 17.6, rx: 5.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 6.4, y: 3.2, width: 11.2, height: 17.6, rx: 5.6 }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 6.8, x2: 12, y2: 10.6 }),
    ],
  }),

  // UI-35 — 参考: icons0.dev (lucide/list-tree)
  new SvgIconAsset({
    id: 'ui-i3-list-tree',
    specimenCode: 'UI-35',
    nameJa: '階層ツリーリスト',
    nameEn: 'Hierarchy Tree List',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['ツリー', '階層', 'ディレクトリ', 'リスト', '構成', 'tree', 'hierarchy', 'list'],
    description: '親ノードから枝分かれして子項目へ繋がる構造を明快に描いたツリーリストSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.6, y: 4.4, width: 4.8, height: 4.8, rx: 1.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.6 9.4V16.8A1.8 1.8 0 0 0 7.4 18.6H10.4' }),
      new SvgPrimitiveNode('path', { d: 'M5.6 12.2H10.4' }),
      new SvgPrimitiveNode('line', { x1: 10.6, y1: 6.6, x2: 20.4, y2: 6.6 }),
      new SvgPrimitiveNode('line', { x1: 12.6, y1: 12.2, x2: 20.4, y2: 12.2 }),
      new SvgPrimitiveNode('line', { x1: 12.6, y1: 18.6, x2: 18.8, y2: 18.6 }),
      new SvgPrimitiveNode('rect', { x: 3.8, y: 4.6, width: 3.8, height: 3.8, rx: 1 }),
    ],
  }),

  // UI-36 — 参考: icons0.dev (lucide/app-window)
  new SvgIconAsset({
    id: 'ui-i3-app-window',
    specimenCode: 'UI-36',
    nameJa: 'アプリウィンドウ枠',
    nameEn: 'App Window Frame',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['ウィンドウ', 'ブラウザ', 'アプリ', '画面', '枠', 'window', 'browser', 'app'],
    description: 'タイトルバーと3つの操作ドットを備えたデスクトップアプリ画面ウィンドウSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.2 6.2A2.2 2.2 0 0 1 5.4 4H18.6A2.2 2.2 0 0 1 20.8 6.2V8.8H3.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.2, y: 4, width: 17.6, height: 16, rx: 2.2 }),
      new SvgPrimitiveNode('line', { x1: 3.2, y1: 8.8, x2: 20.8, y2: 8.8 }),
      new SvgPrimitiveNode('circle', { cx: 6.2, cy: 6.4, r: 0.75 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 8.8, cy: 6.4, r: 0.75 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 11.4, cy: 6.4, r: 0.75 }, 'solidFill'),
    ],
  }),

  // =========================================================================
  // テクノロジー (TC-31 〜 TC-36: 6点)
  // =========================================================================

  // TC-31 — 参考: icons0.dev (lucide/microchip)
  new SvgIconAsset({
    id: 'tech-i3-microchip',
    specimenCode: 'TC-31',
    nameJa: '集積マイクロチップ',
    nameEn: 'Integrated Microchip',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['マイクロチップ', '半導体', 'IC', '基板', 'ハードウェア', 'microchip', 'silicon', 'ic'],
    description: '縦長パッケージの両側面から等間隔ピンが伸びる半導体ICマイクロチップSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 7.2, y: 3.4, width: 9.6, height: 17.2, rx: 1.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 7.2, y: 3.4, width: 9.6, height: 17.2, rx: 1.8 }),
      new SvgPrimitiveNode('path', { d: 'M10.2 3.4A1.8 1.8 0 0 0 13.8 3.4' }),
      new SvgPrimitiveNode('path', { d: 'M4.2 7H7.2M4.2 10.4H7.2M4.2 13.6H7.2M4.2 17H7.2' }),
      new SvgPrimitiveNode('path', { d: 'M16.8 7H19.8M16.8 10.4H19.8M16.8 13.6H19.8M16.8 17H19.8' }),
    ],
  }),

  // TC-32 — 参考: icons0.dev (lucide/git-merge)
  new SvgIconAsset({
    id: 'tech-i3-git-merge',
    specimenCode: 'TC-32',
    nameJa: 'Gitブランチ統合',
    nameEn: 'Git Branch Merge',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['Git', 'マージ', '統合', 'ブランチ', '開発', 'git', 'merge', 'pull-request'],
    description: '分岐した機能ブランチがメインラインへ滑らかに合流するGitマージSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 6.8, cy: 6.2, r: 2.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 17.2, cy: 17.8, r: 2.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 6.8, cy: 6.2, r: 2.6 }),
      new SvgPrimitiveNode('circle', { cx: 17.2, cy: 17.8, r: 2.6 }),
      new SvgPrimitiveNode('line', { x1: 6.8, y1: 8.8, x2: 6.8, y2: 20.4 }),
      new SvgPrimitiveNode('path', { d: 'M6.8 8.8C6.8 14.2 10.2 17.8 14.6 17.8' }),
    ],
  }),

  // TC-33 — 参考: icons0.dev (lucide/webcam)
  new SvgIconAsset({
    id: 'tech-i3-webcam',
    specimenCode: 'TC-33',
    nameJa: 'デスクトップWebカメラ',
    nameEn: 'Desktop Webcam',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['Webカメラ', 'オンライン会議', '撮影', '配信', 'レンズ', 'webcam', 'camera', 'stream'],
    description: '球体ハウジングの中央に多層レンズを備えたスタンド付きWebカメラSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 10, r: 6.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 10, r: 6.4 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 10, r: 2.6 }),
      new SvgPrimitiveNode('path', { d: 'M12 16.4V20M7.4 20H16.6' }),
    ],
  }),

  // TC-34 — 参考: icons0.dev (lucide/ethernet-port)
  new SvgIconAsset({
    id: 'tech-i3-ethernet-port',
    specimenCode: 'TC-34',
    nameJa: 'LANイーサネット端子',
    nameEn: 'Ethernet LAN Port',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['LAN', 'イーサネット', '有線', 'ネットワーク', 'ポート', 'ethernet', 'rj45', 'lan'],
    description: 'RJ45ソケットの階段状切り欠きと4本コンタクトピンを精密に描いたLANポートSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.4 6.2A1.8 1.8 0 0 1 6.2 4.4H17.8A1.8 1.8 0 0 1 19.6 6.2V14.4A1.8 1.8 0 0 1 17.8 16.2H15.6L14.2 19.2H9.8L8.4 16.2H6.2A1.8 1.8 0 0 1 4.4 14.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.4 6.2A1.8 1.8 0 0 1 6.2 4.4H17.8A1.8 1.8 0 0 1 19.6 6.2V14.4A1.8 1.8 0 0 1 17.8 16.2H15.6L14.2 19.2H9.8L8.4 16.2H6.2A1.8 1.8 0 0 1 4.4 14.4Z' }),
      new SvgPrimitiveNode('line', { x1: 8.2, y1: 8, x2: 8.2, y2: 10.6 }),
      new SvgPrimitiveNode('line', { x1: 10.7, y1: 8, x2: 10.7, y2: 10.6 }),
      new SvgPrimitiveNode('line', { x1: 13.3, y1: 8, x2: 13.3, y2: 10.6 }),
      new SvgPrimitiveNode('line', { x1: 15.8, y1: 8, x2: 15.8, y2: 10.6 }),
    ],
  }),

  // TC-35 — 参考: icons0.dev (lucide/hdmi-port)
  new SvgIconAsset({
    id: 'tech-i3-hdmi-port',
    specimenCode: 'TC-35',
    nameJa: 'HDMI映像出力端子',
    nameEn: 'HDMI Video Port',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['HDMI', '映像', 'ディスプレイ', '出力', '端子', 'hdmi', 'port', 'display'],
    description: '下部コーナーを切り落とした台形ソケットと中央接点バーで表すHDMI端子SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.2 8.4A1.2 1.2 0 0 1 4.4 7.2H19.6A1.2 1.2 0 0 1 20.8 8.4V12.8L18.4 16.2A1.2 1.2 0 0 1 17.4 16.8H6.6A1.2 1.2 0 0 1 5.6 16.2L3.2 12.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.2 8.4A1.2 1.2 0 0 1 4.4 7.2H19.6A1.2 1.2 0 0 1 20.8 8.4V12.8L18.4 16.2A1.2 1.2 0 0 1 17.4 16.8H6.6A1.2 1.2 0 0 1 5.6 16.2L3.2 12.8Z' }),
      new SvgPrimitiveNode('line', { x1: 7.4, y1: 12, x2: 16.6, y2: 12 }),
    ],
  }),

  // TC-36 — 参考: icons0.dev (tabler/drone)
  new SvgIconAsset({
    id: 'tech-i3-drone-uav',
    specimenCode: 'TC-36',
    nameJa: '飛行ドローン機体',
    nameEn: 'Autonomous Drone',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['ドローン', 'UAV', '空撮', 'ロボティクス', '配送', 'drone', 'quadcopter', 'uav'],
    description: 'X字アームの四隅に高速ローターを備えた自律飛行クアッドコプタードローンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 9.4, y: 9.4, width: 5.2, height: 5.2, rx: 1.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 9.4, y: 9.4, width: 5.2, height: 5.2, rx: 1.4 }),
      new SvgPrimitiveNode('path', { d: 'M9.6 9.6L6.4 6.4M14.4 9.6L17.6 6.4M9.6 14.4L6.4 17.6M14.4 14.4L17.6 17.6' }),
      new SvgPrimitiveNode('circle', { cx: 6.4, cy: 6.4, r: 2.6 }),
      new SvgPrimitiveNode('circle', { cx: 17.6, cy: 6.4, r: 2.6 }),
      new SvgPrimitiveNode('circle', { cx: 6.4, cy: 17.6, r: 2.6 }),
      new SvgPrimitiveNode('circle', { cx: 17.6, cy: 17.6, r: 2.6 }),
    ],
  }),

  // =========================================================================
  // セキュリティ・ファイル (SC-30 〜 SC-36: 7点)
  // =========================================================================

  // SC-30 — 参考: icons0.dev (lucide/file-archive)
  new SvgIconAsset({
    id: 'sec-i3-file-archive',
    specimenCode: 'SC-30',
    nameJa: 'ZIP圧縮アーカイブ',
    nameEn: 'ZIP Archive File',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['ZIP', '圧縮', 'アーカイブ', 'ファイル', 'バックアップ', 'archive', 'zip', 'compress'],
    description: '中央にジッパー歯が並ぶ書類シルエットで圧縮アーカイブを表すZIPファイルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6 3.2H14.2L18.8 7.8V19.2A1.6 1.6 0 0 1 17.2 20.8H6.8A1.6 1.6 0 0 1 5.2 19.2V4.8A1.6 1.6 0 0 1 6.8 3.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14 3.2H6.8A1.6 1.6 0 0 0 5.2 4.8V19.2A1.6 1.6 0 0 0 6.8 20.8H17.2A1.6 1.6 0 0 0 18.8 19.2V8Z' }),
      new SvgPrimitiveNode('path', { d: 'M14 3.2V8H18.8' }),
      new SvgPrimitiveNode('path', { d: 'M10 7.4V7.6M10 10.4V10.6M10 13.4V13.6' }),
      new SvgPrimitiveNode('rect', { x: 8.8, y: 15.6, width: 2.4, height: 3, rx: 0.7 }),
    ],
  }),

  // SC-31 — 参考: icons0.dev (lucide/folder-lock)
  new SvgIconAsset({
    id: 'sec-i3-folder-lock',
    specimenCode: 'SC-31',
    nameJa: '施錠ロックフォルダ',
    nameEn: 'Locked Folder',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['ロックフォルダ', '機密', '保護', 'アクセス制御', '鍵', 'folder', 'lock', 'private'],
    description: '機密ファイル格納フォルダの右下に小さな南京錠を重ねた保護フォルダSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.4 6.6A1.8 1.8 0 0 1 5.2 4.8H9.2L11 7H18.8A1.8 1.8 0 0 1 20.6 8.8V11.2H15.2A2.4 2.4 0 0 0 12.8 13.6V19.2H5.2A1.8 1.8 0 0 1 3.4 17.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.4 19.2H5.2A1.8 1.8 0 0 1 3.4 17.4V6.6A1.8 1.8 0 0 1 5.2 4.8H9.2L11 7H18.8A1.8 1.8 0 0 1 20.6 8.8V10.4' }),
      new SvgPrimitiveNode('rect', { x: 13.8, y: 15, width: 6.8, height: 5, rx: 1.1 }),
      new SvgPrimitiveNode('path', { d: 'M15.4 15V13.4A1.8 1.8 0 0 1 19 13.4V15' }),
    ],
  }),

  // SC-32 — 参考: icons0.dev (lucide/id-card)
  new SvgIconAsset({
    id: 'sec-i3-id-card',
    specimenCode: 'SC-32',
    nameJa: '社員証IDアクセス',
    nameEn: 'ID Access Card',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['社員証', 'IDカード', '入館証', '本人確認', 'KYC', 'id', 'card', 'badge'],
    description: '顔写真シルエットと認証コードラインを収めた横型セキュリティIDカードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.2, y: 5.2, width: 17.6, height: 13.6, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.2, y: 5.2, width: 17.6, height: 13.6, rx: 2.2 }),
      new SvgPrimitiveNode('circle', { cx: 8.6, cy: 10.6, r: 1.8 }),
      new SvgPrimitiveNode('path', { d: 'M6 15.4A2.8 2.8 0 0 1 11.2 15.4' }),
      new SvgPrimitiveNode('line', { x1: 13.8, y1: 10, x2: 18, y2: 10 }),
      new SvgPrimitiveNode('line', { x1: 13.8, y1: 13.4, x2: 17, y2: 13.4 }),
    ],
  }),

  // SC-33 — 参考: icons0.dev (lucide/file-check-2)
  new SvgIconAsset({
    id: 'sec-i3-file-check',
    specimenCode: 'SC-33',
    nameJa: '検証済み安全ファイル',
    nameEn: 'Verified Safe File',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['検証済み', '安全ファイル', 'チェック', '承認', '書類', 'file', 'verified', 'check'],
    description: '角折れドキュメントに承認チェックマークを刻んだ検証済み安全ファイルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.6 4.8A1.6 1.6 0 0 1 7.2 3.2H14.2L18.8 7.8V19.2A1.6 1.6 0 0 1 17.2 20.8H7.2A1.6 1.6 0 0 1 5.6 19.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.6 12.2V4.8A1.6 1.6 0 0 1 7.2 3.2H14.2L18.8 7.8V19.2A1.6 1.6 0 0 1 17.2 20.8H11.4' }),
      new SvgPrimitiveNode('path', { d: 'M14 3.2V8H18.8' }),
      new SvgPrimitiveNode('path', { d: 'M3.8 17.2L6.2 19.6L10.6 14.8' }),
    ],
  }),

  // SC-34 — 参考: icons0.dev (lucide/eye-off)
  new SvgIconAsset({
    id: 'sec-i3-eye-hidden',
    specimenCode: 'SC-34',
    nameJa: 'パスワード非表示目',
    nameEn: 'Hidden Password Eye',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['非表示', 'マスク', 'パスワード', 'プライバシー', '目隠し', 'eye-off', 'hide', 'mask'],
    description: '斜めスラッシュで視線を遮りパスワードや機密値の非表示状態を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.2 12C5.2 7.8 8.4 6 12 6C15.6 6 18.8 7.8 20.8 12C18.8 16.2 15.6 18 12 18C8.4 18 5.2 16.2 3.2 12Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9.0 6.4A7.8 7.8 0 0 1 12 6C15.8 6 18.9 8.1 20.8 12A13.6 13.6 0 0 1 17.6 15.0' }),
      new SvgPrimitiveNode('path', { d: 'M6.4 9.0A13.6 13.6 0 0 0 3.2 12C5.1 15.9 8.2 18 12 18A7.6 7.6 0 0 0 15.0 17.6' }),
      new SvgPrimitiveNode('path', { d: 'M10.1 10.1A2.6 2.6 0 0 0 13.9 13.9' }),
      new SvgPrimitiveNode(
        'line',
        { x1: 3.6, y1: 3.6, x2: 20.4, y2: 20.4, stroke: GLOBAL_THEME.svgMotifColors.rainbowRed },
        'customStroke'
      ),
    ],
  }),

  // SC-35 — 参考: icons0.dev (lucide/brick-wall)
  new SvgIconAsset({
    id: 'sec-i3-firewall-wall',
    specimenCode: 'SC-35',
    nameJa: 'ファイアウォール防御壁',
    nameEn: 'Firewall Defense Wall',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['ファイアウォール', '防御壁', 'レンガ', 'セキュリティ', '遮断', 'firewall', 'brick', 'wall'],
    description: '互い違いに積み上げた堅牢なレンガ目地でネットワーク防御壁を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 4.2, width: 17.2, height: 15.6, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 4.2, width: 17.2, height: 15.6, rx: 2 }),
      new SvgPrimitiveNode('line', { x1: 3.4, y1: 9.4, x2: 20.6, y2: 9.4 }),
      new SvgPrimitiveNode('line', { x1: 3.4, y1: 14.6, x2: 20.6, y2: 14.6 }),
      new SvgPrimitiveNode('path', { d: 'M12 4.2V9.4M8.2 9.4V14.6M15.8 9.4V14.6M12 14.6V19.8' }),
    ],
  }),

  // SC-36 — 参考: icons0.dev (lucide/shredder)
  new SvgIconAsset({
    id: 'sec-i3-shredder-doc',
    specimenCode: 'SC-36',
    nameJa: '機密シュレッダー',
    nameEn: 'Document Shredder',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['シュレッダー', '破棄', '完全削除', '機密書類', '廃棄', 'shredder', 'destroy', 'wipe'],
    description: 'スロットに吸い込まれる書類と細断される短冊紙片で表す機密破棄シュレッダーSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.6 3.4H14L17.4 6.8V12.4H6.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.6 12.4V4.8A1.4 1.4 0 0 1 8 3.4H14L17.4 6.8V12.4' }),
      new SvgPrimitiveNode('path', { d: 'M13.8 3.4V7H17.4' }),
      new SvgPrimitiveNode('line', { x1: 3.4, y1: 12.4, x2: 20.6, y2: 12.4 }),
      new SvgPrimitiveNode('line', { x1: 6.4, y1: 15.4, x2: 6.4, y2: 19.6 }),
      new SvgPrimitiveNode('line', { x1: 10.1, y1: 15.4, x2: 10.1, y2: 20.4 }),
      new SvgPrimitiveNode('line', { x1: 13.9, y1: 15.4, x2: 13.9, y2: 19.4 }),
      new SvgPrimitiveNode('line', { x1: 17.6, y1: 15.4, x2: 17.6, y2: 20.2 }),
    ],
  }),

  // =========================================================================
  // クリエイティブ・造形 (CR-29 〜 CR-35: 7点)
  // =========================================================================

  // CR-29 — 参考: icons0.dev (lucide/pencil-ruler)
  new SvgIconAsset({
    id: 'creative-i3-pencil-ruler',
    specimenCode: 'CR-29',
    nameJa: '設計ペン＆定規',
    nameEn: 'Design Pencil & Ruler',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['製図', '設計', '鉛筆', '定規', 'デザイン', 'pencil', 'ruler', 'drafting'],
    description: '斜めに交差する目盛り定規とシャープ鉛筆で精密なデザイン設計を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.8 3.4L20.6 17.2L17.2 20.6L3.4 6.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.6 10.2L17.2 13.8M10.2 13.6L6.6 10M3.8 6.8L6.8 3.8L20.2 17.2L17.2 20.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M14.4 6.4L17.6 3.2L20.8 6.4L9.2 18L4.2 19.8L6 14.8Z' }),
    ],
  }),

  // CR-30 — 参考: icons0.dev (lucide/flip-horizontal-2)
  new SvgIconAsset({
    id: 'creative-i3-flip-mirror',
    specimenCode: 'CR-30',
    nameJa: '水平ミラー反転',
    nameEn: 'Horizontal Flip Mirror',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['反転', 'ミラー', '対称', '左右反転', '変形', 'flip', 'mirror', 'symmetry'],
    description: '中央破線軸を挟んで左右に対称配置された2つの三角形で水平反転を示すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.6 6.4L9.2 12L3.6 17.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.6 6.4L9.2 12L3.6 17.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M20.4 6.4L14.8 12L20.4 17.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 4V6.4M12 10.8V13.2M12 17.6V20' }),
    ],
  }),

  // CR-31 — 参考: icons0.dev (lucide/rotate-ccw-square)
  new SvgIconAsset({
    id: 'creative-i3-canvas-rotate',
    specimenCode: 'CR-31',
    nameJa: 'キャンバス回転ツール',
    nameEn: 'Canvas Rotate Tool',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['回転', 'キャンバス', '反時計回り', '画像編集', '角度', 'rotate', 'canvas', 'turn'],
    description: '角丸アートボードの上辺を左回転矢印が周回するキャンバス回転ツールSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5, y: 6.4, width: 14, height: 13.8, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19 10.6V18A2.2 2.2 0 0 1 16.8 20.2H7.2A2.2 2.2 0 0 1 5 18V8.6A2.2 2.2 0 0 1 7.2 6.4H14.6' }),
      new SvgPrimitiveNode('path', { d: 'M14.6 6.4L12 3.8M14.6 6.4L12 9' }),
    ],
  }),

  // CR-32 — 参考: icons0.dev (lucide/align-center-horizontal)
  new SvgIconAsset({
    id: 'creative-i3-center-align',
    specimenCode: 'CR-32',
    nameJa: 'オブジェクト中央整列',
    nameEn: 'Center Align Tool',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['整列', '中央揃え', '配置', 'ガイド', 'レイアウト', 'align', 'center', 'arrange'],
    description: '水平基準ガイド線の上に大小2つの矩形要素を垂直中央揃えした整列ツールSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5.4, y: 5.2, width: 4.8, height: 13.6, rx: 1.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 13.8, y: 7.4, width: 4.8, height: 9.2, rx: 1.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 2.8, y1: 12, x2: 21.2, y2: 12 }),
      new SvgPrimitiveNode('rect', { x: 5.4, y: 5.2, width: 4.8, height: 13.6, rx: 1.2 }),
      new SvgPrimitiveNode('rect', { x: 13.8, y: 7.4, width: 4.8, height: 9.2, rx: 1.2 }),
    ],
  }),

  // CR-33 — 参考: icons0.dev (lucide/type)
  new SvgIconAsset({
    id: 'creative-i3-typography',
    specimenCode: 'CR-33',
    nameJa: 'タイポグラフィ文字組',
    nameEn: 'Typography Letter T',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['文字', 'フォント', 'タイポグラフィ', 'テキスト', '書体', 'typography', 'font', 'text'],
    description: '端正なセリフ脚を持つ大文字Tでフォント設定や文字組デザインを象徴するSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 2.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.2 7.4V5.2H18.8V7.4' }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 5.2, x2: 12, y2: 18.8 }),
      new SvgPrimitiveNode('line', { x1: 9.2, y1: 18.8, x2: 14.8, y2: 18.8 }),
    ],
  }),

  // CR-34 — 参考: icons0.dev (lucide/image-plus)
  new SvgIconAsset({
    id: 'creative-i3-image-plus',
    specimenCode: 'CR-34',
    nameJa: '画像レイヤー追加',
    nameEn: 'Add Image Layer',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['画像追加', '写真', 'アップロード', 'メディア', 'ギャラリー', 'image', 'photo', 'add'],
    description: '風景サムネイル枠の右上にプラス記号を添えた画像追加・アップロードSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.4 16.4L9.2 11.6L13.4 15.8L16.2 13L19.6 16.4V18.4A1.6 1.6 0 0 1 18 20H6A1.6 1.6 0 0 1 4.4 18.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.6 12.2V18A2 2 0 0 1 17.6 20H6A2 2 0 0 1 4 18V6.4A2 2 0 0 1 6 4.4H11.8' }),
      new SvgPrimitiveNode('circle', { cx: 8.6, cy: 8.8, r: 1.4 }),
      new SvgPrimitiveNode('path', { d: 'M4.4 16.6L9.2 11.8L14 16.6L16.4 14.2L19.6 17.4' }),
      new SvgPrimitiveNode('path', { d: 'M17.4 3.4V8.6M14.8 6H20' }),
    ],
  }),

  // CR-35 — 参考: icons0.dev (lucide/contrast)
  new SvgIconAsset({
    id: 'creative-i3-contrast',
    specimenCode: 'CR-35',
    nameJa: '明暗コントラスト調整',
    nameEn: 'Contrast Balance',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['コントラスト', '明暗', '階調', '色調補正', 'ダークモード', 'contrast', 'tone', 'balance'],
    description: '真円の右半分を塗りつぶした幾何学バイナリ構造で明暗コントラストを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.4A8.6 8.6 0 0 1 12 20.6Z' }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.6 }),
      new SvgPrimitiveNode('path', { d: 'M12 3.4A8.6 8.6 0 0 0 12 20.6Z' }, 'duotoneFill'),
    ],
  }),
];
