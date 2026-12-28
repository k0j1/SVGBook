import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev のオープンソースアイコン群を題材に、
 * UI・ナビゲーション / テクノロジー / 安全・管理 / デザインの4カテゴリー各10点（計40点）を
 * 24×24 デュオトーン設計のオリジナルSVGとしてゼロから再構築したコレクション。
 */
export const ICONS0_UI_TECH_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // UI・ナビゲーション (UI-12 〜 UI-21)
  // =========================================================================

  // UI-12 — 参考: icons0.dev (lucide/search)
  new SvgIconAsset({
    id: 'ui-i0-search-lens',
    specimenCode: 'UI-12',
    nameJa: '虫眼鏡サーチ',
    nameEn: 'Search Magnifier',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['検索', '虫眼鏡', 'サーチ', '探す', 'ズーム', 'search', 'magnifier', 'find'],
    description: '光学レンズの光沢弧と太めグリップで構成した視認性の高い検索用虫眼鏡SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 10.6, cy: 10.6, r: 6.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 10.6, cy: 10.6, r: 6.4 }),
      new SvgPrimitiveNode('path', { d: 'M8.2 7.8A3.8 3.8 0 0 1 12.6 7.4' }),
      new SvgPrimitiveNode('path', { d: 'M15.4 15.4L20.4 20.4' }),
    ],
  }),

  // UI-13 — 参考: icons0.dev (lucide/house)
  new SvgIconAsset({
    id: 'ui-i0-home-hearth',
    specimenCode: 'UI-13',
    nameJa: 'ホームベース',
    nameEn: 'Home Base',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['ホーム', '家', 'トップ', 'スタート', '玄関', 'home', 'house', 'main'],
    description: '切妻屋根と小さな煙突・アーチ扉で温かみを添えたトップ画面用ホームSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.2 10.6L12 4.8L18.8 10.6V19.6H5.2V10.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.2 11.4L12 4.2L20.8 11.4' }),
      new SvgPrimitiveNode('path', { d: 'M5.4 10.2V19.4A1 1 0 0 0 6.4 20.4H17.6A1 1 0 0 0 18.6 19.4V10.2' }),
      new SvgPrimitiveNode('path', { d: 'M9.8 20.4V14.8A2.2 2.2 0 0 1 14.2 14.8V20.4' }),
      new SvgPrimitiveNode('path', { d: 'M16.2 7.4V4.8H18.4V9.2' }),
    ],
  }),

  // UI-14 — 参考: icons0.dev (lucide/menu)
  new SvgIconAsset({
    id: 'ui-i0-nav-drawer-menu',
    specimenCode: 'UI-14',
    nameJa: 'ドロワーメニュー',
    nameEn: 'Drawer Menu',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['メニュー', 'ハンバーガー', 'ナビ', '一覧', 'ドロワー', 'menu', 'drawer', 'nav'],
    description: '長さの異なる3段バーとソフトフレームで軽快な開閉操作を示すメニューSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.2, y: 4.2, width: 17.6, height: 15.6, rx: 3.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 6.2, y1: 8.2, x2: 17.8, y2: 8.2 }),
      new SvgPrimitiveNode('line', { x1: 6.2, y1: 12, x2: 15.2, y2: 12 }),
      new SvgPrimitiveNode('line', { x1: 6.2, y1: 15.8, x2: 17.8, y2: 15.8 }),
    ],
  }),

  // UI-15 — 参考: icons0.dev (lucide/pin)
  new SvgIconAsset({
    id: 'ui-i0-push-pin',
    specimenCode: 'UI-15',
    nameJa: 'ピン留め固定',
    nameEn: 'Push Pin',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['ピン', '固定', '画鋲', 'トップ固定', '注目', 'pin', 'tack', 'sticky'],
    description: 'ヘッドとテーパー胴部・鋭い針先で構成した要素の固定表示用ピンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8.4 4.2H15.6L14.4 9.8L17.4 13.6H6.6L9.6 9.8L8.4 4.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8 4.2H16M9.6 4.2L9.2 9.6L6.4 13.6H17.6L14.8 9.6L14.4 4.2' }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 13.6, x2: 12, y2: 20.6 }),
    ],
  }),

  // UI-16 — 参考: icons0.dev (lucide/maximize-2)
  new SvgIconAsset({
    id: 'ui-i0-expand-viewport',
    specimenCode: 'UI-16',
    nameJa: '全画面ズーム展開',
    nameEn: 'Expand Viewport',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['拡大', 'フルスクリーン', '全画面', 'リサイズ', '展開', 'maximize', 'expand', 'fullscreen'],
    description: '対角2方向へ広がる矢印と中央プレビュー枠で全画面切替を表現する展開SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 6.4, y: 6.4, width: 11.2, height: 11.2, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.2 4.2H19.8V9.8M19.6 4.4L13.8 10.2' }),
      new SvgPrimitiveNode('path', { d: 'M9.8 19.8H4.2V14.2M4.4 19.6L10.2 13.8' }),
    ],
  }),

  // UI-17 — 参考: icons0.dev (lucide/download)
  new SvgIconAsset({
    id: 'ui-i0-download-tray',
    specimenCode: 'UI-17',
    nameJa: 'ダウンロード保存',
    nameEn: 'Download Tray',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['ダウンロード', '保存', '取得', 'トレイ', '出力', 'download', 'save', 'export'],
    description: '受け皿トレイと真下へ落ちる矢印で構成したファイル保存用ダウンロードSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.2 15.2H19.8V18.4A1.8 1.8 0 0 1 18 20.2H6A1.8 1.8 0 0 1 4.2 18.4V15.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.2 14.6V18.2A2 2 0 0 0 6.2 20.2H17.8A2 2 0 0 0 19.8 18.2V14.6' }),
      new SvgPrimitiveNode('path', { d: 'M12 3.8V14.2M8.2 10.6L12 14.4L15.8 10.6' }),
    ],
  }),

  // UI-18 — 参考: icons0.dev (lucide/upload)
  new SvgIconAsset({
    id: 'ui-i0-upload-tray',
    specimenCode: 'UI-18',
    nameJa: 'アップロード送信',
    nameEn: 'Upload Tray',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['アップロード', '送信', '投稿', '取り込み', 'クラウド', 'upload', 'import', 'publish'],
    description: 'ドックから上方へ力強く立ち上がる矢印でファイル送信を表すアップロードSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.2 15.2H19.8V18.4A1.8 1.8 0 0 1 18 20.2H6A1.8 1.8 0 0 1 4.2 18.4V15.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.2 14.6V18.2A2 2 0 0 0 6.2 20.2H17.8A2 2 0 0 0 19.8 18.2V14.6' }),
      new SvgPrimitiveNode('path', { d: 'M12 14.4V4.2M8.2 7.8L12 4L15.8 7.8' }),
    ],
  }),

  // UI-19 — 参考: icons0.dev (lucide/layout-dashboard)
  new SvgIconAsset({
    id: 'ui-i0-dashboard-tiles',
    specimenCode: 'UI-19',
    nameJa: 'ダッシュボード画面',
    nameEn: 'Dashboard Tiles',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['ダッシュボード', 'レイアウト', 'パネル', '管理画面', 'グリッド', 'dashboard', 'layout', 'overview'],
    description: '大小4枚のウィジェットカードを黄金比バランスで配置したダッシュボードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.6, y: 3.6, width: 7.4, height: 9.4, rx: 1.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.6, y: 3.6, width: 7.4, height: 9.4, rx: 1.8 }),
      new SvgPrimitiveNode('rect', { x: 13.4, y: 3.6, width: 7, height: 5.4, rx: 1.6 }),
      new SvgPrimitiveNode('rect', { x: 13.4, y: 11.4, width: 7, height: 9, rx: 1.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 13.4, y: 11.4, width: 7, height: 9, rx: 1.8 }),
      new SvgPrimitiveNode('rect', { x: 3.6, y: 15.2, width: 7.4, height: 5.2, rx: 1.6 }),
    ],
  }),

  // UI-20 — 参考: icons0.dev (lucide/panel-left-open)
  new SvgIconAsset({
    id: 'ui-i0-sidebar-open',
    specimenCode: 'UI-20',
    nameJa: 'サイドパネル展開',
    nameEn: 'Sidebar Panel Open',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['サイドバー', 'パネル', '展開', '開閉', 'レイアウト', 'sidebar', 'panel', 'drawer'],
    description: '左ナビ領域のデュオトーン塗りと展開シェブロンで操作方向を明示するパネルSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 4.2, width: 5.8, height: 15.6, rx: 1.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 4.2, width: 17.2, height: 15.6, rx: 2.4 }),
      new SvgPrimitiveNode('line', { x1: 9.2, y1: 4.2, x2: 9.2, y2: 19.8 }),
      new SvgPrimitiveNode('path', { d: 'M13.4 9.2L16.2 12L13.4 14.8' }),
    ],
  }),

  // UI-21 — 参考: icons0.dev (lucide/list-checks)
  new SvgIconAsset({
    id: 'ui-i0-checklist-done',
    specimenCode: 'UI-21',
    nameJa: '完了チェックリスト',
    nameEn: 'Completed Checklist',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['チェックリスト', 'タスク', '完了', 'ToDo', '確認', 'checklist', 'tasks', 'todo'],
    description: 'グリーンチェック記号と3段のタスク行で進捗達成を爽やかに表すリストSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 4, width: 17.2, height: 16, rx: 2.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.6 8.2L7.2 9.8L9.8 6.8', stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M5.6 15.6L7.2 17.2L9.8 14.2', stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
      new SvgPrimitiveNode('line', { x1: 12.2, y1: 8.2, x2: 18.8, y2: 8.2 }),
      new SvgPrimitiveNode('line', { x1: 12.2, y1: 12, x2: 18.8, y2: 12 }),
      new SvgPrimitiveNode('line', { x1: 12.2, y1: 15.8, x2: 17.4, y2: 15.8 }),
    ],
  }),

  // =========================================================================
  // テクノロジー (TC-12 〜 TC-21)
  // =========================================================================

  // TC-12 — 参考: icons0.dev (lucide/wifi)
  new SvgIconAsset({
    id: 'tech-i0-wifi-signal',
    specimenCode: 'TC-12',
    nameJa: 'Wi-Fiワイヤレス波',
    nameEn: 'Wi-Fi Signal',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['Wi-Fi', '無線', '電波', 'ネット接続', 'ワイヤレス', 'wifi', 'wireless', 'signal'],
    description: '中心ノードから同心円状に広がる3重の無線ウェーブを描いたWi-Fi接続SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.2 9.2A13.6 13.6 0 0 1 20.8 9.2L12 18.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.2 9.2A13.4 13.4 0 0 1 20.8 9.2' }),
      new SvgPrimitiveNode('path', { d: 'M6.4 12.6A8.8 8.8 0 0 1 17.6 12.6' }),
      new SvgPrimitiveNode('path', { d: 'M9.2 15.6A4.6 4.6 0 0 1 14.8 15.6' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 18.8, r: 1.3 }, 'solidFill'),
    ],
  }),

  // TC-13 — 参考: icons0.dev (lucide/bluetooth)
  new SvgIconAsset({
    id: 'tech-i0-bluetooth-pair',
    specimenCode: 'TC-13',
    nameJa: 'Bluetoothペアリング',
    nameEn: 'Bluetooth Pairing',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['Bluetooth', 'ペアリング', '近距離無線', '接続', 'デバイス', 'bluetooth', 'pair', 'wireless'],
    description: 'ルーン幾何学の交差ラインと左右3重の無線ウェーブで接続状態を示すBluetooth SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 4.2L15.8 8.2L12 12L15.8 15.8L12 19.8V4.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.6 7.8L15.8 15.6L12 19.8V4.2L15.8 8.4L8.6 16.2' }),
      new SvgPrimitiveNode('path', { d: 'M17.2 9.8A3.2 3.2 0 0 1 17.2 14.2' }),
      new SvgPrimitiveNode('path', { d: 'M19.2 8.2A5.2 5.2 0 0 1 19.2 15.8' }),
      new SvgPrimitiveNode('path', { d: 'M21.2 6.6A7.2 7.2 0 0 1 21.2 17.4' }),
      new SvgPrimitiveNode('path', { d: 'M6.8 9.8A3.2 3.2 0 0 0 6.8 14.2' }),
      new SvgPrimitiveNode('path', { d: 'M4.8 8.2A5.2 5.2 0 0 0 4.8 15.8' }),
      new SvgPrimitiveNode('path', { d: 'M2.8 6.6A7.2 7.2 0 0 0 2.8 17.4' }),
    ],
  }),

  // TC-14 — 参考: icons0.dev (lucide/usb)
  new SvgIconAsset({
    id: 'tech-i0-usb-bus',
    specimenCode: 'TC-14',
    nameJa: 'USBデータバス',
    nameEn: 'USB Data Bus',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['USB', 'コネクタ', '周辺機器', 'データ転送', 'ポート', 'usb', 'connector', 'bus'],
    description: '3分岐トポロジと円・四角・三角の端子記号でデータ接続を表すUSBポートSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 6.4, cy: 17.6, r: 2.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 6.4, cy: 17.6, r: 2.2 }),
      new SvgPrimitiveNode('path', { d: 'M8 16L18.4 5.6' }),
      new SvgPrimitiveNode('path', { d: 'M15.4 5.2H18.8V8.6' }),
      new SvgPrimitiveNode('path', { d: 'M10.4 13.6L8.8 10.2L11.4 7.6' }),
      new SvgPrimitiveNode('circle', { cx: 12.2, cy: 6.8, r: 1.2 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M12.6 11.4L16 13.2L17.8 11.4' }),
      new SvgPrimitiveNode('rect', { x: 17.4, y: 10.2, width: 2.4, height: 2.4, rx: 0.5 }, 'solidFill'),
    ],
  }),

  // TC-15 — 参考: icons0.dev (lucide/hard-drive)
  new SvgIconAsset({
    id: 'tech-i0-storage-drive',
    specimenCode: 'TC-15',
    nameJa: 'ストレージドライブ',
    nameEn: 'Storage Drive',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['HDD', 'SSD', 'ストレージ', 'ドライブ', 'ディスク', 'storage', 'drive', 'disk'],
    description: '傾斜天板と前面アクセスLEDを備えた堅牢な外部ストレージドライブSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 13.2, width: 17.2, height: 6.4, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.6 13.6L6.4 5.8A1.8 1.8 0 0 1 8.1 4.6H15.9A1.8 1.8 0 0 1 17.6 5.8L20.4 13.6' }),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 13.2, width: 17.2, height: 6.4, rx: 2 }),
      new SvgPrimitiveNode('circle', { cx: 7.4, cy: 16.4, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 10.6, cy: 16.4, r: 0.9, fill: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customFill'),
      new SvgPrimitiveNode('line', { x1: 14, y1: 16.4, x2: 17.6, y2: 16.4 }),
    ],
  }),

  // TC-16 — 参考: icons0.dev (lucide/server)
  new SvgIconAsset({
    id: 'tech-i0-server-rack',
    specimenCode: 'TC-16',
    nameJa: 'サーバーラック',
    nameEn: 'Server Rack',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['サーバー', 'ラック', 'インフラ', 'クラウド', 'ホスティング', 'server', 'rack', 'infra'],
    description: '2段ブレード筐体と稼働インジケーターを備えたデータセンター用サーバーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.6, y: 4, width: 16.8, height: 6.8, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.6, y: 4, width: 16.8, height: 6.8, rx: 2 }),
      new SvgPrimitiveNode('rect', { x: 3.6, y: 13.2, width: 16.8, height: 6.8, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.6, y: 13.2, width: 16.8, height: 6.8, rx: 2 }),
      new SvgPrimitiveNode('circle', { cx: 7.2, cy: 7.4, r: 0.9, fill: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customFill'),
      new SvgPrimitiveNode('circle', { cx: 7.2, cy: 16.6, r: 0.9, fill: GLOBAL_THEME.svgMotifColors.manaBlueFill }, 'customFill'),
      new SvgPrimitiveNode('line', { x1: 11, y1: 7.4, x2: 17.2, y2: 7.4 }),
      new SvgPrimitiveNode('line', { x1: 11, y1: 16.6, x2: 17.2, y2: 16.6 }),
    ],
  }),

  // TC-17 — 参考: icons0.dev (lucide/router)
  new SvgIconAsset({
    id: 'tech-i0-network-router',
    specimenCode: 'TC-17',
    nameJa: '無線ルーター端末',
    nameEn: 'Network Router',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['ルーター', 'ネットワーク', 'Wi-Fi', 'アンテナ', '回線', 'router', 'network', 'gateway'],
    description: 'アンテナと電波弧・ポートランプを一体で描いた高速ネットワークルーターSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 13.6, width: 17.2, height: 6.2, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 13.6, width: 17.2, height: 6.2, rx: 2 }),
      new SvgPrimitiveNode('line', { x1: 15.8, y1: 13.6, x2: 15.8, y2: 8.6 }),
      new SvgPrimitiveNode('path', { d: 'M13.2 7.2A3.8 3.8 0 0 1 18.4 7.2' }),
      new SvgPrimitiveNode('path', { d: 'M11.2 5A6.6 6.6 0 0 1 20.4 5' }),
      new SvgPrimitiveNode('circle', { cx: 7.2, cy: 16.7, r: 0.9, fill: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customFill'),
      new SvgPrimitiveNode('circle', { cx: 10.4, cy: 16.7, r: 0.9 }, 'solidFill'),
    ],
  }),

  // TC-18 — 参考: icons0.dev (lucide/code-xml)
  new SvgIconAsset({
    id: 'tech-i0-code-brackets',
    specimenCode: 'TC-18',
    nameJa: 'ソースコードタグ',
    nameEn: 'Source Code Tag',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['コード', 'プログラム', '開発', 'HTML', 'エンジニア', 'code', 'xml', 'dev'],
    description: '左右の山形ブラケットと斜めスラッシュで構成したソフトウェア開発用コードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.4, y: 5.2, width: 15.2, height: 13.6, rx: 3.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.4 8.2L4.2 12L8.4 15.8' }),
      new SvgPrimitiveNode('path', { d: 'M15.6 8.2L19.8 12L15.6 15.8' }),
      new SvgPrimitiveNode('line', { x1: 13.6, y1: 6.6, x2: 10.4, y2: 17.4 }),
    ],
  }),

  // TC-19 — 参考: icons0.dev (lucide/git-branch)
  new SvgIconAsset({
    id: 'tech-i0-git-branch',
    specimenCode: 'TC-19',
    nameJa: 'Gitブランチ分岐',
    nameEn: 'Git Branch',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['Git', 'ブランチ', 'バージョン管理', 'マージ', '開発', 'git', 'branch', 'commit'],
    description: 'メイントランクから滑らかに分岐するコミットノードを表現したGitブランチSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 7, cy: 6.4, r: 2.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 17, cy: 8.6, r: 2.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 7, cy: 17.6, r: 2.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 7, y1: 8.8, x2: 7, y2: 15.2 }),
      new SvgPrimitiveNode('path', { d: 'M17 11A6 6 0 0 1 11 17H9.4' }),
      new SvgPrimitiveNode('circle', { cx: 7, cy: 6.4, r: 2.4 }),
      new SvgPrimitiveNode('circle', { cx: 17, cy: 8.6, r: 2.4 }),
      new SvgPrimitiveNode('circle', { cx: 7, cy: 17.6, r: 2.4 }),
    ],
  }),

  // TC-20 — 参考: icons0.dev (lucide/qr-code)
  new SvgIconAsset({
    id: 'tech-i0-qr-matrix',
    specimenCode: 'TC-20',
    nameJa: 'QRマトリクス',
    nameEn: 'QR Matrix',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['QR', 'バーコード', '読み取り', '決済', '認証', 'qr', 'matrix', 'scan'],
    description: '3隅のファインダーパターンとドット領域で即時読み取りを示すQRコードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4, y: 4, width: 6, height: 6, rx: 1.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 14, y: 4, width: 6, height: 6, rx: 1.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4, y: 14, width: 6, height: 6, rx: 1.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4, y: 4, width: 6, height: 6, rx: 1.2 }),
      new SvgPrimitiveNode('rect', { x: 14, y: 4, width: 6, height: 6, rx: 1.2 }),
      new SvgPrimitiveNode('rect', { x: 4, y: 14, width: 6, height: 6, rx: 1.2 }),
      new SvgPrimitiveNode('path', { d: 'M14 14H16.6V16.6M19.8 14V16.4M14 19.6H16.4M19.6 19.6H19.8' }),
    ],
  }),

  // TC-21 — 参考: icons0.dev (lucide/printer)
  new SvgIconAsset({
    id: 'tech-i0-smart-printer',
    specimenCode: 'TC-21',
    nameJa: 'スマートプリンター',
    nameEn: 'Smart Printer',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['プリンター', '印刷', 'ドキュメント', '出力', 'オフィス', 'printer', 'print', 'paper'],
    description: '給紙トレイと前面排紙シートの二層構成で印刷動作を表現するプリンターSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 9.2, width: 17.2, height: 7.4, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7 9.2V4.2H17V9.2' }),
      new SvgPrimitiveNode('path', { d: 'M6.8 16.6H5.2A1.8 1.8 0 0 1 3.4 14.8V11A1.8 1.8 0 0 1 5.2 9.2H18.8A1.8 1.8 0 0 1 20.6 11V14.8A1.8 1.8 0 0 1 18.8 16.6H17.2' }),
      new SvgPrimitiveNode('rect', { x: 6.8, y: 14, width: 10.4, height: 6.2, rx: 1.2 }),
      new SvgPrimitiveNode('line', { x1: 9.2, y1: 16.8, x2: 14.8, y2: 16.8 }),
      new SvgPrimitiveNode('circle', { cx: 17.4, cy: 11.8, r: 0.8, fill: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customFill'),
    ],
  }),

  // =========================================================================
  // 安全・管理 (SC-11 〜 SC-20)
  // =========================================================================

  // SC-11 — 参考: icons0.dev (tabler/fingerprint)
  new SvgIconAsset({
    id: 'sec-i0-fingerprint-auth',
    specimenCode: 'SC-11',
    nameJa: '指紋生体認証',
    nameEn: 'Fingerprint Auth',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['指紋', '生体認証', 'セキュリティ', 'パスキー', 'ロック解除', 'fingerprint', 'biometric', 'passkey'],
    description: '有機的な多重隆線アーチで高い本人確認精度を表現する指紋生体認証SVG。',
    nodes: [
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 12.2, rx: 7.6, ry: 8.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.2 9.4A6.4 6.4 0 0 1 17.8 9.4' }),
      new SvgPrimitiveNode('path', { d: 'M5.4 13.8V11.2A6.6 6.6 0 0 1 18.6 11.2V14.4' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 18.2V11.6A3.6 3.6 0 0 1 15.6 11.6V16.6' }),
      new SvgPrimitiveNode('path', { d: 'M12 11.4V19.2' }),
    ],
  }),

  // SC-12 — 参考: icons0.dev (lucide/shield-alert)
  new SvgIconAsset({
    id: 'sec-i0-shield-alert',
    specimenCode: 'SC-12',
    nameJa: '脅威アラート盾',
    nameEn: 'Threat Alert Shield',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['警告', '盾', 'アラート', '脅威検知', '防御', 'shield', 'alert', 'warning'],
    description: '防御シールド中央に黄色の注意マークを配した不正アクセス警告用シールドSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.4L19.4 6.4V12.2C19.4 16.4 16.2 19.6 12 21C7.8 19.6 4.6 16.4 4.6 12.2V6.4L12 3.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.4L19.4 6.4V12.2C19.4 16.4 16.2 19.6 12 21C7.8 19.6 4.6 16.4 4.6 12.2V6.4L12 3.4Z' }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 8.6, x2: 12, y2: 13.2, stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 16.2, r: 1, fill: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customFill'),
    ],
  }),

  // SC-13 — 参考: icons0.dev (lucide/file-lock-2)
  new SvgIconAsset({
    id: 'sec-i0-encrypted-file',
    specimenCode: 'SC-13',
    nameJa: '暗号化保護ファイル',
    nameEn: 'Encrypted File',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['暗号化', 'ファイル保護', '機密文書', 'ロック', '書類', 'encrypted', 'file', 'confidential'],
    description: '角折れドキュメント前面に南京錠を重ねた機密書類・暗号化ファイルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6 3.6H14.2L18.4 7.8V19.6A1 1 0 0 1 17.4 20.6H6.6A1 1 0 0 1 5.6 19.6V4.6A1 1 0 0 1 6.6 3.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.6 20.4H17.4A1.2 1.2 0 0 0 18.6 19.2V8L14 3.6H6.6A1.2 1.2 0 0 0 5.4 4.8V10.4' }),
      new SvgPrimitiveNode('path', { d: 'M13.8 3.6V8.2H18.4' }),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 14.2, width: 7.4, height: 5.8, rx: 1.4 }),
      new SvgPrimitiveNode('path', { d: 'M5.2 14.2V12.4A1.9 1.9 0 0 1 9 12.4V14.2' }),
    ],
  }),

  // SC-14 — 参考: icons0.dev (lucide/cctv)
  new SvgIconAsset({
    id: 'sec-i0-cctv-cam',
    specimenCode: 'SC-14',
    nameJa: '防犯監視カメラ',
    nameEn: 'Security CCTV',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['監視カメラ', '防犯', 'CCTV', '警備', '録画', 'cctv', 'surveillance', 'camera'],
    description: '壁面アームに取り付けた首振りカメラ筐体と赤色録画LEDを備えた防犯カメラSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.6 5.6L19.6 9.2L17.4 15.2L4.8 11.4L6.6 5.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.6 5.6L19.6 9.2L17.4 15.2L4.8 11.4L6.6 5.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M18.6 12.2L20.8 12.8L19.8 15.6L17.6 15' }),
      new SvgPrimitiveNode('path', { d: 'M7.4 12.4V17.4H3.6M3.6 14.8V20' }),
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 9.4, r: 0.9, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customFill'),
    ],
  }),

  // SC-15 — 参考: icons0.dev (lucide/vault)
  new SvgIconAsset({
    id: 'sec-i0-safe-vault',
    specimenCode: 'SC-15',
    nameJa: 'ダイヤル金庫',
    nameEn: 'Dial Safe Vault',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['金庫', '保管庫', 'ダイヤル', 'シークレット', '資産保護', 'vault', 'safe', 'secret'],
    description: '四隅のボルトと中央の大型ダイヤルハンドルで堅牢な保管庫を描く金庫SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.6, y: 3.6, width: 16.8, height: 16.8, rx: 2.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.6, y: 3.6, width: 16.8, height: 16.8, rx: 2.6 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 3.6 }),
      new SvgPrimitiveNode('path', { d: 'M12 8.4V15.6M8.4 12H15.6' }),
      new SvgPrimitiveNode('circle', { cx: 7.2, cy: 7.2, r: 0.7 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 16.8, cy: 7.2, r: 0.7 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 7.2, cy: 16.8, r: 0.7 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 16.8, cy: 16.8, r: 0.7 }, 'solidFill'),
    ],
  }),

  // SC-16 — 参考: icons0.dev (lucide/bug-off)
  new SvgIconAsset({
    id: 'sec-i0-bug-shield',
    specimenCode: 'SC-16',
    nameJa: 'マルウェア駆除',
    nameEn: 'Malware Block',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['バグ駆除', 'ウイルス対策', 'デバッグ', '遮断', '保護', 'bug', 'antivirus', 'malware'],
    description: 'バグシルエットを斜めスラッシュで確実に遮断する脆弱性・ウイルス対策SVG。',
    nodes: [
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 13.4, rx: 4.4, ry: 5.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9 7.8A3 3 0 0 1 15 7.8' }),
      new SvgPrimitiveNode('path', { d: 'M16.2 11.4C16.5 14.8 15 18.6 12 18.8C9 18.6 7.5 15.6 7.8 12.2' }),
      new SvgPrimitiveNode('path', { d: 'M4.4 12.6H7.6M16.4 12.6H19.6M5.4 17L8 15.6M18.6 17L16 15.6' }),
      new SvgPrimitiveNode('line', { x1: 4.2, y1: 4.2, x2: 19.8, y2: 19.8, stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customStroke'),
    ],
  }),

  // SC-17 — 参考: icons0.dev (lucide/key-round)
  new SvgIconAsset({
    id: 'sec-i0-master-key',
    specimenCode: 'SC-17',
    nameJa: 'マスターキー認証',
    nameEn: 'Master Key',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['マスターキー', 'APIキー', '秘密鍵', '認証鍵', 'アクセス', 'key', 'token', 'access'],
    description: '円形リング頭と精密なギザギザ歯でトークン・秘密鍵管理を表すマスターキーSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 8.2, cy: 15.8, r: 4.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 8.2, cy: 15.8, r: 4.2 }),
      new SvgPrimitiveNode('circle', { cx: 7.4, cy: 16.6, r: 1 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M11.2 12.8L19.4 4.6M16.2 7.8L18.4 10M18.2 5.8L20.2 7.8' }),
    ],
  }),

  // SC-18 — 参考: icons0.dev (lucide/radar)
  new SvgIconAsset({
    id: 'sec-i0-threat-radar',
    specimenCode: 'SC-18',
    nameJa: '脅威スキャンレーダー',
    nameEn: 'Threat Radar',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['レーダー', 'スキャン', '監視', '検知', 'セキュリティ', 'radar', 'scan', 'detect'],
    description: '同心グリッド上をスイープ針が走査して異常ポイントを捕捉する監視レーダーSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.4 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 4.6 }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 12, x2: 18, y2: 6.2 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 1.2 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 16.2, cy: 14.8, r: 1.1, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customFill'),
    ],
  }),

  // SC-19 — 参考: icons0.dev (lucide/siren)
  new SvgIconAsset({
    id: 'sec-i0-emergency-siren',
    specimenCode: 'SC-19',
    nameJa: '緊急パトランプ',
    nameEn: 'Emergency Siren',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['サイレン', 'パトランプ', '緊急', '警報', 'インシデント', 'siren', 'alarm', 'emergency'],
    description: 'ドーム型警告灯と周囲へ放たれる閃光ラインで重大アラートを伝えるサイレンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7 16.6V12.2A5 5 0 0 1 17 12.2V16.6H7Z', fill: GLOBAL_THEME.svgMotifColors.snsLikeRed, opacity: 0.24 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M7 16.6V12.2A5 5 0 0 1 17 12.2V16.6' }),
      new SvgPrimitiveNode('rect', { x: 4.8, y: 16.6, width: 14.4, height: 3.4, rx: 1.2 }),
      new SvgPrimitiveNode('path', { d: 'M12 3.2V5M5.2 6.2L6.6 7.6M18.8 6.2L17.4 7.6M3.2 12.2H4.8M19.2 12.2H20.8' }),
    ],
  }),

  // SC-20 — 参考: icons0.dev (lucide/lock-keyhole)
  new SvgIconAsset({
    id: 'sec-i0-keyhole-guard',
    specimenCode: 'SC-20',
    nameJa: '鍵穴ガードロック',
    nameEn: 'Keyhole Guard Lock',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['鍵穴', 'ロック', 'パスワード', 'ログイン', '保護', 'keyhole', 'lock', 'password'],
    description: '丸みあるボディ中央に鍵穴を刻み、認証保護を直感的に伝えるガードロックSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.6, y: 10.4, width: 14.8, height: 9.8, rx: 2.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.8 10.4V7.6A4.2 4.2 0 0 1 16.2 7.6V10.4' }),
      new SvgPrimitiveNode('rect', { x: 4.6, y: 10.4, width: 14.8, height: 9.8, rx: 2.6 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 14.4, r: 1.3 }, 'solidFill'),
      new SvgPrimitiveNode('line', { x1: 12, y1: 15.4, x2: 12, y2: 17.6 }),
    ],
  }),

  // =========================================================================
  // デザイン・クリエイティブ (CR-11 〜 CR-20)
  // =========================================================================

  // CR-11 — 参考: icons0.dev (lucide/palette)
  new SvgIconAsset({
    id: 'creative-i0-artist-palette',
    specimenCode: 'CR-11',
    nameJa: '画家の絵具パレット',
    nameEn: 'Artist Palette',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['パレット', '絵具', 'カラー', 'ペイント', '美術', 'palette', 'paint', 'art'],
    description: '親指くぼみと4色の鮮やかな絵具ドットを備えたクリエイティブ向けパレットSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.8A8.2 8.2 0 1 0 14.4 19.8C15.8 19.4 15.8 17.6 15 16.6C14.3 15.8 15 14.4 16.4 14.4H18A2.8 2.8 0 0 0 20.6 11.4A8.2 8.2 0 0 0 12 3.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.8A8.2 8.2 0 1 0 14.4 19.8C15.8 19.4 15.8 17.6 15 16.6C14.3 15.8 15 14.4 16.4 14.4H18A2.8 2.8 0 0 0 20.6 11.4A8.2 8.2 0 0 0 12 3.8Z' }),
      new SvgPrimitiveNode('circle', { cx: 8.2, cy: 9.8, r: 1.1, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customFill'),
      new SvgPrimitiveNode('circle', { cx: 11.6, cy: 7.6, r: 1.1, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill }, 'customFill'),
      new SvgPrimitiveNode('circle', { cx: 15.6, cy: 9, r: 1.1, fill: GLOBAL_THEME.svgMotifColors.manaBlueFill }, 'customFill'),
      new SvgPrimitiveNode('circle', { cx: 8.2, cy: 14, r: 1.1, fill: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customFill'),
    ],
  }),

  // CR-12 — 参考: icons0.dev (lucide/pipette)
  new SvgIconAsset({
    id: 'creative-i0-eyedropper',
    specimenCode: 'CR-12',
    nameJa: 'カラー抽出スポイト',
    nameEn: 'Color Eyedropper',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['スポイト', '色抽出', 'カラーピッカー', 'デザイン', '編集', 'pipette', 'eyedropper', 'picker'],
    description: 'ガラス管の先端から一滴のインクを吸い上げるカラーピッカー用スポイトSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M14.2 6.8L17.2 9.8L9.6 17.4L5.6 18.4L6.6 14.4L14.2 6.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.6 4.4A2.2 2.2 0 0 1 19.6 8.4L17.4 10.6L13.4 6.6L15.6 4.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M12.2 5.4L18.6 11.8' }),
      new SvgPrimitiveNode('path', { d: 'M14.2 7.4L6.8 14.8L5.4 18.6L9.2 17.2L16.6 9.8' }),
    ],
  }),

  // CR-13 — 参考: icons0.dev (lucide/crop)
  new SvgIconAsset({
    id: 'creative-i0-crop-frame',
    specimenCode: 'CR-13',
    nameJa: 'トリミングクロップ',
    nameEn: 'Crop Frame',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['クロップ', '切り抜き', 'トリミング', '写真編集', '構図', 'crop', 'trim', 'frame'],
    description: '直交する2本のL字ガイド枠で構図の切り抜き範囲を示すクロップSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 7, y: 7, width: 10, height: 10, rx: 1 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7 3.6V16.2A1 1 0 0 0 8 17.2H20.4' }),
      new SvgPrimitiveNode('path', { d: 'M3.6 7H16A1 1 0 0 1 17 8V20.4' }),
    ],
  }),

  // CR-14 — 参考: icons0.dev (lucide/wand-sparkles)
  new SvgIconAsset({
    id: 'creative-i0-magic-wand',
    specimenCode: 'CR-14',
    nameJa: '自動補正マジック杖',
    nameEn: 'Magic Enhance Wand',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['魔法の杖', '自動補正', 'エフェクト', 'キラメキ', 'デザイン', 'wand', 'magic', 'enhance'],
    description: '斜めワンドと周囲に弾ける星々でワンクリック自動補正を表すマジック杖SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M14.8 6.4L17.6 9.2L7.2 19.6L4.4 16.8L14.8 6.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.8 6.4L17.6 9.2L7.2 19.6L4.4 16.8L14.8 6.4Z' }),
      new SvgPrimitiveNode('line', { x1: 12.6, y1: 8.6, x2: 15.4, y2: 11.4 }),
      new SvgPrimitiveNode('path', { d: 'M7.4 4.2V7.4M5.8 5.8H9', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M19.2 13.4V16.2M17.8 14.8H20.6', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
    ],
  }),

  // CR-15 — 参考: icons0.dev (lucide/eraser)
  new SvgIconAsset({
    id: 'creative-i0-block-eraser',
    specimenCode: 'CR-15',
    nameJa: '消しゴムツール',
    nameEn: 'Block Eraser',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['消しゴム', '消去', '修正', 'キャンバス', 'ドロー', 'eraser', 'clear', 'draw'],
    description: 'ツートン傾斜ブロックと消しカスラインで描画修正を表す消しゴムツールSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M13.6 5.4L19.4 11.2L12.6 18H7.4L4.6 15.2L13.6 5.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.6 5.4L19.4 11.2L12.6 18H7.4L4.6 15.2L13.6 5.4Z' }),
      new SvgPrimitiveNode('line', { x1: 9.6, y1: 9.8, x2: 15.2, y2: 15.4 }),
      new SvgPrimitiveNode('line', { x1: 11.6, y1: 19.6, x2: 19.8, y2: 19.6 }),
    ],
  }),

  // CR-16 — 参考: icons0.dev (lucide/ruler)
  new SvgIconAsset({
    id: 'creative-i0-precision-ruler',
    specimenCode: 'CR-16',
    nameJa: '精密スケール定規',
    nameEn: 'Precision Ruler',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['定規', 'スケール', '計測', '余白', 'レイアウト', 'ruler', 'measure', 'scale'],
    description: '斜め45度配置のフラット定規に等間隔の目盛りを刻んだレイアウト計測SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M15.4 4.2L19.8 8.6L8.6 19.8L4.2 15.4L15.4 4.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.4 4.2L19.8 8.6L8.6 19.8L4.2 15.4L15.4 4.2Z' }),
      new SvgPrimitiveNode('line', { x1: 12.8, y1: 6.8, x2: 14.8, y2: 8.8 }),
      new SvgPrimitiveNode('line', { x1: 10.2, y1: 9.4, x2: 12.2, y2: 11.4 }),
      new SvgPrimitiveNode('line', { x1: 7.6, y1: 12, x2: 9.6, y2: 14 }),
    ],
  }),

  // CR-17 — 参考: icons0.dev (lucide/stamp)
  new SvgIconAsset({
    id: 'creative-i0-craft-stamp',
    specimenCode: 'CR-17',
    nameJa: 'アートスタンプ印',
    nameEn: 'Craft Stamp',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['スタンプ', 'ハンコ', '捺印', '承認', 'クラフト', 'stamp', 'seal', 'craft'],
    description: '丸握りハンドルとゴム印面・スタンプ台ラインで押印動作を表すスタンプSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.4, y: 13.4, width: 15.2, height: 3.6, rx: 1.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9.4 13.4C9.8 11.2 9.2 9.4 8.6 7.8A3.4 3.4 0 1 1 15.4 7.8C14.8 9.4 14.2 11.2 14.6 13.4' }),
      new SvgPrimitiveNode('rect', { x: 4.4, y: 13.4, width: 15.2, height: 3.6, rx: 1.4 }),
      new SvgPrimitiveNode('line', { x1: 5.2, y1: 20, x2: 18.8, y2: 20 }),
    ],
  }),

  // CR-18 — 参考: icons0.dev (lucide/origami)
  new SvgIconAsset({
    id: 'creative-i0-origami-crane',
    specimenCode: 'CR-18',
    nameJa: '折り紙クラフト鶴',
    nameEn: 'Origami Crane',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['折り紙', '鶴', 'クラフト', '造形', '和モダン', 'origami', 'paper', 'craft'],
    description: '鋭角の多面折りラインで日本の造形美と立体感を表現した折り紙クラフトSVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '12,11.6 18.8,4.6 17.4,13.6 11.2,17.2' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.4 9.8L7.6 8.4L12 11.6L7.4 16.4L3.4 9.8Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 11.6L18.6 4.6L17.4 13.6L11.2 17.6L7.4 16.4' }),
      new SvgPrimitiveNode('path', { d: 'M17.4 13.6L20.4 17.4L11.2 17.6' }),
    ],
  }),

  // CR-19 — 参考: icons0.dev (lucide/blend)
  new SvgIconAsset({
    id: 'creative-i0-blend-circles',
    specimenCode: 'CR-19',
    nameJa: 'カラーブレンド重なり',
    nameEn: 'Color Blend',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['ブレンド', '合成', '重なり', '透明度', 'レイヤー', 'blend', 'overlay', 'opacity'],
    description: '交差する2つの円が透過重なりを生み出す描画モード・合成設定用ブレンドSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 9.4, cy: 9.4, r: 5.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 14.6, cy: 14.6, r: 5.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 9.4, cy: 9.4, r: 5.8 }),
      new SvgPrimitiveNode('circle', { cx: 14.6, cy: 14.6, r: 5.8 }),
    ],
  }),

  // CR-20 — 参考: icons0.dev (lucide/spray-can)
  new SvgIconAsset({
    id: 'creative-i0-spray-can',
    specimenCode: 'CR-20',
    nameJa: 'アートスプレー缶',
    nameEn: 'Art Spray Can',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['スプレー', 'グラフィティ', 'ペイント', 'エアブラシ', '着色', 'spray', 'graffiti', 'airbrush'],
    description: 'ノズルから微細なペイントミストが噴霧されるストリートアート風スプレー缶SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 11.4, y: 10, width: 7.4, height: 10.2, rx: 1.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 11.4, y: 10, width: 7.4, height: 10.2, rx: 1.6 }),
      new SvgPrimitiveNode('path', { d: 'M12.6 10L13.4 7.4H16.8L17.6 10' }),
      new SvgPrimitiveNode('rect', { x: 13.8, y: 5, width: 2.6, height: 2.4, rx: 0.6 }),
      new SvgPrimitiveNode('circle', { cx: 9.4, cy: 6.2, r: 0.8 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 6.4, cy: 4.8, r: 0.8 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 6.4, cy: 8, r: 0.8 }, 'solidFill'),
    ],
  }),
];
