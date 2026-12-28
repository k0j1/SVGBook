import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev のオープンソースアイコン群を題材に、全16カテゴリーへ振り分けて
 * 24×24 デュオトーン設計のオリジナルSVGとしてゼロから再構築したコレクション（16点）。
 */
export const ICONS0_CURATED_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // 1. UI・ナビゲーション (UI-11) — 参考: icons0.dev (tabler/filter)
  new SvgIconAsset({
    id: 'ui-filter-funnel',
    specimenCode: 'UI-11',
    nameJa: 'フィルター漏斗',
    nameEn: 'Filter Funnel',
    category: 'interface',
    styleVariant: 'duotone',
    tags: ['フィルター', '絞り込み', '漏斗', '検索', 'ソート', 'filter', 'funnel', 'sort'],
    description: '一覧データの抽出や条件絞り込み操作を示す、二段ライン付きの端正なフィルター漏斗SVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M3.6 4.8H20.4L14.2 12.6V19.6L9.8 17.6V12.6L3.6 4.8Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M3.6 4.8H20.4L14.2 12.6V19.6L9.8 17.6V12.6L3.6 4.8Z',
      }),
      new SvgPrimitiveNode('line', { x1: 7, y1: 7.5, x2: 17, y2: 7.5 }),
      new SvgPrimitiveNode('line', { x1: 9.4, y1: 10.2, x2: 14.6, y2: 10.2 }),
    ],
  }),

  // 2. デバイス・テック (TC-11) — 参考: icons0.dev (lucide/bot)
  new SvgIconAsset({
    id: 'tech-ai-robot',
    specimenCode: 'TC-11',
    nameJa: 'ロボットエージェント',
    nameEn: 'Robot Agent',
    category: 'technology',
    styleVariant: 'duotone',
    tags: ['ロボット', 'ボット', '自動化', 'エージェント', 'bot', 'robot', 'automation', 'tech'],
    description: 'アンテナと親しみやすい表情を備えた自動化ボット・エージェント用の幾何学ロボットSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'rect',
        { x: 4.4, y: 7.4, width: 15.2, height: 11.8, rx: 3.2 },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('rect', {
        x: 4.4,
        y: 7.4,
        width: 15.2,
        height: 11.8,
        rx: 3.2,
      }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 7.4, x2: 12, y2: 4.4 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 3.4, r: 1.1 }),
      new SvgPrimitiveNode('line', { x1: 2.4, y1: 12.2, x2: 4.4, y2: 12.2 }),
      new SvgPrimitiveNode('line', { x1: 19.6, y1: 12.2, x2: 21.6, y2: 12.2 }),
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 12.4, r: 1.1 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 14.8, cy: 12.4, r: 1.1 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M9.6 15.8C10.5 16.6 13.5 16.6 14.4 15.8' }),
    ],
  }),

  // 3. EC・ショッピング (EC-10) — 参考: icons0.dev (lucide/ticket)
  new SvgIconAsset({
    id: 'ec-coupon-ticket',
    specimenCode: 'EC-10',
    nameJa: 'クーポンチケット',
    nameEn: 'Coupon Ticket',
    category: 'ecommerce',
    styleVariant: 'duotone',
    tags: ['クーポン', 'チケット', '割引', '特典', '入場券', 'coupon', 'ticket', 'voucher'],
    description: '切り取りミシン目と星印エンブレムをあしらった割引クーポン・イベントチケットSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M3.2 6.8A1.8 1.8 0 0 1 5 5H19A1.8 1.8 0 0 1 20.8 6.8V9.6A2.4 2.4 0 0 0 20.8 14.4V17.2A1.8 1.8 0 0 1 19 19H5A1.8 1.8 0 0 1 3.2 17.2V14.4A2.4 2.4 0 0 0 3.2 9.6V6.8Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M3.2 6.8A1.8 1.8 0 0 1 5 5H19A1.8 1.8 0 0 1 20.8 6.8V9.6A2.4 2.4 0 0 0 20.8 14.4V17.2A1.8 1.8 0 0 1 19 19H5A1.8 1.8 0 0 1 3.2 17.2V14.4A2.4 2.4 0 0 0 3.2 9.6V6.8Z',
      }),
      new SvgPrimitiveNode('line', { x1: 9.4, y1: 6.4, x2: 9.4, y2: 8.2 }),
      new SvgPrimitiveNode('line', { x1: 9.4, y1: 11.1, x2: 9.4, y2: 12.9 }),
      new SvgPrimitiveNode('line', { x1: 9.4, y1: 15.8, x2: 9.4, y2: 17.6 }),
      new SvgPrimitiveNode('path', {
        d: 'M15 8.8L15.9 11L18.1 11.9L15.9 12.8L15 15L14.1 12.8L11.9 11.9L14.1 11Z',
      }),
    ],
  }),

  // 4. メディア・音響 (MD-11) — 参考: icons0.dev (lucide/clapperboard)
  new SvgIconAsset({
    id: 'media-clapperboard',
    specimenCode: 'MD-11',
    nameJa: 'カチンコ撮影',
    nameEn: 'Film Clapperboard',
    category: 'media',
    styleVariant: 'duotone',
    tags: ['カチンコ', '映画', '撮影', '動画制作', 'シネマ', 'clapperboard', 'film', 'cinema'],
    description: '斜め縞のクラッパーアームが開閉する映画・動画制作スタジオ向けカチンコSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'rect',
        { x: 3.4, y: 10.2, width: 17.2, height: 10.2, rx: 2 },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('rect', {
        x: 3.4,
        y: 10.2,
        width: 17.2,
        height: 10.2,
        rx: 2,
      }),
      new SvgPrimitiveNode('line', { x1: 6.8, y1: 14.2, x2: 14.2, y2: 14.2 }),
      new SvgPrimitiveNode('line', { x1: 6.8, y1: 17.2, x2: 11.8, y2: 17.2 }),
      new SvgPrimitiveNode('path', {
        d: 'M3.6 10L19.8 5.4L18.9 2.7L2.7 7.3L3.6 10ZM7.6 5.9L9.8 8.2M12.7 4.4L14.9 6.7',
      }),
    ],
  }),

  // 5. 通信・連絡 (CM-10) — 参考: icons0.dev (lucide/megaphone)
  new SvgIconAsset({
    id: 'comm-megaphone',
    specimenCode: 'CM-10',
    nameJa: 'アナウンスメガホン',
    nameEn: 'Announcement Megaphone',
    category: 'communication',
    styleVariant: 'duotone',
    tags: ['メガホン', 'お知らせ', '告知', 'キャンペーン', 'アナウンス', 'megaphone', 'announce'],
    description: '重要なお知らせやプロモーション配信を力強く伝える拡散メガホンSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M17.8 4.4L8.8 8.2H4.8A2 2 0 0 0 2.8 10.2V12.6A2 2 0 0 0 4.8 14.6H8.8L17.8 18.4V4.4Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M17.8 4.4L8.8 8.2H4.8A2 2 0 0 0 2.8 10.2V12.6A2 2 0 0 0 4.8 14.6H8.8L17.8 18.4V4.4Z',
      }),
      new SvgPrimitiveNode('line', { x1: 8.8, y1: 8.2, x2: 8.8, y2: 14.6 }),
      new SvgPrimitiveNode('path', {
        d: 'M5.8 14.6L7.2 19.4A1.3 1.3 0 0 0 9.7 18.8L8.6 14.6',
      }),
    ],
  }),

  // 6. SNS・ソーシャル (SN-13) — 参考: icons0.dev (lucide/party-popper)
  new SvgIconAsset({
    id: 'sns-party-celebrate',
    specimenCode: 'SN-13',
    nameJa: 'お祝いクラッカー',
    nameEn: 'Celebration Popper',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['お祝い', 'クラッカー', '祝福', '達成', 'リアクション', 'party', 'celebrate', 'confetti'],
    description: '達成祝福やSNSリアクション演出を華やかに彩る紙吹雪クラッカーSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M3.4 20.6L8.4 8.8L15.2 15.6L3.4 20.6Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M3.4 20.6L8.4 8.8L15.2 15.6L3.4 20.6Z',
      }),
      new SvgPrimitiveNode('line', { x1: 6.4, y1: 13.6, x2: 10.4, y2: 17.6 }),
      new SvgPrimitiveNode('path', { d: 'M11.6 7.4C12.4 5.4 14.2 4.8 15.4 3.2' }),
      new SvgPrimitiveNode('path', { d: 'M16.2 12.2C18.2 11.4 19.2 12.8 21 11.6' }),
      new SvgPrimitiveNode('path', { d: 'M16 6.4L17.4 7.8M18.4 5.4L15 8.8' }),
      new SvgPrimitiveNode('circle', { cx: 19.8, cy: 5.2, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 9, cy: 4.2, r: 0.85 }, 'solidFill'),
    ],
  }),

  // 7. セキュリティ・ファイル (SC-10) — 参考: icons0.dev (lucide/scan-face)
  new SvgIconAsset({
    id: 'sec-face-id',
    specimenCode: 'SC-10',
    nameJa: '顔認証スキャン',
    nameEn: 'Face ID Scan',
    category: 'security',
    styleVariant: 'duotone',
    tags: ['顔認証', '生体認証', 'セキュリティ', 'ログイン', 'スキャン', 'faceid', 'biometric'],
    description: '四隅の認証フレーム内で顔を照合するパスキー・生体ログイン向け顔認証SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 5.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', {
        d: 'M4 8V5.6A1.6 1.6 0 0 1 5.6 4H8M16 4H18.4A1.6 1.6 0 0 1 20 5.6V8M20 16V18.4A1.6 1.6 0 0 1 18.4 20H16M8 20H5.6A1.6 1.6 0 0 1 4 18.4V16',
      }),
      new SvgPrimitiveNode('circle', { cx: 9.6, cy: 10.6, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 14.4, cy: 10.6, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('line', { x1: 12, y1: 10.6, x2: 12, y2: 12.8 }),
      new SvgPrimitiveNode('path', { d: 'M9.4 14.8C10.4 16 13.6 16 14.6 14.8' }),
    ],
  }),

  // 8. クリエイティブ・造形 (CR-10) — 参考: icons0.dev (lucide/scissors)
  new SvgIconAsset({
    id: 'creative-scissors',
    specimenCode: 'CR-10',
    nameJa: 'トリミングはさみ',
    nameEn: 'Precision Scissors',
    category: 'creative',
    styleVariant: 'duotone',
    tags: ['はさみ', '切り取り', 'トリミング', 'カット', '編集', 'scissors', 'cut', 'trim'],
    description: '画像トリミングやテキスト切り取り操作に使える開閉式の造形はさみSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 6.4, cy: 7, r: 2.7 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', {
        d: 'M6.4 4.3A2.7 2.7 0 1 0 6.4 9.7A2.7 2.7 0 1 0 6.4 4.3ZM8.7 8.5L19.8 18.4',
      }),
      new SvgPrimitiveNode('circle', { cx: 6.4, cy: 17, r: 2.7 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', {
        d: 'M6.4 14.3A2.7 2.7 0 1 0 6.4 19.7A2.7 2.7 0 1 0 6.4 14.3ZM8.7 15.5L19.8 5.6',
      }),
      new SvgPrimitiveNode('circle', { cx: 12.1, cy: 12, r: 0.8 }, 'solidFill'),
    ],
  }),

  // 9. ビジネス・金融 (BZ-11) — 参考: icons0.dev (lucide/piggy-bank)
  new SvgIconAsset({
    id: 'biz-piggy-bank',
    specimenCode: 'BZ-11',
    nameJa: '貯蓄ピギーバンク',
    nameEn: 'Savings Piggy Bank',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['貯金', '貯蓄', '節約', '資産形成', '貯金箱', 'piggybank', 'savings', 'finance'],
    description: '資産形成や積立プランの表現に親しみやすさを添えるコイン投入口付き貯金箱SVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M18.6 11.4H20.2A1 1 0 0 1 21.2 12.4V14.2A1 1 0 0 1 20.2 15.2H18.4A5 5 0 0 1 16.6 17.4V19.6A1 1 0 0 1 15.6 20.6H14A1 1 0 0 1 13 19.6V18.4H10.4V19.6A1 1 0 0 1 9.4 20.6H7.8A1 1 0 0 1 6.8 19.6V17.2A5.6 5.6 0 0 1 4.6 12.8C4.6 9.4 7.6 7.4 11.4 7.4H13.6L15.4 5.4A1.8 1.8 0 0 1 17.8 7.2V8.8A4.6 4.6 0 0 1 18.6 11.4Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M18.6 11.4H20.2A1 1 0 0 1 21.2 12.4V14.2A1 1 0 0 1 20.2 15.2H18.4A5 5 0 0 1 16.6 17.4V19.6A1 1 0 0 1 15.6 20.6H14A1 1 0 0 1 13 19.6V18.4H10.4V19.6A1 1 0 0 1 9.4 20.6H7.8A1 1 0 0 1 6.8 19.6V17.2A5.6 5.6 0 0 1 4.6 12.8C4.6 9.4 7.6 7.4 11.4 7.4H13.6L15.4 5.4A1.8 1.8 0 0 1 17.8 7.2V8.8A4.6 4.6 0 0 1 18.6 11.4Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M4.6 12.6C3 12.4 2.4 10.8 3.6 9.8' }),
      new SvgPrimitiveNode('circle', { cx: 16.2, cy: 11.4, r: 0.8 }, 'solidFill'),
      new SvgPrimitiveNode('line', { x1: 9.8, y1: 9.8, x2: 13.2, y2: 9.8 }),
    ],
  }),

  // 10. 医療・ヘルスケア (HL-09) — 参考: icons0.dev (lucide/syringe)
  new SvgIconAsset({
    id: 'med-syringe',
    specimenCode: 'HL-09',
    nameJa: 'ワクチン注射器',
    nameEn: 'Medical Syringe',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['注射器', 'ワクチン', '予防接種', '医療', '診療', 'syringe', 'vaccine', 'clinic'],
    description: '目盛り付きのシリンダーとピストン構造を精密に描いた予防接種・医療用注射器SVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M14.2 6.4L17.6 9.8L10 17.4A1.8 1.8 0 0 1 7.4 17.4L6.6 16.6A1.8 1.8 0 0 1 6.6 14L14.2 6.4Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M14.2 6.4L17.6 9.8L10 17.4A1.8 1.8 0 0 1 7.4 17.4L6.6 16.6A1.8 1.8 0 0 1 6.6 14L14.2 6.4Z',
      }),
      new SvgPrimitiveNode('line', { x1: 11.4, y1: 9.2, x2: 12.8, y2: 10.6 }),
      new SvgPrimitiveNode('line', { x1: 9.2, y1: 11.4, x2: 10.6, y2: 12.8 }),
      new SvgPrimitiveNode('line', { x1: 6.6, y1: 17.4, x2: 3.6, y2: 20.4 }),
      new SvgPrimitiveNode('path', {
        d: 'M15.9 8.1L19.4 4.6M17.4 2.8L21.2 6.6M13.2 5.4L18.6 10.8',
      }),
    ],
  }),

  // 11. 教育・サイエンス (ED-09) — 参考: icons0.dev (lucide/telescope)
  new SvgIconAsset({
    id: 'edu-telescope',
    specimenCode: 'ED-09',
    nameJa: '天体望遠鏡',
    nameEn: 'Astronomical Telescope',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['望遠鏡', '天文学', '星空', '探究', 'サイエンス', 'telescope', 'astronomy', 'science'],
    description: '未知の星空を見上げる探究心と科学観測を象徴する三脚付き天体望遠鏡SVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M4.2 12.4L17.2 6.2L19.4 10.4L6.2 15.4L4.2 12.4Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M4.2 12.4L17.2 6.2L19.4 10.4L6.2 15.4L4.2 12.4ZM15.2 7.2L17.4 11.2M7.6 10.8L9.2 14.2',
      }),
      new SvgPrimitiveNode('circle', { cx: 11.6, cy: 13.8, r: 1.4 }),
      new SvgPrimitiveNode('line', { x1: 10.8, y1: 15, x2: 7.4, y2: 20.8 }),
      new SvgPrimitiveNode('line', { x1: 11.6, y1: 15.2, x2: 11.6, y2: 20.4 }),
      new SvgPrimitiveNode('line', { x1: 12.4, y1: 15, x2: 15.8, y2: 20.8 }),
    ],
  }),

  // 12. 自然・天気 (NT-09) — 参考: icons0.dev (lucide/flame)
  new SvgIconAsset({
    id: 'nature-campfire-flame',
    specimenCode: 'NT-09',
    nameJa: 'ゆらめく炎',
    nameEn: 'Flickering Flame',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['炎', '火', '焚き火', '熱意', 'トレンド', 'flame', 'fire', 'campfire'],
    description: '外炎と温かい内炎の二層構造で焚き火や注目トレンドを表現するゆらめく炎SVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M12.2 2.8C13.6 6.4 17.6 8.4 18.2 13.4A6.2 6.2 0 1 1 6 13.4C6.2 10.4 8 8.4 9.2 7.2C9.2 9.2 10.6 9.8 11.2 8.2C11.6 6.8 11.2 4.6 12.2 2.8Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M12.2 2.8C13.6 6.4 17.6 8.4 18.2 13.4A6.2 6.2 0 1 1 6 13.4C6.2 10.4 8 8.4 9.2 7.2C9.2 9.2 10.6 9.8 11.2 8.2C11.6 6.8 11.2 4.6 12.2 2.8Z',
      }),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M12.1 11.8C13.5 13.4 14.4 14.8 14.2 16.4A2.2 2.2 0 0 1 9.8 16.4C9.8 14.8 10.9 13.4 12.1 11.8Z',
          stroke: GLOBAL_THEME.svgMotifColors.flameOrange,
        },
        'customStroke'
      ),
    ],
  }),

  // 13. 動物・生き物 (AN-20) — 参考: icons0.dev (lucide/snail)
  new SvgIconAsset({
    id: 'creature-snail',
    specimenCode: 'AN-20',
    nameJa: 'のんびりカタツムリ',
    nameEn: 'Garden Snail',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['カタツムリ', '蝸牛', '梅雨', 'スロー', '生き物', 'snail', 'nature', 'slow'],
    description: '渦巻き殻と愛らしい二本の触角でのんびり進む姿を描いたカタツムリSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 9.6, cy: 13.2, r: 5.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', {
        d: 'M9.6 7.6A5.6 5.6 0 1 0 15.2 13.2A5.6 5.6 0 0 0 9.6 7.6ZM9.6 10.2A3 3 0 1 1 6.8 13.8A1.8 1.8 0 0 1 10 13.4',
      }),
      new SvgPrimitiveNode('path', {
        d: 'M3.8 18.8H17.4C19.6 18.8 20.6 17.2 20.4 15.2C20.2 13.4 19 12.4 17.8 13C16.8 13.5 16.2 15 15.2 16.2',
      }),
      new SvgPrimitiveNode('path', { d: 'M18.6 12.6L17.4 8.6M19.8 12.8L21.2 9.2' }),
      new SvgPrimitiveNode('circle', { cx: 17.3, cy: 8.2, r: 0.7 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 21.3, cy: 8.8, r: 0.7 }, 'solidFill'),
    ],
  }),

  // 14. 生活・フード (LF-09) — 参考: icons0.dev (lucide/alarm-clock)
  new SvgIconAsset({
    id: 'life-alarm-clock',
    specimenCode: 'LF-09',
    nameJa: '目覚まし時計',
    nameEn: 'Alarm Clock',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['目覚まし', '時計', 'アラーム', 'リマインダー', '朝', 'alarm', 'clock', 'timer'],
    description: 'ツインベルと脚を備えたクラシックな目覚まし時計・リマインダー通知SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 13.2, r: 6.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 13.2, r: 6.8 }),
      new SvgPrimitiveNode('path', { d: 'M4.4 7.4A3.2 3.2 0 0 1 8.8 4.4' }),
      new SvgPrimitiveNode('path', { d: 'M19.6 7.4A3.2 3.2 0 0 0 15.2 4.4' }),
      new SvgPrimitiveNode('path', { d: 'M7.2 18.6L5.4 20.6M16.8 18.6L18.6 20.6' }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 13.2, x2: 12, y2: 9.6 }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 13.2, x2: 14.8, y2: 14.8 }),
    ],
  }),

  // 15. 交通・マップ (MB-09) — 参考: icons0.dev (lucide/anchor)
  new SvgIconAsset({
    id: 'mob-harbor-anchor',
    specimenCode: 'MB-09',
    nameJa: '港のいかり',
    nameEn: 'Harbor Anchor',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['いかり', 'アンカー', '港', '航海', 'リンク', 'anchor', 'harbor', 'marine'],
    description: '港湾・フェリー航路案内やページ内アンカーリンクの象徴となる海洋いかりSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 5.2, r: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 5.2, r: 2.2 }),
      new SvgPrimitiveNode('path', { d: 'M12 7.4V20.2M8.4 10.2H15.6' }),
      new SvgPrimitiveNode('path', { d: 'M5.2 13.8A6.8 6.8 0 0 0 18.8 13.8' }),
      new SvgPrimitiveNode('path', { d: 'M3.8 15L5.2 13.4L6.8 14.8' }),
      new SvgPrimitiveNode('path', { d: 'M17.2 14.8L18.8 13.4L20.2 15' }),
    ],
  }),

  // 16. ゲーム・エンタメ (GM-43) — 参考: icons0.dev (lucide/swords)
  new SvgIconAsset({
    id: 'game-crossed-swords',
    specimenCode: 'GM-43',
    nameJa: '交差する双剣',
    nameEn: 'Crossed Dual Swords',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['双剣', '決闘', 'バトル', '対戦', 'PvP', 'swords', 'duel', 'battle', 'versus'],
    description: 'PvP対戦やボスバトル開始を熱く演出するX字交差のデュアルソードSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M4.2 4.2L7.4 4.8L15.8 13.2L13.2 15.8L4.8 7.4Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M4.2 4.2L7.4 4.8L15.8 13.2L13.2 15.8L4.8 7.4ZM12.2 16.8L16.8 12.2M15.2 15.2L18.8 18.8M17.8 19.8L19.8 17.8',
      }),
      new SvgPrimitiveNode(
        'path',
        { d: 'M19.8 4.2L16.6 4.8L8.2 13.2L10.8 15.8L19.2 7.4Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M19.8 4.2L16.6 4.8L8.2 13.2L10.8 15.8L19.2 7.4ZM11.8 16.8L7.2 12.2M8.8 15.2L5.2 18.8M6.2 19.8L4.2 17.8',
      }),
    ],
  }),
];
