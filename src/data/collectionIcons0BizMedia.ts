import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev のオープンソースアイコン群を題材に、
 * EC・決済 / メディア・音声 / コミュニケーション / SNS の4カテゴリー各10点（計40点）を
 * 24×24 デュオトーン設計のオリジナルSVGとしてゼロから再構築したコレクション。
 */
export const ICONS0_BIZ_MEDIA_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // EC・決済 (EC-11 〜 EC-20)
  // =========================================================================

  // EC-11 — 参考: icons0.dev (lucide/wallet)
  new SvgIconAsset({
    id: 'ec-i0-digital-wallet',
    specimenCode: 'EC-11',
    nameJa: 'デジタルウォレット',
    nameEn: 'Digital Wallet',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['財布', 'ウォレット', '残高', 'キャッシュレス', '決済', 'wallet', 'balance', 'pay'],
    description: '留め具ポケットと丸みある革質感フォルムで電子マネー残高を表すウォレットSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.6, y: 6.4, width: 16.4, height: 13, rx: 2.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.6 6.4V5.2A1.4 1.4 0 0 1 7 3.8H17.2A1.4 1.4 0 0 1 18.6 5.2V6.4' }),
      new SvgPrimitiveNode('rect', { x: 3.6, y: 6.4, width: 16.4, height: 13, rx: 2.4 }),
      new SvgPrimitiveNode('rect', { x: 14.6, y: 10.8, width: 6, height: 4.2, rx: 1.4 }),
      new SvgPrimitiveNode('circle', { cx: 17.2, cy: 12.9, r: 0.8 }, 'solidFill'),
    ],
  }),

  // EC-12 — 参考: icons0.dev (lucide/barcode)
  new SvgIconAsset({
    id: 'ec-i0-product-barcode',
    specimenCode: 'EC-12',
    nameJa: '商品バーコード',
    nameEn: 'Product Barcode',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['バーコード', 'JANコード', '在庫', '商品管理', 'レジ', 'barcode', 'sku', 'retail'],
    description: '太細のリズムある縦バー配列で在庫管理や商品登録を直感的に表すバーコードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 5.6, width: 17.2, height: 12.8, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 5.4, y1: 6.8, x2: 5.4, y2: 17.2 }),
      new SvgPrimitiveNode('line', { x1: 8.6, y1: 6.8, x2: 8.6, y2: 17.2 }),
      new SvgPrimitiveNode('line', { x1: 11.4, y1: 6.8, x2: 11.4, y2: 17.2 }),
      new SvgPrimitiveNode('line', { x1: 15.2, y1: 6.8, x2: 15.2, y2: 17.2 }),
      new SvgPrimitiveNode('line', { x1: 18.6, y1: 6.8, x2: 18.6, y2: 17.2 }),
    ],
  }),

  // EC-13 — 参考: icons0.dev (lucide/package-open)
  new SvgIconAsset({
    id: 'ec-i0-package-unbox',
    specimenCode: 'EC-13',
    nameJa: '宅配ボックス開封',
    nameEn: 'Package Unbox',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['開封', '荷物', '宅配', 'アンボックス', 'EC配送', 'package', 'unbox', 'parcel'],
    description: '左右のフラップが大きく開く瞬間を立体的に捉えた通販お届けボックスSVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '4.6,10.6 12,14.2 19.4,10.6 19.4,17.4 12,20.8 4.6,17.4' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 14.2V20.8M4.6 10.6V17.4L12 20.8L19.4 17.4V10.6' }),
      new SvgPrimitiveNode('path', { d: 'M12 14.2L4.6 10.6L2.8 7.2L10.2 3.8L12 7.2' }),
      new SvgPrimitiveNode('path', { d: 'M12 14.2L19.4 10.6L21.2 7.2L13.8 3.8L12 7.2' }),
    ],
  }),

  // EC-14 — 参考: icons0.dev (lucide/percent)
  new SvgIconAsset({
    id: 'ec-i0-discount-percent',
    specimenCode: 'EC-14',
    nameJa: '割引パーセント',
    nameEn: 'Discount Percent',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['割引', 'パーセント', 'オフ', 'セール', '消費税', 'percent', 'discount', 'off'],
    description: '対角スラッシュと2つのリング丸を際立たせた明快なディスカウント記号SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 7.4, cy: 7.4, r: 2.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 16.6, cy: 16.6, r: 2.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 18.6, y1: 5.4, x2: 5.4, y2: 18.6 }),
      new SvgPrimitiveNode('circle', { cx: 7.4, cy: 7.4, r: 2.8 }),
      new SvgPrimitiveNode('circle', { cx: 16.6, cy: 16.6, r: 2.8 }),
    ],
  }),

  // EC-15 — 参考: icons0.dev (lucide/banknote)
  new SvgIconAsset({
    id: 'ec-i0-cash-banknote',
    specimenCode: 'EC-15',
    nameJa: '紙幣キャッシュ',
    nameEn: 'Cash Banknote',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['紙幣', '現金', 'キャッシュ', '支払い', 'お札', 'banknote', 'cash', 'currency'],
    description: '中央エンブレム円と両端アクセントで現金決済や報酬支払いを表す紙幣SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.2, y: 6.2, width: 17.6, height: 11.6, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.2, y: 6.2, width: 17.6, height: 11.6, rx: 2.2 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 2.8 }),
      new SvgPrimitiveNode('line', { x1: 6.2, y1: 12, x2: 6.4, y2: 12 }),
      new SvgPrimitiveNode('line', { x1: 17.6, y1: 12, x2: 17.8, y2: 12 }),
    ],
  }),

  // EC-16 — 参考: icons0.dev (lucide/badge-percent)
  new SvgIconAsset({
    id: 'ec-i0-sale-badge',
    specimenCode: 'EC-16',
    nameJa: 'セール割引バッジ',
    nameEn: 'Sale Discount Badge',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['セール', '特価', 'バッジ', 'キャンペーン', 'お得', 'sale', 'badge', 'promo'],
    description: '花弁スカラップ型のシール中央に割引記号を収めたキャンペーン訴求バッジSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.2L14.4 4.8L17.4 4.8L18.4 7.6L20.8 9.6L19.8 12.4L20.8 15.2L18.4 17.2L17.4 20L14.4 20L12 21.4L9.6 20L6.6 20L5.6 17.2L3.2 15.2L4.2 12.4L3.2 9.6L5.6 7.6L6.6 4.8L9.6 4.8L12 3.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.2L14.4 4.8L17.4 4.8L18.4 7.6L20.8 9.6L19.8 12.4L20.8 15.2L18.4 17.2L17.4 20L14.4 20L12 21.4L9.6 20L6.6 20L5.6 17.2L3.2 15.2L4.2 12.4L3.2 9.6L5.6 7.6L6.6 4.8L9.6 4.8L12 3.2Z' }),
      new SvgPrimitiveNode('line', { x1: 14.8, y1: 9.2, x2: 9.2, y2: 14.8 }),
      new SvgPrimitiveNode('circle', { cx: 9.6, cy: 9.8, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 14.4, cy: 14.6, r: 0.9 }, 'solidFill'),
    ],
  }),

  // EC-17 — 参考: icons0.dev (lucide/shopping-basket)
  new SvgIconAsset({
    id: 'ec-i0-market-basket',
    specimenCode: 'EC-17',
    nameJa: 'マーケットかご',
    nameEn: 'Market Basket',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['買い物かご', 'バスケット', 'スーパー', '購入', 'EC', 'basket', 'grocery', 'shop'],
    description: '斜め吊りハンドルと通気スリット付き台形ボディの親しみやすい買い物かごSVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '3.8,10.2 20.2,10.2 18.2,19.4 5.8,19.4' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.4 10.2H20.6L18.4 19.4H5.6L3.4 10.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 10.2L11 4.6M15.6 10.2L13 4.6' }),
      new SvgPrimitiveNode('line', { x1: 9.2, y1: 13.4, x2: 9.6, y2: 16.6 }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 13.4, x2: 12, y2: 16.6 }),
      new SvgPrimitiveNode('line', { x1: 14.8, y1: 13.4, x2: 14.4, y2: 16.6 }),
    ],
  }),

  // EC-18 — 参考: icons0.dev (lucide/box)
  new SvgIconAsset({
    id: 'ec-i0-shipping-box',
    specimenCode: 'EC-18',
    nameJa: '出荷梱包ボックス',
    nameEn: 'Shipping Box',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['梱包', '段ボール', '出荷', '在庫', '小包', 'box', 'shipping', 'cargo'],
    description: '封緘テープラインとアイソメトリック3面構成で物流出荷を表す梱包箱SVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '12,3.6 19.6,7.8 12,12 4.4,7.8' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.6L19.6 7.8V16.2L12 20.4L4.4 16.2V7.8L12 3.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M4.4 7.8L12 12L19.6 7.8M12 12V20.4' }),
      new SvgPrimitiveNode('line', { x1: 8.2, y1: 5.7, x2: 15.8, y2: 9.9 }),
    ],
  }),

  // EC-19 — 参考: icons0.dev (lucide/landmark)
  new SvgIconAsset({
    id: 'ec-i0-bank-transfer',
    specimenCode: 'EC-19',
    nameJa: 'オンライン銀行振込',
    nameEn: 'Bank Transfer',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['銀行', '振込', '口座', '金融機関', '決済', 'bank', 'landmark', 'transfer'],
    description: '三角ペディメントと4本の古典柱で信頼感ある銀行振込・口座決済を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '12,3.6 20.2,8.4 3.8,8.4' }, 'duotoneFill'),
      new SvgPrimitiveNode('polygon', { points: '12,3.6 20.2,8.4 3.8,8.4' }),
      new SvgPrimitiveNode('line', { x1: 6.2, y1: 10.6, x2: 6.2, y2: 17.2 }),
      new SvgPrimitiveNode('line', { x1: 10, y1: 10.6, x2: 10, y2: 17.2 }),
      new SvgPrimitiveNode('line', { x1: 14, y1: 10.6, x2: 14, y2: 17.2 }),
      new SvgPrimitiveNode('line', { x1: 17.8, y1: 10.6, x2: 17.8, y2: 17.2 }),
      new SvgPrimitiveNode('line', { x1: 3.4, y1: 19.6, x2: 20.6, y2: 19.6 }),
    ],
  }),

  // EC-20 — 参考: icons0.dev (lucide/scan-barcode)
  new SvgIconAsset({
    id: 'ec-i0-barcode-scanner',
    specimenCode: 'EC-20',
    nameJa: 'レジバーコード読取',
    nameEn: 'Barcode Scanner',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['スキャン', 'バーコードリーダー', 'POS', '会計', 'チェックアウト', 'scan', 'pos', 'checkout'],
    description: '四隅の読み取りフレーム内にバーコードを収めたPOS・モバイル決済読取SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 6.2, y: 6.8, width: 11.6, height: 10.4, rx: 1.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.8 7.6V5.6A1.8 1.8 0 0 1 5.6 3.8H7.6M16.4 3.8H18.4A1.8 1.8 0 0 1 20.2 5.6V7.6M20.2 16.4V18.4A1.8 1.8 0 0 1 18.4 20.2H16.4M7.6 20.2H5.6A1.8 1.8 0 0 1 3.8 18.4V16.4' }),
      new SvgPrimitiveNode('line', { x1: 8, y1: 8.2, x2: 8, y2: 15.8 }),
      new SvgPrimitiveNode('line', { x1: 11.4, y1: 8.2, x2: 11.4, y2: 15.8 }),
      new SvgPrimitiveNode('line', { x1: 14.4, y1: 8.2, x2: 14.4, y2: 15.8 }),
      new SvgPrimitiveNode('line', { x1: 16.4, y1: 8.2, x2: 16.4, y2: 15.8 }),
    ],
  }),

  // =========================================================================
  // メディア・音声 (MD-12 〜 MD-21)
  // =========================================================================

  // MD-12 — 参考: icons0.dev (lucide/camera)
  new SvgIconAsset({
    id: 'media-i0-slr-camera',
    specimenCode: 'MD-12',
    nameJa: '一眼レフカメラ',
    nameEn: 'SLR Camera',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['カメラ', '写真', '撮影', 'シャッター', 'レンズ', 'camera', 'photo', 'capture'],
    description: 'ファインダー山と大口径レンズを備えた写真撮影・画像アップロード用カメラSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.6 8.4A2 2 0 0 1 5.6 6.4H8L9.6 4.4H14.4L16 6.4H18.4A2 2 0 0 1 20.4 8.4V17.4A2 2 0 0 1 18.4 19.4H5.6A2 2 0 0 1 3.6 17.4V8.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.6 8.4A2 2 0 0 1 5.6 6.4H8L9.6 4.4H14.4L16 6.4H18.4A2 2 0 0 1 20.4 8.4V17.4A2 2 0 0 1 18.4 19.4H5.6A2 2 0 0 1 3.6 17.4V8.4Z' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 13, r: 3.4 }),
      new SvgPrimitiveNode('circle', { cx: 17.2, cy: 9.4, r: 0.7 }, 'solidFill'),
    ],
  }),

  // MD-13 — 参考: icons0.dev (lucide/film)
  new SvgIconAsset({
    id: 'media-i0-cinema-film',
    specimenCode: 'MD-13',
    nameJa: '映画フィルムコマ',
    nameEn: 'Cinema Film Strip',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['フィルム', '映画', 'シネマ', '映像', 'コマ送り', 'film', 'cinema', 'movie'],
    description: '両端パーフォレーションと2フレーム画面で構成したクラシック映画フィルムSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 7.4, y: 3.8, width: 9.2, height: 16.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.6, y: 3.8, width: 16.8, height: 16.4, rx: 2 }),
      new SvgPrimitiveNode('line', { x1: 7.4, y1: 3.8, x2: 7.4, y2: 20.2 }),
      new SvgPrimitiveNode('line', { x1: 16.6, y1: 3.8, x2: 16.6, y2: 20.2 }),
      new SvgPrimitiveNode('line', { x1: 3.6, y1: 12, x2: 20.4, y2: 12 }),
      new SvgPrimitiveNode('path', { d: 'M3.6 8H7.4M3.6 16H7.4M16.6 8H20.4M16.6 16H20.4' }),
    ],
  }),

  // MD-14 — 参考: icons0.dev (lucide/radio)
  new SvgIconAsset({
    id: 'media-i0-fm-radio',
    specimenCode: 'MD-14',
    nameJa: 'FMラジオ受信機',
    nameEn: 'FM Radio Receiver',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['ラジオ', '放送', 'FM', 'チューナー', '音声番組', 'radio', 'fm', 'broadcast'],
    description: '斜めロッドアンテナと大型チューニングダイヤルを備えたレトロFMラジオSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.6, y: 8.6, width: 16.8, height: 11.2, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 6.2, y1: 8.6, x2: 16.8, y2: 4 }),
      new SvgPrimitiveNode('rect', { x: 3.6, y: 8.6, width: 16.8, height: 11.2, rx: 2.2 }),
      new SvgPrimitiveNode('circle', { cx: 8.4, cy: 14.4, r: 2.4 }),
      new SvgPrimitiveNode('line', { x1: 13.4, y1: 12.6, x2: 17.6, y2: 12.6 }),
      new SvgPrimitiveNode('line', { x1: 13.4, y1: 15.8, x2: 17.6, y2: 15.8 }),
    ],
  }),

  // MD-15 — 参考: icons0.dev (lucide/tv)
  new SvgIconAsset({
    id: 'media-i0-retro-tv',
    specimenCode: 'MD-15',
    nameJa: 'レトロテレビ画面',
    nameEn: 'Retro TV Set',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['テレビ', 'TV', '番組', 'モニター', '放送', 'tv', 'television', 'channel'],
    description: 'V字ウサギ耳アンテナと丸角ブラウン管フレームが愛らしいレトロテレビSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 7.8, width: 17.2, height: 12.2, rx: 2.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8 4L12 7.8L16 4' }),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 7.8, width: 17.2, height: 12.2, rx: 2.4 }),
      new SvgPrimitiveNode('path', { d: 'M10.4 11.6L14.4 13.9L10.4 16.2V11.6Z' }),
    ],
  }),

  // MD-16 — 参考: icons0.dev (lucide/guitar)
  new SvgIconAsset({
    id: 'media-i0-acoustic-guitar',
    specimenCode: 'MD-16',
    nameJa: 'アコースティックギター',
    nameEn: 'Acoustic Guitar',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['ギター', '楽器', '音楽', 'ライブ', 'バンド', 'guitar', 'music', 'instrument'],
    description: 'くびれのある共鳴ボディと斜めネック・サウンドホールを描いたギターSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.4 11.4C5.4 12.6 4.2 15.4 6.4 17.6C8.6 19.8 11.4 18.6 12.6 16.6C13.6 15.2 13.2 13.4 12.2 12.4C11 11.2 9 10.4 7.4 11.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.4 11.4C5.4 12.6 4.2 15.4 6.4 17.6C8.6 19.8 11.4 18.6 12.6 16.6C13.6 15.2 13.2 13.4 12.2 12.4C11 11.2 9 10.4 7.4 11.4Z' }),
      new SvgPrimitiveNode('line', { x1: 12.2, y1: 11.8, x2: 18.4, y2: 5.6 }),
      new SvgPrimitiveNode('path', { d: 'M17.2 4.4L19.6 6.8' }),
      new SvgPrimitiveNode('circle', { cx: 9.4, cy: 14.6, r: 1.2 }, 'solidFill'),
    ],
  }),

  // MD-17 — 参考: icons0.dev (lucide/drum)
  new SvgIconAsset({
    id: 'media-i0-rhythm-drum',
    specimenCode: 'MD-17',
    nameJa: 'リズムドラム太鼓',
    nameEn: 'Rhythm Drum',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['ドラム', '太鼓', '打楽器', 'ビート', 'リズム', 'drum', 'beat', 'percussion'],
    description: '交差する2本のスティックと響き渡る胴部ラインでビートを刻むドラムSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.2 10.6H19.8V16.6C19.8 18.4 16.3 19.8 12 19.8C7.7 19.8 4.2 18.4 4.2 16.6V10.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 10.6, rx: 7.8, ry: 2.8 }),
      new SvgPrimitiveNode('path', { d: 'M4.2 10.6V16.6C4.2 18.4 7.7 19.8 12 19.8C16.3 19.8 19.8 18.4 19.8 16.6V10.6' }),
      new SvgPrimitiveNode('line', { x1: 5.6, y1: 4.4, x2: 11.4, y2: 9.6 }),
      new SvgPrimitiveNode('line', { x1: 18.4, y1: 4.4, x2: 12.6, y2: 9.6 }),
      new SvgPrimitiveNode('line', { x1: 9.2, y1: 13.4, x2: 9.2, y2: 19.2 }),
      new SvgPrimitiveNode('line', { x1: 14.8, y1: 13.4, x2: 14.8, y2: 19.2 }),
    ],
  }),

  // MD-18 — 参考: icons0.dev (lucide/cassette-tape)
  new SvgIconAsset({
    id: 'media-i0-cassette-tape',
    specimenCode: 'MD-18',
    nameJa: 'カセットテープ',
    nameEn: 'Cassette Tape',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['カセット', 'テープ', 'アナログ', '録音', 'レトロ音源', 'cassette', 'tape', 'analog'],
    description: '左右の回転リールと台形ベースを備えたノスタルジックなカセットテープSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.2, y: 5.4, width: 17.6, height: 13.2, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.2, y: 5.4, width: 17.6, height: 13.2, rx: 2.2 }),
      new SvgPrimitiveNode('circle', { cx: 8.4, cy: 11, r: 2 }),
      new SvgPrimitiveNode('circle', { cx: 15.6, cy: 11, r: 2 }),
      new SvgPrimitiveNode('line', { x1: 8.4, y1: 13, x2: 15.6, y2: 13 }),
      new SvgPrimitiveNode('path', { d: 'M6.8 18.6L8 15.8H16L17.2 18.6' }),
    ],
  }),

  // MD-19 — 参考: icons0.dev (lucide/projector)
  new SvgIconAsset({
    id: 'media-i0-cinema-projector',
    specimenCode: 'MD-19',
    nameJa: 'シアタープロジェクター',
    nameEn: 'Cinema Projector',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['プロジェクター', '投影', '上映', 'シアター', 'プレゼン', 'projector', 'cinema', 'screen'],
    description: '投写レンズと光線インジケーターを備えたホームシアター・上映用プロジェクターSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 11, width: 17.2, height: 7.4, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 11, width: 17.2, height: 7.4, rx: 2 }),
      new SvgPrimitiveNode('circle', { cx: 9, cy: 14.7, r: 2.4 }),
      new SvgPrimitiveNode('line', { x1: 14.2, y1: 14.7, x2: 17.8, y2: 14.7 }),
      new SvgPrimitiveNode('path', { d: 'M9 5V7.6M5.2 6.8L6.8 8.4M12.8 6.8L11.2 8.4' }),
    ],
  }),

  // MD-20 — 参考: icons0.dev (lucide/podcast)
  new SvgIconAsset({
    id: 'media-i0-podcast-cast',
    specimenCode: 'MD-20',
    nameJa: 'ポッドキャスト配信',
    nameEn: 'Podcast Cast',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['ポッドキャスト', '音声配信', 'ラジオ', 'トーク', '番組', 'podcast', 'audio', 'stream'],
    description: '中央マイクと周囲を包む2重のブロードキャストリングで構成したポッドキャストSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 11.2, r: 7.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.6 15.8A7.2 7.2 0 1 1 17.4 15.8' }),
      new SvgPrimitiveNode('path', { d: 'M8.8 14A4.2 4.2 0 1 1 15.2 14' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 11.2, r: 1.5 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M10.4 20.2L11.2 14.8H12.8L13.6 20.2H10.4Z' }),
    ],
  }),

  // MD-21 — 参考: icons0.dev (lucide/captions)
  new SvgIconAsset({
    id: 'media-i0-subtitles-cc',
    specimenCode: 'MD-21',
    nameJa: '字幕キャプション',
    nameEn: 'Closed Captions',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['字幕', 'キャプション', 'CC', '翻訳', 'アクセシビリティ', 'captions', 'subtitles', 'cc'],
    description: '動画フレーム下部に2段の字幕バーが浮かぶアクセシビリティ対応キャプションSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 5.4, width: 17.2, height: 13.2, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 5.4, width: 17.2, height: 13.2, rx: 2.2 }),
      new SvgPrimitiveNode('line', { x1: 6.8, y1: 12.6, x2: 11.2, y2: 12.6 }),
      new SvgPrimitiveNode('line', { x1: 13.6, y1: 12.6, x2: 17.2, y2: 12.6 }),
      new SvgPrimitiveNode('line', { x1: 6.8, y1: 15.6, x2: 9.8, y2: 15.6 }),
      new SvgPrimitiveNode('line', { x1: 12.2, y1: 15.6, x2: 17.2, y2: 15.6 }),
    ],
  }),

  // =========================================================================
  // コミュニケーション (CM-11 〜 CM-20)
  // =========================================================================

  // CM-11 — 参考: icons0.dev (lucide/inbox)
  new SvgIconAsset({
    id: 'comm-i0-inbox-tray',
    specimenCode: 'CM-11',
    nameJa: '受信トレイボックス',
    nameEn: 'Inbox Tray',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['受信箱', 'インボックス', 'メール', 'トレイ', '着信', 'inbox', 'mail', 'tray'],
    description: '傾斜ホッパーと中央くぼみポケットで新着メッセージの受け皿を表す受信トレイSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.6 13.2H8.4L10 15.6H14L15.6 13.2H20.4V18A2 2 0 0 1 18.4 20H5.6A2 2 0 0 1 3.6 18V13.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.6 13.2L6.2 5.4A1.6 1.6 0 0 1 7.7 4.2H16.3A1.6 1.6 0 0 1 17.8 5.4L20.4 13.2V18A2 2 0 0 1 18.4 20H5.6A2 2 0 0 1 3.6 18V13.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M3.6 13.2H8.4L10 15.6H14L15.6 13.2H20.4' }),
    ],
  }),

  // CM-12 — 参考: icons0.dev (lucide/mailbox)
  new SvgIconAsset({
    id: 'comm-i0-post-mailbox',
    specimenCode: 'CM-12',
    nameJa: 'フラッグ郵便ポスト',
    nameEn: 'Flagged Mailbox',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['郵便ポスト', 'メールボックス', 'フラッグ', '手紙', '配達', 'mailbox', 'post', 'letter'],
    description: 'アーチ屋根のポスト本体と着信を知らせる赤い通知フラッグを備えた郵便ポストSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.2 17.4V10.6A4 4 0 0 1 8.2 6.6H16.4A3.6 3.6 0 0 1 20 10.2V17.4H4.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.2 17.4V10.6A4 4 0 0 1 8.2 6.6H16.4A3.6 3.6 0 0 1 20 10.2V17.4H4.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M8.2 6.6A3.8 3.8 0 0 1 12 10.4V17.4' }),
      new SvgPrimitiveNode('path', { d: 'M15.4 10.6V4.4H18.4', stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customStroke'),
      new SvgPrimitiveNode('line', { x1: 7, y1: 11.2, x2: 9.2, y2: 11.2 }),
    ],
  }),

  // CM-13 — 参考: icons0.dev (lucide/voicemail)
  new SvgIconAsset({
    id: 'comm-i0-voicemail-reel',
    specimenCode: 'CM-13',
    nameJa: '留守電ボイスメール',
    nameEn: 'Voicemail Reel',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['留守電', 'ボイスメール', '音声メモ', '着信', '録音', 'voicemail', 'message', 'audio'],
    description: '底面テープラインで繋がった2つの回転リールで音声伝言を表す留守番電話SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 6.8, cy: 12, r: 3.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 17.2, cy: 12, r: 3.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 6.8, cy: 12, r: 3.6 }),
      new SvgPrimitiveNode('circle', { cx: 17.2, cy: 12, r: 3.6 }),
      new SvgPrimitiveNode('line', { x1: 6.8, y1: 15.6, x2: 17.2, y2: 15.6 }),
    ],
  }),

  // CM-15 — 参考: icons0.dev (lucide/languages)
  new SvgIconAsset({
    id: 'comm-i0-translate-lang',
    specimenCode: 'CM-15',
    nameJa: '多言語リアルタイム翻訳',
    nameEn: 'Language Translate',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['翻訳', '多言語', '国際化', '英語', 'i18n', 'translate', 'languages', 'i18n'],
    description: '漢字「文」とアルファベット「A」を対比配置したグローバル翻訳機能SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 4.2, width: 9.8, height: 9.8, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.4 6.6H12.2M8.3 4.6V6.6M10.8 6.6C10.2 9.4 8 11.4 5.2 12.6M6.4 8.6C7.6 10.2 9.4 11.4 11.4 12.2' }),
      new SvgPrimitiveNode('path', { d: 'M12.8 19.6L16.2 11.2L19.6 19.6M14.2 16.8H18.2' }),
    ],
  }),

  // CM-16 — 参考: icons0.dev (lucide/radio-tower)
  new SvgIconAsset({
    id: 'comm-i0-radio-tower',
    specimenCode: 'CM-16',
    nameJa: '通信鉄塔ウェーブ',
    nameEn: 'Radio Tower',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['鉄塔', '基地局', '電波塔', 'ブロードキャスト', '通信', 'tower', 'signal', 'antenna'],
    description: 'トラス鉄塔の頂点から左右対称に電波が広がる広域ブロードキャスト鉄塔SVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '12,10.2 16.4,20.2 7.6,20.2' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.6 20.2L12 10.2L16.4 20.2M9.2 16.6H14.8' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 9.2, r: 1.4 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M8.6 12.4A4.6 4.6 0 0 1 8.6 6M15.4 6A4.6 4.6 0 0 1 15.4 12.4' }),
      new SvgPrimitiveNode('path', { d: 'M5.8 14.8A8 8 0 0 1 5.8 3.6M18.2 3.6A8 8 0 0 1 18.2 14.8' }),
    ],
  }),

  // CM-17 — 参考: icons0.dev (lucide/message-square-heart)
  new SvgIconAsset({
    id: 'comm-i0-heart-message',
    specimenCode: 'CM-17',
    nameJa: 'ハートメッセージ',
    nameEn: 'Heart Message',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['感謝メッセージ', 'ハート', '吹き出し', 'チャット', 'レビュー', 'message', 'heart', 'feedback'],
    description: '角丸スクエア吹き出しの中央に温かいハートを収めた感謝・フィードバックSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.2 5.8A2 2 0 0 1 6.2 3.8H17.8A2 2 0 0 1 19.8 5.8V15A2 2 0 0 1 17.8 17H9.2L4.2 20.4V5.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.2 5.8A2 2 0 0 1 6.2 3.8H17.8A2 2 0 0 1 19.8 5.8V15A2 2 0 0 1 17.8 17H9.2L4.2 20.4V5.8Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 13.8C12 13.8 8.6 11.8 8.6 9.6A1.9 1.9 0 0 1 12 8.4A1.9 1.9 0 0 1 15.4 9.6C15.4 11.8 12 13.8 12 13.8Z', fill: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customFill'),
    ],
  }),

  // CM-18 — 参考: icons0.dev (lucide/contact)
  new SvgIconAsset({
    id: 'comm-i0-contact-card',
    specimenCode: 'CM-18',
    nameJa: 'アドレス連絡帳',
    nameEn: 'Contact Card',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['連絡先', 'アドレス帳', '名刺', 'プロフィール', '電話帳', 'contact', 'directory', 'card'],
    description: '上タブ付きカードに人物シルエットを配したアドレス帳・顧客連絡先カードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.4, y: 5.2, width: 15.2, height: 15, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.4, y: 5.2, width: 15.2, height: 15, rx: 2.2 }),
      new SvgPrimitiveNode('line', { x1: 8.4, y1: 3.4, x2: 8.4, y2: 5.2 }),
      new SvgPrimitiveNode('line', { x1: 15.6, y1: 3.4, x2: 15.6, y2: 5.2 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 10.6, r: 2.2 }),
      new SvgPrimitiveNode('path', { d: 'M7.8 17.4A4.4 4.4 0 0 1 16.2 17.4' }),
    ],
  }),

  // CM-19 — 参考: icons0.dev (lucide/satellite-dish)
  new SvgIconAsset({
    id: 'comm-i0-satellite-dish',
    specimenCode: 'CM-19',
    nameJa: 'パラボラ受信皿',
    nameEn: 'Satellite Dish',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['パラボラ', '衛星受信', 'アンテナ', '放送', '宇宙通信', 'dish', 'satellite', 'receiver'],
    description: '半円ディッシュと受信ホーンから空間へ電波を捉えるパラボラアンテナSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.6 7.4A7.8 7.8 0 0 0 16.6 18.4L5.6 7.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.6 7.4A7.8 7.8 0 0 0 16.6 18.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M11.2 12.8L14.4 9.6M10.4 17.6L8.2 20.6H15.2' }),
      new SvgPrimitiveNode('path', { d: 'M14 5.4A4.8 4.8 0 0 1 18.6 10' }),
      new SvgPrimitiveNode('path', { d: 'M14.2 3.2A7.2 7.2 0 0 1 20.8 9.8' }),
    ],
  }),

  // CM-20 — 参考: icons0.dev (lucide/speech)
  new SvgIconAsset({
    id: 'comm-i0-voice-speech',
    specimenCode: 'CM-20',
    nameJa: 'スピーチ発話ウェーブ',
    nameEn: 'Voice Speech',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['スピーチ', '音声認識', '発話', '読み上げ', 'トーク', 'speech', 'voice', 'speak'],
    description: '話し手のプロフィールシルエットから言葉の音波が響く音声発話・読み上げSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M9 4.6A4.8 4.8 0 0 1 13.8 9.4C13.8 11.4 13.4 13.4 12.6 14.4H11.2V16.8A2 2 0 0 1 9.2 18.8H6.2V15.4A5.4 5.4 0 0 1 4.2 11A5.2 5.2 0 0 1 9 4.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9 4.6A4.8 4.8 0 0 1 13.8 9.4C13.8 11.4 13.4 13.4 12.6 14.4H11.2V16.8A2 2 0 0 1 9.2 18.8H6.2V15.4A5.4 5.4 0 0 1 4.2 11A5.2 5.2 0 0 1 9 4.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M16.4 8.2A3.6 3.6 0 0 1 16.4 12.6' }),
      new SvgPrimitiveNode('path', { d: 'M18.8 6A6.4 6.4 0 0 1 18.8 14.8' }),
    ],
  }),

  // =========================================================================
  // SNS・ソーシャル (SN-14 〜 SN-23)
  // =========================================================================

  // SN-14 — 参考: icons0.dev (lucide/users)
  new SvgIconAsset({
    id: 'sns-i0-community-users',
    specimenCode: 'SN-14',
    nameJa: 'コミュニティ仲間',
    nameEn: 'Community Group',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['コミュニティ', 'グループ', 'フォロワー', 'メンバー', 'チーム', 'users', 'community', 'group'],
    description: '前列と後列の2名シルエットで活気あるフォロワー・コミュニティ空間を描くSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 8.2, r: 3.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 8.2, r: 3.2 }),
      new SvgPrimitiveNode('path', { d: 'M3.6 19.2A5.6 5.6 0 0 1 14.8 19.2' }),
      new SvgPrimitiveNode('path', { d: 'M15.4 5.6A2.8 2.8 0 0 1 15.4 11' }),
      new SvgPrimitiveNode('path', { d: 'M16.8 13.8A4.4 4.4 0 0 1 20.4 19.2' }),
    ],
  }),

  // SN-15 — 参考: icons0.dev (lucide/sparkles)
  new SvgIconAsset({
    id: 'sns-i0-viral-sparkles',
    specimenCode: 'SN-15',
    nameJa: 'バズ・トレンド閃き',
    nameEn: 'Trending Sparkles',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['バズ', 'トレンド', '注目', 'おすすめ', 'キラキラ', 'sparkles', 'trending', 'featured'],
    description: '大小の四芒星が軽やかに瞬く、おすすめ投稿・注目トレンド演出用スパークルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M10.4 4L12.2 9.4L17.6 11.2L12.2 13L10.4 18.4L8.6 13L3.2 11.2L8.6 9.4L10.4 4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.4 4L12.2 9.4L17.6 11.2L12.2 13L10.4 18.4L8.6 13L3.2 11.2L8.6 9.4L10.4 4Z' }),
      new SvgPrimitiveNode('path', { d: 'M18.2 4.2V8.2M16.2 6.2H20.2', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M17.4 16V19.2M15.8 17.6H19', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
    ],
  }),

  // SN-16 — 参考: icons0.dev (lucide/message-circle-heart)
  new SvgIconAsset({
    id: 'sns-i0-fan-comment',
    specimenCode: 'SN-16',
    nameJa: 'ファン応援コメント',
    nameEn: 'Fan Comment',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['コメント', 'リプライ', '応援', 'ファン', 'SNS反応', 'comment', 'reply', 'fan'],
    description: '丸い会話バブルの中でハートが鼓動する温かい応援リプライ用コメントSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 4.2A7.8 7.8 0 1 1 5.4 16.2L3.8 20L7.8 18.4A7.8 7.8 0 0 1 12 4.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 4.2A7.8 7.8 0 1 1 5.4 16.2L3.8 20L7.8 18.4A7.8 7.8 0 0 1 12 4.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 14.8C12 14.8 8.8 12.8 8.8 10.8A1.8 1.8 0 0 1 12 9.6A1.8 1.8 0 0 1 15.2 10.8C15.2 12.8 12 14.8 12 14.8Z', fill: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customFill'),
    ],
  }),

  // SN-17 — 参考: icons0.dev (lucide/crown)
  new SvgIconAsset({
    id: 'sns-i0-ranking-crown',
    specimenCode: 'SN-17',
    nameJa: '人気ランキング王冠',
    nameEn: 'Ranking Crown',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['ランキング', '1位', '王冠', 'インフルエンサー', '人気', 'crown', 'ranking', 'top'],
    description: '3峰ティアラと下縁バンドでトップクリエイターや人気1位を讃える王冠SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.4 17.4L3.4 8.2L8.4 11.4L12 5.4L15.6 11.4L20.6 8.2L19.6 17.4H4.4Z', fill: GLOBAL_THEME.svgMotifColors.warningYellowFill, opacity: 0.28 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M4.4 17.4L3.4 8.2L8.4 11.4L12 5.4L15.6 11.4L20.6 8.2L19.6 17.4H4.4Z' }),
      new SvgPrimitiveNode('line', { x1: 5.2, y1: 19.8, x2: 18.8, y2: 19.8 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 13.8, r: 0.9, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customFill'),
    ],
  }),

  // SN-18 — 参考: icons0.dev (lucide/smile-plus)
  new SvgIconAsset({
    id: 'sns-i0-emoji-react',
    specimenCode: 'SN-18',
    nameJa: 'リアクション絵文字',
    nameEn: 'Emoji Reaction',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['絵文字', 'リアクション', 'スマイル', 'スタンプ', '感情', 'emoji', 'reaction', 'smile'],
    description: '柔らかなスマイルフェイスと右上の＋記号でリアクション追加を促す絵文字SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 11.4, cy: 12.6, r: 7.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M18.6 11.6A7.4 7.4 0 1 1 12.4 5.2' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 14.4A3.8 3.8 0 0 0 14.4 14.4' }),
      new SvgPrimitiveNode('circle', { cx: 9, cy: 10.6, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 13.8, cy: 10.6, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M17.8 4.2V8.2M15.8 6.2H19.8' }),
    ],
  }),

  // SN-19 — 参考: icons0.dev (lucide/bookmark-plus)
  new SvgIconAsset({
    id: 'sns-i0-save-post',
    specimenCode: 'SN-19',
    nameJa: '投稿コレクション保存',
    nameEn: 'Save Post Bookmark',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['保存', 'コレクション', 'あとで見る', 'ブックマーク', 'SNS', 'save', 'bookmark', 'collect'],
    description: 'リボン栞の中央にプラス記号を配した投稿お気に入り・あとで見る保存SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6 4.4A1.8 1.8 0 0 1 7.8 2.6H16.2A1.8 1.8 0 0 1 18 4.4V20.4L12 16.8L6 20.4V4.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6 4.4A1.8 1.8 0 0 1 7.8 2.6H16.2A1.8 1.8 0 0 1 18 4.4V20.4L12 16.8L6 20.4V4.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 7.6V12.4M9.6 10H14.4' }),
    ],
  }),

  // SN-20 — 参考: icons0.dev (lucide/bell-plus)
  new SvgIconAsset({
    id: 'sns-i0-notify-subscribe',
    specimenCode: 'SN-20',
    nameJa: '新着通知オン登録',
    nameEn: 'Subscribe Notify Bell',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['通知オン', 'チャンネル登録', 'ベルマーク', '更新通知', 'SNS', 'subscribe', 'notify', 'bell'],
    description: '揺れる通知ベルと右上の追加＋マークで更新リマインド登録を表す通知オンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M16.8 14.8V11.2A5.2 5.2 0 0 0 6.4 11.2V14.8L4.6 16.8H18.6L16.8 14.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.8 12.6V14.8L18.6 16.8H4.6L6.4 14.8V11.2A5.2 5.2 0 0 1 12.8 6.1' }),
      new SvgPrimitiveNode('path', { d: 'M9.8 19.6A2.2 2.2 0 0 0 13.4 19.6' }),
      new SvgPrimitiveNode('path', { d: 'M17.8 4.6V8.6M15.8 6.6H19.8' }),
    ],
  }),

  // SN-21 — 参考: icons0.dev (lucide/user-check)
  new SvgIconAsset({
    id: 'sns-i0-mutual-follow',
    specimenCode: 'SN-21',
    nameJa: '相互フォロー承認',
    nameEn: 'Mutual Follow Check',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['フォロー済み', '相互フォロー', '認証ユーザー', '承認', 'SNS', 'following', 'verified', 'friend'],
    description: 'ユーザーシルエット横にグリーンチェックを添えたフォロー完了・本人確認SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 9.4, cy: 8.2, r: 3.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 9.4, cy: 8.2, r: 3.4 }),
      new SvgPrimitiveNode('path', { d: 'M3.8 19.4A5.6 5.6 0 0 1 15 19.4' }),
      new SvgPrimitiveNode('path', { d: 'M15.4 12.2L17.4 14.2L20.8 10.4', stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
    ],
  }),

  // SN-22 — 参考: icons0.dev (lucide/hand-heart)
  new SvgIconAsset({
    id: 'sns-i0-support-heart',
    specimenCode: 'SN-22',
    nameJa: '応援ギフトハート',
    nameEn: 'Support Gift Heart',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['投げ銭', '応援', 'チップ', 'スポンサー', '感謝', 'support', 'donate', 'sponsor'],
    description: '差し出す手のひらに真っ赤なハートがふわりと浮かぶクリエイター応援ギフトSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M14 10.6C14 10.6 10.6 8.6 10.6 6.4A1.9 1.9 0 0 1 14 5.2A1.9 1.9 0 0 1 17.4 6.4C17.4 8.6 14 10.6 14 10.6Z', fill: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M3.8 14.4H7.2L10.4 16.4H14.2A1.6 1.6 0 0 1 14.2 19.6H9.2L3.8 18.2V14.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.8 14.2H7.4L10.2 16H14A1.6 1.6 0 0 1 15.6 17.6A1.6 1.6 0 0 1 14 19.2H9L3.8 17.8' }),
      new SvgPrimitiveNode('path', { d: 'M15.2 16.4L19 14.2A1.5 1.5 0 0 1 20.6 16.6L15.4 19.2' }),
    ],
  }),

  // SN-23 — 参考: icons0.dev (lucide/star)
  new SvgIconAsset({
    id: 'sns-i0-favorite-star',
    specimenCode: 'SN-23',
    nameJa: 'お気に入りスター',
    nameEn: 'Favorite Star',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['スター', 'お気に入り', '高評価', 'レビュー', '星', 'star', 'favorite', 'rating'],
    description: '黄金比五芒星と柔らかなイエロー光沢塗りでレビュー評価・推し登録を表すスターSVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '12,3.4 14.6,8.8 20.4,9.6 16.2,13.6 17.2,19.4 12,16.6 6.8,19.4 7.8,13.6 3.6,9.6 9.4,8.8', fill: GLOBAL_THEME.svgMotifColors.warningYellowFill, opacity: 0.28 }, 'customFill'),
      new SvgPrimitiveNode('polygon', { points: '12,3.4 14.6,8.8 20.4,9.6 16.2,13.6 17.2,19.4 12,16.6 6.8,19.4 7.8,13.6 3.6,9.6 9.4,8.8' }),
    ],
  }),
];
