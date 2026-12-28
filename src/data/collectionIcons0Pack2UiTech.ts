import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第2弾キュレーション（UI・ナビゲーション / テクノロジー / 安全・管理 / デザイン：計35点）。
 * すべて24×24デュオトーン設計のオリジナルSVGとしてゼロから再構築。
 */
export const ICONS0_PACK2_UI_TECH_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // UI・ナビゲーション (UI-22 〜 UI-30: 9点)
  // =========================================================================

  // UI-22 — 参考: icons0.dev (lucide/minimize-2)
  new SvgIconAsset({
    id: 'ui-i2-minimize-view',
    specimenCode: 'UI-22',
    nameJa: '縮小ウィンドウ',
    nameEn: 'Minimize Viewport',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['縮小', '最小化', 'ウィンドウ', '画面戻す', 'UI', 'minimize', 'shrink', 'collapse'],
    description: '対角2方向から中央枠へ収束する矢印で全画面解除を表す縮小ウィンドウSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 6.4, y: 6.4, width: 11.2, height: 11.2, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.8 4.2L14 10M14 5.2V10H18.8' }),
      new SvgPrimitiveNode('path', { d: 'M4.2 19.8L10 14M10 18.8V14H5.2' }),
    ],
  }),

  // UI-23 — 参考: icons0.dev (lucide/external-link)
  new SvgIconAsset({
    id: 'ui-i2-external-link',
    specimenCode: 'UI-23',
    nameJa: '外部リンク展開',
    nameEn: 'External Link',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['外部リンク', '新規タブ', '遷移', 'ジャンプ', 'URL', 'external', 'link', 'open'],
    description: '角丸ボックスから右上方向へ飛び出す矢印で別タブ遷移を示す外部リンクSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 6.8, width: 13, height: 13, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.2 13.6V17.6A2.2 2.2 0 0 1 15 19.8H6.4A2.2 2.2 0 0 1 4.2 17.6V9A2.2 2.2 0 0 1 6.4 6.8H10.4' }),
      new SvgPrimitiveNode('path', { d: 'M14.4 4.2H19.8V9.6M19.6 4.4L11 13' }),
    ],
  }),

  // UI-24 — 参考: icons0.dev (lucide/copy)
  new SvgIconAsset({
    id: 'ui-i2-copy-sheets',
    specimenCode: 'UI-24',
    nameJa: 'クリップボード複製',
    nameEn: 'Copy Sheets',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['コピー', '複製', 'クリップボード', 'シート', '重複', 'copy', 'duplicate', 'clipboard'],
    description: '重なり合う2枚の角丸カードでテキストや要素の複製操作を表すコピーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 8.6, y: 8.6, width: 11.4, height: 11.4, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 8.6, y: 8.6, width: 11.4, height: 11.4, rx: 2 }),
      new SvgPrimitiveNode('path', { d: 'M5.6 15.4H4.8A1.8 1.8 0 0 1 3 13.6V5A1.8 1.8 0 0 1 4.8 3.2H13.4A1.8 1.8 0 0 1 15.2 5V5.8' }),
    ],
  }),

  // UI-25 — 参考: icons0.dev (lucide/undo-2)
  new SvgIconAsset({
    id: 'ui-i2-undo-step',
    specimenCode: 'UI-25',
    nameJa: '操作を元に戻す',
    nameEn: 'Undo Step',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['戻る', 'アンドゥ', '取り消し', '履歴', '編集', 'undo', 'revert', 'back'],
    description: '滑らかなU字ターン弧と左向き矢じりで直前の編集取消を示すアンドゥSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8.4 9.2H15.4A4.8 4.8 0 0 1 15.4 18.8H11.2V9.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.4 5.2L4.2 9.4L8.4 13.6' }),
      new SvgPrimitiveNode('path', { d: 'M4.4 9.4H15A4.6 4.6 0 0 1 15 18.6H10.4' }),
    ],
  }),

  // UI-26 — 参考: icons0.dev (lucide/redo-2)
  new SvgIconAsset({
    id: 'ui-i2-redo-step',
    specimenCode: 'UI-26',
    nameJa: '操作をやり直す',
    nameEn: 'Redo Step',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['進む', 'リドゥ', 'やり直し', '復元', '編集', 'redo', 'forward', 'repeat'],
    description: '右向きへ軽やかに折り返すU字矢印で取り消した操作を再実行するリドゥSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M15.6 9.2H8.6A4.8 4.8 0 0 0 8.6 18.8H12.8V9.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.6 5.2L19.8 9.4L15.6 13.6' }),
      new SvgPrimitiveNode('path', { d: 'M19.6 9.4H9A4.6 4.6 0 0 0 9 18.6H13.6' }),
    ],
  }),

  // UI-27 — 参考: icons0.dev (lucide/arrow-up-down)
  new SvgIconAsset({
    id: 'ui-i2-sort-arrows',
    specimenCode: 'UI-27',
    nameJa: '昇順・降順ソート',
    nameEn: 'Sort Order Arrows',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['並び替え', 'ソート', '昇順', '降順', 'テーブル', 'sort', 'order', 'swap'],
    description: '上下逆向きに並んだ2本のシャープ矢印で一覧並び替え機能を表すソートSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.2 19.2V4.8M5 8L8.2 4.8L11.4 8' }),
      new SvgPrimitiveNode('path', { d: 'M15.8 4.8V19.2M12.6 16L15.8 19.2L19 16' }),
    ],
  }),

  // UI-28 — 参考: icons0.dev (lucide/zoom-in)
  new SvgIconAsset({
    id: 'ui-i2-zoom-in',
    specimenCode: 'UI-28',
    nameJa: '拡大虫眼鏡プラス',
    nameEn: 'Zoom In Lens',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['拡大', 'ズームイン', '虫眼鏡', '詳細表示', 'プラス', 'zoom-in', 'magnify', 'plus'],
    description: '光学レンズ中央にプラス記号を収めた画像・地図プレビュー拡大用SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 10.6, cy: 10.6, r: 6.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 10.6, cy: 10.6, r: 6.4 }),
      new SvgPrimitiveNode('line', { x1: 15.4, y1: 15.4, x2: 20.4, y2: 20.4 }),
      new SvgPrimitiveNode('path', { d: 'M10.6 7.8V13.4M7.8 10.6H13.4' }),
    ],
  }),

  // UI-29 — 参考: icons0.dev (lucide/zoom-out)
  new SvgIconAsset({
    id: 'ui-i2-zoom-out',
    specimenCode: 'UI-29',
    nameJa: '縮小虫眼鏡マイナス',
    nameEn: 'Zoom Out Lens',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['縮小', 'ズームアウト', '俯瞰', 'マイナス', 'UI', 'zoom-out', 'shrink', 'minus'],
    description: '光学レンズ内にマイナスバーを配した全体俯瞰・縮小表示用ズームアウトSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 10.6, cy: 10.6, r: 6.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 10.6, cy: 10.6, r: 6.4 }),
      new SvgPrimitiveNode('line', { x1: 15.4, y1: 15.4, x2: 20.4, y2: 20.4 }),
      new SvgPrimitiveNode('line', { x1: 7.8, y1: 10.6, x2: 13.4, y2: 10.6 }),
    ],
  }),

  // UI-30 — 参考: icons0.dev (lucide/mouse-pointer-click)
  new SvgIconAsset({
    id: 'ui-i2-pointer-click',
    specimenCode: 'UI-30',
    nameJa: 'クリックカーソル',
    nameEn: 'Pointer Click',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['クリック', 'カーソル', 'タップ', '操作', 'CTA', 'click', 'pointer', 'cursor'],
    description: '鋭いポインタ先端から放射状のクリック波紋が広がるアクション訴求SVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '9.4,9.4 20.2,13.6 15.2,15.2 13.6,20.2' }, 'duotoneFill'),
      new SvgPrimitiveNode('polygon', { points: '9.4,9.4 20.2,13.6 15.2,15.2 13.6,20.2' }),
      new SvgPrimitiveNode('path', { d: 'M9.4 3.4V5.6M3.4 9.4H5.6M5.2 5.2L6.8 6.8M13.6 5.2L12 6.8M5.2 13.6L6.8 12' }),
    ],
  }),

  // =========================================================================
  // テクノロジー (TC-22 〜 TC-30: 9点)
  // =========================================================================

  // TC-22 — 参考: icons0.dev (lucide/laptop)
  new SvgIconAsset({
    id: 'tech-i2-laptop-dev',
    specimenCode: 'TC-22',
    nameJa: 'ノートPC端末',
    nameEn: 'Developer Laptop',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['ノートPC', 'ラップトップ', 'パソコン', '開発環境', 'リモート', 'laptop', 'pc', 'workstation'],
    description: 'スリムベゼル液晶とベースデッキで構成したエンジニア向けノートPC SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.8, y: 5.2, width: 14.4, height: 10.2, rx: 1.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.8, y: 5.2, width: 14.4, height: 10.2, rx: 1.8 }),
      new SvgPrimitiveNode('path', { d: 'M2.6 17.8H21.4A1.2 1.2 0 0 1 20.2 19H3.8A1.2 1.2 0 0 1 2.6 17.8Z' }),
      new SvgPrimitiveNode('line', { x1: 8.6, y1: 10.2, x2: 15.4, y2: 10.2 }),
    ],
  }),

  // TC-23 — 参考: icons0.dev (lucide/keyboard)
  new SvgIconAsset({
    id: 'tech-i2-mech-keyboard',
    specimenCode: 'TC-23',
    nameJa: 'メカニカルキーボード',
    nameEn: 'Mechanical Keyboard',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['キーボード', '入力', 'ショートカット', 'タイピング', 'デバイス', 'keyboard', 'typing', 'input'],
    description: '整然と並ぶキートップとスペースバーで快適なタイピング操作を表すキーボードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3, y: 6.2, width: 18, height: 11.6, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3, y: 6.2, width: 18, height: 11.6, rx: 2.2 }),
      new SvgPrimitiveNode('path', { d: 'M6.4 9.8H7.2M10.2 9.8H11M13.8 9.8H14.6M17.2 9.8H18' }),
      new SvgPrimitiveNode('path', { d: 'M6.4 12.6H7.2M10.2 12.6H11M13.8 12.6H14.6M17.2 12.6H18' }),
      new SvgPrimitiveNode('line', { x1: 8.2, y1: 15.2, x2: 15.8, y2: 15.2 }),
    ],
  }),

  // TC-24 — 参考: icons0.dev (lucide/cable)
  new SvgIconAsset({
    id: 'tech-i2-data-cable',
    specimenCode: 'TC-24',
    nameJa: '高速接続ケーブル',
    nameEn: 'High-Speed Data Cable',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['ケーブル', '有線接続', 'コネクタ', 'データ転送', '周辺機器', 'cable', 'cord', 'wire'],
    description: 'S字にカーブする有線コードと両端のプラグヘッドを描いた高速接続ケーブルSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 12.8, width: 4.4, height: 4.6, rx: 1 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 16.2, y: 6.6, width: 4.4, height: 4.6, rx: 1 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.6 17.4V18.6A2 2 0 0 0 9.6 18.6V5.4A2 2 0 0 1 13.6 5.4V18.6A2 2 0 0 0 17.6 18.6V11.2' }),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 12.8, width: 4.4, height: 4.6, rx: 1 }),
      new SvgPrimitiveNode('rect', { x: 16.2, y: 6.6, width: 4.4, height: 4.6, rx: 1 }),
      new SvgPrimitiveNode('path', { d: 'M4.8 12.8V10.6M6.4 12.8V10.6M17.6 6.6V4.4M19.2 6.6V4.4' }),
    ],
  }),

  // TC-25 — 参考: icons0.dev (lucide/watch)
  new SvgIconAsset({
    id: 'tech-i2-smart-watch',
    specimenCode: 'TC-25',
    nameJa: 'スマートウォッチ',
    nameEn: 'Smart Watch',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['スマートウォッチ', 'ウェアラブル', '腕時計', '通知', 'トラッカー', 'watch', 'wearable', 'smartwatch'],
    description: '上下ストラップと円形ディスプレイを備えたウェアラブル・スマートウォッチSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 5.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 5.8 }),
      new SvgPrimitiveNode('path', { d: 'M8.8 6.8L9.6 3.6A1.6 1.6 0 0 1 11.2 2.4H12.8A1.6 1.6 0 0 1 14.4 3.6L15.2 6.8' }),
      new SvgPrimitiveNode('path', { d: 'M8.8 17.2L9.6 20.4A1.6 1.6 0 0 0 11.2 21.6H12.8A1.6 1.6 0 0 0 14.4 20.4L15.2 17.2' }),
      new SvgPrimitiveNode('path', { d: 'M12 9.4V12L13.8 13.2' }),
    ],
  }),

  // TC-26 — 参考: icons0.dev (lucide/nfc)
  new SvgIconAsset({
    id: 'tech-i2-nfc-tap',
    specimenCode: 'TC-26',
    nameJa: 'NFC非接触タッチ',
    nameEn: 'NFC Contactless',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['NFC', '非接触', 'タッチ決済', 'ICカード', '近距離通信', 'nfc', 'tap', 'contactless'],
    description: '左端ノードから段階的に広がる4重アークで瞬時のタッチ通信を示すNFC SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 6.2, cy: 12, r: 1.6 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M9.6 8.4A5.2 5.2 0 0 1 9.6 15.6' }),
      new SvgPrimitiveNode('path', { d: 'M13.2 6.2A8.4 8.4 0 0 1 13.2 17.8' }),
      new SvgPrimitiveNode('path', { d: 'M16.8 4.2A11.4 11.4 0 0 1 16.8 19.8' }),
    ],
  }),

  // TC-27 — 参考: icons0.dev (lucide/monitor-smartphone)
  new SvgIconAsset({
    id: 'tech-i2-responsive-sync',
    specimenCode: 'TC-27',
    nameJa: 'マルチデバイス同期',
    nameEn: 'Multi-Device Sync',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['レスポンシブ', 'マルチデバイス', 'PCとスマホ', '同期', 'クロスプラットフォーム', 'responsive', 'devices', 'sync'],
    description: 'デスクトップモニターとスマートフォンを重ねてレスポンシブ設計を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 4.4, width: 13.4, height: 10.2, rx: 1.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12.2 14.6H5.2A1.8 1.8 0 0 1 3.4 12.8V6.2A1.8 1.8 0 0 1 5.2 4.4H15A1.8 1.8 0 0 1 16.8 6.2V8.6' }),
      new SvgPrimitiveNode('line', { x1: 7.4, y1: 18, x2: 11.8, y2: 18 }),
      new SvgPrimitiveNode('rect', { x: 14.8, y: 10.6, width: 6, height: 9.4, rx: 1.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 14.8, y: 10.6, width: 6, height: 9.4, rx: 1.4 }),
    ],
  }),

  // TC-28 — 参考: icons0.dev (lucide/memory-stick)
  new SvgIconAsset({
    id: 'tech-i2-ram-stick',
    specimenCode: 'TC-28',
    nameJa: '高速メモリモジュール',
    nameEn: 'RAM Memory Stick',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['メモリ', 'RAM', 'ハードウェア', 'チップ', 'スペック', 'memory', 'ram', 'hardware'],
    description: '基板上の並列メモリチップと下部ピン端子を精緻に描いたRAMモジュールSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.2, y: 7, width: 17.6, height: 8.6, rx: 1.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.2, y: 7, width: 17.6, height: 8.6, rx: 1.6 }),
      new SvgPrimitiveNode('rect', { x: 6, y: 9.4, width: 3.2, height: 3.8, rx: 0.6 }),
      new SvgPrimitiveNode('rect', { x: 10.4, y: 9.4, width: 3.2, height: 3.8, rx: 0.6 }),
      new SvgPrimitiveNode('rect', { x: 14.8, y: 9.4, width: 3.2, height: 3.8, rx: 0.6 }),
      new SvgPrimitiveNode('path', { d: 'M6.4 15.6V18.4M9.6 15.6V18.4M14.4 15.6V18.4M17.6 15.6V18.4' }),
    ],
  }),

  // TC-29 — 参考: icons0.dev (lucide/plug-zap)
  new SvgIconAsset({
    id: 'tech-i2-power-plug',
    specimenCode: 'TC-29',
    nameJa: '急速給電プラグ',
    nameEn: 'Fast Power Plug',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['給電', '電源プラグ', '急速充電', '電力', 'EV', 'plug', 'power', 'charge'],
    description: '稲妻マークを宿したコンセントプラグで高出力エネルギー供給を表す給電SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.6 11.4H17.4V14.4A5.4 5.4 0 0 1 12 19.8A5.4 5.4 0 0 1 6.6 14.4V11.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.6 11.4H17.4V14.4A5.4 5.4 0 0 1 12 19.8A5.4 5.4 0 0 1 6.6 14.4V11.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M9 11.4V7.2M15 11.4V7.2M12 19.8V21.6' }),
      new SvgPrimitiveNode('path', { d: 'M12.6 2.8L10.4 6.2H13.6L11.4 9.6', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
    ],
  }),

  // TC-30 — 参考: icons0.dev (lucide/binary)
  new SvgIconAsset({
    id: 'tech-i2-binary-stream',
    specimenCode: 'TC-30',
    nameJa: 'バイナリデータ列',
    nameEn: 'Binary Data Stream',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['バイナリ', '01', '機械語', 'データ解析', 'コード', 'binary', 'bits', 'digital'],
    description: '整然と配置した「0」と「1」のビット記号でデジタルデータ処理を表すバイナリSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 13.8, y: 4.2, width: 4.6, height: 6.2, rx: 1.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 5.6, y: 13.6, width: 4.6, height: 6.2, rx: 1.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 13.8, y: 4.2, width: 4.6, height: 6.2, rx: 1.6 }),
      new SvgPrimitiveNode('rect', { x: 5.6, y: 13.6, width: 4.6, height: 6.2, rx: 1.6 }),
      new SvgPrimitiveNode('path', { d: 'M6.6 5.4L8.2 4.2V10.4M6.6 10.4H9.8' }),
      new SvgPrimitiveNode('path', { d: 'M14.8 14.8L16.4 13.6V19.8M14.8 19.8H18' }),
    ],
  }),

  // =========================================================================
  // 安全・管理 (SC-21 〜 SC-29: 9点)
  // =========================================================================

  // SC-21 — 参考: icons0.dev (lucide/user-lock)
  new SvgIconAsset({
    id: 'sec-i2-user-lock',
    specimenCode: 'SC-21',
    nameJa: 'アカウント保護ロック',
    nameEn: 'Account Lock',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['アカウント保護', 'ユーザーロック', '権限管理', '認証', 'セキュリティ', 'user-lock', 'rbac', 'account'],
    description: '人物アイコン右下に南京錠を添えてアカウント権限とプライバシー保護を示すSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 9.4, cy: 7.8, r: 3.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 9.4, cy: 7.8, r: 3.4 }),
      new SvgPrimitiveNode('path', { d: 'M3.8 19.2A5.6 5.6 0 0 1 11.4 14' }),
      new SvgPrimitiveNode('rect', { x: 13.6, y: 14.2, width: 6.8, height: 5.4, rx: 1.3 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 13.6, y: 14.2, width: 6.8, height: 5.4, rx: 1.3 }),
      new SvgPrimitiveNode('path', { d: 'M15.2 14.2V12.4A1.8 1.8 0 0 1 18.8 12.4V14.2' }),
    ],
  }),

  // SC-22 — 参考: icons0.dev (lucide/scan-eye)
  new SvgIconAsset({
    id: 'sec-i2-iris-scanner',
    specimenCode: 'SC-22',
    nameJa: '虹彩スキャン認証',
    nameEn: 'Iris Biometric Scan',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['虹彩認証', '生体スキャン', 'アイトラッキング', '本人確認', '監視', 'iris', 'scan-eye', 'biometric'],
    description: '四隅スキャン枠の中央で瞳が周囲を照合する次世代虹彩認証SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.4 12C7.8 9.2 10 8 12 8C14 8 16.2 9.2 17.6 12C16.2 14.8 14 16 12 16C10 16 7.8 14.8 6.4 12Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.8 7.4V5.6A1.8 1.8 0 0 1 5.6 3.8H7.4M16.6 3.8H18.4A1.8 1.8 0 0 1 20.2 5.6V7.4M20.2 16.6V18.4A1.8 1.8 0 0 1 18.4 20.2H16.6M7.4 20.2H5.6A1.8 1.8 0 0 1 3.8 18.4V16.6' }),
      new SvgPrimitiveNode('path', { d: 'M6.4 12C7.8 9.2 10 8 12 8C14 8 16.2 9.2 17.6 12C16.2 14.8 14 16 12 16C10 16 7.8 14.8 6.4 12Z' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 1.7 }, 'solidFill'),
    ],
  }),

  // SC-23 — 参考: icons0.dev (lucide/key-square)
  new SvgIconAsset({
    id: 'sec-i2-passkey-box',
    specimenCode: 'SC-23',
    nameJa: 'パスキー認証鍵',
    nameEn: 'Passkey Token',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['パスキー', 'ハードウェアキー', '秘密鍵', 'トークン', '認証', 'passkey', 'key', 'fido'],
    description: '角丸スクエアヘッドを備えたモダンなパスキー・ハードウェアセキュリティ鍵SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12.4 5.4L15.4 3.6L20.4 8.6L18.6 11.6L14.4 12.6L11.4 9.6L12.4 5.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12.4 5.4L15.4 3.6L20.4 8.6L18.6 11.6L14.4 12.6L11.4 9.6L12.4 5.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M12.2 11.8L4.4 19.6M7.2 16.8L9.4 19M9.6 14.4L11.4 16.2' }),
    ],
  }),

  // SC-24 — 参考: icons0.dev (lucide/file-key-2)
  new SvgIconAsset({
    id: 'sec-i2-key-document',
    specimenCode: 'SC-24',
    nameJa: '署名鍵ドキュメント',
    nameEn: 'Signed Key Document',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['証明書', '秘密鍵ファイル', 'PEM', '電子署名', '文書', 'certificate', 'file-key', 'pem'],
    description: 'ドキュメントに小さな鍵アイコンを重ねたSSL証明書・秘密鍵ファイルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6 3.6H14.2L18.4 7.8V19.6A1 1 0 0 1 17.4 20.6H6.6A1 1 0 0 1 5.6 19.6V4.6A1 1 0 0 1 6.6 3.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.8 20.4H17.2A1.2 1.2 0 0 0 18.4 19.2V7.8L14.2 3.6H6.8A1.2 1.2 0 0 0 5.6 4.8V10.6' }),
      new SvgPrimitiveNode('path', { d: 'M14 3.6V8H18.4' }),
      new SvgPrimitiveNode('circle', { cx: 5.6, cy: 16.8, r: 2 }),
      new SvgPrimitiveNode('path', { d: 'M7.2 15.2L11.4 11M9.8 12.6L11.2 14' }),
    ],
  }),

  // SC-25 — 参考: icons0.dev (lucide/shield-ban)
  new SvgIconAsset({
    id: 'sec-i2-block-shield',
    specimenCode: 'SC-25',
    nameJa: 'アクセス遮断シールド',
    nameEn: 'Access Block Shield',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['遮断', 'ブロック', 'ファイアウォール', '拒否', 'アクセス制限', 'firewall', 'ban', 'block'],
    description: '防御盾の内側を赤い斜線で貫き不正通信を水際でブロックするファイアウォールSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.4L19.4 6.4V12.2C19.4 16.4 16.2 19.6 12 21C7.8 19.6 4.6 16.4 4.6 12.2V6.4L12 3.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.4L19.4 6.4V12.2C19.4 16.4 16.2 19.6 12 21C7.8 19.6 4.6 16.4 4.6 12.2V6.4L12 3.4Z' }),
      new SvgPrimitiveNode('line', { x1: 6.4, y1: 7.4, x2: 17.6, y2: 17.2, stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customStroke'),
    ],
  }),

  // SC-26 — 参考: icons0.dev (lucide/globe-lock)
  new SvgIconAsset({
    id: 'sec-i2-ssl-globe',
    specimenCode: 'SC-26',
    nameJa: 'SSL暗号化通信',
    nameEn: 'SSL Secure Globe',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['SSL', 'HTTPS', 'VPN', '暗号化通信', 'セキュアWeb', 'ssl', 'https', 'vpn'],
    description: '地球儀ネットワーク右上に南京錠を配したHTTPS・VPN暗号化通信SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 11.4, cy: 12.6, r: 7.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M18.6 13.6A7.4 7.4 0 1 1 11.4 5.2M4.4 12.6H17.8M11.4 5.2A10.4 10.4 0 0 0 8.6 12.6A10.4 10.4 0 0 0 11.4 20' }),
      new SvgPrimitiveNode('rect', { x: 14.4, y: 6.4, width: 6.4, height: 5, rx: 1.2 }),
      new SvgPrimitiveNode('path', { d: 'M15.8 6.4V4.8A1.8 1.8 0 0 1 19.4 4.8V6.4' }),
    ],
  }),

  // SC-27 — 参考: icons0.dev (lucide/cookie)
  new SvgIconAsset({
    id: 'sec-i2-privacy-cookie',
    specimenCode: 'SC-27',
    nameJa: 'プライバシーCookie',
    nameEn: 'Privacy Cookie',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['Cookie', 'プライバシー', '同意バナー', 'トラッキング', '設定', 'cookie', 'privacy', 'consent'],
    description: 'ひと口かじった丸いビスケットとチップドットでCookie同意管理を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.8A8.2 8.2 0 1 0 20.2 12A3.2 3.2 0 0 1 16.4 9.2A3.2 3.2 0 0 1 14.8 4.4A8.2 8.2 0 0 0 12 3.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.8A8.2 8.2 0 1 0 20.2 12A3.2 3.2 0 0 1 16.4 9.2A3.2 3.2 0 0 1 14.8 4.4A8.2 8.2 0 0 0 12 3.8Z' }),
      new SvgPrimitiveNode('circle', { cx: 8.6, cy: 9.8, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 10.6, cy: 15.2, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 14.8, cy: 13.6, r: 0.9 }, 'solidFill'),
    ],
  }),

  // SC-28 — 参考: icons0.dev (lucide/venetian-mask)
  new SvgIconAsset({
    id: 'sec-i2-incognito-mask',
    specimenCode: 'SC-28',
    nameJa: '匿名シークレット保護',
    nameEn: 'Incognito Privacy Mask',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['匿名', 'シークレット', 'プライバシー保護', 'マスク', '非公開', 'incognito', 'anonymous', 'mask'],
    description: '優美なカーブの仮面フォルムで匿名モード・個人情報マスキングを表すマスクSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.2 9.4C6.4 7.6 9.6 8.2 12 9.8C14.4 8.2 17.6 7.6 20.8 9.4C20.6 13.8 18.2 16.8 15 16.6C13.4 16.5 12.6 15.2 12 14.4C11.4 15.2 10.6 16.5 9 16.6C5.8 16.8 3.4 13.8 3.2 9.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.2 9.4C6.4 7.6 9.6 8.2 12 9.8C14.4 8.2 17.6 7.6 20.8 9.4C20.6 13.8 18.2 16.8 15 16.6C13.4 16.5 12.6 15.2 12 14.4C11.4 15.2 10.6 16.5 9 16.6C5.8 16.8 3.4 13.8 3.2 9.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M6.8 12.2A1.8 1.2 0 0 1 10 12.2' }),
      new SvgPrimitiveNode('path', { d: 'M14 12.2A1.8 1.2 0 0 1 17.2 12.2' }),
    ],
  }),

  // SC-29 — 参考: icons0.dev (lucide/shield-ellipsis)
  new SvgIconAsset({
    id: 'sec-i2-mfa-shield',
    specimenCode: 'SC-29',
    nameJa: '多要素パスコード盾',
    nameEn: 'MFA Passcode Shield',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['MFA', 'ワンタイムパスワード', 'OTP', '認証中', 'セキュリティ', 'mfa', 'otp', 'passcode'],
    description: 'シールド中央に並ぶ3つのドットが順に点灯しワンタイム認証を示すMFA盾SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.4L19.4 6.4V12.2C19.4 16.4 16.2 19.6 12 21C7.8 19.6 4.6 16.4 4.6 12.2V6.4L12 3.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.4L19.4 6.4V12.2C19.4 16.4 16.2 19.6 12 21C7.8 19.6 4.6 16.4 4.6 12.2V6.4L12 3.4Z' }),
      new SvgPrimitiveNode('circle', { cx: 8.6, cy: 12, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.4, cy: 12, r: 0.9 }, 'solidFill'),
    ],
  }),

  // =========================================================================
  // デザイン・クリエイティブ (CR-21 〜 CR-28: 8点)
  // =========================================================================

  // CR-21 — 参考: icons0.dev (lucide/highlighter)
  new SvgIconAsset({
    id: 'creative-i2-highlighter',
    specimenCode: 'CR-21',
    nameJa: '蛍光マーカーペン',
    nameEn: 'Highlighter Marker',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['マーカー', '蛍光ペン', 'ハイライト', '強調', '注釈', 'highlighter', 'marker', 'annotate'],
    description: '斜め平芯チップと黄色い蛍光ハイライトラインで要点マーキングを表すペンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M14.2 4.6L19.4 9.8L11.6 17.6L6.4 12.4L14.2 4.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.2 4.6L19.4 9.8L11.6 17.6L6.4 12.4L14.2 4.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M7.4 13.4L4.4 16.4L6.2 18.2L9.8 15.8' }),
      new SvgPrimitiveNode('line', { x1: 4.4, y1: 20, x2: 18.6, y2: 20, stroke: GLOBAL_THEME.svgMotifColors.warningYellowFill }, 'customStroke'),
    ],
  }),

  // CR-22 — 参考: icons0.dev (lucide/frame)
  new SvgIconAsset({
    id: 'creative-i2-artboard-frame',
    specimenCode: 'CR-22',
    nameJa: 'アートボード枠',
    nameEn: 'Artboard Frame',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['アートボード', 'フレーム', 'レイアウト枠', 'UI設計', 'デザイン', 'frame', 'artboard', 'canvas'],
    description: '四辺が外へ突き抜けるガイドライン構造でUIデザイン用フレームを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 6.4, y: 6.4, width: 11.2, height: 11.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 3.2, y1: 6.4, x2: 20.8, y2: 6.4 }),
      new SvgPrimitiveNode('line', { x1: 3.2, y1: 17.6, x2: 20.8, y2: 17.6 }),
      new SvgPrimitiveNode('line', { x1: 6.4, y1: 3.2, x2: 6.4, y2: 20.8 }),
      new SvgPrimitiveNode('line', { x1: 17.6, y1: 3.2, x2: 17.6, y2: 20.8 }),
    ],
  }),

  // CR-23 — 参考: icons0.dev (lucide/lasso)
  new SvgIconAsset({
    id: 'creative-i2-lasso-select',
    specimenCode: 'CR-23',
    nameJa: 'なげなわ選択ツール',
    nameEn: 'Lasso Selection',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['なげなわ', '自由選択', 'レタッチ', '切り抜き', 'デザインツール', 'lasso', 'select', 'retouch'],
    description: '自由曲線ループと結び目リングで任意領域の囲み選択を表すなげなわSVG。',
    nodes: [
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 10, rx: 7.8, ry: 5.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 10, rx: 7.8, ry: 5.4 }),
      new SvgPrimitiveNode('circle', { cx: 7.2, cy: 15.2, r: 1.8 }),
      new SvgPrimitiveNode('path', { d: 'M7.2 17C7.2 19.2 9.4 20.2 11.4 19.8' }),
    ],
  }),

  // CR-24 — 参考: icons0.dev (lucide/spline)
  new SvgIconAsset({
    id: 'creative-i2-spline-path',
    specimenCode: 'CR-24',
    nameJa: 'スプライン曲線ノード',
    nameEn: 'Spline Curve Path',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['スプライン', 'パス', 'アンカーポイント', 'ベクター', '曲線', 'spline', 'vector', 'anchor'],
    description: '2つの角丸アンカーノードを美しい四分円カーブで結ぶベクターパスSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 15.6, y: 3.6, width: 4.8, height: 4.8, rx: 1.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.6, y: 15.6, width: 4.8, height: 4.8, rx: 1.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6 15.6A10 10 0 0 1 15.6 6' }),
      new SvgPrimitiveNode('rect', { x: 15.6, y: 3.6, width: 4.8, height: 4.8, rx: 1.2 }),
      new SvgPrimitiveNode('rect', { x: 3.6, y: 15.6, width: 4.8, height: 4.8, rx: 1.2 }),
    ],
  }),

  // CR-25 — 参考: icons0.dev (lucide/paint-bucket)
  new SvgIconAsset({
    id: 'creative-i2-paint-bucket',
    specimenCode: 'CR-25',
    nameJa: '塗りつぶしバケツ',
    nameEn: 'Paint Fill Bucket',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['塗りつぶし', 'バケツ', 'ペイント', '背景色', '着色', 'bucket', 'fill', 'paint'],
    description: '斜めに傾いた缶から鮮やかなインクの雫がこぼれ落ちる塗りつぶしツールSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M10.4 5.2L17.4 12.2L11.4 18.2A1.8 1.8 0 0 1 8.8 18.2L4.4 13.8A1.8 1.8 0 0 1 4.4 11.2L10.4 5.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.4 5.2L17.4 12.2L11.4 18.2A1.8 1.8 0 0 1 8.8 18.2L4.4 13.8A1.8 1.8 0 0 1 4.4 11.2L10.4 5.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 3.2L11.4 6.2M4.4 11.8H16.8' }),
      new SvgPrimitiveNode('path', { d: 'M19 14.4C19 14.4 20.8 16.8 20.8 18.2A1.8 1.8 0 0 1 17.2 18.2C17.2 16.8 19 14.4 19 14.4Z', fill: GLOBAL_THEME.svgMotifColors.manaBlueFill }, 'customFill'),
    ],
  }),

  // CR-26 — 参考: icons0.dev (lucide/paint-roller)
  new SvgIconAsset({
    id: 'creative-i2-paint-roller',
    specimenCode: 'CR-26',
    nameJa: 'ペイントローラー',
    nameEn: 'Paint Roller',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['ローラー', '塗装', 'テーマ着せ替え', 'リフォーム', 'ペイント', 'roller', 'theme', 'coat'],
    description: '横長ローラーヘッドとS字アーム・握りグリップでテーマ一括着せ替えを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4, y: 3.6, width: 13.6, height: 5.4, rx: 1.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4, y: 3.6, width: 13.6, height: 5.4, rx: 1.6 }),
      new SvgPrimitiveNode('path', { d: 'M17.6 6.4H20V11.2L12 13V15.4' }),
      new SvgPrimitiveNode('rect', { x: 10.2, y: 15.4, width: 3.6, height: 5, rx: 1 }),
    ],
  }),

  // CR-27 — 参考: icons0.dev (lucide/shapes)
  new SvgIconAsset({
    id: 'creative-i2-vector-shapes',
    specimenCode: 'CR-27',
    nameJa: '基本図形シェイプ',
    nameEn: 'Geometric Shapes',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['図形', 'シェイプ', '三角', '円', '四角', 'shapes', 'geometry', 'primitives'],
    description: '三角・円・四角の3つの基本プリミティブを調和配置したデザイン素材SVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '8.4,3.8 12.6,11 4.2,11' }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 16.2, cy: 16.4, r: 3.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('polygon', { points: '8.4,3.8 12.6,11 4.2,11' }),
      new SvgPrimitiveNode('rect', { x: 4.2, y: 13.4, width: 6.2, height: 6.2, rx: 1.2 }),
      new SvgPrimitiveNode('circle', { cx: 16.2, cy: 16.4, r: 3.6 }),
    ],
  }),

  // CR-28 — 参考: icons0.dev (lucide/sticker)
  new SvgIconAsset({
    id: 'creative-i2-peel-sticker',
    specimenCode: 'CR-28',
    nameJa: 'めくれるステッカー',
    nameEn: 'Peel Sticker',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['ステッカー', 'シール', 'デカール', '遊び心', 'ラベル', 'sticker', 'decal', 'badge'],
    description: '右下がくるりとめくれた愛らしいスマイル付きダイカットステッカーSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M15.4 3.8H6.8A3 3 0 0 0 3.8 6.8V17.2A3 3 0 0 0 6.8 20.2H13.6L20.2 13.6V8.6A4.8 4.8 0 0 0 15.4 3.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.4 3.8H6.8A3 3 0 0 0 3.8 6.8V17.2A3 3 0 0 0 6.8 20.2H13.6L20.2 13.6V8.6A4.8 4.8 0 0 0 15.4 3.8Z' }),
      new SvgPrimitiveNode('path', { d: 'M13.6 20.2V15.4A1.8 1.8 0 0 1 15.4 13.6H20.2' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 12.6A3.4 3.4 0 0 0 13.4 13.4' }),
      new SvgPrimitiveNode('circle', { cx: 9, cy: 9.2, r: 0.8 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 13.2, cy: 9.2, r: 0.8 }, 'solidFill'),
    ],
  }),
];
