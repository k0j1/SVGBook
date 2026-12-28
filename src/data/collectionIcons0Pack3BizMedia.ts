import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第3弾キュレーション（EC・ショッピング / メディア / 通信 / SNS：計24点）。
 * すべて24×24デュオトーン設計のオリジナルSVGとしてゼロから再構築。
 */
export const ICONS0_PACK3_BIZ_MEDIA_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // EC・ショッピング (EC-30 〜 EC-36: 7点)
  // =========================================================================

  // EC-30 — 参考: icons0.dev (lucide/hand-coins)
  new SvgIconAsset({
    id: 'ec-i3-hand-coins',
    specimenCode: 'EC-30',
    nameJa: 'コイン手渡し決済',
    nameEn: 'Hand Coins Payment',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['チップ', '支払い', 'お釣り', 'コイン', '決済', 'coins', 'tip', 'payment'],
    description: '差し出した手のひらの上に2枚のコインが浮かぶ対面の支払い・還元を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 15.8, cy: 6.4, r: 2.5 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 10.6, cy: 9.2, r: 2.3 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 15.8, cy: 6.4, r: 2.5 }),
      new SvgPrimitiveNode('circle', { cx: 10.6, cy: 9.2, r: 2.3 }),
      new SvgPrimitiveNode('path', { d: 'M3.4 15.8H8.6L11.6 17.6H17.4A1.6 1.6 0 0 1 17.4 20.6H9.6L6 18.8H3.4' }),
      new SvgPrimitiveNode('line', { x1: 3.4, y1: 14.4, x2: 3.4, y2: 20.2 }),
    ],
  }),

  // EC-31 — 参考: icons0.dev (lucide/weight)
  new SvgIconAsset({
    id: 'ec-i3-shipping-weight',
    specimenCode: 'EC-31',
    nameJa: '配送計量ウェイト',
    nameEn: 'Shipping Weight Scale',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['重量', '計量', '送料', '分銅', '梱包', 'weight', 'mass', 'shipping'],
    description: '上部リングと台形ボディで構成されたクラシカルな配送重量計量ウェイトSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.8 9.2H17.2L19.8 18.6A1.6 1.6 0 0 1 18.2 20.6H5.8A1.6 1.6 0 0 1 4.2 18.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 6, r: 2.6 }),
      new SvgPrimitiveNode('path', { d: 'M6.8 9.2H17.2L19.8 18.6A1.6 1.6 0 0 1 18.2 20.6H5.8A1.6 1.6 0 0 1 4.2 18.6Z' }),
      new SvgPrimitiveNode('line', { x1: 9.2, y1: 15.4, x2: 14.8, y2: 15.4 }),
    ],
  }),

  // EC-32 — 参考: icons0.dev (lucide/package-plus)
  new SvgIconAsset({
    id: 'ec-i3-package-plus',
    specimenCode: 'EC-32',
    nameJa: '在庫入庫パッケージ',
    nameEn: 'Stock Package Add',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['入庫', '在庫追加', '梱包', '荷物', '発注', 'package', 'stock', 'add'],
    description: '立体キューブ梱包箱の右下にプラス記号を添えた新規在庫登録・入庫SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.2L19.6 7.4V12.6L12 16.8L4.4 12.6V7.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 20.8L4.4 16.6V7.4L12 3.2L19.6 7.4V11.8' }),
      new SvgPrimitiveNode('path', { d: 'M4.4 7.4L12 11.6L19.6 7.4M12 11.6V20.8' }),
      new SvgPrimitiveNode('path', { d: 'M17.6 14.4V20M14.8 17.2H20.4' }),
    ],
  }),

  // EC-33 — 参考: icons0.dev (lucide/badge-dollar-sign)
  new SvgIconAsset({
    id: 'ec-i3-dollar-badge',
    specimenCode: 'EC-33',
    nameJa: 'ドル価格プレミアムバッジ',
    nameEn: 'Dollar Price Badge',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['ドル', '価格', '外貨決済', 'バッジ', 'プレミアム', 'dollar', 'price', 'currency'],
    description: '花弁状スカロップ紋章の中央にドル記号を刻んだ海外決済・プレミアム価格SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3L14.4 4.4L17.2 4.2L18.4 6.8L20.8 8.4L20.2 11.2L21 13.8L18.8 15.6L18 18.4L15.2 18.8L13.2 20.8L10.8 19.6L8 20L6.6 17.4L4 16L4.4 13.2L3.2 10.6L5.4 8.6L6 5.8L8.8 5.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M14.4 9.2A2.4 2.4 0 0 0 10.2 9.4C10.2 11.4 14.4 11.2 14.4 13.8A2.4 2.4 0 0 1 9.6 14.4' }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 6.8, x2: 12, y2: 17.2 }),
    ],
  }),

  // EC-34 — 参考: icons0.dev (lucide/landmark)
  new SvgIconAsset({
    id: 'ec-i3-bank-landmark',
    specimenCode: 'EC-34',
    nameJa: '金融バンク窓口',
    nameEn: 'Bank Institution',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['銀行', '金融機関', '口座', '振込', '窓口', 'bank', 'landmark', 'finance'],
    description: '切妻ペディメント屋根と4本の列柱を備えた格式ある銀行・金融機関SVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '12,3.4 20.4,8.2 3.6,8.2' }, 'duotoneFill'),
      new SvgPrimitiveNode('polygon', { points: '12,3.4 20.4,8.2 3.6,8.2' }),
      new SvgPrimitiveNode('line', { x1: 6, y1: 10.6, x2: 6, y2: 17.4 }),
      new SvgPrimitiveNode('line', { x1: 10, y1: 10.6, x2: 10, y2: 17.4 }),
      new SvgPrimitiveNode('line', { x1: 14, y1: 10.6, x2: 14, y2: 17.4 }),
      new SvgPrimitiveNode('line', { x1: 18, y1: 10.6, x2: 18, y2: 17.4 }),
      new SvgPrimitiveNode('line', { x1: 3.4, y1: 20, x2: 20.6, y2: 20 }),
    ],
  }),

  // EC-35 — 参考: icons0.dev (lucide/warehouse)
  new SvgIconAsset({
    id: 'ec-i3-warehouse',
    specimenCode: 'EC-35',
    nameJa: '物流フルフィルメント倉庫',
    nameEn: 'Fulfillment Warehouse',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['倉庫', '物流', '在庫拠点', 'フルフィルメント', '出荷', 'warehouse', 'logistics', 'depot'],
    description: '大開口シャッターの奥に整然と積まれた在庫棚を描いたEC物流倉庫SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.4 8.6L12 3.8L20.6 8.6V19.8H16.8V11.6H7.2V19.8H3.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.4 19.8V8.6L12 3.8L20.6 8.6V19.8' }),
      new SvgPrimitiveNode('path', { d: 'M7.2 19.8V11.4H16.8V19.8' }),
      new SvgPrimitiveNode('line', { x1: 7.2, y1: 14.4, x2: 16.8, y2: 14.4 }),
      new SvgPrimitiveNode('line', { x1: 7.2, y1: 17.2, x2: 16.8, y2: 17.2 }),
    ],
  }),

  // EC-36 — 参考: icons0.dev (lucide/ticket-check)
  new SvgIconAsset({
    id: 'ec-i3-ticket-check',
    specimenCode: 'EC-36',
    nameJa: '確認済み入場チケット',
    nameEn: 'Validated Ticket',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['チケット', '入場券', 'もぎり', '確認済み', 'イベント', 'ticket', 'pass', 'validated'],
    description: '左右に半円ノッチが入ったチケット中央に承認チェックを記した電子入場券SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.4 6.6A1.6 1.6 0 0 1 5 5H19A1.6 1.6 0 0 1 20.6 6.6V9.6A2.4 2.4 0 0 0 20.6 14.4V17.4A1.6 1.6 0 0 1 19 19H5A1.6 1.6 0 0 1 3.4 17.4V14.4A2.4 2.4 0 0 0 3.4 9.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.4 6.6A1.6 1.6 0 0 1 5 5H19A1.6 1.6 0 0 1 20.6 6.6V9.6A2.4 2.4 0 0 0 20.6 14.4V17.4A1.6 1.6 0 0 1 19 19H5A1.6 1.6 0 0 1 3.4 17.4V14.4A2.4 2.4 0 0 0 3.4 9.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M9 12.2L11.1 14.3L15.4 9.8' }),
    ],
  }),

  // =========================================================================
  // メディア・音響 (MD-31 〜 MD-36: 6点)
  // =========================================================================

  // MD-31 — 参考: icons0.dev (lucide/volume-x)
  new SvgIconAsset({
    id: 'media-i3-volume-mute',
    specimenCode: 'MD-31',
    nameJa: '消音ミュートスピーカー',
    nameEn: 'Muted Speaker',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['ミュート', '消音', '無音', 'スピーカー', '音量オフ', 'mute', 'silent', 'volume-off'],
    description: 'スピーカーコーンの右側に明快な×印を添えたサウンド消音ミュートSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.4 9.4H7L12 5.2V18.8L7 14.6H3.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.4 9.4H7L12 5.2V18.8L7 14.6H3.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M15.8 9.4L20.6 14.6M20.6 9.4L15.8 14.6' }),
    ],
  }),

  // MD-32 — 参考: icons0.dev (lucide/skip-forward)
  new SvgIconAsset({
    id: 'media-i3-skip-next',
    specimenCode: 'MD-32',
    nameJa: '次トラックへスキップ',
    nameEn: 'Skip Next Track',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['次へ', 'スキップ', 'トラック送り', '再生制御', 'プレイヤー', 'skip', 'next', 'forward'],
    description: '右向き再生トライアングルと終端ストップバーを組み合わせた次曲スキップSVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '5.4,5.4 15.2,12 5.4,18.6' }, 'duotoneFill'),
      new SvgPrimitiveNode('polygon', { points: '5.4,5.4 15.2,12 5.4,18.6' }),
      new SvgPrimitiveNode('line', { x1: 18.6, y1: 5.4, x2: 18.6, y2: 18.6 }),
    ],
  }),

  // MD-33 — 参考: icons0.dev (lucide/skip-back)
  new SvgIconAsset({
    id: 'media-i3-skip-prev',
    specimenCode: 'MD-33',
    nameJa: '前トラックへ戻る',
    nameEn: 'Skip Previous Track',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['前へ', '頭出し', 'トラック戻し', '再生制御', 'プレイヤー', 'previous', 'back', 'skip'],
    description: '先頭ストップバーと左向き三角形で曲の頭出し・前トラック移動を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '18.6,5.4 8.8,12 18.6,18.6' }, 'duotoneFill'),
      new SvgPrimitiveNode('polygon', { points: '18.6,5.4 8.8,12 18.6,18.6' }),
      new SvgPrimitiveNode('line', { x1: 5.4, y1: 5.4, x2: 5.4, y2: 18.6 }),
    ],
  }),

  // MD-34 — 参考: icons0.dev (lucide/airplay)
  new SvgIconAsset({
    id: 'media-i3-airplay',
    specimenCode: 'MD-34',
    nameJa: '画面ミラーリング配信',
    nameEn: 'Screen AirPlay Cast',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['ミラーリング', 'キャスト', 'AirPlay', '外部画面', '投影', 'airplay', 'cast', 'screen'],
    description: 'ワイドスクリーン下部へ上向き三角ビームを投影するワイヤレス画面共有SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 4.4, width: 17.2, height: 11.4, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.2 15.8H5.4A2 2 0 0 1 3.4 13.8V6.4A2 2 0 0 1 5.4 4.4H18.6A2 2 0 0 1 20.6 6.4V13.8A2 2 0 0 1 18.6 15.8H17.8' }),
      new SvgPrimitiveNode('polygon', { points: '12,14.6 16.4,20 7.6,20' }),
    ],
  }),

  // MD-35 — 参考: icons0.dev (lucide/audio-waveform)
  new SvgIconAsset({
    id: 'media-i3-waveform',
    specimenCode: 'MD-35',
    nameJa: '音声波形ウェーブフォーム',
    nameEn: 'Audio Waveform',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['音声波形', 'ボイス', 'オーディオ', '収録', 'サウンド', 'waveform', 'voice', 'audio'],
    description: 'リズミカルに振幅が変化する5本バーで音声収録・再生波形を描くSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.6, y: 5.4, width: 16.8, height: 13.2, rx: 3.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 4.4, y1: 10.2, x2: 4.4, y2: 13.8 }),
      new SvgPrimitiveNode('line', { x1: 8.2, y1: 7.2, x2: 8.2, y2: 16.8 }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 4.2, x2: 12, y2: 19.8 }),
      new SvgPrimitiveNode('line', { x1: 15.8, y1: 8, x2: 15.8, y2: 16 }),
      new SvgPrimitiveNode('line', { x1: 19.6, y1: 10.2, x2: 19.6, y2: 13.8 }),
    ],
  }),

  // MD-36 — 参考: icons0.dev (lucide/boom-box)
  new SvgIconAsset({
    id: 'media-i3-boombox',
    specimenCode: 'MD-36',
    nameJa: 'レトロラジカセ',
    nameEn: 'Retro Boombox',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['ラジカセ', 'ブームボックス', 'ステレオ', 'レトロ', '音楽', 'boombox', 'stereo', 'retro'],
    description: 'キャリーハンドルと左右ツインウーファーを備えたストリート系ラジカセSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.2, y: 8.4, width: 17.6, height: 11.4, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6 8.4V5.6A1.4 1.4 0 0 1 7.4 4.2H16.6A1.4 1.4 0 0 1 18 5.6V8.4' }),
      new SvgPrimitiveNode('rect', { x: 3.2, y: 8.4, width: 17.6, height: 11.4, rx: 2 }),
      new SvgPrimitiveNode('circle', { cx: 8, cy: 14.4, r: 2.6 }),
      new SvgPrimitiveNode('circle', { cx: 16, cy: 14.4, r: 2.6 }),
      new SvgPrimitiveNode('line', { x1: 10.8, y1: 11.2, x2: 13.2, y2: 11.2 }),
    ],
  }),

  // =========================================================================
  // 通信・連絡 (CM-30 〜 CM-35: 6点)
  // =========================================================================

  // CM-30 — 参考: icons0.dev (lucide/phone-missed)
  new SvgIconAsset({
    id: 'comm-i3-phone-missed',
    specimenCode: 'CM-30',
    nameJa: '不在着信アラート',
    nameEn: 'Missed Phone Call',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['不在着信', '電話', '取り逃し', '着信履歴', '通話', 'phone-missed', 'call', 'alert'],
    description: '受話器の右上に跳ね返るV字矢印を添えて応答できなかった不在着信を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.2 4.6H8.4L9.8 8.4L7.8 9.8A10.4 10.4 0 0 0 14.2 16.2L15.6 14.2L19.4 15.6V18.8A1.8 1.8 0 0 1 17.6 20.6C10.2 20.2 3.8 13.8 3.4 6.4A1.8 1.8 0 0 1 5.2 4.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.2 4.6H8.4L9.8 8.4L7.8 9.8A10.4 10.4 0 0 0 14.2 16.2L15.6 14.2L19.4 15.6V18.8A1.8 1.8 0 0 1 17.6 20.6C10.2 20.2 3.8 13.8 3.4 6.4A1.8 1.8 0 0 1 5.2 4.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M13.6 4.8L16.8 8L20.4 4.4M17.2 4.4H20.4V7.6' }),
    ],
  }),

  // CM-31 — 参考: icons0.dev (lucide/mail-open)
  new SvgIconAsset({
    id: 'comm-i3-mail-open',
    specimenCode: 'CM-31',
    nameJa: '開封済みメール',
    nameEn: 'Opened Mail Envelope',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['開封メール', '既読', '受信箱', '封筒', '連絡', 'mail-open', 'read', 'envelope'],
    description: 'フラップを上向きに開いた封筒フォルムで既読・開封済みメールを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.6 9.8L12 4L20.4 9.8V18.6A1.6 1.6 0 0 1 18.8 20.2H5.2A1.6 1.6 0 0 1 3.6 18.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.6 9.8L12 4L20.4 9.8V18.6A1.6 1.6 0 0 1 18.8 20.2H5.2A1.6 1.6 0 0 1 3.6 18.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M3.8 10L12 15L20.2 10' }),
    ],
  }),

  // CM-32 — 参考: icons0.dev (lucide/reply-all)
  new SvgIconAsset({
    id: 'comm-i3-reply-all',
    specimenCode: 'CM-32',
    nameJa: '全員へ一斉返信',
    nameEn: 'Reply All Arrows',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['全員返信', '一斉返信', 'メール返信', 'リプライ', '連絡', 'reply-all', 'respond', 'mail'],
    description: '二重の左向き矢じりと滑らかな弧線でメーリングリスト全員への返信を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M9.6 10H15.4A5 5 0 0 1 20.4 15V18.4H16.6V15A1.4 1.4 0 0 0 15.2 13.6H9.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.4 6.2L3.6 10L7.4 13.8' }),
      new SvgPrimitiveNode('path', { d: 'M11.6 6.2L7.8 10L11.6 13.8' }),
      new SvgPrimitiveNode('path', { d: 'M8 10H15.4A5 5 0 0 1 20.4 15V18.6' }),
    ],
  }),

  // CM-33 — 参考: icons0.dev (lucide/share-2)
  new SvgIconAsset({
    id: 'comm-i3-share-nodes',
    specimenCode: 'CM-33',
    nameJa: 'マルチチャネル共有',
    nameEn: 'Share Network Nodes',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['共有', 'シェア', '拡散', 'リンク送信', 'ネットワーク', 'share', 'network', 'nodes'],
    description: '3つの丸ノードを2本の枝線で結んだ定番のコンテンツ共有シンボルSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 17.6, cy: 5.8, r: 2.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 6.4, cy: 12, r: 2.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 17.6, cy: 18.2, r: 2.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 8.7, y1: 10.7, x2: 15.3, y2: 7.1 }),
      new SvgPrimitiveNode('line', { x1: 8.7, y1: 13.3, x2: 15.3, y2: 16.9 }),
      new SvgPrimitiveNode('circle', { cx: 17.6, cy: 5.8, r: 2.6 }),
      new SvgPrimitiveNode('circle', { cx: 6.4, cy: 12, r: 2.6 }),
      new SvgPrimitiveNode('circle', { cx: 17.6, cy: 18.2, r: 2.6 }),
    ],
  }),

  // CM-34 — 参考: icons0.dev (lucide/bell-off)
  new SvgIconAsset({
    id: 'comm-i3-bell-mute',
    specimenCode: 'CM-34',
    nameJa: '通知サイレント消音',
    nameEn: 'Muted Notification Bell',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['通知オフ', 'サイレント', 'ミュート', 'ベル消音', 'おやすみ', 'bell-off', 'silent', 'mute'],
    description: '通知ベルに斜線スラッシュを重ねてアラート消音・おやすみモードを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.8 10.4A5.2 5.2 0 0 1 17.2 10.4C17.2 14.4 18.8 16.2 19.6 17H4.4C5.2 16.2 6.8 14.4 6.8 10.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.8 5.8A5.2 5.2 0 0 1 17.2 10.4C17.2 12.6 17.8 14.2 18.4 15.2' }),
      new SvgPrimitiveNode('path', { d: 'M6.8 10.6C6.8 14.4 5.2 16.2 4.4 17H16.6' }),
      new SvgPrimitiveNode('path', { d: 'M10 19.6A2.2 2.2 0 0 0 14 19.6' }),
      new SvgPrimitiveNode(
        'line',
        { x1: 3.6, y1: 3.6, x2: 20.4, y2: 20.4, stroke: GLOBAL_THEME.svgMotifColors.rainbowRed },
        'customStroke'
      ),
    ],
  }),

  // CM-35 — 参考: icons0.dev (lucide/contact-round)
  new SvgIconAsset({
    id: 'comm-i3-contact-card',
    specimenCode: 'CM-35',
    nameJa: '連絡先プロフィール名刺',
    nameEn: 'Contact Profile Card',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['連絡先', 'プロフィール', '名刺', 'アカウント', '人脈', 'contact', 'profile', 'card'],
    description: '上部インデックスピン付きカードに人物アバターを収めた連絡先カードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 5, width: 15.6, height: 15.4, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.2, y: 5, width: 15.6, height: 15.4, rx: 2.2 }),
      new SvgPrimitiveNode('path', { d: 'M8.6 3.2V5M15.4 3.2V5' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 11, r: 2.5 }),
      new SvgPrimitiveNode('path', { d: 'M7.4 19.8A4.8 4.8 0 0 1 16.6 19.8' }),
    ],
  }),

  // =========================================================================
  // SNS・ソーシャル (SN-32 〜 SN-36: 5点)
  // =========================================================================

  // SN-32 — 参考: icons0.dev (lucide/badge-check)
  new SvgIconAsset({
    id: 'social-i3-verified-badge',
    specimenCode: 'SN-32',
    nameJa: '公式認証アカウント',
    nameEn: 'Official Verified Badge',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['公式', '認証バッジ', 'チェック', '本人確認', 'SNS', 'verified', 'official', 'badge'],
    description: 'スカロップ花弁バッジの中央にチェックを刻んだ公式認証アカウントSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3L14.4 4.4L17.2 4.2L18.4 6.8L20.8 8.4L20.2 11.2L21 13.8L18.8 15.6L18 18.4L15.2 18.8L13.2 20.8L10.8 19.6L8 20L6.6 17.4L4 16L4.4 13.2L3.2 10.6L5.4 8.6L6 5.8L8.8 5.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M8.6 12.2L11 14.6L15.8 9.6' }),
    ],
  }),

  // SN-33 — 参考: icons0.dev (lucide/flame)
  new SvgIconAsset({
    id: 'social-i3-trend-flame',
    specimenCode: 'SN-33',
    nameJa: '急上昇バズ炎トレンド',
    nameEn: 'Trending Hot Flame',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['バズ', '急上昇', 'ホット', 'トレンド', '人気', 'flame', 'hot', 'trending'],
    description: '力強く立ち上る二重の炎シルエットで急上昇・ホットトピックを表すSNSトレンドSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12.4 3.2C15.6 6.2 18.4 9.6 18.4 14A6.4 6.4 0 0 1 5.6 14C5.6 11.4 7 9.4 8.4 7.8C8.4 9.8 9.6 10.8 10.6 10.8C10.2 8.2 11 5.4 12.4 3.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12.4 3.2C15.6 6.2 18.4 9.6 18.4 14A6.4 6.4 0 0 1 5.6 14C5.6 11.4 7 9.4 8.4 7.8C8.4 9.8 9.6 10.8 10.6 10.8C10.2 8.2 11 5.4 12.4 3.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M12.2 13.2C13.6 14.4 14.4 15.8 14.4 17A2.4 2.4 0 0 1 9.6 17C9.6 15.8 10.6 14.4 12.2 13.2Z' }),
    ],
  }),

  // SN-34 — 参考: icons0.dev (lucide/messages-square)
  new SvgIconAsset({
    id: 'social-i3-thread-chat',
    specimenCode: 'SN-34',
    nameJa: 'スレッド討論チャット',
    nameEn: 'Thread Discussion',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['スレッド', '返信', '討論', 'コミュニティ', '会話', 'thread', 'forum', 'discussion'],
    description: '前後に重なり合う2つの角丸吹き出しで活発なスレッド討論を表すSNSチャットSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.6 5.2A1.8 1.8 0 0 1 5.4 3.4H13.8A1.8 1.8 0 0 1 15.6 5.2V11.2A1.8 1.8 0 0 1 13.8 13H7.4L3.6 16Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.6 5.2A1.8 1.8 0 0 1 5.4 3.4H13.8A1.8 1.8 0 0 1 15.6 5.2V11.2A1.8 1.8 0 0 1 13.8 13H7.4L3.6 16Z' }),
      new SvgPrimitiveNode('path', { d: 'M15.8 8.6H18.6A1.8 1.8 0 0 1 20.4 10.4V20.2L16.8 17.4H10.4A1.8 1.8 0 0 1 8.6 15.6V13.4' }),
    ],
  }),

  // SN-35 — 参考: icons0.dev (lucide/smile-plus)
  new SvgIconAsset({
    id: 'social-i3-emoji-plus',
    specimenCode: 'SN-35',
    nameJa: 'リアクション絵文字追加',
    nameEn: 'Add Reaction Emoji',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['リアクション', '絵文字追加', 'スタンプ', 'スマイル', 'SNS', 'emoji', 'reaction', 'plus'],
    description: '笑顔フェイス円の右上にプラス記号を添えたSNSリアクション追加ボタンSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 11.4, cy: 12.6, r: 7.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.2 12.6A7.8 7.8 0 1 1 11.4 4.8' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 14.6A3.6 3.6 0 0 0 14.4 14.6' }),
      new SvgPrimitiveNode('circle', { cx: 8.8, cy: 10.8, r: 0.75 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 14, cy: 10.8, r: 0.75 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M17.8 3.6V8.6M15.3 6.1H20.3' }),
    ],
  }),

  // SN-36 — 参考: icons0.dev (lucide/link-2)
  new SvgIconAsset({
    id: 'social-i3-bio-link',
    specimenCode: 'SN-36',
    nameJa: 'プロフィールリンク共有',
    nameEn: 'Bio Profile Link',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['リンク', 'URL', 'プロフィール', '連携', 'チェーン', 'link', 'bio', 'chain'],
    description: '左右の丸環を中央バーで水平に繋いだクリーンなプロフィールURLリンクSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 7.6, width: 17.2, height: 8.8, rx: 4.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9.6 7.8H7.4A4.2 4.2 0 0 0 7.4 16.2H9.6' }),
      new SvgPrimitiveNode('path', { d: 'M14.4 7.8H16.6A4.2 4.2 0 0 1 16.6 16.2H14.4' }),
      new SvgPrimitiveNode('line', { x1: 8.4, y1: 12, x2: 15.6, y2: 12 }),
    ],
  }),
];
