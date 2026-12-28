import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第4弾キュレーション（EC・ショッピング / メディア・音楽 / 通信・連絡 / SNS・コミュニティ：計99点）。
 * すべて24×24光学フレーム・パーツ分離済みデュオトーン設計のオリジナルSVGとして再構築。
 */
export const ICONS0_PACK4_BIZ_MEDIA_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // EC・ショッピング (EC-37 〜 EC-61: 25点)
  // =========================================================================

  // EC-37 — 参考: icons0.dev (lucide/badge-euro)
  new SvgIconAsset({
    id: 'ec-i4-euro-badge',
    specimenCode: 'EC-37',
    nameJa: 'ユーロ価格バッジ',
    nameEn: 'Euro Currency Badge',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['ユーロ', '欧州通貨', '価格バッジ', 'euro', 'currency'],
    description: 'スカロップ紋章の中央にユーロ記号を収めた欧州決済価格SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.34 8.82 a3.76 3.76 0 0 1 4.49 -4.48 a3.76 3.76 0 0 1 6.34 0 a3.76 3.76 0 0 1 4.49 4.49 a3.76 3.76 0 0 1 0 6.34 a3.76 3.76 0 0 1 -4.48 4.49 a3.76 3.76 0 0 1 -6.34 0 a3.76 3.76 0 0 1 -4.49 -4.48 a3.76 3.76 0 0 1 0 -6.35' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.34 8.82 a3.76 3.76 0 0 1 4.49 -4.48 a3.76 3.76 0 0 1 6.34 0 a3.76 3.76 0 0 1 4.49 4.49 a3.76 3.76 0 0 1 0 6.34 a3.76 3.76 0 0 1 -4.48 4.49 a3.76 3.76 0 0 1 -6.34 0 a3.76 3.76 0 0 1 -4.49 -4.48 a3.76 3.76 0 0 1 0 -6.35' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 12 h4.7' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 9.56 a3.76 3.76 0 1 0 0 4.89' }),
    ],
  }),

  // EC-38 — 参考: icons0.dev (lucide/badge-pound-sterling)
  new SvgIconAsset({
    id: 'ec-i4-pound-badge',
    specimenCode: 'EC-38',
    nameJa: 'ポンド価格バッジ',
    nameEn: 'Pound Currency Badge',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['ポンド', '英国通貨', '外貨', 'pound', 'currency'],
    description: '英国ポンド記号を刻んだプレミアム外貨価格バッジSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.34 8.82 a3.76 3.76 0 0 1 4.49 -4.48 a3.76 3.76 0 0 1 6.34 0 a3.76 3.76 0 0 1 4.49 4.49 a3.76 3.76 0 0 1 0 6.34 a3.76 3.76 0 0 1 -4.48 4.49 a3.76 3.76 0 0 1 -6.34 0 a3.76 3.76 0 0 1 -4.49 -4.48 a3.76 3.76 0 0 1 0 -6.35' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.34 8.82 a3.76 3.76 0 0 1 4.49 -4.48 a3.76 3.76 0 0 1 6.34 0 a3.76 3.76 0 0 1 4.49 4.49 a3.76 3.76 0 0 1 0 6.34 a3.76 3.76 0 0 1 -4.48 4.49 a3.76 3.76 0 0 1 -6.34 0 a3.76 3.76 0 0 1 -4.49 -4.48 a3.76 3.76 0 0 1 0 -6.35' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 12 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 15.76 V9.65 a2.35 2.35 0 0 1 4.7 0' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 15.76 h6.58' }),
    ],
  }),

  // EC-39 — 参考: icons0.dev (lucide/badge-indian-rupee)
  new SvgIconAsset({
    id: 'ec-i4-rupee-badge',
    specimenCode: 'EC-39',
    nameJa: 'ルピー価格バッジ',
    nameEn: 'Rupee Currency Badge',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['ルピー', '通貨', '外貨決済', 'rupee', 'currency'],
    description: 'ルピー通貨記号を中央に配したグローバル決済バッジSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.34 8.82 a3.76 3.76 0 0 1 4.49 -4.48 a3.76 3.76 0 0 1 6.34 0 a3.76 3.76 0 0 1 4.49 4.49 a3.76 3.76 0 0 1 0 6.34 a3.76 3.76 0 0 1 -4.48 4.49 a3.76 3.76 0 0 1 -6.34 0 a3.76 3.76 0 0 1 -4.49 -4.48 a3.76 3.76 0 0 1 0 -6.35' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.34 8.82 a3.76 3.76 0 0 1 4.49 -4.48 a3.76 3.76 0 0 1 6.34 0 a3.76 3.76 0 0 1 4.49 4.49 a3.76 3.76 0 0 1 0 6.34 a3.76 3.76 0 0 1 -4.48 4.49 a3.76 3.76 0 0 1 -6.34 0 a3.76 3.76 0 0 1 -4.49 -4.48 a3.76 3.76 0 0 1 0 -6.35' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 8.24 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 12 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M12.22 15.98 l-4.7 -0.94 h0.94 a3.76 3.76 0 0 0 0 -7.52' }),
    ],
  }),

  // EC-40 — 参考: icons0.dev (lucide/badge-cent)
  new SvgIconAsset({
    id: 'ec-i4-cent-badge',
    specimenCode: 'EC-40',
    nameJa: 'セント小額決済バッジ',
    nameEn: 'Cent Micro-Payment',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['セント', 'マイクロペイメント', '小額', 'cent', 'micro'],
    description: '小額課金やポイント単価を表すセント記号バッジSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.34 8.82 a3.76 3.76 0 0 1 4.49 -4.48 a3.76 3.76 0 0 1 6.34 0 a3.76 3.76 0 0 1 4.49 4.49 a3.76 3.76 0 0 1 0 6.34 a3.76 3.76 0 0 1 -4.48 4.49 a3.76 3.76 0 0 1 -6.34 0 a3.76 3.76 0 0 1 -4.49 -4.48 a3.76 3.76 0 0 1 0 -6.35' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.34 8.82 a3.76 3.76 0 0 1 4.49 -4.48 a3.76 3.76 0 0 1 6.34 0 a3.76 3.76 0 0 1 4.49 4.49 a3.76 3.76 0 0 1 0 6.34 a3.76 3.76 0 0 1 -4.48 4.49 a3.76 3.76 0 0 1 -6.34 0 a3.76 3.76 0 0 1 -4.49 -4.48 a3.76 3.76 0 0 1 0 -6.35' }),
      new SvgPrimitiveNode('path', { d: 'M12 7.3 v9.4' }),
      new SvgPrimitiveNode('path', { d: 'M15.2 10.12 a3.76 3.76 0 1 0 0 3.76' }),
    ],
  }),

  // EC-41 — 参考: icons0.dev (lucide/circle-dollar-sign)
  new SvgIconAsset({
    id: 'ec-i4-dollar-coin',
    specimenCode: 'EC-41',
    nameJa: '米ドルコイン決済',
    nameEn: 'US Dollar Coin',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['ドルコイン', '通貨', '決済', 'dollar', 'coin'],
    description: '円形コインにドルマークを刻んだシンプルな決済アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }),
      new SvgPrimitiveNode('path', { d: 'M15.76 8.24 h-5.64 a1.88 1.88 0 1 0 0 3.76 h3.76 a1.88 1.88 0 1 1 0 3.76 H8.24' }),
      new SvgPrimitiveNode('path', { d: 'M12 17.64 V6.36' }),
    ],
  }),

  // EC-42 — 参考: icons0.dev (lucide/wallet-minimal)
  new SvgIconAsset({
    id: 'ec-i4-slim-wallet',
    specimenCode: 'EC-42',
    nameJa: 'スリムスマート財布',
    nameEn: 'Minimal Smart Wallet',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['ミニ財布', 'ウォレット', '電子決済', 'wallet', 'minimal'],
    description: '余計な装飾を省いたキャッシュレス時代のミニマルウォレットSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.7 13.88 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 7.3 h11.28 a1.88 1.88 0 0 1 1.88 1.88 v9.4 a1.88 1.88 0 0 1 -1.88 1.88 H5.42 a1.88 1.88 0 0 1 -1.88 -1.88 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h13.16' }),
    ],
  }),

  // EC-43 — 参考: icons0.dev (lucide/package-minus)
  new SvgIconAsset({
    id: 'ec-i4-package-minus',
    specimenCode: 'EC-43',
    nameJa: '在庫出庫パッケージ',
    nameEn: 'Stock Package Remove',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['出庫', '在庫減少', '出荷', 'package', 'remove'],
    description: '梱包キューブにマイナス記号を添えた在庫引き当て・出庫SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 21.4 V12' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 16.7 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 12.94 V8.24 a1.88 1.88 0 0 0 -0.94 -1.63 l-6.58 -3.76 a1.88 1.88 0 0 0 -1.88 0 l-6.58 3.76 A1.88 1.88 0 0 0 3.54 8.24 v7.52 a1.88 1.88 0 0 0 0.94 1.63 l6.58 3.76 a1.88 1.88 0 0 0 1.88 0 l1.57 -0.9' }),
      new SvgPrimitiveNode('path', { d: 'M3.81 7.3 L12 12 l8.19 -4.7' }),
      new SvgPrimitiveNode('path', { d: 'M7.77 4.73 l8.46 4.84' }),
    ],
  }),

  // EC-44 — 参考: icons0.dev (lucide/package-search)
  new SvgIconAsset({
    id: 'ec-i4-package-track',
    specimenCode: 'EC-44',
    nameJa: '配送荷物トラッキング',
    nameEn: 'Track Parcel Search',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['配送追跡', '荷物検索', 'トラッキング', 'package', 'track'],
    description: '梱包ボックスに虫眼鏡を重ねた配送状況トレースSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 21.4 V12' }),
      new SvgPrimitiveNode('path', { d: 'M19.77 17.89 L21.4 19.52' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 10.59 V8.24 a1.88 1.88 0 0 0 -0.94 -1.63 l-6.58 -3.76 a1.88 1.88 0 0 0 -1.88 0 l-6.58 3.76 A1.88 1.88 0 0 0 3.54 8.24 v7.52 a1.88 1.88 0 0 0 0.94 1.63 l6.58 3.76 a1.88 1.88 0 0 0 1.88 0 l0.92 -0.53' }),
      new SvgPrimitiveNode('path', { d: 'M3.81 7.3 L12 12 l8.19 -4.7' }),
      new SvgPrimitiveNode('path', { d: 'M7.77 4.73 l8.46 4.84' }),
      new SvgPrimitiveNode('circle', { cx: 18.11, cy: 16.23, r: 2.35 }),
    ],
  }),

  // EC-45 — 参考: icons0.dev (lucide/package-x)
  new SvgIconAsset({
    id: 'ec-i4-package-cancel',
    specimenCode: 'EC-45',
    nameJa: '配送キャンセル荷物',
    nameEn: 'Cancelled Parcel',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['キャンセル', '返品', '欠品', 'package', 'cancel'],
    description: '梱包ボックスに×印を添えた注文キャンセル・返品荷物SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 21.4 V12' }),
      new SvgPrimitiveNode('path', { d: 'M16.23 14.35 l4.7 4.7', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M16.23 19.05 l4.7 -4.7', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M20.46 10.59 V8.24 a1.88 1.88 0 0 0 -0.94 -1.63 l-6.58 -3.76 a1.88 1.88 0 0 0 -1.88 0 l-6.58 3.76 A1.88 1.88 0 0 0 3.54 8.24 v7.52 a1.88 1.88 0 0 0 0.94 1.63 l6.58 3.76 a1.88 1.88 0 0 0 1.88 0 l0.12 -0.07' }),
      new SvgPrimitiveNode('path', { d: 'M3.81 7.3 L12 12 l8.19 -4.7' }),
      new SvgPrimitiveNode('path', { d: 'M7.77 4.73 l8.46 4.84' }),
    ],
  }),

  // EC-46 — 参考: icons0.dev (lucide/package-2)
  new SvgIconAsset({
    id: 'ec-i4-sealed-carton',
    specimenCode: 'EC-46',
    nameJa: '密封段ボール梱包',
    nameEn: 'Sealed Carton Box',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['段ボール', '梱包', '通販箱', 'carton', 'box'],
    description: '中央テープで封緘された宅配便段ボールカートンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M16.47 3.54 a1.88 1.88 0 0 1 1.69 1.03 l2.1 4.21 a1.88 1.88 0 0 1 0.2 0.84 V18.58 a1.88 1.88 0 0 1 -1.88 1.88 H5.42 a1.88 1.88 0 0 1 -1.88 -1.88 V9.62 a1.88 1.88 0 0 1 0.2 -0.84 L5.84 4.57 A1.88 1.88 0 0 1 7.53 3.54 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.54 v5.64' }),
      new SvgPrimitiveNode('path', { d: 'M16.47 3.54 a1.88 1.88 0 0 1 1.69 1.03 l2.1 4.21 a1.88 1.88 0 0 1 0.2 0.84 V18.58 a1.88 1.88 0 0 1 -1.88 1.88 H5.42 a1.88 1.88 0 0 1 -1.88 -1.88 V9.62 a1.88 1.88 0 0 1 0.2 -0.84 L5.84 4.57 A1.88 1.88 0 0 1 7.53 3.54 z' }),
      new SvgPrimitiveNode('path', { d: 'M3.59 9.19 h16.82' }),
    ],
  }),

  // EC-47 — 参考: icons0.dev (lucide/boxes)
  new SvgIconAsset({
    id: 'ec-i4-bulk-inventory',
    specimenCode: 'EC-47',
    nameJa: '大量在庫パレット',
    nameEn: 'Bulk Inventory Boxes',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['大量在庫', 'まとめ発送', '卸売', 'boxes', 'inventory'],
    description: '3つの立方体ボックスをピラミッド状に積んだ卸売・大量在庫SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.51 12.86 A1.88 1.88 0 0 0 2.6 14.47 v3.05 a1.88 1.88 0 0 0 0.91 1.61 l2.82 1.69 a1.88 1.88 0 0 0 1.94 0 L12 18.58 v-5.17 l-4.7 -2.82 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.51 12.86 A1.88 1.88 0 0 0 2.6 14.47 v3.05 a1.88 1.88 0 0 0 0.91 1.61 l2.82 1.69 a1.88 1.88 0 0 0 1.94 0 L12 18.58 v-5.17 l-4.7 -2.82 z' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 16.23 l-4.46 -2.68' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 16.23 l4.7 -2.82' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 16.23 v4.86' }),
      new SvgPrimitiveNode('path', { d: 'M12 13.41 V18.58 l3.73 2.24 a1.88 1.88 0 0 0 1.94 0 l2.82 -1.69 a1.88 1.88 0 0 0 0.91 -1.61 v-3.05 a1.88 1.88 0 0 0 -0.91 -1.61 L16.7 10.59 z' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 16.23 l-4.7 -2.82' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 16.23 l4.46 -2.68' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 16.23 v4.86' }),
      new SvgPrimitiveNode('path', { d: 'M8.21 4.87 A1.88 1.88 0 0 0 7.3 6.48 v4.11 l4.7 2.82 l4.7 -2.82 V6.48 a1.88 1.88 0 0 0 -0.91 -1.61 l-2.82 -1.69 a1.88 1.88 0 0 0 -1.94 0 z' }),
      new SvgPrimitiveNode('path', { d: 'M12 8.24 L7.54 5.56' }),
      new SvgPrimitiveNode('path', { d: 'M12 8.24 l4.46 -2.68' }),
      new SvgPrimitiveNode('path', { d: 'M12 13.41 V8.24' }),
    ],
  }),

  // EC-48 — 参考: icons0.dev (lucide/forklift)
  new SvgIconAsset({
    id: 'ec-i4-warehouse-forklift',
    specimenCode: 'EC-48',
    nameJa: '物流フォークリフト',
    nameEn: 'Warehouse Forklift',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['フォークリフト', '倉庫作業', '荷役', 'forklift', 'logistics'],
    description: 'パレット貨物を持ち上げる物流センターのフォークリフトSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 12 H5.42 a1.88 1.88 0 0 0 -1.88 1.88 v4.7' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 18.58 h6.58' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 18.58 V2.6' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 12 V7.3 a1.88 1.88 0 0 1 1.88 -1.88 h2.04 a1.88 1.88 0 0 1 1.33 0.55 l3.6 3.6 A1.88 1.88 0 0 1 15.76 10.9' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 18.58 h3.76' }),
      new SvgPrimitiveNode('circle', { cx: 12.94, cy: 18.58, r: 1.88 }),
      new SvgPrimitiveNode('circle', { cx: 5.42, cy: 18.58, r: 1.88 }),
    ],
  }),

  // EC-49 — 参考: icons0.dev (lucide/ticket-plus)
  new SvgIconAsset({
    id: 'ec-i4-ticket-issue',
    specimenCode: 'EC-49',
    nameJa: '新規クーポン発行',
    nameEn: 'Issue New Ticket',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['クーポン発行', 'チケット追加', '特典', 'ticket', 'issue'],
    description: 'プラス記号を添えた新規電子チケット・クーポン発行SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M2.6 9.18 a2.82 2.82 0 0 1 0 5.64 v1.88 a1.88 1.88 0 0 0 1.88 1.88 h15.04 a1.88 1.88 0 0 0 1.88 -1.88 v-1.88 a2.82 2.82 0 0 1 0 -5.64 V7.3 a1.88 1.88 0 0 0 -1.88 -1.88 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 9.18 a2.82 2.82 0 0 1 0 5.64 v1.88 a1.88 1.88 0 0 0 1.88 1.88 h15.04 a1.88 1.88 0 0 0 1.88 -1.88 v-1.88 a2.82 2.82 0 0 1 0 -5.64 V7.3 a1.88 1.88 0 0 0 -1.88 -1.88 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 Z' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 12 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M12 9.18 v5.64' }),
    ],
  }),

  // EC-50 — 参考: icons0.dev (lucide/ticket-minus)
  new SvgIconAsset({
    id: 'ec-i4-ticket-use',
    specimenCode: 'EC-50',
    nameJa: 'クーポン消費利用',
    nameEn: 'Redeem Ticket Use',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['クーポン利用', 'チケット消化', '割引', 'ticket', 'redeem'],
    description: 'マイナス記号を添えた電子チケット消化・引き換えSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M2.6 9.18 a2.82 2.82 0 0 1 0 5.64 v1.88 a1.88 1.88 0 0 0 1.88 1.88 h15.04 a1.88 1.88 0 0 0 1.88 -1.88 v-1.88 a2.82 2.82 0 0 1 0 -5.64 V7.3 a1.88 1.88 0 0 0 -1.88 -1.88 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 9.18 a2.82 2.82 0 0 1 0 5.64 v1.88 a1.88 1.88 0 0 0 1.88 1.88 h15.04 a1.88 1.88 0 0 0 1.88 -1.88 v-1.88 a2.82 2.82 0 0 1 0 -5.64 V7.3 a1.88 1.88 0 0 0 -1.88 -1.88 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 Z' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 12 h5.64' }),
    ],
  }),

  // EC-51 — 参考: icons0.dev (lucide/ticket-x)
  new SvgIconAsset({
    id: 'ec-i4-ticket-expired',
    specimenCode: 'EC-51',
    nameJa: '期限切れ無効チケット',
    nameEn: 'Expired Void Ticket',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['期限切れ', '無効チケット', 'キャンセル', 'ticket', 'expired'],
    description: '×印を記した有効期限切れ・キャンセル済みチケットSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M2.6 9.18 a2.82 2.82 0 0 1 0 5.64 v1.88 a1.88 1.88 0 0 0 1.88 1.88 h15.04 a1.88 1.88 0 0 0 1.88 -1.88 v-1.88 a2.82 2.82 0 0 1 0 -5.64 V7.3 a1.88 1.88 0 0 0 -1.88 -1.88 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 9.18 a2.82 2.82 0 0 1 0 5.64 v1.88 a1.88 1.88 0 0 0 1.88 1.88 h15.04 a1.88 1.88 0 0 0 1.88 -1.88 v-1.88 a2.82 2.82 0 0 1 0 -5.64 V7.3 a1.88 1.88 0 0 0 -1.88 -1.88 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 Z' }),
      new SvgPrimitiveNode('path', { d: 'M9.65 14.35 l4.7 -4.7', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M9.65 9.65 l4.7 4.7', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
    ],
  }),

  // EC-52 — 参考: icons0.dev (lucide/banknote-arrow-down)
  new SvgIconAsset({
    id: 'ec-i4-cash-withdraw',
    specimenCode: 'EC-52',
    nameJa: 'キャッシュ出金払出',
    nameEn: 'Cash Withdrawal',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['出金', '払い戻し', '返金', 'withdraw', 'refund'],
    description: '紙幣と下向き矢印で返金・キャッシュ払い出しを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 17.64 H4.48 a1.88 1.88 0 0 1 -1.88 -1.88 V8.24 a1.88 1.88 0 0 1 1.88 -1.88 h15.04 a1.88 1.88 0 0 1 1.88 1.88 v4.7' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 18.58 l2.82 2.82 l2.82 -2.82' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 15.76 v5.64' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 12 h0.01' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 1.88 }),
    ],
  }),

  // EC-53 — 参考: icons0.dev (lucide/hand-platter)
  new SvgIconAsset({
    id: 'ec-i4-vip-concierge',
    specimenCode: 'EC-53',
    nameJa: 'VIPコンシェルジュ接客',
    nameEn: 'VIP Concierge Service',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['接客', 'おもてなし', 'VIPサービス', 'concierge', 'service'],
    description: 'クロッシュ付きトレイを差し出すプレミアム接客サービスSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.54 V2.6' }),
      new SvgPrimitiveNode('path', { d: 'M15.2 17.08 l3.01 -2.63 a1.88 1.88 0 1 1 2.63 2.73 l-3.38 3.1 c-0.66 0.75 -1.6 1.13 -2.63 1.13 h-3.76 c-1.03 0 -1.97 -0.38 -2.63 -1.13 l-1.22 -1.38 A0.94 0.94 0 0 0 6.5 18.58 H5.42' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 13.88 h11.28 a1.88 1.88 0 0 1 0 3.76 h-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 10.12 h15.04' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 10.12 a6.58 6.58 0 0 1 13.16 0' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 13.88 v5.64 a0.94 0.94 0 0 1 -0.94 0.94 H2.6' }),
    ],
  }),

  // EC-54 — 参考: icons0.dev (tabler/cash-register)
  new SvgIconAsset({
    id: 'ec-i4-pos-register',
    specimenCode: 'EC-54',
    nameJa: 'POSレジ精算機',
    nameEn: 'POS Cash Register',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['レジ', 'POS', '会計', 'register', 'pos'],
    description: '金額表示窓とドロワーを備えた店舗会計用POSレジスターSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M20.46 14.82 h-2.35 a1.41 1.41 0 0 0 -1.41 1.41 a1.41 1.41 0 0 0 1.41 1.41 h0.94 a1.41 1.41 0 0 1 1.41 1.41 a1.41 1.41 0 0 1 -1.41 1.41 H16.7' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 20.46 v0.94' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 13.88 v0.94' }),
      new SvgPrimitiveNode('path', { d: 'M12.94 20.46 H6.36 a1.88 1.88 0 0 1 -1.88 -1.88 V9.18 a1.88 1.88 0 0 1 1.88 -1.88 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 10.23 V9.18 a1.88 1.88 0 0 0 -1.88 -1.88 h-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 10.12 V4.48 a1.88 1.88 0 0 0 -1.88 -1.88 h-3.76 a1.88 1.88 0 0 0 -1.88 1.88 v5.64' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 10.12 H8.24' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 10.12 h0.94' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 10.12 H7.3' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 13.88 v0.01' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 16.7 v0.01' }),
      new SvgPrimitiveNode('path', { d: 'M12 13.87 V13.88' }),
      new SvgPrimitiveNode('path', { d: 'M12 16.7 v0.01' }),
    ],
  }),

  // EC-55 — 参考: icons0.dev (tabler/shopping-bag-check)
  new SvgIconAsset({
    id: 'ec-i4-bag-checkout',
    specimenCode: 'EC-55',
    nameJa: '購入完了ショッピングバッグ',
    nameEn: 'Checkout Complete Bag',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['購入完了', '注文確定', 'バッグ', 'checkout', 'bag'],
    description: 'チェックマークを添えたオンライン購入完了ショッピングバッグSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11.53 20.46 H8.78 a2.82 2.82 0 0 1 -2.79 -2.39 l-1.18 -7.66 A1.88 1.88 0 0 1 6.67 8.24 H17.33 a1.88 1.88 0 0 1 1.86 2.17 l-0.47 3.05' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 11.06 V6.36 a2.82 2.82 0 0 1 5.64 0 v4.7' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 18.58 l1.88 1.88 l3.76 -3.76' }),
    ],
  }),

  // EC-56 — 参考: icons0.dev (tabler/shopping-bag-discount)
  new SvgIconAsset({
    id: 'ec-i4-bag-sale',
    specimenCode: 'EC-56',
    nameJa: 'セール割引バッグ',
    nameEn: 'Discount Sale Bag',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['セール品', '割引バッグ', '特売', 'sale', 'discount'],
    description: '％マークを刻んだタイムセール・お買い得ショッピングバッグSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12.47 20.46 H8.78 a2.82 2.82 0 0 1 -2.79 -2.39 l-1.18 -7.66 A1.88 1.88 0 0 1 6.67 8.24 H17.33 a1.88 1.88 0 0 1 1.86 2.17 l-0.39 2.54' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 11.06 V6.36 a2.82 2.82 0 0 1 5.64 0 v4.7' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 20.46 l4.7 -4.7' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 20.46 v0.01' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 15.76 v0.01' }),
    ],
  }),

  // EC-57 — 参考: icons0.dev (tabler/shopping-bag-heart)
  new SvgIconAsset({
    id: 'ec-i4-bag-wishlist',
    specimenCode: 'EC-57',
    nameJa: 'ほしい物リストバッグ',
    nameEn: 'Wishlist Shopping Bag',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['ほしい物', 'お気に入り購入', 'ウィッシュリスト', 'wishlist', 'bag'],
    description: 'ハートマーク入りのウィッシュリスト・お気に入りバッグSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M17.64 21.4 l3.15 -3.09 a2.01 2.01 0 0 0 0 -2.89 a2.11 2.11 0 0 0 -2.94 -0.01 l-0.21 0.21 l-0.21 -0.21 a2.11 2.11 0 0 0 -2.94 -0.01 a2.01 2.01 0 0 0 -0.01 2.89 z', fill: GLOBAL_THEME.svgMotifColors.dangerRed, opacity: 0.24 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M11.53 20.46 H8.78 a2.82 2.82 0 0 1 -2.79 -2.39 l-1.18 -7.66 A1.88 1.88 0 0 1 6.67 8.24 H17.33 a1.88 1.88 0 0 1 1.86 2.17 q-0.08 0.52 -0.12 0.78' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 11.06 V6.36 a2.82 2.82 0 0 1 5.64 0 v4.7' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 21.4 l3.15 -3.09 a2.01 2.01 0 0 0 0 -2.89 a2.11 2.11 0 0 0 -2.94 -0.01 l-0.21 0.21 l-0.21 -0.21 a2.11 2.11 0 0 0 -2.94 -0.01 a2.01 2.01 0 0 0 -0.01 2.89 z', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
    ],
  }),

  // EC-58 — 参考: icons0.dev (tabler/shopping-cart-star)
  new SvgIconAsset({
    id: 'ec-i4-cart-featured',
    specimenCode: 'EC-58',
    nameJa: 'おすすめ厳選カート',
    nameEn: 'Featured Star Cart',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['おすすめ商品', 'ランキング', 'カート', 'featured', 'cart'],
    description: '星印を添えた注目商品・おすすめショッピングカートSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M17.45 20.29 l-2.04 1.07 a0.37 0.37 0 0 1 -0.53 -0.39 l0.39 -2.27 l-1.65 -1.6 a0.37 0.37 0 0 1 0.2 -0.63 l2.28 -0.33 l1.02 -2.06 a0.37 0.37 0 0 1 0.66 0 l1.02 2.06 l2.28 0.33 a0.37 0.37 0 0 1 0.2 0.63 l-1.65 1.6 l0.39 2.27 a0.37 0.37 0 0 1 -0.53 0.39 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 18.58 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 0 0 -3.76 0' }),
      new SvgPrimitiveNode('path', { d: 'M9.65 16.7 H6.36 V3.54 H4.48' }),
      new SvgPrimitiveNode('path', { d: 'M5.64 4.7 l13.16 0.94 l-0.58 4.04' }),
      new SvgPrimitiveNode('path', { d: 'M12.47 12.94 H6.36' }),
      new SvgPrimitiveNode('path', { d: 'M17.45 20.29 l-2.04 1.07 a0.37 0.37 0 0 1 -0.53 -0.39 l0.39 -2.27 l-1.65 -1.6 a0.37 0.37 0 0 1 0.2 -0.63 l2.28 -0.33 l1.02 -2.06 a0.37 0.37 0 0 1 0.66 0 l1.02 2.06 l2.28 0.33 a0.37 0.37 0 0 1 0.2 0.63 l-1.65 1.6 l0.39 2.27 a0.37 0.37 0 0 1 -0.53 0.39 z' }),
    ],
  }),

  // EC-59 — 参考: icons0.dev (tabler/receipt-refund)
  new SvgIconAsset({
    id: 'ec-i4-receipt-refund',
    specimenCode: 'EC-59',
    nameJa: '返金・返品レシート',
    nameEn: 'Refund Return Receipt',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['返金対応', '返品伝票', 'レシート', 'refund', 'receipt'],
    description: '巻き戻し矢印を刻んだ返品・返金手続きレシートSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.42 20.46 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h9.4 a1.88 1.88 0 0 1 1.88 1.88 v15.04 l-2.82 -1.88 l-1.88 1.88 l-1.88 -1.88 l-1.88 1.88 l-1.88 -1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.42 20.46 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h9.4 a1.88 1.88 0 0 1 1.88 1.88 v15.04 l-2.82 -1.88 l-1.88 1.88 l-1.88 -1.88 l-1.88 1.88 l-1.88 -1.88 z' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 13.88 v-1.88 a1.88 1.88 0 0 0 -1.88 -1.88 H9.18 l1.88 -1.88' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 12 l-1.88 -1.88' }),
    ],
  }),

  // EC-60 — 参考: icons0.dev (tabler/truck-return)
  new SvgIconAsset({
    id: 'ec-i4-truck-return',
    specimenCode: 'EC-60',
    nameJa: '返送ピックアップ便',
    nameEn: 'Return Pickup Truck',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['返送便', '集荷', '返品配送', 'return', 'truck'],
    description: '折り返し矢印を備えた返品集荷・ピックアップ配送トラックSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.42 16.7 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 1 0 -3.76 0' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 16.7 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 1 0 -3.76 0' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 16.7 H3.54 V6.36 a0.94 0.94 0 0 1 0.94 -0.94 h8.46 v5.64 H8.24 l1.88 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 9.18 l-1.88 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 16.7 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M12.94 6.36 h4.7 l2.82 4.7 v5.64 h-1.88' }),
    ],
  }),

  // EC-61 — 参考: icons0.dev (tabler/gift-card)
  new SvgIconAsset({
    id: 'ec-i4-gift-card',
    specimenCode: 'EC-61',
    nameJa: '電子ギフトカード',
    nameEn: 'Digital Gift Card',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['ギフトカード', 'プリペイド', '贈り物', 'giftcard', 'voucher'],
    description: 'リボン掛けデザインを収めたプリペイド電子ギフトカードSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.54 8.24 a2.82 2.82 0 0 1 2.82 -2.82 h11.28 a2.82 2.82 0 0 1 2.82 2.82 v7.52 a2.82 2.82 0 0 1 -2.82 2.82 H6.36 a2.82 2.82 0 0 1 -2.82 -2.82 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 8.24 a2.82 2.82 0 0 1 2.82 -2.82 h11.28 a2.82 2.82 0 0 1 2.82 2.82 v7.52 a2.82 2.82 0 0 1 -2.82 2.82 H6.36 a2.82 2.82 0 0 1 -2.82 -2.82 z' }),
      new SvgPrimitiveNode('path', { d: 'M6.58 15.04 l2.82 -2.82 l2.82 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M7.52 12.22 c-0.74 0 -1.88 -0.63 -1.88 -1.41 S7.03 10.12 7.77 10.12 c1.06 -0.02 1.95 1.1 2.35 2.82 c0.4 -1.72 1.29 -2.84 2.35 -2.82 c0.74 0 1.41 0.63 1.41 1.41 S12.74 12.94 12 12.94 z' }),
    ],
  }),

  // =========================================================================
  // メディア・音楽 (MD-37 〜 MD-61: 25点)
  // =========================================================================

  // MD-37 — 参考: icons0.dev (lucide/square)
  new SvgIconAsset({
    id: 'media-i4-stop-control',
    specimenCode: 'MD-37',
    nameJa: '停止ストップボタン',
    nameEn: 'Stop Media Control',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['停止', 'ストップ', '再生制御', 'stop', 'player'],
    description: '角丸スクエアで再生・録音の完全停止を示すメディアボタンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }),
    ],
  }),

  // MD-38 — 参考: icons0.dev (lucide/volume-1)
  new SvgIconAsset({
    id: 'media-i4-volume-low',
    specimenCode: 'MD-38',
    nameJa: '小音量スピーカー',
    nameEn: 'Low Volume Speaker',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['小音量', 'ボリューム弱', '音響', 'volume', 'low'],
    description: '1本の音波弧で控えめな音量レベルを表すスピーカーSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M11.06 5.14 a0.66 0.66 0 0 0 -1.13 -0.47 L6.75 7.85 A1.32 1.32 0 0 1 5.81 8.24 H3.54 a0.94 0.94 0 0 0 -0.94 0.94 v5.64 a0.94 0.94 0 0 0 0.94 0.94 h2.27 a1.32 1.32 0 0 1 0.94 0.39 l3.18 3.18 A0.66 0.66 0 0 0 11.06 18.86 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11.06 5.14 a0.66 0.66 0 0 0 -1.13 -0.47 L6.75 7.85 A1.32 1.32 0 0 1 5.81 8.24 H3.54 a0.94 0.94 0 0 0 -0.94 0.94 v5.64 a0.94 0.94 0 0 0 0.94 0.94 h2.27 a1.32 1.32 0 0 1 0.94 0.39 l3.18 3.18 A0.66 0.66 0 0 0 11.06 18.86 z' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 9.18 a4.7 4.7 0 0 1 0 5.64' }),
    ],
  }),

  // MD-39 — 参考: icons0.dev (lucide/volume-2)
  new SvgIconAsset({
    id: 'media-i4-volume-max',
    specimenCode: 'MD-39',
    nameJa: '大音量フルスピーカー',
    nameEn: 'High Volume Speaker',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['大音量', 'ボリューム最大', 'サウンド', 'volume', 'loud'],
    description: '二重の音波弧でパワフルな最大音量出力を示すスピーカーSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M11.06 5.14 a0.66 0.66 0 0 0 -1.13 -0.47 L6.75 7.85 A1.32 1.32 0 0 1 5.81 8.24 H3.54 a0.94 0.94 0 0 0 -0.94 0.94 v5.64 a0.94 0.94 0 0 0 0.94 0.94 h2.27 a1.32 1.32 0 0 1 0.94 0.39 l3.18 3.18 A0.66 0.66 0 0 0 11.06 18.86 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11.06 5.14 a0.66 0.66 0 0 0 -1.13 -0.47 L6.75 7.85 A1.32 1.32 0 0 1 5.81 8.24 H3.54 a0.94 0.94 0 0 0 -0.94 0.94 v5.64 a0.94 0.94 0 0 0 0.94 0.94 h2.27 a1.32 1.32 0 0 1 0.94 0.39 l3.18 3.18 A0.66 0.66 0 0 0 11.06 18.86 z' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 9.18 a4.7 4.7 0 0 1 0 5.64' }),
      new SvgPrimitiveNode('path', { d: 'M18.92 17.98 a8.46 8.46 0 0 0 0 -11.96' }),
    ],
  }),

  // MD-40 — 参考: icons0.dev (lucide/volume-off)
  new SvgIconAsset({
    id: 'media-i4-volume-zero',
    specimenCode: 'MD-40',
    nameJa: '音量ゼロ待機',
    nameEn: 'Zero Volume Speaker',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['無音', '音量ゼロ', 'スピーカー', 'volume', 'zero'],
    description: '音波弧のない静かな待機状態のスピーカーアイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.76 9.18 a4.7 4.7 0 0 1 0.89 2.16' }),
      new SvgPrimitiveNode('path', { d: 'M18.92 6.02 a8.46 8.46 0 0 1 1.78 9.36' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 2.6 l18.8 18.8', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M7.3 7.3 l-0.55 0.55 A1.32 1.32 0 0 1 5.81 8.24 H3.54 a0.94 0.94 0 0 0 -0.94 0.94 v5.64 a0.94 0.94 0 0 0 0.94 0.94 h2.27 a1.32 1.32 0 0 1 0.94 0.39 l3.18 3.18 A0.66 0.66 0 0 0 11.06 18.86 V11.06' }),
      new SvgPrimitiveNode('path', { d: 'M9.96 4.64 A0.64 0.64 0 0 1 11.06 5.1 v0.64' }),
    ],
  }),

  // MD-41 — 参考: icons0.dev (lucide/mic-off)
  new SvgIconAsset({
    id: 'media-i4-mic-muted',
    specimenCode: 'MD-41',
    nameJa: 'マイクミュート消音',
    nameEn: 'Muted Microphone',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['マイクオフ', 'ミュート', '通話消音', 'mic-off', 'mute'],
    description: '斜線で集音停止を明示するオンライン会議用マイクミュートSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 18.58 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 9.5 V5.42 a2.82 2.82 0 0 0 -5.34 -1.25' }),
      new SvgPrimitiveNode('path', { d: 'M16.65 16.65 A6.58 6.58 0 0 1 5.42 12 v-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M18.48 13.16 A6.58 6.58 0 0 0 18.58 12 v-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 2.6 l18.8 18.8', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M9.18 9.18 v2.82 a2.82 2.82 0 0 0 4.81 1.99' }),
    ],
  }),

  // MD-42 — 参考: icons0.dev (lucide/video-off)
  new SvgIconAsset({
    id: 'media-i4-video-off',
    specimenCode: 'MD-42',
    nameJa: 'カメラ映像オフ',
    nameEn: 'Video Camera Off',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['映像オフ', 'カメラ停止', '会議', 'video-off', 'camera'],
    description: 'ビデオカメラに斜線を重ねたカメラ映像停止アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.74 6.36 H13.88 a1.88 1.88 0 0 1 1.88 1.88 v2.35 l4.93 -2.88 A0.47 0.47 0 0 1 21.4 8.12 v7.7' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 15.76 a1.88 1.88 0 0 1 -1.88 1.88 H4.48 a1.88 1.88 0 0 1 -1.88 -1.88 V8.24 a1.88 1.88 0 0 1 1.88 -1.88 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 2.6 l18.8 18.8', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
    ],
  }),

  // MD-43 — 参考: icons0.dev (lucide/camera-off)
  new SvgIconAsset({
    id: 'media-i4-camera-ban',
    specimenCode: 'MD-43',
    nameJa: '撮影禁止カメラ',
    nameEn: 'Photography Prohibited',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['撮影禁止', 'カメラオフ', '禁止', 'camera-off', 'ban'],
    description: 'スチルカメラに斜線を重ねた撮影不可・カメラ無効SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.41 14.4 a2.82 2.82 0 1 1 -3.87 -3.87' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 2.6 l18.8 18.8', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M19.52 19.52 H4.48 a1.88 1.88 0 0 1 -1.88 -1.88 V9.18 a1.88 1.88 0 0 1 1.88 -1.88 h1.88 a1.88 1.88 0 0 0 0.77 -0.16' }),
      new SvgPrimitiveNode('path', { d: 'M9.84 4.51 A1.88 1.88 0 0 1 10.12 4.48 h3.75 a1.88 1.88 0 0 1 1.65 0.99 l0.46 0.85 A1.88 1.88 0 0 0 17.64 7.3 H19.52 a1.88 1.88 0 0 1 1.88 1.88 v6.9' }),
    ],
  }),

  // MD-44 — 参考: icons0.dev (lucide/music-2)
  new SvgIconAsset({
    id: 'media-i4-eighth-note',
    specimenCode: 'MD-44',
    nameJa: 'シングル八分音符',
    nameEn: 'Single Eighth Note',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['八分音符', 'サウンド', 'メロディ', 'music', 'note'],
    description: '軽やかな旗を持つ単音符でBGM・効果音を表すミュージックSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 8.24, cy: 17.64, r: 3.76 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 8.24, cy: 17.64, r: 3.76 }),
      new SvgPrimitiveNode('path', { d: 'M12 17.64 V2.6 l6.58 3.76' }),
    ],
  }),

  // MD-45 — 参考: icons0.dev (lucide/music-3)
  new SvgIconAsset({
    id: 'media-i4-quarter-note',
    specimenCode: 'MD-45',
    nameJa: 'クラシカル四分音符',
    nameEn: 'Quarter Beat Note',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['四分音符', 'テンポ', '音楽', 'quarter', 'beat'],
    description: '端正な単幹の四分音符でリズムや音楽トラックを示すSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 17.64, r: 3.76 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 17.64, r: 3.76 }),
      new SvgPrimitiveNode('path', { d: 'M15.76 17.64 V2.6' }),
    ],
  }),

  // MD-46 — 参考: icons0.dev (lucide/music-4)
  new SvgIconAsset({
    id: 'media-i4-beamed-melody',
    specimenCode: 'MD-46',
    nameJa: '連桁メロディ音符',
    nameEn: 'Beamed Melody Notes',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['連桁音符', '作曲', '楽曲', 'melody', 'notes'],
    description: '高低2つの音符を連桁で結んだ華やかな楽曲シンボルSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 6.36, cy: 17.64, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9.18 17.64 V5.42 l11.28 -1.88 v12.22' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 9.18 l11.28 -1.88' }),
      new SvgPrimitiveNode('circle', { cx: 6.36, cy: 17.64, r: 2.82 }),
      new SvgPrimitiveNode('circle', { cx: 17.64, cy: 15.76, r: 2.82 }),
    ],
  }),

  // MD-47 — 参考: icons0.dev (lucide/disc-2)
  new SvgIconAsset({
    id: 'media-i4-cd-album',
    specimenCode: 'MD-47',
    nameJa: 'コンパクトディスク盤',
    nameEn: 'Compact Disc Media',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['CD', '光学ディスク', 'アルバム', 'disc', 'album'],
    description: '中心スピンドル穴と光沢リングを備えた音楽CDディスクSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 3.76 }),
      new SvgPrimitiveNode('path', { d: 'M12 12 h0.01' }),
    ],
  }),

  // MD-48 — 参考: icons0.dev (lucide/disc-album)
  new SvgIconAsset({
    id: 'media-i4-album-jacket',
    specimenCode: 'MD-48',
    nameJa: 'アルバムジャケット盤',
    nameEn: 'Album Jacket Sleeve',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['ジャケット', 'レコードケース', '音楽アルバム', 'album', 'jacket'],
    description: 'スクエアジャケット枠の中にディスク盤面を収めたアルバムSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 4.7 }),
      new SvgPrimitiveNode('path', { d: 'M12 12 h0.01' }),
    ],
  }),

  // MD-49 — 参考: icons0.dev (lucide/list-music)
  new SvgIconAsset({
    id: 'media-i4-music-playlist',
    specimenCode: 'MD-49',
    nameJa: '音楽プレイリスト',
    nameEn: 'Music Playlist Queue',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['プレイリスト', '曲順', '再生リスト', 'playlist', 'music'],
    description: 'トラック行と音符を組み合わせた音楽プレイリストSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 17.64, cy: 15.76, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.76 5.42 H3.54' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 12 H3.54' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 18.58 H3.54' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 15.76 V5.42' }),
      new SvgPrimitiveNode('circle', { cx: 17.64, cy: 15.76, r: 2.82 }),
    ],
  }),

  // MD-50 — 参考: icons0.dev (lucide/list-video)
  new SvgIconAsset({
    id: 'media-i4-video-queue',
    specimenCode: 'MD-50',
    nameJa: '動画再生キュー',
    nameEn: 'Video Playlist Queue',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['動画リスト', '後で見る', '再生キュー', 'video', 'queue'],
    description: '再生マークと一覧バーで動画プレイリストを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M14.82 12 a0.94 0.94 0 0 1 1.43 -0.81 l4.7 2.82 a0.94 0.94 0 0 1 0 1.61 l-4.7 2.82 a0.94 0.94 0 0 1 -1.43 -0.81 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M20.46 5.42 H3.54' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 12 H3.54' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 18.58 H3.54' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 12 a0.94 0.94 0 0 1 1.43 -0.81 l4.7 2.82 a0.94 0.94 0 0 1 0 1.61 l-4.7 2.82 a0.94 0.94 0 0 1 -1.43 -0.81 z' }),
    ],
  }),

  // MD-51 — 参考: icons0.dev (lucide/audio-lines)
  new SvgIconAsset({
    id: 'media-i4-voice-eq',
    specimenCode: 'MD-51',
    nameJa: 'マルチバンド音声ライン',
    nameEn: 'Multi-Band Audio Lines',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['イコライザー', '音声認識', 'ボイス', 'audio', 'lines'],
    description: '6本の縦バーが滑らかに波打つ音声入力・ボイス波形SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 10.12 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 6.36 v10.34' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 3.54 v16.92' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 8.24 v6.58' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 5.42 v12.22' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 10.12 v2.82' }),
    ],
  }),

  // MD-52 — 参考: icons0.dev (lucide/cast)
  new SvgIconAsset({
    id: 'media-i4-chromecast',
    specimenCode: 'MD-52',
    nameJa: 'ワイヤレスTVキャスト',
    nameEn: 'Wireless TV Cast',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['キャスト', 'テレビ投影', 'ミラーリング', 'cast', 'tv'],
    description: '画面左下の電波弧からテレビへ映像を送るキャストアイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 8.24 V6.36 a1.88 1.88 0 0 1 1.88 -1.88 h15.04 a1.88 1.88 0 0 1 1.88 1.88 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 h-5.64' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 12 a8.46 8.46 0 0 1 7.52 7.52' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 15.76 a4.7 4.7 0 0 1 3.76 3.76' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 19.52 h0.01' }),
    ],
  }),

  // MD-53 — 参考: icons0.dev (lucide/screen-share)
  new SvgIconAsset({
    id: 'media-i4-screen-share',
    specimenCode: 'MD-53',
    nameJa: '画面共有プレゼン',
    nameEn: 'Desktop Screen Share',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['画面共有', 'オンライン共有', 'モニター', 'screen-share', 'present'],
    description: 'モニター内から共有矢印が飛び出す会議用画面共有SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12.94 3.54 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v9.4 a1.88 1.88 0 0 0 1.88 1.88 h15.04 a1.88 1.88 0 0 0 1.88 -1.88 v-2.82' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 20.46 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M12 16.7 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 8.24 l4.7 -4.7' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 3.54 h4.7 v4.7' }),
    ],
  }),

  // MD-54 — 参考: icons0.dev (lucide/picture-in-picture-2)
  new SvgIconAsset({
    id: 'media-i4-pip-window',
    specimenCode: 'MD-54',
    nameJa: 'ピクチャーインピクチャー',
    nameEn: 'Picture-in-Picture',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['小窓再生', 'PiP', 'ながら視聴', 'pip', 'overlay'],
    description: '大画面の隅にミニ動画窓を浮かべるPiP再生モードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 12, y: 12.94, width: 9.4, height: 6.58, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M20.46 9.18 V6.36 a1.88 1.88 0 0 0 -1.88 -1.88 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v9.4 c0 1.03 0.85 1.88 1.88 1.88 h3.76' }),
      new SvgPrimitiveNode('rect', { x: 12, y: 12.94, width: 9.4, height: 6.58, rx: 1.88 }),
    ],
  }),

  // MD-55 — 参考: icons0.dev (lucide/closed-caption)
  new SvgIconAsset({
    id: 'media-i4-subtitles-box',
    specimenCode: 'MD-55',
    nameJa: '字幕テキスト表示',
    nameEn: 'Video Subtitles Frame',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['字幕', '翻訳テロップ', 'キャプション', 'subtitles', 'caption'],
    description: '画面下部にクローズドキャプション表記を備えた多言語字幕SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.6, y: 5.42, width: 18.8, height: 13.16, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.12 9.34 a2.82 2.82 0 1 0 0 5.32' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 9.34 a2.82 2.82 0 1 0 0 5.32' }),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 5.42, width: 18.8, height: 13.16, rx: 1.88 }),
    ],
  }),

  // MD-56 — 参考: icons0.dev (lucide/headphone-off)
  new SvgIconAsset({
    id: 'media-i4-headphone-off',
    specimenCode: 'MD-56',
    nameJa: 'ヘッドホン切断',
    nameEn: 'Headphones Disconnected',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['ヘッドホンオフ', '音声切断', '消音', 'headphone-off', 'mute'],
    description: 'ヘッドホンに斜線を重ねた音声モニター切断状態SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M20.46 13.88 h-1.26' }),
      new SvgPrimitiveNode('path', { d: 'M9.3 3.98 A8.46 8.46 0 0 1 20.46 12 v3.14' }),
      new SvgPrimitiveNode('path', { d: 'M4.4 1.74 L21.4 18.74', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M19.91 19.91 A1.88 1.88 0 0 1 18.58 20.46 h-0.94 a1.88 1.88 0 0 1 -1.88 -1.88 v-2.82' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 13.88 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v2.82 a1.88 1.88 0 0 1 -1.88 1.88 H5.42 a1.88 1.88 0 0 1 -1.88 -1.88 v-6.58 a8.46 8.46 0 0 1 2.48 -5.98' }),
    ],
  }),

  // MD-57 — 参考: icons0.dev (lucide/step-forward)
  new SvgIconAsset({
    id: 'media-i4-frame-next',
    specimenCode: 'MD-57',
    nameJa: 'コマ送り次フレーム',
    nameEn: 'Frame Step Forward',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['コマ送り', '1フレーム進む', '動画編集', 'step', 'forward'],
    description: '動画編集で1フレーム先へ精密に進めるコマ送り制御SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M10.15 4.75 A1.88 1.88 0 0 0 7.3 6.36 v11.28 a1.88 1.88 0 0 0 2.85 1.61 l9.4 -5.64 a1.88 1.88 0 0 0 0 -3.23 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.15 4.75 A1.88 1.88 0 0 0 7.3 6.36 v11.28 a1.88 1.88 0 0 0 2.85 1.61 l9.4 -5.64 a1.88 1.88 0 0 0 0 -3.23 z' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 4.48 v15.04' }),
    ],
  }),

  // MD-58 — 参考: icons0.dev (lucide/step-back)
  new SvgIconAsset({
    id: 'media-i4-frame-prev',
    specimenCode: 'MD-58',
    nameJa: 'コマ戻し前フレーム',
    nameEn: 'Frame Step Back',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['コマ戻し', '1フレーム戻る', '動画編集', 'step', 'back'],
    description: 'タイムライン上で1フレーム前へ戻す精密編集コントロールSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M13.85 4.75 A1.88 1.88 0 0 1 16.7 6.36 v11.28 a1.88 1.88 0 0 1 -2.85 1.61 l-9.4 -5.64 a1.88 1.88 0 0 1 0 -3.23 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.85 4.75 A1.88 1.88 0 0 1 16.7 6.36 v11.28 a1.88 1.88 0 0 1 -2.85 1.61 l-9.4 -5.64 a1.88 1.88 0 0 1 0 -3.23 z' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 19.52 V4.48' }),
    ],
  }),

  // MD-59 — 参考: icons0.dev (lucide/repeat-1)
  new SvgIconAsset({
    id: 'media-i4-repeat-one',
    specimenCode: 'MD-59',
    nameJa: '1曲リピート再生',
    nameEn: 'Repeat Single Track',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['1曲リピート', '単曲ループ', '繰り返し', 'repeat-one', 'loop'],
    description: '循環ループの中央に数字1を配した単曲リピート再生SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.98 1.88 l3.76 3.76 l-3.76 3.76' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 11.06 v-0.94 a3.76 3.76 0 0 1 3.76 -3.76 h13.16' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 21.4 l-3.76 -3.76 l3.76 -3.76' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 12.94 v0.94 a3.76 3.76 0 0 1 -3.76 3.76 H3.54' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 10.12 h0.94 v3.76' }),
    ],
  }),

  // MD-60 — 参考: icons0.dev (lucide/videotape)
  new SvgIconAsset({
    id: 'media-i4-vhs-tape',
    specimenCode: 'MD-60',
    nameJa: 'VHSビデオテープ',
    nameEn: 'Retro VHS Videotape',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['VHS', 'ビデオテープ', 'アーカイブ映像', 'videotape', 'retro'],
    description: '左右リール窓を備えたノスタルジックな映像記録VHSテープSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.6, y: 4.48, width: 18.8, height: 15.04, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 4.48, width: 18.8, height: 15.04, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M2.6 8.24 h18.8' }),
      new SvgPrimitiveNode('circle', { cx: 8.24, cy: 13.88, r: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M8.24 12 h7.52' }),
      new SvgPrimitiveNode('circle', { cx: 15.76, cy: 13.88, r: 1.88 }),
    ],
  }),

  // MD-61 — 参考: icons0.dev (tabler/metronome)
  new SvgIconAsset({
    id: 'media-i4-metronome',
    specimenCode: 'MD-61',
    nameJa: 'リズムメトロノーム',
    nameEn: 'Tempo Metronome',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['メトロノーム', 'テンポ', 'BPM', 'metronome', 'tempo'],
    description: '台形筐体と振り子バーで正確な音楽テンポを刻むメトロノームSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.3 7.7 l-0.68 -3.04 a2.34 2.34 0 0 0 -4.57 0 L5.93 18.17 A1.88 1.88 0 0 0 7.76 20.46 h6.59 a1.88 1.88 0 0 0 1.83 -2.29 l-0.49 -2.22' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 17.64 l8.46 -12.22' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 5.42 a0.94 0.94 0 1 0 1.88 0 a0.94 0.94 0 1 0 -1.88 0' }),
    ],
  }),

  // =========================================================================
  // 通信・連絡 (CM-36 〜 CM-60: 25点)
  // =========================================================================

  // CM-36 — 参考: icons0.dev (lucide/mail-plus)
  new SvgIconAsset({
    id: 'comm-i4-mail-compose',
    specimenCode: 'CM-36',
    nameJa: '新規メール作成',
    nameEn: 'Compose New Mail',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['新規メール', '作成', '送信準備', 'mail-plus', 'compose'],
    description: '封筒の右下にプラス記号を添えた新規メール作成ボタンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M21.4 12.94 V6.36 a1.88 1.88 0 0 0 -1.88 -1.88 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v11.28 c0 1.03 0.85 1.88 1.88 1.88 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M20.68 6.58 l-8.43 5.36 a1.82 1.82 0 0 1 -1.94 0 L2.6 7.3' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 15.76 v5.64' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 18.58 h5.64' }),
    ],
  }),

  // CM-37 — 参考: icons0.dev (lucide/mail-warning)
  new SvgIconAsset({
    id: 'comm-i4-mail-alert',
    specimenCode: 'CM-37',
    nameJa: '重要警告メール',
    nameEn: 'Important Alert Mail',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['警告メール', 'スパム注意', '重要', 'mail-warning', 'alert'],
    description: '封筒に感嘆符を添えた重要通知・配信エラー警告メールSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M21.4 10.59 V6.36 a1.88 1.88 0 0 0 -1.88 -1.88 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v11.28 c0 1.03 0.85 1.88 1.88 1.88 h11.75' }),
      new SvgPrimitiveNode('path', { d: 'M20.68 6.58 l-8.43 5.36 a1.82 1.82 0 0 1 -1.94 0 L2.6 7.3' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 13.88 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 21.4 v0.01' }),
    ],
  }),

  // CM-38 — 参考: icons0.dev (lucide/mail-x)
  new SvgIconAsset({
    id: 'comm-i4-mail-failed',
    specimenCode: 'CM-38',
    nameJa: '送信エラーメール',
    nameEn: 'Undelivered Mail',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['送信失敗', 'エラー', '不達メール', 'mail-x', 'error'],
    description: '封筒に×印を添えた不達・送信キャンセルメールSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M21.4 12.94 V6.36 a1.88 1.88 0 0 0 -1.88 -1.88 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v11.28 c0 1.03 0.85 1.88 1.88 1.88 h8.46' }),
      new SvgPrimitiveNode('path', { d: 'M20.68 6.58 l-8.43 5.36 a1.82 1.82 0 0 1 -1.94 0 L2.6 7.3' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 16.7 l3.76 3.76' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 16.7 l-3.76 3.76' }),
    ],
  }),

  // CM-39 — 参考: icons0.dev (lucide/mail-question-mark)
  new SvgIconAsset({
    id: 'comm-i4-mail-inquiry',
    specimenCode: 'CM-39',
    nameJa: 'お問い合わせメール',
    nameEn: 'Inquiry Support Mail',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['問い合わせ', 'FAQ', '質問メール', 'inquiry', 'help'],
    description: '封筒に？マークを添えたカスタマーサポート問い合わせSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M21.4 10.59 V6.36 a1.88 1.88 0 0 0 -1.88 -1.88 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v11.28 c0 1.03 0.85 1.88 1.88 1.88 h11.75' }),
      new SvgPrimitiveNode('path', { d: 'M20.68 6.58 l-8.43 5.36 a1.82 1.82 0 0 1 -1.94 0 L2.6 7.3' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 15.08 c0.19 -0.38 0.47 -0.75 0.85 -0.94 a1.97 1.97 0 0 1 2.44 0.38 c0.28 0.38 0.47 0.75 0.47 1.22 c0 1.22 -1.88 1.88 -1.88 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 21.4 v0.01' }),
    ],
  }),

  // CM-40 — 参考: icons0.dev (lucide/mails)
  new SvgIconAsset({
    id: 'comm-i4-mail-stack',
    specimenCode: 'CM-40',
    nameJa: '複数メール一括管理',
    nameEn: 'Stacked Mail Threads',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['メール束', '複数スレッド', '受信一覧', 'mails', 'threads'],
    description: '重なり合う2通の封筒でメールスレッドや一括配信を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 7.3, y: 3.54, width: 14.1, height: 11.28, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.7 18.58 a1.88 1.88 0 0 1 -1.88 1.88 H4.48 a1.88 1.88 0 0 1 -1.88 -1.88 v-7.52 a1.88 1.88 0 0 1 0.94 -1.63' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 5.89 l-6.03 3.93 a1.88 1.88 0 0 1 -2.03 0 L7.3 5.89' }),
      new SvgPrimitiveNode('rect', { x: 7.3, y: 3.54, width: 14.1, height: 11.28, rx: 1.88 }),
    ],
  }),

  // CM-41 — 参考: icons0.dev (lucide/send-horizontal)
  new SvgIconAsset({
    id: 'comm-i4-send-arrow',
    specimenCode: 'CM-41',
    nameJa: '即座メッセージ送信',
    nameEn: 'Quick Send Arrow',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['送信ボタン', 'チャット送信', '即送', 'send', 'submit'],
    description: '右向きに鋭く飛ぶ水平紙飛行機型のチャット送信ボタンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.21 3.59 a0.47 0.47 0 0 0 -0.64 0.59 l2.67 7.17 a1.88 1.88 0 0 1 0 1.31 l-2.67 7.17 a0.47 0.47 0 0 0 0.64 0.59 l16.92 -7.99 a0.47 0.47 0 0 0 0 -0.85 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.21 3.59 a0.47 0.47 0 0 0 -0.64 0.59 l2.67 7.17 a1.88 1.88 0 0 1 0 1.31 l-2.67 7.17 a0.47 0.47 0 0 0 0.64 0.59 l16.92 -7.99 a0.47 0.47 0 0 0 0 -0.85 z' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 12 h15.04' }),
    ],
  }),

  // CM-42 — 参考: icons0.dev (lucide/message-circle-check)
  new SvgIconAsset({
    id: 'comm-i4-chat-resolved',
    specimenCode: 'CM-42',
    nameJa: '解決済みチャット',
    nameEn: 'Resolved Chat Bubble',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['解決済み', '確認完了', 'チャット', 'chat', 'resolved'],
    description: '丸吹き出し中央にチェックを収めた対応完了チャットSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.53 16.08 a1.88 1.88 0 0 1 0.09 1.1 l-1 3.09 a0.94 0.94 0 0 0 1.16 1.1 l3.21 -0.94 a1.88 1.88 0 0 1 1.03 0.09 a9.4 9.4 0 1 0 -4.49 -4.44' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.53 16.08 a1.88 1.88 0 0 1 0.09 1.1 l-1 3.09 a0.94 0.94 0 0 0 1.16 1.1 l3.21 -0.94 a1.88 1.88 0 0 1 1.03 0.09 a9.4 9.4 0 1 0 -4.49 -4.44' }),
      new SvgPrimitiveNode('path', { d: 'M8.46 11.28 l1.88 1.88 l3.76 -3.76' }),
    ],
  }),

  // CM-43 — 参考: icons0.dev (lucide/message-circle-plus)
  new SvgIconAsset({
    id: 'comm-i4-chat-new',
    specimenCode: 'CM-43',
    nameJa: '新規トーク開始',
    nameEn: 'Start New Chat',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['新規トーク', 'チャット追加', '会話', 'chat-plus', 'new'],
    description: '丸吹き出しにプラス記号を配した新規会話スレッド開始SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.53 16.08 a1.88 1.88 0 0 1 0.09 1.1 l-1 3.09 a0.94 0.94 0 0 0 1.16 1.1 l3.21 -0.94 a1.88 1.88 0 0 1 1.03 0.09 a9.4 9.4 0 1 0 -4.49 -4.44' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.53 16.08 a1.88 1.88 0 0 1 0.09 1.1 l-1 3.09 a0.94 0.94 0 0 0 1.16 1.1 l3.21 -0.94 a1.88 1.88 0 0 1 1.03 0.09 a9.4 9.4 0 1 0 -4.49 -4.44' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 12 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M12 8.24 v7.52' }),
    ],
  }),

  // CM-44 — 参考: icons0.dev (lucide/message-circle-question-mark)
  new SvgIconAsset({
    id: 'comm-i4-chat-faq',
    specimenCode: 'CM-44',
    nameJa: 'Q&Aヘルプ吹き出し',
    nameEn: 'FAQ Help Bubble',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['質問', 'ヘルプ', 'チャット相談', 'faq', 'question'],
    description: '疑問符を収めたサポート窓口・ヘルプデスク相談吹き出しSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.53 16.08 a1.88 1.88 0 0 1 0.09 1.1 l-1 3.09 a0.94 0.94 0 0 0 1.16 1.1 l3.21 -0.94 a1.88 1.88 0 0 1 1.03 0.09 a9.4 9.4 0 1 0 -4.49 -4.44' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.53 16.08 a1.88 1.88 0 0 1 0.09 1.1 l-1 3.09 a0.94 0.94 0 0 0 1.16 1.1 l3.21 -0.94 a1.88 1.88 0 0 1 1.03 0.09 a9.4 9.4 0 1 0 -4.49 -4.44' }),
      new SvgPrimitiveNode('path', { d: 'M9.26 9.18 a2.82 2.82 0 0 1 5.48 0.94 c0 1.88 -2.82 2.82 -2.82 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M12 16.7 h0.01' }),
    ],
  }),

  // CM-45 — 参考: icons0.dev (lucide/message-circle-warning)
  new SvgIconAsset({
    id: 'comm-i4-chat-notice',
    specimenCode: 'CM-45',
    nameJa: '重要アナウンス会話',
    nameEn: 'Notice Alert Chat',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['重要通知', '注意喚起', 'チャット', 'notice', 'warning'],
    description: '感嘆符を収めたシステム障害連絡・注意喚起チャットSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.53 16.08 a1.88 1.88 0 0 1 0.09 1.1 l-1 3.09 a0.94 0.94 0 0 0 1.16 1.1 l3.21 -0.94 a1.88 1.88 0 0 1 1.03 0.09 a9.4 9.4 0 1 0 -4.49 -4.44' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.53 16.08 a1.88 1.88 0 0 1 0.09 1.1 l-1 3.09 a0.94 0.94 0 0 0 1.16 1.1 l3.21 -0.94 a1.88 1.88 0 0 1 1.03 0.09 a9.4 9.4 0 1 0 -4.49 -4.44' }),
      new SvgPrimitiveNode('path', { d: 'M12 8.24 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12 15.76 h0.01' }),
    ],
  }),

  // CM-46 — 参考: icons0.dev (lucide/message-circle-x)
  new SvgIconAsset({
    id: 'comm-i4-chat-blocked',
    specimenCode: 'CM-46',
    nameJa: '会話ブロック終了',
    nameEn: 'Closed Chat Bubble',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['チャット終了', 'ブロック', '拒否', 'chat-x', 'closed'],
    description: '×印を収めたクローズ済み・ブロック状態のトーク吹き出しSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.53 16.08 a1.88 1.88 0 0 1 0.09 1.1 l-1 3.09 a0.94 0.94 0 0 0 1.16 1.1 l3.21 -0.94 a1.88 1.88 0 0 1 1.03 0.09 a9.4 9.4 0 1 0 -4.49 -4.44' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.53 16.08 a1.88 1.88 0 0 1 0.09 1.1 l-1 3.09 a0.94 0.94 0 0 0 1.16 1.1 l3.21 -0.94 a1.88 1.88 0 0 1 1.03 0.09 a9.4 9.4 0 1 0 -4.49 -4.44' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 9.18 l-5.64 5.64' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 9.18 l5.64 5.64' }),
    ],
  }),

  // CM-47 — 参考: icons0.dev (lucide/message-square-text)
  new SvgIconAsset({
    id: 'comm-i4-comment-text',
    specimenCode: 'CM-47',
    nameJa: 'コメント文章吹き出し',
    nameEn: 'Text Comment Bubble',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['コメント', 'テキスト', 'レビュー', 'comment', 'text'],
    description: '2本のテキスト行を収めた記事コメント・レビュー吹き出しSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M21.4 16.7 a1.88 1.88 0 0 1 -1.88 1.88 H7.14 a1.88 1.88 0 0 0 -1.33 0.55 l-2.07 2.07 A0.67 0.67 0 0 1 2.6 20.73 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h15.04 a1.88 1.88 0 0 1 1.88 1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M21.4 16.7 a1.88 1.88 0 0 1 -1.88 1.88 H7.14 a1.88 1.88 0 0 0 -1.33 0.55 l-2.07 2.07 A0.67 0.67 0 0 1 2.6 20.73 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h15.04 a1.88 1.88 0 0 1 1.88 1.88 z' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 11.06 h9.4' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 14.82 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 7.3 h7.52' }),
    ],
  }),

  // CM-48 — 参考: icons0.dev (lucide/message-square-code)
  new SvgIconAsset({
    id: 'comm-i4-code-review-chat',
    specimenCode: 'CM-48',
    nameJa: 'コードレビュー相談',
    nameEn: 'Code Review Comment',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['コードレビュー', '技術相談', '開発チャット', 'code', 'review'],
    description: '吹き出し内にタグ記号を配したエンジニア向けレビューコメントSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M21.4 16.7 a1.88 1.88 0 0 1 -1.88 1.88 H7.14 a1.88 1.88 0 0 0 -1.33 0.55 l-2.07 2.07 A0.67 0.67 0 0 1 2.6 20.73 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h15.04 a1.88 1.88 0 0 1 1.88 1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M21.4 16.7 a1.88 1.88 0 0 1 -1.88 1.88 H7.14 a1.88 1.88 0 0 0 -1.33 0.55 l-2.07 2.07 A0.67 0.67 0 0 1 2.6 20.73 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h15.04 a1.88 1.88 0 0 1 1.88 1.88 z' }),
      new SvgPrimitiveNode('path', { d: 'M9.4 7.52 l-2.82 2.82 l2.82 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M13.16 13.16 l2.82 -2.82 l-2.82 -2.82' }),
    ],
  }),

  // CM-49 — 参考: icons0.dev (lucide/message-square-diff)
  new SvgIconAsset({
    id: 'comm-i4-feedback-diff',
    specimenCode: 'CM-49',
    nameJa: '修正提案コメント',
    nameEn: 'Feedback Diff Comment',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['修正提案', '校正', 'フィードバック', 'diff', 'feedback'],
    description: 'プラスとマイナス記号を収めたドキュメント修正提案コメントSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M21.4 16.7 a1.88 1.88 0 0 1 -1.88 1.88 H7.14 a1.88 1.88 0 0 0 -1.33 0.55 l-2.07 2.07 A0.67 0.67 0 0 1 2.6 20.73 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h15.04 a1.88 1.88 0 0 1 1.88 1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M21.4 16.7 a1.88 1.88 0 0 1 -1.88 1.88 H7.14 a1.88 1.88 0 0 0 -1.33 0.55 l-2.07 2.07 A0.67 0.67 0 0 1 2.6 20.73 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h15.04 a1.88 1.88 0 0 1 1.88 1.88 z' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 14.82 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 9.18 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12 7.3 v3.76' }),
    ],
  }),

  // CM-50 — 参考: icons0.dev (lucide/message-square-plus)
  new SvgIconAsset({
    id: 'comm-i4-post-comment',
    specimenCode: 'CM-50',
    nameJa: '新規コメント投稿',
    nameEn: 'Add New Comment',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['コメント追加', '投稿', '書き込み', 'comment-plus', 'post'],
    description: '角丸吹き出しにプラスを添えた新規コメント投稿ボタンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M21.4 16.7 a1.88 1.88 0 0 1 -1.88 1.88 H7.14 a1.88 1.88 0 0 0 -1.33 0.55 l-2.07 2.07 A0.67 0.67 0 0 1 2.6 20.73 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h15.04 a1.88 1.88 0 0 1 1.88 1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M21.4 16.7 a1.88 1.88 0 0 1 -1.88 1.88 H7.14 a1.88 1.88 0 0 0 -1.33 0.55 l-2.07 2.07 A0.67 0.67 0 0 1 2.6 20.73 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h15.04 a1.88 1.88 0 0 1 1.88 1.88 z' }),
      new SvgPrimitiveNode('path', { d: 'M12 8.24 v5.64' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 11.06 h5.64' }),
    ],
  }),

  // CM-51 — 参考: icons0.dev (lucide/message-square-share)
  new SvgIconAsset({
    id: 'comm-i4-share-quote',
    specimenCode: 'CM-51',
    nameJa: 'メッセージ外部共有',
    nameEn: 'Share Message Out',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['メッセージ共有', '転送', 'シェア', 'share', 'forward'],
    description: '吹き出しから右上へ矢印が伸びるメッセージ転送・共有SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.54 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v15.31 a0.67 0.67 0 0 0 1.14 0.47 l2.07 -2.07 A1.88 1.88 0 0 1 7.14 18.58 H19.52 a1.88 1.88 0 0 0 1.88 -1.88 v-3.76' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 3.54 h5.64 v5.64' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 9.18 l5.64 -5.64' }),
    ],
  }),

  // CM-52 — 参考: icons0.dev (lucide/phone-call)
  new SvgIconAsset({
    id: 'comm-i4-active-call',
    specimenCode: 'CM-52',
    nameJa: '通話中アクティブ電話',
    nameEn: 'Active Phone Call',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['通話中', '音声会話', '電話', 'phone-call', 'active'],
    description: '受話器から音波弧が広がるアクティブ通話状態アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M13.72 16.29 a0.94 0.94 0 0 0 1.14 -0.28 l0.33 -0.44 A1.88 1.88 0 0 1 16.7 14.82 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v2.82 a1.88 1.88 0 0 1 -1.88 1.88 A16.92 16.92 0 0 1 2.6 4.48 a1.88 1.88 0 0 1 1.88 -1.88 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v2.82 a1.88 1.88 0 0 1 -0.75 1.5 l-0.44 0.33 a0.94 0.94 0 0 0 -0.27 1.16 a13.16 13.16 0 0 0 6.01 6' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12.94 2.6 a8.46 8.46 0 0 1 8.46 8.46' }),
      new SvgPrimitiveNode('path', { d: 'M12.94 6.36 a4.7 4.7 0 0 1 4.7 4.7' }),
      new SvgPrimitiveNode('path', { d: 'M13.72 16.29 a0.94 0.94 0 0 0 1.14 -0.28 l0.33 -0.44 A1.88 1.88 0 0 1 16.7 14.82 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v2.82 a1.88 1.88 0 0 1 -1.88 1.88 A16.92 16.92 0 0 1 2.6 4.48 a1.88 1.88 0 0 1 1.88 -1.88 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v2.82 a1.88 1.88 0 0 1 -0.75 1.5 l-0.44 0.33 a0.94 0.94 0 0 0 -0.27 1.16 a13.16 13.16 0 0 0 6.01 6' }),
    ],
  }),

  // CM-53 — 参考: icons0.dev (lucide/phone-incoming)
  new SvgIconAsset({
    id: 'comm-i4-call-incoming',
    specimenCode: 'CM-53',
    nameJa: '着信インカミング通話',
    nameEn: 'Incoming Phone Call',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['着信', '受信通話', '電話応答', 'incoming', 'call'],
    description: '受話器へ向かう左下矢印で着信中を表すインカミング通話SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M13.72 16.29 a0.94 0.94 0 0 0 1.14 -0.28 l0.33 -0.44 A1.88 1.88 0 0 1 16.7 14.82 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v2.82 a1.88 1.88 0 0 1 -1.88 1.88 A16.92 16.92 0 0 1 2.6 4.48 a1.88 1.88 0 0 1 1.88 -1.88 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v2.82 a1.88 1.88 0 0 1 -0.75 1.5 l-0.44 0.33 a0.94 0.94 0 0 0 -0.27 1.16 a13.16 13.16 0 0 0 6.01 6' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.76 2.6 v5.64 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 2.6 l-5.64 5.64' }),
      new SvgPrimitiveNode('path', { d: 'M13.72 16.29 a0.94 0.94 0 0 0 1.14 -0.28 l0.33 -0.44 A1.88 1.88 0 0 1 16.7 14.82 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v2.82 a1.88 1.88 0 0 1 -1.88 1.88 A16.92 16.92 0 0 1 2.6 4.48 a1.88 1.88 0 0 1 1.88 -1.88 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v2.82 a1.88 1.88 0 0 1 -0.75 1.5 l-0.44 0.33 a0.94 0.94 0 0 0 -0.27 1.16 a13.16 13.16 0 0 0 6.01 6' }),
    ],
  }),

  // CM-54 — 参考: icons0.dev (lucide/phone-outgoing)
  new SvgIconAsset({
    id: 'comm-i4-call-outgoing',
    specimenCode: 'CM-54',
    nameJa: '発信アウトゴーイング',
    nameEn: 'Outgoing Phone Call',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['発信', 'ダイヤル', '電話かける', 'outgoing', 'call'],
    description: '右上へ伸びる発信矢印を添えたアウトゴーイング通話SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.04 7.52 l5.64 -5.64' }),
      new SvgPrimitiveNode('path', { d: 'M20.68 7.52 V2.6 h-5.64' }),
      new SvgPrimitiveNode('path', { d: 'M13 16.29 a0.94 0.94 0 0 0 1.14 -0.28 l0.33 -0.44 A1.88 1.88 0 0 1 16.7 14.82 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v2.82 a1.88 1.88 0 0 1 -1.88 1.88 A16.92 16.92 0 0 1 2.6 4.48 a1.88 1.88 0 0 1 1.88 -1.88 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v2.82 a1.88 1.88 0 0 1 -0.75 1.5 l-0.44 0.33 a0.94 0.94 0 0 0 -0.27 1.16 a13.16 13.16 0 0 0 6.01 6' }),
    ],
  }),

  // CM-55 — 参考: icons0.dev (lucide/phone-off)
  new SvgIconAsset({
    id: 'comm-i4-call-hangup',
    specimenCode: 'CM-55',
    nameJa: '通話切断オフ',
    nameEn: 'End Call Hangup',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['通話終了', '電話切断', 'オフライン', 'phone-off', 'hangup'],
    description: '斜線で通話終了・電話応答不可を示すハングアップSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.21 13.79 a13.16 13.16 0 0 0 3.51 2.51 a0.94 0.94 0 0 0 1.14 -0.28 l0.33 -0.44 A1.88 1.88 0 0 1 16.7 14.82 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v2.82 a1.88 1.88 0 0 1 -1.88 1.88 a16.92 16.92 0 0 1 -11.96 -4.96' }),
      new SvgPrimitiveNode('path', { d: 'M19.6 1.8 L2.2 19.2', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M5.19 13.49 A16.92 16.92 0 0 1 2.6 4.48 a1.88 1.88 0 0 1 1.88 -1.88 h2.82 a1.88 1.88 0 0 1 1.88 1.88 v2.82 a1.88 1.88 0 0 1 -0.75 1.5 l-0.44 0.33 a0.94 0.94 0 0 0 -0.27 1.16 a13.16 13.16 0 0 0 0.23 0.44' }),
    ],
  }),

  // CM-56 — 参考: icons0.dev (tabler/phone-pause)
  new SvgIconAsset({
    id: 'comm-i4-call-hold',
    specimenCode: 'CM-56',
    nameJa: '通話保留ホールド',
    nameEn: 'Call On Hold',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['保留', '通話待機', 'ホールド', 'phone-hold', 'pause'],
    description: '受話器の右上に一時停止バーを添えた通話保留アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.42 4.48 h3.76 l1.88 4.7 l-2.35 1.41 a10.34 10.34 0 0 0 4.7 4.7 L14.82 12.94 l4.7 1.88 v3.76 a1.88 1.88 0 0 1 -1.88 1.88 C10.05 20 4 13.95 3.54 6.36 a1.88 1.88 0 0 1 1.88 -1.88' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.42 4.48 h3.76 l1.88 4.7 l-2.35 1.41 a10.34 10.34 0 0 0 4.7 4.7 L14.82 12.94 l4.7 1.88 v3.76 a1.88 1.88 0 0 1 -1.88 1.88 C10.05 20 4 13.95 3.54 6.36 a1.88 1.88 0 0 1 1.88 -1.88' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 3.54 v4.7' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 3.54 v4.7' }),
    ],
  }),

  // CM-57 — 参考: icons0.dev (lucide/bell-ring)
  new SvgIconAsset({
    id: 'comm-i4-bell-ringing',
    specimenCode: 'CM-57',
    nameJa: '鳴動アラートベル',
    nameEn: 'Ringing Alert Bell',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['鳴動', '緊急通知', 'アラーム', 'bell-ring', 'alert'],
    description: '両脇に振動弧を添えて大きく鳴り響くアクティブ通知ベルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.79 15.13 A0.94 0.94 0 0 0 4.48 16.7 h15.04 a0.94 0.94 0 0 0 0.7 -1.57 C18.97 13.84 17.64 12.47 17.64 8.24 A5.64 5.64 0 0 0 6.36 8.24 c0 4.23 -1.33 5.6 -2.57 6.89' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.37 20.46 a1.88 1.88 0 0 0 3.26 0' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 8.24 c0 -2.16 -0.75 -4.04 -1.88 -5.64' }),
      new SvgPrimitiveNode('path', { d: 'M3.79 15.13 A0.94 0.94 0 0 0 4.48 16.7 h15.04 a0.94 0.94 0 0 0 0.7 -1.57 C18.97 13.84 17.64 12.47 17.64 8.24 A5.64 5.64 0 0 0 6.36 8.24 c0 4.23 -1.33 5.6 -2.57 6.89' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 2.6 C3.35 4.2 2.6 6.08 2.6 8.24' }),
    ],
  }),

  // CM-58 — 参考: icons0.dev (lucide/bell-electric)
  new SvgIconAsset({
    id: 'comm-i4-school-bell',
    specimenCode: 'CM-58',
    nameJa: 'チャイム電動ベル',
    nameEn: 'Electric Chime Bell',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['チャイム', '呼び鈴', 'インターホン', 'chime', 'bell'],
    description: '円形ゴングとハンマーを備えたクラシック電動呼び鈴ベルSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 9.18, cy: 9.18, r: 6.58 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M18.13 17.03 A6.58 6.58 0 0 1 13.88 18.58' }),
      new SvgPrimitiveNode('path', { d: 'M18.39 4.48 A10.34 10.34 0 0 1 19.52 9.18' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 9.18 h0.01' }),
      new SvgPrimitiveNode('circle', { cx: 19.52, cy: 15.76, r: 1.88 }),
      new SvgPrimitiveNode('circle', { cx: 9.18, cy: 9.18, r: 6.58 }),
      new SvgPrimitiveNode('rect', { x: 4.48, y: 15.76, width: 9.4, height: 5.64, rx: 1.88 }),
    ],
  }),

  // CM-59 — 参考: icons0.dev (lucide/reply)
  new SvgIconAsset({
    id: 'comm-i4-single-reply',
    specimenCode: 'CM-59',
    nameJa: '個別メッセージ返信',
    nameEn: 'Single Message Reply',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['返信', 'リプライ', '折り返し', 'reply', 'respond'],
    description: '軽やかな左向きU字矢印で送信者への個別返信を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.52 17.64 v-1.88 a3.76 3.76 0 0 0 -3.76 -3.76 H4.48' }),
      new SvgPrimitiveNode('path', { d: 'M8.46 15.98 l-4.7 -4.7 l4.7 -4.7' }),
    ],
  }),

  // CM-60 — 参考: icons0.dev (lucide/forward)
  new SvgIconAsset({
    id: 'comm-i4-forward-msg',
    specimenCode: 'CM-60',
    nameJa: 'メッセージ転送矢印',
    nameEn: 'Forward Message Arrow',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['転送', 'フォワード', '共有', 'forward', 'transfer'],
    description: '右向きへ弧を描く矢印で別メンバーへの転送を示すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.1 15.98 l4.7 -4.7 l-4.7 -4.7' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 17.64 v-1.88 a3.76 3.76 0 0 1 3.76 -3.76 h11.28' }),
    ],
  }),

  // =========================================================================
  // SNS・コミュニティ (SN-37 〜 SN-60: 24点)
  // =========================================================================

  // SN-37 — 参考: icons0.dev (lucide/heart-off)
  new SvgIconAsset({
    id: 'social-i4-unlike-heart',
    specimenCode: 'SN-37',
    nameJa: 'いいね解除ハート',
    nameEn: 'Unlike Broken Heart',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['いいね解除', 'お気に入り削除', 'ハートオフ', 'unlike', 'heart-off'],
    description: '斜線でいいね取り消しやフォロー解除を表すアンライクSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.59 5.32 a5.17 5.17 0 0 1 1.03 0.88 a0.53 0.53 0 0 0 0.77 0 A5.16 5.16 0 0 1 21.4 9.65 c0 1.76 -0.94 3.15 -2.06 4.38' }),
      new SvgPrimitiveNode('path', { d: 'M16.66 16.67 l-3.25 3.15 a1.88 1.88 0 0 1 -2.82 0.02 L5.42 14.82 c-1.41 -1.41 -2.82 -3.01 -2.82 -5.17 a5.17 5.17 0 0 1 2.58 -4.48' }),
      new SvgPrimitiveNode('path', { d: 'M4.4 1.74 L21.4 18.74', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
    ],
  }),

  // SN-38 — 参考: icons0.dev (lucide/user-minus)
  new SvgIconAsset({
    id: 'social-i4-unfollow-user',
    specimenCode: 'SN-38',
    nameJa: 'フォロー解除ユーザー',
    nameEn: 'Unfollow User',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['フォロー解除', 'メンバー削除', '退会', 'unfollow', 'user-minus'],
    description: '人物シルエットにマイナス記号を添えたフォロー解除SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 9.18, cy: 7.3, r: 3.76 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.76 20.46 v-1.88 a3.76 3.76 0 0 0 -3.76 -3.76 H6.36 a3.76 3.76 0 0 0 -3.76 3.76 v1.88' }),
      new SvgPrimitiveNode('circle', { cx: 9.18, cy: 7.3, r: 3.76 }),
      new SvgPrimitiveNode('path', { d: 'M21.4 11.06 h-5.64' }),
    ],
  }),

  // SN-39 — 参考: icons0.dev (lucide/user-x)
  new SvgIconAsset({
    id: 'social-i4-block-user',
    specimenCode: 'SN-39',
    nameJa: 'アカウントブロック',
    nameEn: 'Block User Account',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['ブロック', 'ミュート', '制限', 'block', 'user-x'],
    description: '人物アイコンに×印を添えたアカウントブロック操作SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 9.18, cy: 7.3, r: 3.76 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.76 20.46 v-1.88 a3.76 3.76 0 0 0 -3.76 -3.76 H6.36 a3.76 3.76 0 0 0 -3.76 3.76 v1.88' }),
      new SvgPrimitiveNode('circle', { cx: 9.18, cy: 7.3, r: 3.76 }),
      new SvgPrimitiveNode('path', { d: 'M15.98 7.52 l4.7 4.7' }),
      new SvgPrimitiveNode('path', { d: 'M20.68 7.52 l-4.7 4.7' }),
    ],
  }),

  // SN-40 — 参考: icons0.dev (lucide/user-star)
  new SvgIconAsset({
    id: 'social-i4-influencer-star',
    specimenCode: 'SN-40',
    nameJa: 'インフルエンサー認証',
    nameEn: 'Star Creator Profile',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['インフルエンサー', 'クリエイター', '人気', 'creator', 'star'],
    description: '星バッジを添えた注目クリエイター・公式インフルエンサーSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 10.12, cy: 7.3, r: 3.76 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.81 12.58 a0.94 0.94 0 0 1 1.79 0.02 l0.69 1.36 a0.94 0.94 0 0 0 0.69 0.5 l1.54 0.24 a0.94 0.94 0 0 1 0.55 1.7 l-1.1 1.1 a0.94 0.94 0 0 0 -0.27 0.81 l0.24 1.52 a0.94 0.94 0 0 1 -1.45 1.07 l-1.38 -0.7 a0.94 0.94 0 0 0 -0.86 0 l-1.38 0.71 a0.94 0.94 0 0 1 -1.45 -1.07 l0.24 -1.52 a0.94 0.94 0 0 0 -0.27 -0.81 l-1.09 -1.08 a0.94 0.94 0 0 1 0.54 -1.71 l1.54 -0.24 a0.94 0.94 0 0 0 0.69 -0.5 z' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 14.82 H7.3 a3.76 3.76 0 0 0 -3.76 3.76 v1.88' }),
      new SvgPrimitiveNode('circle', { cx: 10.12, cy: 7.3, r: 3.76 }),
    ],
  }),

  // SN-41 — 参考: icons0.dev (lucide/user-cog)
  new SvgIconAsset({
    id: 'social-i4-account-settings',
    specimenCode: 'SN-41',
    nameJa: 'プロフィール詳細設定',
    nameEn: 'Account Settings',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['アカウント設定', 'プロフィール管理', '権限', 'account', 'settings'],
    description: '人物シルエットに歯車を添えたSNSアカウント管理SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 9.18, cy: 7.3, r: 3.76 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.12 14.82 H6.36 a3.76 3.76 0 0 0 -3.76 3.76 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M14.17 16.26 l0.87 -0.36' }),
      new SvgPrimitiveNode('path', { d: 'M15.04 13.74 l-0.87 -0.36' }),
      new SvgPrimitiveNode('path', { d: 'M16.56 12.21 l-0.36 -0.87' }),
      new SvgPrimitiveNode('path', { d: 'M16.56 17.42 l-0.36 0.87' }),
      new SvgPrimitiveNode('path', { d: 'M18.72 12.21 l0.36 -0.87' }),
      new SvgPrimitiveNode('path', { d: 'M19.08 18.29 l-0.36 -0.87' }),
      new SvgPrimitiveNode('path', { d: 'M20.25 13.74 l0.87 -0.36' }),
      new SvgPrimitiveNode('path', { d: 'M20.25 15.9 l0.87 0.36' }),
      new SvgPrimitiveNode('circle', { cx: 17.64, cy: 14.82, r: 2.82 }),
      new SvgPrimitiveNode('circle', { cx: 9.18, cy: 7.3, r: 3.76 }),
    ],
  }),

  // SN-42 — 参考: icons0.dev (lucide/circle-user-round)
  new SvgIconAsset({
    id: 'social-i4-avatar-circle',
    specimenCode: 'SN-42',
    nameJa: '丸型ユーザーアバター',
    nameEn: 'Round User Avatar',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['アバター', 'アイコン画像', 'プロフィール', 'avatar', 'profile'],
    description: '円形フレームに収まった定番のSNS丸型アバターアイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.57 19.57 a5.64 5.64 0 0 0 -11.14 0' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 11.06, r: 3.76 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }),
    ],
  }),

  // SN-43 — 参考: icons0.dev (lucide/meh)
  new SvgIconAsset({
    id: 'social-i4-react-neutral',
    specimenCode: 'SN-43',
    nameJa: 'フラット無表情リアクション',
    nameEn: 'Neutral Face Reaction',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['無表情', 'ふつう', 'リアクション', 'neutral', 'meh'],
    description: '水平な口元で中立的なフィードバックを表すSNSリアクションSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }),
      new SvgPrimitiveNode('path', { d: 'M8.24 14.82 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 9.18 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 9.18 h0.01' }),
    ],
  }),

  // SN-44 — 参考: icons0.dev (lucide/frown)
  new SvgIconAsset({
    id: 'social-i4-react-sad',
    specimenCode: 'SN-44',
    nameJa: 'しょんぼり残念リアクション',
    nameEn: 'Sad Frown Reaction',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['残念', '悲しい', '低評価', 'sad', 'frown'],
    description: '下がり口角で残念・改善要望を表すリアクション絵文字SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }),
      new SvgPrimitiveNode('path', { d: 'M15.76 15.76 s-1.41 -1.88 -3.76 -1.88 s-3.76 1.88 -3.76 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 9.18 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 9.18 h0.01' }),
    ],
  }),

  // SN-45 — 参考: icons0.dev (lucide/angry)
  new SvgIconAsset({
    id: 'social-i4-react-angry',
    specimenCode: 'SN-45',
    nameJa: 'お怒りプンプン反応',
    nameEn: 'Angry Face Reaction',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['怒り', 'クレーム', 'リアクション', 'angry', 'mad'],
    description: '吊り眉で強い不満や抗議リアクションを表す絵文字SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }),
      new SvgPrimitiveNode('path', { d: 'M15.76 15.76 s-1.41 -1.88 -3.76 -1.88 s-3.76 1.88 -3.76 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M7.77 8.24 L10.12 9.18' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 9.18 l2.35 -0.94' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 10.12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 10.12 h0.01' }),
    ],
  }),

  // SN-46 — 参考: icons0.dev (lucide/annoyed)
  new SvgIconAsset({
    id: 'social-i4-react-awkward',
    specimenCode: 'SN-46',
    nameJa: '苦笑い微妙リアクション',
    nameEn: 'Awkward Face Reaction',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['微妙', '苦笑い', 'うーん', 'awkward', 'annoyed'],
    description: '細目と一文字口で絶妙なツッコミ反応を表す絵文字SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }),
      new SvgPrimitiveNode('path', { d: 'M8.24 14.82 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 9.18 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 9.18 h1.88' }),
    ],
  }),

  // SN-47 — 参考: icons0.dev (lucide/bookmark-check)
  new SvgIconAsset({
    id: 'social-i4-saved-post',
    specimenCode: 'SN-47',
    nameJa: '保存済みブックマーク',
    nameEn: 'Saved Post Bookmark',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['保存済み', 'コレクション済', 'しおり', 'saved', 'bookmark'],
    description: 'チェックマーク入りの投稿保存完了ブックマークSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M16.7 3.54 a1.88 1.88 0 0 1 1.88 1.88 v14.1 a0.94 0.94 0 0 1 -1.41 0.82 l-4.24 -2.42 a1.88 1.88 0 0 0 -1.86 0 l-4.24 2.42 A0.94 0.94 0 0 1 5.42 19.52 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.7 3.54 a1.88 1.88 0 0 1 1.88 1.88 v14.1 a0.94 0.94 0 0 1 -1.41 0.82 l-4.24 -2.42 a1.88 1.88 0 0 0 -1.86 0 l-4.24 2.42 A0.94 0.94 0 0 1 5.42 19.52 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 z' }),
      new SvgPrimitiveNode('path', { d: 'M8.46 9.4 l1.88 1.88 l3.76 -3.76' }),
    ],
  }),

  // SN-48 — 参考: icons0.dev (lucide/bookmark-minus)
  new SvgIconAsset({
    id: 'social-i4-unsave-post',
    specimenCode: 'SN-48',
    nameJa: '保存解除ブックマーク',
    nameEn: 'Remove Saved Post',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['保存解除', 'しおり削除', '整理', 'unsave', 'bookmark'],
    description: 'マイナス記号入りのブックマーク解除アクションSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M16.7 3.54 a1.88 1.88 0 0 1 1.88 1.88 v14.1 a0.94 0.94 0 0 1 -1.41 0.82 l-4.24 -2.42 a1.88 1.88 0 0 0 -1.86 0 l-4.24 2.42 A0.94 0.94 0 0 1 5.42 19.52 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.82 10.12 H9.18' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 3.54 a1.88 1.88 0 0 1 1.88 1.88 v14.1 a0.94 0.94 0 0 1 -1.41 0.82 l-4.24 -2.42 a1.88 1.88 0 0 0 -1.86 0 l-4.24 2.42 A0.94 0.94 0 0 1 5.42 19.52 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 z' }),
    ],
  }),

  // SN-49 — 参考: icons0.dev (lucide/flag-triangle-right)
  new SvgIconAsset({
    id: 'social-i4-report-flag',
    specimenCode: 'SN-49',
    nameJa: '不適切投稿を通報',
    nameEn: 'Report Content Flag',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['通報', '報告', 'モデレーション', 'report', 'flag'],
    description: '三角フラッグで違反投稿の報告・モデレーションを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.36 21.4 V3.35 a0.75 0.75 0 0 1 1.1 -0.67 l10.7 5.35 a0.75 0.75 0 0 1 0 1.35 L6.36 15.29' }),
    ],
  }),

  // SN-50 — 参考: icons0.dev (lucide/unlink-2)
  new SvgIconAsset({
    id: 'social-i4-unlink-bio',
    specimenCode: 'SN-50',
    nameJa: 'SNS連携リンク解除',
    nameEn: 'Unlink Social Connection',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['連携解除', 'リンク切断', 'アンリンク', 'unlink', 'disconnect'],
    description: '分断されたリンク鎖で外部SNSアカウント連携解除を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.82 7.3 h1.88 a4.7 4.7 0 0 1 0 9.4 h-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 16.7 H7.3 A4.7 4.7 0 0 1 7.3 7.3 h1.88' }),
    ],
  }),

  // SN-51 — 参考: icons0.dev (lucide/badge-alert)
  new SvgIconAsset({
    id: 'social-i4-community-alert',
    specimenCode: 'SN-51',
    nameJa: 'コミュニティ規約警告',
    nameEn: 'Community Guideline Alert',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['規約警告', '重要お知らせ', 'バッジ', 'alert', 'guideline'],
    description: 'スカロップ紋章に感嘆符を配したコミュニティ注意喚起SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.34 8.82 a3.76 3.76 0 0 1 4.49 -4.48 a3.76 3.76 0 0 1 6.34 0 a3.76 3.76 0 0 1 4.49 4.49 a3.76 3.76 0 0 1 0 6.34 a3.76 3.76 0 0 1 -4.48 4.49 a3.76 3.76 0 0 1 -6.34 0 a3.76 3.76 0 0 1 -4.49 -4.48 a3.76 3.76 0 0 1 0 -6.35' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.34 8.82 a3.76 3.76 0 0 1 4.49 -4.48 a3.76 3.76 0 0 1 6.34 0 a3.76 3.76 0 0 1 4.49 4.49 a3.76 3.76 0 0 1 0 6.34 a3.76 3.76 0 0 1 -4.48 4.49 a3.76 3.76 0 0 1 -6.34 0 a3.76 3.76 0 0 1 -4.49 -4.48 a3.76 3.76 0 0 1 0 -6.35' }),
      new SvgPrimitiveNode('path', { d: 'M12 8.24 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12 15.76 h0.01' }),
    ],
  }),

  // SN-52 — 参考: icons0.dev (tabler/mood-wink)
  new SvgIconAsset({
    id: 'social-i4-react-wink',
    specimenCode: 'SN-52',
    nameJa: 'ウインク好意スタンプ',
    nameEn: 'Wink Emoji Reaction',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['ウインク', 'スタンプ', '好意', 'wink', 'emoji'],
    description: '片目を閉じた茶目っ気あるウインクリアクション絵文字SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 10.12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M9.65 14.82 a3.29 3.29 0 0 0 4.7 0' }),
      new SvgPrimitiveNode('path', { d: 'M8.71 8.71 L10.12 10.12 l-1.41 1.41' }),
    ],
  }),

  // SN-53 — 参考: icons0.dev (tabler/mood-heart)
  new SvgIconAsset({
    id: 'social-i4-react-love',
    specimenCode: 'SN-53',
    nameJa: 'ハート目メロメロ反応',
    nameEn: 'Heart Eyes Reaction',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['推し', '大好き', 'ハート目', 'love', 'heart-eyes'],
    description: '両目がハートになった熱狂的な推し応援リアクションSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M20.46 12 a8.46 8.46 0 1 0 -7.53 8.41' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 10.12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 10.12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M9.65 14.82 a3.38 3.38 0 0 0 2.61 0.93' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 20.93 l2.37 -2.43 a1.64 1.64 0 0 0 0 -2.27 a1.53 1.53 0 0 0 -2.21 0 l-0.16 0.16 l-0.16 -0.16 a1.53 1.53 0 0 0 -2.21 0 a1.64 1.64 0 0 0 0 2.27 z' }),
    ],
  }),

  // SN-54 — 参考: icons0.dev (tabler/mood-crazy-happy)
  new SvgIconAsset({
    id: 'social-i4-react-excited',
    specimenCode: 'SN-54',
    nameJa: 'テンション最高リアクション',
    nameEn: 'Super Happy Reaction',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['最高', '大喜び', 'ワクワク', 'excited', 'happy'],
    description: '満面の笑みでテンション最高潮のポジティブ反応を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 8.71 l2.82 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 11.53 l2.82 -2.82' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 8.71 l2.82 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 11.53 l2.82 -2.82' }),
      new SvgPrimitiveNode('path', { d: 'M9.65 14.82 a3.29 3.29 0 0 0 4.7 0' }),
    ],
  }),

  // SN-55 — 参考: icons0.dev (tabler/mood-surprised)
  new SvgIconAsset({
    id: 'social-i4-react-wow',
    specimenCode: 'SN-55',
    nameJa: 'びっくり驚きリアクション',
    nameEn: 'Surprised Wow Reaction',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['驚き', 'びっくり', 'すごい', 'wow', 'surprised'],
    description: '丸い口元で驚きのニュースへのリアクションを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 9.18 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 9.18 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 14.82 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 1 0 -3.76 0' }),
    ],
  }),

  // SN-56 — 参考: icons0.dev (tabler/mood-cry)
  new SvgIconAsset({
    id: 'social-i4-react-cry',
    specimenCode: 'SN-56',
    nameJa: '感動うるうる涙反応',
    nameEn: 'Crying Tear Reaction',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['感動', '泣ける', '涙', 'cry', 'tear'],
    description: 'ひとすじの涙で感動・共感を表すリアクション絵文字SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9.18 10.12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 10.12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M9.65 15.06 a3.29 3.29 0 0 1 4.7 0' }),
      new SvgPrimitiveNode('path', { d: 'M17.23 17.27 a1.88 1.88 0 1 0 2.72 0.03 L18.58 15.76 z' }),
      new SvgPrimitiveNode('path', { d: 'M20.33 13.43 A8.46 8.46 0 0 0 20.46 12 a8.46 8.46 0 1 0 -8.46 8.46 c0.65 0 1.28 -0.07 1.88 -0.21' }),
    ],
  }),

  // SN-57 — 参考: icons0.dev (tabler/mood-smile-beam)
  new SvgIconAsset({
    id: 'social-i4-react-beam',
    specimenCode: 'SN-57',
    nameJa: 'ほっこり笑顔リアクション',
    nameEn: 'Beaming Smile Reaction',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['笑顔', 'ほっこり', 'リアクション', 'smile', 'beam'],
    description: '目を細めて嬉しそうに微笑む温かなリアクションSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 20.46 a8.46 8.46 0 1 1 0 -16.92 a8.46 8.46 0 0 1 0 16.92' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 20.46 a8.46 8.46 0 1 1 0 -16.92 a8.46 8.46 0 0 1 0 16.92' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 10.12 c-0.47 -0.94 -2.35 -0.94 -2.82 0' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 10.12 c-0.47 -0.94 -2.35 -0.94 -2.82 0' }),
      new SvgPrimitiveNode('path', { d: 'M14.35 14.82 a3.29 3.29 0 0 1 -4.7 0' }),
    ],
  }),

  // SN-58 — 参考: icons0.dev (tabler/rosette-discount-check)
  new SvgIconAsset({
    id: 'social-i4-verified-pro',
    specimenCode: 'SN-58',
    nameJa: 'プロクリエイター紋章',
    nameEn: 'Pro Creator Rosette',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['プロ認証', '公式ロゼット', '認定', 'rosette', 'pro'],
    description: '華やかなロゼット紋章にチェックを刻んだプロ公式認証SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.42 7.49 A2.07 2.07 0 0 1 7.49 5.42 h0.94 a2.07 2.07 0 0 0 1.46 -0.6 l0.66 -0.66 a2.07 2.07 0 0 1 2.93 0 l0.66 0.66 c0.39 0.39 0.91 0.6 1.46 0.6 h0.94 a2.07 2.07 0 0 1 2.07 2.07 v0.94 c0 0.55 0.22 1.07 0.6 1.46 l0.66 0.66 a2.07 2.07 0 0 1 0 2.93 l-0.66 0.66 a2.07 2.07 0 0 0 -0.6 1.46 v0.94 a2.07 2.07 0 0 1 -2.07 2.07 h-0.94 a2.07 2.07 0 0 0 -1.46 0.6 l-0.66 0.66 a2.07 2.07 0 0 1 -2.93 0 l-0.66 -0.66 a2.07 2.07 0 0 0 -1.46 -0.6 h-0.94 a2.07 2.07 0 0 1 -2.07 -2.07 v-0.94 a2.07 2.07 0 0 0 -0.6 -1.46 l-0.66 -0.66 a2.07 2.07 0 0 1 0 -2.93 l0.66 -0.66 A2.07 2.07 0 0 0 5.42 8.43 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.42 7.49 A2.07 2.07 0 0 1 7.49 5.42 h0.94 a2.07 2.07 0 0 0 1.46 -0.6 l0.66 -0.66 a2.07 2.07 0 0 1 2.93 0 l0.66 0.66 c0.39 0.39 0.91 0.6 1.46 0.6 h0.94 a2.07 2.07 0 0 1 2.07 2.07 v0.94 c0 0.55 0.22 1.07 0.6 1.46 l0.66 0.66 a2.07 2.07 0 0 1 0 2.93 l-0.66 0.66 a2.07 2.07 0 0 0 -0.6 1.46 v0.94 a2.07 2.07 0 0 1 -2.07 2.07 h-0.94 a2.07 2.07 0 0 0 -1.46 0.6 l-0.66 0.66 a2.07 2.07 0 0 1 -2.93 0 l-0.66 -0.66 a2.07 2.07 0 0 0 -1.46 -0.6 h-0.94 a2.07 2.07 0 0 1 -2.07 -2.07 v-0.94 a2.07 2.07 0 0 0 -0.6 -1.46 l-0.66 -0.66 a2.07 2.07 0 0 1 0 -2.93 l0.66 -0.66 A2.07 2.07 0 0 0 5.42 8.43 z' }),
      new SvgPrimitiveNode('path', { d: 'M8.46 11.28 l1.88 1.88 l3.76 -3.76' }),
    ],
  }),

  // SN-59 — 参考: icons0.dev (tabler/stars)
  new SvgIconAsset({
    id: 'social-i4-viral-stars',
    specimenCode: 'SN-59',
    nameJa: 'キラキラ注目ハイライト',
    nameEn: 'Viral Highlight Stars',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['ハイライト', '注目投稿', 'キラキラ', 'stars', 'highlight'],
    description: '大小の星々がきらめく注目トピック・おすすめハイライトSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M16.73 18.63 l-2.04 1.07 a0.37 0.37 0 0 1 -0.53 -0.39 l0.39 -2.27 l-1.65 -1.6 a0.37 0.37 0 0 1 0.2 -0.63 l2.28 -0.33 l1.02 -2.06 a0.37 0.37 0 0 1 0.66 0 l1.02 2.06 l2.28 0.33 a0.37 0.37 0 0 1 0.2 0.63 l-1.65 1.6 l0.39 2.27 a0.37 0.37 0 0 1 -0.53 0.39 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.73 18.63 l-2.04 1.07 a0.37 0.37 0 0 1 -0.53 -0.39 l0.39 -2.27 l-1.65 -1.6 a0.37 0.37 0 0 1 0.2 -0.63 l2.28 -0.33 l1.02 -2.06 a0.37 0.37 0 0 1 0.66 0 l1.02 2.06 l2.28 0.33 a0.37 0.37 0 0 1 0.2 0.63 l-1.65 1.6 l0.39 2.27 a0.37 0.37 0 0 1 -0.53 0.39 z' }),
      new SvgPrimitiveNode('path', { d: 'M5.83 18.63 l-2.04 1.07 a0.37 0.37 0 0 1 -0.53 -0.39 l0.39 -2.27 l-1.65 -1.6 a0.37 0.37 0 0 1 0.2 -0.63 l2.28 -0.33 l1.02 -2.06 a0.37 0.37 0 0 1 0.66 0 l1.02 2.06 l2.28 0.33 a0.37 0.37 0 0 1 0.2 0.63 l-1.65 1.6 l0.39 2.27 a0.37 0.37 0 0 1 -0.53 0.39 z' }),
      new SvgPrimitiveNode('path', { d: 'M11.28 9.23 l-2.04 1.07 a0.37 0.37 0 0 1 -0.53 -0.39 l0.39 -2.27 l-1.65 -1.6 a0.37 0.37 0 0 1 0.2 -0.63 l2.28 -0.33 l1.02 -2.06 a0.37 0.37 0 0 1 0.66 0 l1.02 2.06 l2.28 0.33 a0.37 0.37 0 0 1 0.2 0.63 l-1.65 1.6 l0.39 2.27 a0.37 0.37 0 0 1 -0.53 0.39 z' }),
    ],
  }),

  // SN-60 — 参考: icons0.dev (tabler/balloon)
  new SvgIconAsset({
    id: 'social-i4-anniversary-balloon',
    specimenCode: 'SN-60',
    nameJa: '記念日お祝いバルーン',
    nameEn: 'Anniversary Balloon',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['記念日', '誕生日', 'バルーン', 'balloon', 'celebrate'],
    description: 'ふわりと浮かぶ風船でアカウント記念日や達成祝い彩るSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.36 8.24 a5.64 5.64 0 1 1 11.28 0 c0 4.67 -2.52 8.46 -5.64 8.46 s-5.64 -3.79 -5.64 -8.46' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.88 8.24 a1.88 1.88 0 0 0 -1.88 -1.88' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 8.24 a5.64 5.64 0 1 1 11.28 0 c0 4.67 -2.52 8.46 -5.64 8.46 s-5.64 -3.79 -5.64 -8.46' }),
      new SvgPrimitiveNode('path', { d: 'M12 16.7 v0.94 a1.88 1.88 0 0 1 -1.88 1.88 H7.3 a1.88 1.88 0 0 0 -1.88 1.88' }),
    ],
  }),

];
