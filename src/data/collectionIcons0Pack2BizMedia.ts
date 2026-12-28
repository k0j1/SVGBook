import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第2弾キュレーション（EC・決済 / メディア・音声 / コミュニケーション / SNS：計35点）。
 * すべて24×24デュオトーン設計のオリジナルSVGとしてゼロから再構築。
 */
export const ICONS0_PACK2_BIZ_MEDIA_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // EC・決済 (EC-21 〜 EC-29: 9点)
  // =========================================================================

  // EC-21 — 参考: icons0.dev (lucide/tags)
  new SvgIconAsset({
    id: 'ec-i2-multi-tags',
    specimenCode: 'EC-21',
    nameJa: 'まとめ割プライスタグ',
    nameEn: 'Bundle Price Tags',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['まとめ割', 'タグ複数', 'カテゴリー', '価格ラベル', 'セール', 'tags', 'bundle', 'labels'],
    description: '2枚重なったプライスタグでまとめ買い割引や複数商品ラベルを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.4 5.4A1.6 1.6 0 0 1 6 3.8H10.6L17.4 10.6A1.8 1.8 0 0 1 17.4 13.2L13.2 17.4A1.8 1.8 0 0 1 10.6 17.4L4.4 11.2V5.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.4 5.4A1.6 1.6 0 0 1 6 3.8H10.6L17.4 10.6A1.8 1.8 0 0 1 17.4 13.2L13.2 17.4A1.8 1.8 0 0 1 10.6 17.4L4.4 11.2V5.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M14.4 4.4L20.4 10.4A1.8 1.8 0 0 1 20.4 13L15.8 17.6' }),
      new SvgPrimitiveNode('circle', { cx: 8.2, cy: 7.6, r: 0.9 }, 'solidFill'),
    ],
  }),

  // EC-22 — 参考: icons0.dev (lucide/ticket-percent)
  new SvgIconAsset({
    id: 'ec-i2-discount-ticket',
    specimenCode: 'EC-22',
    nameJa: '割引％クーポン券',
    nameEn: 'Percent Coupon Ticket',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['割引券', 'クーポン', 'プロモコード', '％オフ', '特典', 'coupon', 'voucher', 'percent'],
    description: '両端に半円ノッチを刻んだチケット中央に％マークを収めた割引クーポンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.4 7.4A1.6 1.6 0 0 1 5 5.8H19A1.6 1.6 0 0 1 20.6 7.4V10A2 2 0 0 0 20.6 14V16.6A1.6 1.6 0 0 1 19 18.2H5A1.6 1.6 0 0 1 3.4 16.6V14A2 2 0 0 0 3.4 10V7.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.4 7.4A1.6 1.6 0 0 1 5 5.8H19A1.6 1.6 0 0 1 20.6 7.4V10A2 2 0 0 0 20.6 14V16.6A1.6 1.6 0 0 1 19 18.2H5A1.6 1.6 0 0 1 3.4 16.6V14A2 2 0 0 0 3.4 10V7.4Z' }),
      new SvgPrimitiveNode('line', { x1: 14.6, y1: 9.4, x2: 9.4, y2: 14.6 }),
      new SvgPrimitiveNode('circle', { cx: 9.6, cy: 9.8, r: 0.85 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 14.4, cy: 14.2, r: 0.85 }, 'solidFill'),
    ],
  }),

  // EC-23 — 参考: icons0.dev (lucide/wallet-cards)
  new SvgIconAsset({
    id: 'ec-i2-card-wallet',
    specimenCode: 'EC-23',
    nameJa: 'カードケース財布',
    nameEn: 'Card Holder Wallet',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['カードケース', '会員証', 'ポイントカード', '支払い方法', '財布', 'cards', 'wallet', 'membership'],
    description: '複数枚の決済カードが美しく収まるスリムなカードウォレットSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 5.2, width: 17.2, height: 13.6, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 5.2, width: 17.2, height: 13.6, rx: 2.2 }),
      new SvgPrimitiveNode('path', { d: 'M3.4 9.6H20.6M3.4 13.4H8.6L10.2 15.2H13.8L15.4 13.4H20.6' }),
    ],
  }),

  // EC-24 — 参考: icons0.dev (lucide/piggy-bank)
  new SvgIconAsset({
    id: 'ec-i2-piggy-bank',
    specimenCode: 'EC-24',
    nameJa: '貯金箱バンク',
    nameEn: 'Piggy Bank Savings',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['貯金箱', '貯蓄', '節約', 'マネー', '積立', 'piggy-bank', 'savings', 'finance'],
    description: '背中にコイン投入口を備えた愛らしいフォルムの貯蓄・資産形成ブタ貯金箱SVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M11 17.2H14V19.2A1 1 0 0 0 15 20.2H17A1 1 0 0 0 18 19.2V16.4A3.2 3.2 0 0 0 20 14.4H20.8A1 1 0 0 0 21.8 13.4V11.6A1 1 0 0 0 20.8 10.6H20A5 5 0 0 0 18 6.8V3.8A3.8 3.8 0 0 0 14.8 5.4L14.4 5.8H11A5.8 5.8 0 0 0 5.2 11.6V12.4A5 5 0 0 0 7.2 16.4V19.2A1 1 0 0 0 8.2 20.2H10A1 1 0 0 0 11 19.2Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M11 17.2H14V19.2A1 1 0 0 0 15 20.2H17A1 1 0 0 0 18 19.2V16.4A3.2 3.2 0 0 0 20 14.4H20.8A1 1 0 0 0 21.8 13.4V11.6A1 1 0 0 0 20.8 10.6H20A5 5 0 0 0 18 6.8V3.8A3.8 3.8 0 0 0 14.8 5.4L14.4 5.8H11A5.8 5.8 0 0 0 5.2 11.6V12.4A5 5 0 0 0 7.2 16.4V19.2A1 1 0 0 0 8.2 20.2H10A1 1 0 0 0 11 19.2Z',
      }),
      new SvgPrimitiveNode('circle', { cx: 16, cy: 10.4, r: 0.75 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 8.4V9.4A1.8 1.8 0 0 0 4.4 11.2H5.2' }),
    ],
  }),

  // EC-25 — 参考: icons0.dev (lucide/package-check)
  new SvgIconAsset({
    id: 'ec-i2-parcel-delivered',
    specimenCode: 'EC-25',
    nameJa: '配達完了ボックス',
    nameEn: 'Delivered Parcel',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['配達完了', '検品済み', '配送ステータス', '荷物', '受け取り', 'delivered', 'parcel', 'checked'],
    description: '立体梱包ボックス右下に緑色の配達完了チェックを配した配送ステータスSVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '11.4,3.6 18.8,7.6 11.4,11.6 4,7.6' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M18.8 12.2V7.6L11.4 3.6L4 7.6V15.8L11.4 19.8L13.2 18.8' }),
      new SvgPrimitiveNode('path', { d: 'M4 7.6L11.4 11.6L18.8 7.6M11.4 11.6V19.8' }),
      new SvgPrimitiveNode('path', { d: 'M15.2 17.2L17.2 19.2L20.8 15.4', stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
    ],
  }),

  // EC-26 — 参考: icons0.dev (lucide/badge-japanese-yen)
  new SvgIconAsset({
    id: 'ec-i2-yen-badge',
    specimenCode: 'EC-26',
    nameJa: '円価格プレミアムバッジ',
    nameEn: 'Yen Price Badge',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['円', '日本円', '価格', '料金プラン', '税込', 'yen', 'jpy', 'price'],
    description: 'スカラップ認証シールの中央に端正な￥記号を刻んだ日本円価格バッジSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.4L14.4 4.8L17.2 4.8L18.2 7.4L20.6 9.4L19.8 12L20.6 14.6L18.2 16.6L17.2 19.2L14.4 19.2L12 20.6L9.6 19.2L6.8 19.2L5.8 16.6L3.4 14.6L4.2 12L3.4 9.4L5.8 7.4L6.8 4.8L9.6 4.8L12 3.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M9 8.2L12 11.8L15 8.2M12 11.8V16.6M9.2 12.6H14.8M9.2 14.8H14.8' }),
    ],
  }),

  // EC-27 — 参考: icons0.dev (lucide/scan-qr-code)
  new SvgIconAsset({
    id: 'ec-i2-qr-checkout',
    specimenCode: 'EC-27',
    nameJa: 'QRコード決済スキャン',
    nameEn: 'QR Checkout Scan',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['QR決済', 'コード支払い', 'スキャン', 'キャッシュレス', 'モバイル決済', 'qr-pay', 'checkout', 'scan'],
    description: 'スキャンガイド枠内にQRパターンを収めたスマホ決済レジ用アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 7.4, y: 7.4, width: 3.4, height: 3.4, rx: 0.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 13.2, y: 7.4, width: 3.4, height: 3.4, rx: 0.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.8 7.6V5.6A1.8 1.8 0 0 1 5.6 3.8H7.6M16.4 3.8H18.4A1.8 1.8 0 0 1 20.2 5.6V7.6M20.2 16.4V18.4A1.8 1.8 0 0 1 18.4 20.2H16.4M7.6 20.2H5.6A1.8 1.8 0 0 1 3.8 18.4V16.4' }),
      new SvgPrimitiveNode('rect', { x: 7.4, y: 7.4, width: 3.4, height: 3.4, rx: 0.6 }),
      new SvgPrimitiveNode('rect', { x: 13.2, y: 7.4, width: 3.4, height: 3.4, rx: 0.6 }),
      new SvgPrimitiveNode('rect', { x: 7.4, y: 13.2, width: 3.4, height: 3.4, rx: 0.6 }),
      new SvgPrimitiveNode('path', { d: 'M13.4 13.4H16.4V16.4' }),
    ],
  }),

  // EC-28 — 参考: icons0.dev (lucide/banknote-arrow-up)
  new SvgIconAsset({
    id: 'ec-i2-cashback-note',
    specimenCode: 'EC-28',
    nameJa: 'キャッシュバック増額',
    nameEn: 'Cashback Payout',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['入金', 'キャッシュバック', '売上増', 'チャージ', '振込', 'payout', 'deposit', 'cashback'],
    description: '紙幣右下から勢いよく上向き矢印が伸びるチャージ・売上入金アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.2, y: 5.8, width: 17.6, height: 11.4, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.2 17.2H5.2A2 2 0 0 1 3.2 15.2V7.8A2 2 0 0 1 5.2 5.8H18.8A2 2 0 0 1 20.8 7.8V11.8' }),
      new SvgPrimitiveNode('circle', { cx: 11.4, cy: 11.5, r: 2.2 }),
      new SvgPrimitiveNode('path', { d: 'M18 20.4V14.4M15.4 16.8L18 14.2L20.6 16.8', stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
    ],
  }),

  // EC-29 — 参考: icons0.dev (lucide/receipt-text)
  new SvgIconAsset({
    id: 'ec-i2-itemized-receipt',
    specimenCode: 'EC-29',
    nameJa: '明細レシート伝票',
    nameEn: 'Itemized Receipt',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['明細', '購入履歴', '納品書', 'レシート', '伝票', 'receipt', 'statement', 'order'],
    description: '上下ジグザグの切取り縁と3段の明細行で注文履歴・領収明細を表す伝票SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.2 3.8L7.4 5.2L9.8 3.8L12 5.2L14.2 3.8L16.6 5.2L18.8 3.8V20.2L16.6 18.8L14.2 20.2L12 18.8L9.8 20.2L7.4 18.8L5.2 20.2V3.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.2 3.8L7.4 5.2L9.8 3.8L12 5.2L14.2 3.8L16.6 5.2L18.8 3.8V20.2L16.6 18.8L14.2 20.2L12 18.8L9.8 20.2L7.4 18.8L5.2 20.2V3.8Z' }),
      new SvgPrimitiveNode('line', { x1: 8.6, y1: 9.2, x2: 15.4, y2: 9.2 }),
      new SvgPrimitiveNode('line', { x1: 8.6, y1: 12.4, x2: 15.4, y2: 12.4 }),
      new SvgPrimitiveNode('line', { x1: 8.6, y1: 15.6, x2: 12.8, y2: 15.6 }),
    ],
  }),

  // =========================================================================
  // メディア・音声 (MD-22 〜 MD-30: 9点)
  // =========================================================================

  // MD-22 — 参考: icons0.dev (lucide/disc-3)
  new SvgIconAsset({
    id: 'media-i2-spinning-disc',
    specimenCode: 'MD-22',
    nameJa: '回転ミュージックCD',
    nameEn: 'Spinning Music Disc',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['CD', 'アルバム', 'ディスク', '音楽再生', 'トラック', 'disc', 'album', 'cd'],
    description: '光沢溝アークとセンターホールを備えた音楽アルバム・再生中ディスクSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.4 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 2.2 }),
      new SvgPrimitiveNode('path', { d: 'M6.8 12A5.2 5.2 0 0 1 12 6.8' }),
      new SvgPrimitiveNode('path', { d: 'M17.2 12A5.2 5.2 0 0 1 12 17.2' }),
    ],
  }),

  // MD-23 — 参考: icons0.dev (lucide/speaker)
  new SvgIconAsset({
    id: 'media-i2-hi-fi-speaker',
    specimenCode: 'MD-23',
    nameJa: 'Hi-Fiフロアスピーカー',
    nameEn: 'Hi-Fi Speaker Box',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['スピーカー', 'ウーファー', '重低音', 'オーディオ', '音響', 'speaker', 'woofer', 'hifi'],
    description: '上部ツイーターと大口径ウーファーを搭載した重低音スタジオスピーカーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5.4, y: 3.4, width: 13.2, height: 17.2, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 5.4, y: 3.4, width: 13.2, height: 17.2, rx: 2.2 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 7.4, r: 1.1 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 14.4, r: 3.4 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 14.4, r: 1 }, 'solidFill'),
    ],
  }),

  // MD-24 — 参考: icons0.dev (lucide/mic-vocal)
  new SvgIconAsset({
    id: 'media-i2-vocal-mic',
    specimenCode: 'MD-24',
    nameJa: 'ボーカルライブマイク',
    nameEn: 'Vocal Stage Mic',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['ボーカル', 'カラオケ', 'ライブ', '歌', 'ステージマイク', 'vocal', 'karaoke', 'mic'],
    description: '丸いグリルヘッドと斜めハンドグリップでライブ歌唱を盛り上げるマイクSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 15.8, cy: 8.2, r: 4.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 15.8, cy: 8.2, r: 4.2 }),
      new SvgPrimitiveNode('line', { x1: 12.8, y1: 5.2, x2: 18.8, y2: 11.2 }),
      new SvgPrimitiveNode('path', { d: 'M12.2 10.6L5.2 16.4A1.5 1.5 0 0 0 7.4 18.6L13.2 11.6' }),
    ],
  }),

  // MD-25 — 参考: icons0.dev (lucide/rewind)
  new SvgIconAsset({
    id: 'media-i2-rewind-back',
    specimenCode: 'MD-25',
    nameJa: '巻き戻しリワインド',
    nameEn: 'Rewind Back',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['巻き戻し', '前へ', 'スキップ', '動画操作', 'プレイヤー', 'rewind', 'previous', 'back'],
    description: '左向きに連なる2枚の再生トライアングルで早戻し操作を示すリワインドSVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '11.4,6.4 4.2,12 11.4,17.6' }, 'duotoneFill'),
      new SvgPrimitiveNode('polygon', { points: '19.8,6.4 12.6,12 19.8,17.6' }, 'duotoneFill'),
      new SvgPrimitiveNode('polygon', { points: '11.4,6.4 4.2,12 11.4,17.6' }),
      new SvgPrimitiveNode('polygon', { points: '19.8,6.4 12.6,12 19.8,17.6' }),
    ],
  }),

  // MD-26 — 参考: icons0.dev (lucide/fast-forward)
  new SvgIconAsset({
    id: 'media-i2-fast-forward',
    specimenCode: 'MD-26',
    nameJa: '早送りフォワード',
    nameEn: 'Fast Forward',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['早送り', '次へ', '倍速再生', 'スキップ', 'プレイヤー', 'forward', 'skip', 'speed'],
    description: '右向きに並ぶ2枚のシャープ三角形で倍速再生・早送りを表すフォワードSVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '4.2,6.4 11.4,12 4.2,17.6' }, 'duotoneFill'),
      new SvgPrimitiveNode('polygon', { points: '12.6,6.4 19.8,12 12.6,17.6' }, 'duotoneFill'),
      new SvgPrimitiveNode('polygon', { points: '4.2,6.4 11.4,12 4.2,17.6' }),
      new SvgPrimitiveNode('polygon', { points: '12.6,6.4 19.8,12 12.6,17.6' }),
    ],
  }),

  // MD-27 — 参考: icons0.dev (lucide/shuffle)
  new SvgIconAsset({
    id: 'media-i2-shuffle-play',
    specimenCode: 'MD-27',
    nameJa: 'シャッフル再生',
    nameEn: 'Shuffle Tracks',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['シャッフル', 'ランダム', 'プレイリスト', '音楽', '切替', 'shuffle', 'random', 'playlist'],
    description: '中央で鮮やかに交差する2本のルート矢印でランダム再生を表すシャッフルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.8 17.6H6.8L16.2 6.4H20M17.2 3.8L20 6.4L17.2 9' }),
      new SvgPrimitiveNode('path', { d: 'M3.8 6.4H6.8L16.2 17.6H20M17.2 15L20 17.6L17.2 20.2' }),
    ],
  }),

  // MD-28 — 参考: icons0.dev (lucide/repeat-2)
  new SvgIconAsset({
    id: 'media-i2-repeat-loop',
    specimenCode: 'MD-28',
    nameJa: 'リピートループ再生',
    nameEn: 'Repeat Loop',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['リピート', 'ループ', '繰り返し', '連続再生', '音楽', 'repeat', 'loop', 'replay'],
    description: '上下に循環する2本の角丸矢印でシームレスな連続リピート再生を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 6.4, y: 6.6, width: 11.2, height: 10.8, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.8 9.2L6.6 6.4L9.4 9.2M6.6 6.6V15.4A2 2 0 0 0 8.6 17.4H13.4' }),
      new SvgPrimitiveNode('path', { d: 'M20.2 14.8L17.4 17.6L14.6 14.8M17.4 17.4V8.6A2 2 0 0 0 15.4 6.6H10.6' }),
    ],
  }),

  // MD-29 — 参考: icons0.dev (lucide/piano)
  new SvgIconAsset({
    id: 'media-i2-piano-keys',
    specimenCode: 'MD-29',
    nameJa: 'グランドピアノ鍵盤',
    nameEn: 'Grand Piano Keys',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['ピアノ', '鍵盤', '演奏', 'クラシック', '楽器', 'piano', 'keyboard', 'music'],
    description: '優美な曲線ボディと白黒鍵盤を備えたグランドピアノ・音楽演奏SVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M18.2 8.2C16.8 8.2 15.6 7.4 15 6.2A6.4 6.4 0 0 0 2.6 9.2V14H21.4V11.4C21.4 9.6 20 8.2 18.2 8.2Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M18.2 8.2C16.8 8.2 15.6 7.4 15 6.2A6.4 6.4 0 0 0 2.6 9.2V19.4A1.8 1.8 0 0 0 4.4 21.2H19.6A1.8 1.8 0 0 0 21.4 19.4V11.4C21.4 9.6 20 8.2 18.2 8.2ZM2.6 14H21.4',
      }),
      new SvgPrimitiveNode('line', { x1: 6.4, y1: 14, x2: 6.4, y2: 18 }),
      new SvgPrimitiveNode('line', { x1: 10.2, y1: 14, x2: 10.2, y2: 18 }),
      new SvgPrimitiveNode('line', { x1: 13.8, y1: 14, x2: 13.8, y2: 18 }),
      new SvgPrimitiveNode('line', { x1: 17.6, y1: 14, x2: 17.6, y2: 18 }),
    ],
  }),

  // MD-30 — 参考: icons0.dev (lucide/image-play)
  new SvgIconAsset({
    id: 'media-i2-video-gallery',
    specimenCode: 'MD-30',
    nameJa: '動画サムネイル再生',
    nameEn: 'Video Thumbnail Play',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['サムネイル', '動画ギャラリー', 'メディアライブラリ', 'ムービー', '再生', 'thumbnail', 'gallery', 'video'],
    description: '風景フレーム右下に再生ボタンを重ねた動画ギャラリー・リール一覧SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.6, y: 4.2, width: 15.4, height: 14.6, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12.4 18.8H5.8A2.2 2.2 0 0 1 3.6 16.6V6.4A2.2 2.2 0 0 1 5.8 4.2H16.8A2.2 2.2 0 0 1 19 6.4V11.2' }),
      new SvgPrimitiveNode('circle', { cx: 8.2, cy: 8.6, r: 1.3 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M4.2 16.2L8.6 12L11.8 14.6' }),
      new SvgPrimitiveNode('polygon', { points: '15.2,13.4 20.6,16.6 15.2,19.8' }),
    ],
  }),

  // =========================================================================
  // コミュニケーション (CM-21 〜 CM-29: 9点)
  // =========================================================================

  // CM-21 — 参考: icons0.dev (lucide/mail-check)
  new SvgIconAsset({
    id: 'comm-i2-mail-verified',
    specimenCode: 'CM-21',
    nameJa: '送信完了メール',
    nameEn: 'Verified Sent Mail',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['送信完了', '認証メール', '確認済み', '配信成功', 'メール', 'mail-check', 'delivered', 'verified'],
    description: '封筒の右下に緑の完了チェックを添えてメール配信成功・本人確認完了を示すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 5.4, width: 17.2, height: 12.6, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M20.6 12.6V7.4A2 2 0 0 0 18.6 5.4H5.4A2 2 0 0 0 3.4 7.4V16A2 2 0 0 0 5.4 18H12.8' }),
      new SvgPrimitiveNode('path', { d: 'M4.2 7.2L12 12.4L19.8 7.2' }),
      new SvgPrimitiveNode('path', { d: 'M15 17.4L17 19.4L20.8 15.4', stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
    ],
  }),

  // CM-22 — 参考: icons0.dev (lucide/message-circle-more)
  new SvgIconAsset({
    id: 'comm-i2-typing-bubble',
    specimenCode: 'CM-22',
    nameJa: '入力中ドット会話',
    nameEn: 'Typing Chat Bubble',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['入力中', 'タイピング', 'チャット', '応答待ち', '会話', 'typing', 'chat', 'bubble'],
    description: '丸い吹き出し中央で3つのドットが波打つリアルタイム入力中インジケーターSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 4A8 8 0 1 1 5.2 16.2L3.6 20.2L7.8 18.6A8 8 0 0 1 12 4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 4A8 8 0 1 1 5.2 16.2L3.6 20.2L7.8 18.6A8 8 0 0 1 12 4Z' }),
      new SvgPrimitiveNode('circle', { cx: 8.6, cy: 12, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.4, cy: 12, r: 0.9 }, 'solidFill'),
    ],
  }),

  // CM-23 — 参考: icons0.dev (lucide/bell-dot)
  new SvgIconAsset({
    id: 'comm-i2-unread-bell',
    specimenCode: 'CM-23',
    nameJa: '未読ドット通知ベル',
    nameEn: 'Unread Dot Bell',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['未読通知', '新着バッジ', 'アラート', 'お知らせ', 'ベル', 'unread', 'notification', 'badge'],
    description: '右上に真っ赤な未読ドットバッジが点滅する新着お知らせベルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M17.2 14.8V11.2A5.2 5.2 0 0 0 6.8 11.2V14.8L4.8 17H19.2L17.2 14.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.2 11.6V14.8L19.2 17H4.8L6.8 14.8V11.2A5.2 5.2 0 0 1 12.6 6' }),
      new SvgPrimitiveNode('path', { d: 'M10 19.8A2.2 2.2 0 0 0 14 19.8' }),
      new SvgPrimitiveNode('circle', { cx: 17.8, cy: 6.4, r: 2.2, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customFill'),
    ],
  }),

  // CM-24 — 参考: icons0.dev (lucide/phone-forwarded)
  new SvgIconAsset({
    id: 'comm-i2-call-forward',
    specimenCode: 'CM-24',
    nameJa: '通話転送フォワード',
    nameEn: 'Call Forwarding',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['転送電話', 'リダイレクト', '内線', 'コールセンター', '取次', 'forward', 'transfer', 'call'],
    description: '受話器の右上に水平転送矢印を添えたコールセンター・内線取次アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6 4.8H9.2L10.6 8.8L8.4 10.4A10.4 10.4 0 0 0 13.6 15.6L15.2 13.4L19.2 14.8V18A2 2 0 0 1 17 20C9.8 19.4 4.6 14.2 4 7A2 2 0 0 1 6 4.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6 4.8H9.2L10.6 8.8L8.4 10.4A10.4 10.4 0 0 0 13.6 15.6L15.2 13.4L19.2 14.8V18A2 2 0 0 1 17 20C9.8 19.4 4.6 14.2 4 7A2 2 0 0 1 6 4.8Z' }),
      new SvgPrimitiveNode('path', { d: 'M14 7.4H20.4M17.8 4.8L20.4 7.4L17.8 10' }),
    ],
  }),

  // CM-25 — 参考: icons0.dev (lucide/newspaper)
  new SvgIconAsset({
    id: 'comm-i2-daily-news',
    specimenCode: 'CM-25',
    nameJa: 'ニュース配信紙',
    nameEn: 'Daily Newspaper',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['ニュース', '新聞', 'プレスリリース', '記事', 'メディア', 'news', 'press', 'article'],
    description: '見出しブロックと段組み記事ラインで最新ニュース配信を表す新聞SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 12.6, height: 15.6, rx: 1.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.8 8.4H19A1.6 1.6 0 0 1 20.6 10V17.6A2.2 2.2 0 0 1 18.4 19.8H6A2 2 0 0 1 4 17.8V5.8A1.6 1.6 0 0 1 5.6 4.2H15.2A1.6 1.6 0 0 1 16.8 5.8V17.6A2.2 2.2 0 0 0 18.4 19.8' }),
      new SvgPrimitiveNode('rect', { x: 7.2, y: 7.4, width: 6.4, height: 3.6, rx: 0.7 }),
      new SvgPrimitiveNode('line', { x1: 7.2, y1: 13.8, x2: 13.8, y2: 13.8 }),
      new SvgPrimitiveNode('line', { x1: 7.2, y1: 16.6, x2: 12.2, y2: 16.6 }),
    ],
  }),

  // CM-26 — 参考: icons0.dev (lucide/notebook-tabs)
  new SvgIconAsset({
    id: 'comm-i2-index-book',
    specimenCode: 'CM-26',
    nameJa: 'インデックス電話帳',
    nameEn: 'Tabbed Directory Book',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['電話帳', '見出しタブ', '名簿', '顧客一覧', '連絡帳', 'directory', 'tabs', 'contacts'],
    description: '右端の見出しインデックスと左リング綴じを備えた整理しやすい顧客名簿SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5.4, y: 4, width: 13.4, height: 16, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 5.4, y: 4, width: 13.4, height: 16, rx: 2 }),
      new SvgPrimitiveNode('path', { d: 'M3.6 7.4H6.8M3.6 12H6.8M3.6 16.6H6.8' }),
      new SvgPrimitiveNode('line', { x1: 14.8, y1: 4, x2: 14.8, y2: 20 }),
      new SvgPrimitiveNode('path', { d: 'M14.8 9.2H18.8M14.8 14.8H18.8' }),
    ],
  }),

  // CM-27 — 参考: icons0.dev (lucide/headset)
  new SvgIconAsset({
    id: 'comm-i2-support-headset',
    specimenCode: 'CM-27',
    nameJa: 'サポートヘッドセット',
    nameEn: 'Support Headset',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['サポート', 'カスタマー対応', 'ヘルプデスク', '通話マイク', 'オペレーター', 'headset', 'support', 'helpdesk'],
    description: '口元へ伸びるブームマイク付きヘッドセットで親切なカスタマー窓口を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.6, y: 11.4, width: 3.4, height: 5.6, rx: 1.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 17, y: 11.4, width: 3.4, height: 5.6, rx: 1.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.2 12.6V11.4A7.8 7.8 0 0 1 19.8 11.4V12.6' }),
      new SvgPrimitiveNode('rect', { x: 3.6, y: 11.4, width: 3.4, height: 5.6, rx: 1.4 }),
      new SvgPrimitiveNode('rect', { x: 17, y: 11.4, width: 3.4, height: 5.6, rx: 1.4 }),
      new SvgPrimitiveNode('path', { d: 'M19 17V18.2A2.4 2.4 0 0 1 16.6 20.6H12.4' }),
    ],
  }),

  // CM-28 — 参考: icons0.dev (lucide/megaphone-off)
  new SvgIconAsset({
    id: 'comm-i2-mute-announce',
    specimenCode: 'CM-28',
    nameJa: 'アナウンス消音ミュート',
    nameEn: 'Muted Announcement',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['ミュート', '消音', '通知停止', 'サイレント', '広告オフ', 'mute', 'silent', 'megaphone-off'],
    description: '拡声器を赤い斜線で静かに遮断し通知ミュート・サイレント設定を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5 10.6L17.8 6.4V15.8L5 13.8V10.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11.6 8.4L17.8 6.4V14.2M14.4 15.2L5 13.8V10.6L7.4 9.8' }),
      new SvgPrimitiveNode('path', { d: 'M7.2 14L8.6 18.8H11' }),
      new SvgPrimitiveNode('line', { x1: 3.8, y1: 3.8, x2: 20.2, y2: 20.2, stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customStroke'),
    ],
  }),

  // CM-29 — 参考: icons0.dev (lucide/mail-search)
  new SvgIconAsset({
    id: 'comm-i2-mail-search',
    specimenCode: 'CM-29',
    nameJa: 'メール履歴検索',
    nameEn: 'Mail Archive Search',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['メール検索', '履歴探索', 'アーカイブ', '受信検索', 'フィルター', 'mail-search', 'find-mail', 'archive'],
    description: '封筒の右下に虫眼鏡を重ねて過去のやり取りを素早く探すメール検索SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 5.2, width: 16.8, height: 12.2, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M20.2 11.4V7.2A2 2 0 0 0 18.2 5.2H5.4A2 2 0 0 0 3.4 7.2V15.4A2 2 0 0 0 5.4 17.4H11.4' }),
      new SvgPrimitiveNode('path', { d: 'M4.2 7L11.8 12.2L19.4 7' }),
      new SvgPrimitiveNode('circle', { cx: 16.6, cy: 16.2, r: 2.6 }),
      new SvgPrimitiveNode('line', { x1: 18.6, y1: 18.2, x2: 20.8, y2: 20.4 }),
    ],
  }),

  // =========================================================================
  // SNS・ソーシャル (SN-24 〜 SN-31: 8点)
  // =========================================================================

  // SN-24 — 参考: icons0.dev (lucide/heart-handshake)
  new SvgIconAsset({
    id: 'sns-i2-collab-heart',
    specimenCode: 'SN-24',
    nameJa: '共感コラボハート',
    nameEn: 'Community Heart Bond',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['共感', 'コラボ', '支え合い', 'チャリティ', 'コミュニティ', 'collab', 'empathy', 'community'],
    description: 'ハートフォルムの中で温かく手を結び合う共感・コミュニティ連携SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 20C12 20 4.2 15.2 4.2 9.4A4.6 4.6 0 0 1 12 6.4A4.6 4.6 0 0 1 19.8 9.4C19.8 15.2 12 20 12 20Z', fill: GLOBAL_THEME.svgMotifColors.snsLikeRed, opacity: 0.22 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M12 20C12 20 4.2 15.2 4.2 9.4A4.6 4.6 0 0 1 12 6.4A4.6 4.6 0 0 1 19.8 9.4C19.8 15.2 12 20 12 20Z' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 11.4L11.2 14.2L15.8 9.6' }),
    ],
  }),

  // SN-25 — 参考: icons0.dev (lucide/thumbs-down)
  new SvgIconAsset({
    id: 'sns-i2-thumbs-down',
    specimenCode: 'SN-25',
    nameJa: 'バッド・見送り評価',
    nameEn: 'Thumbs Down',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['低評価', 'バッド', 'スキップ', 'フィードバック', 'SNS反応', 'dislike', 'thumbs-down', 'feedback'],
    description: '親指を下げた明快なシルエットで興味なし・改善要望フィードバックを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8.4 4.6H17.2A2 2 0 0 1 19.2 6.8L18 13.6A2 2 0 0 1 16 15.2H12.2L13 18.8A1.8 1.8 0 0 1 11 20.6L8.4 15.4V4.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.4 4.6H17.2A2 2 0 0 1 19.2 6.8L18 13.6A2 2 0 0 1 16 15.2H12.2L13 18.8A1.8 1.8 0 0 1 11 20.6L8.4 15.4V4.6Z' }),
      new SvgPrimitiveNode('rect', { x: 4, y: 4.6, width: 4.4, height: 10.6, rx: 1.2 }),
    ],
  }),

  // SN-26 — 参考: icons0.dev (lucide/message-square-quote)
  new SvgIconAsset({
    id: 'sns-i2-quote-repost',
    specimenCode: 'SN-26',
    nameJa: '引用リポスト吹き出し',
    nameEn: 'Quote Repost',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['引用', 'リポスト', '感想', 'クォート', 'SNS投稿', 'quote', 'repost', 'review'],
    description: '角丸バブルの中にダブルクォーテーションを刻んだ引用コメント・感想投稿SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.2 5.8A2 2 0 0 1 6.2 3.8H17.8A2 2 0 0 1 19.8 5.8V15A2 2 0 0 1 17.8 17H9.2L4.2 20.4V5.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.2 5.8A2 2 0 0 1 6.2 3.8H17.8A2 2 0 0 1 19.8 5.8V15A2 2 0 0 1 17.8 17H9.2L4.2 20.4V5.8Z' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 12.6V8.6H10.8V11.2A1.8 1.8 0 0 1 9 13' }),
      new SvgPrimitiveNode('path', { d: 'M13.6 12.6V8.6H16V11.2A1.8 1.8 0 0 1 14.2 13' }),
    ],
  }),

  // SN-27 — 参考: icons0.dev (lucide/user-round-search)
  new SvgIconAsset({
    id: 'sns-i2-find-friends',
    specimenCode: 'SN-27',
    nameJa: 'フレンド検索',
    nameEn: 'Find Friends',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['ユーザー検索', '友達探し', 'アカウント探索', 'フォロー候補', 'SNS', 'find-user', 'search-friends', 'discover'],
    description: 'ユーザーアイコン右下に虫眼鏡を添えて新しいクリエイターや友人を探すSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 9.6, cy: 7.8, r: 3.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 9.6, cy: 7.8, r: 3.4 }),
      new SvgPrimitiveNode('path', { d: 'M3.8 19.2A5.8 5.8 0 0 1 11.4 14.2' }),
      new SvgPrimitiveNode('circle', { cx: 16.4, cy: 16, r: 2.6 }),
      new SvgPrimitiveNode('line', { x1: 18.4, y1: 18, x2: 20.6, y2: 20.2 }),
    ],
  }),

  // SN-28 — 参考: icons0.dev (lucide/badge-plus)
  new SvgIconAsset({
    id: 'sns-i2-badge-join',
    specimenCode: 'SN-28',
    nameJa: 'メンバーシップ参加',
    nameEn: 'Membership Join Badge',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['メンバーシップ', 'ファンクラブ', '参加', '認証追加', 'VIP', 'membership', 'join', 'vip'],
    description: '花弁認証バッジ中央にプラス記号を配したメンバーシップ・限定コミュニティ参加SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.4L14.4 4.8L17.2 4.8L18.2 7.4L20.6 9.4L19.8 12L20.6 14.6L18.2 16.6L17.2 19.2L14.4 19.2L12 20.6L9.6 19.2L6.8 19.2L5.8 16.6L3.4 14.6L4.2 12L3.4 9.4L5.8 7.4L6.8 4.8L9.6 4.8L12 3.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 8.4V15.6M8.4 12H15.6' }),
    ],
  }),

  // SN-29 — 参考: icons0.dev (lucide/smile)
  new SvgIconAsset({
    id: 'sns-i2-happy-smile',
    specimenCode: 'SN-29',
    nameJa: 'スマイル好感度',
    nameEn: 'Happy Smile Face',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['スマイル', '笑顔', '満足度', 'ポジティブ', '絵文字', 'smile', 'happy', 'positive'],
    description: '柔らかな口角アークとつぶらな瞳で満足度アンケートや好反応を表す笑顔SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.2, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill, opacity: 0.24 }, 'customFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.2 }),
      new SvgPrimitiveNode('path', { d: 'M8.4 14.2A4.2 4.2 0 0 0 15.6 14.2' }),
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 10, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 14.8, cy: 10, r: 0.9 }, 'solidFill'),
    ],
  }),

  // SN-30 — 参考: icons0.dev (lucide/laugh)
  new SvgIconAsset({
    id: 'sns-i2-laugh-react',
    specimenCode: 'SN-30',
    nameJa: '大笑いリアクション',
    nameEn: 'Laugh Reaction',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['爆笑', '笑い', 'ウケる', 'スタンプ', 'リアクション', 'laugh', 'lol', 'funny'],
    description: '大きく開いた笑顔の口元でSNSの楽しいリアクションを盛り上げる爆笑絵文字SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.2, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill, opacity: 0.26 }, 'customFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.2 }),
      new SvgPrimitiveNode('path', { d: 'M7.8 13.6H16.2A4.4 4.4 0 0 1 7.8 13.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M8.2 9.8L9.6 8.6L11 9.8' }),
      new SvgPrimitiveNode('path', { d: 'M13 9.8L14.4 8.6L15.8 9.8' }),
    ],
  }),

  // SN-31 — 参考: icons0.dev (lucide/ribbon)
  new SvgIconAsset({
    id: 'sns-i2-support-ribbon',
    specimenCode: 'SN-31',
    nameJa: '応援チャリティリボン',
    nameEn: 'Awareness Ribbon',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['リボン', 'チャリティ', '応援キャンペーン', '記念日', '啓発', 'ribbon', 'charity', 'campaign'],
    description: '優美に交差するループと揺れる2本の裾で社会貢献・応援キャンペーンを表すリボンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 4.2C9 4.2 7.6 7 9.4 10L12 13.8L14.6 10C16.4 7 15 4.2 12 4.2Z', fill: GLOBAL_THEME.svgMotifColors.snsLikeRed, opacity: 0.22 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M14.6 10C16.4 7 15 4.2 12 4.2C9 4.2 7.6 7 9.4 10L16.8 19.6' }),
      new SvgPrimitiveNode('path', { d: 'M14.6 10L7.2 19.6' }),
    ],
  }),
];
