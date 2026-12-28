import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第2弾キュレーション（自然・天気 / 動物・生き物 / 交通・マップ / ゲーム：計35点）。
 * すべて24×24デュオトーン設計のオリジナルSVGとしてゼロから再構築。
 */
export const ICONS0_PACK2_WORLD_GAME_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // 自然・天気 (NT-20 〜 NT-28: 9点)
  // =========================================================================

  // NT-20 — 参考: icons0.dev (lucide/cloud-snow)
  new SvgIconAsset({
    id: 'nature-i2-snow-cloud',
    specimenCode: 'NT-20',
    nameJa: '降雪スノー雲',
    nameEn: 'Snowfall Cloud',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['雪', '降雪', '冬', '天気', 'スノー', 'snow', 'cloud', 'winter'],
    description: 'ふっくらとした雪雲の下に雪粒が舞い降りる冬空の降雪天気SVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M5.2 14.8A5.8 5.8 0 0 1 15.8 8.4H17.4A4.2 4.2 0 0 1 19.6 16.2H6.4Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', { d: 'M4.4 14.6A6.4 6.4 0 1 1 15.8 8.4H17.4A4.2 4.2 0 0 1 19.6 16' }),
      new SvgPrimitiveNode('circle', { cx: 8.2, cy: 16.4, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 19.6, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.8, cy: 16.4, r: 0.9 }, 'solidFill'),
    ],
  }),

  // NT-21 — 参考: icons0.dev (lucide/cloud-sun)
  new SvgIconAsset({
    id: 'nature-i2-sunny-cloud',
    specimenCode: 'NT-21',
    nameJa: '晴れ間サン雲',
    nameEn: 'Partly Sunny Cloud',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['晴れ時々曇り', '太陽', '雲', '天気予報', '晴れ間', 'sun', 'cloud', 'weather'],
    description: 'やわらかな雲の奥から明るい太陽が顔を覗かせる晴れ間天気SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M13.2 21.2H7.4A4.6 4.6 0 1 1 12 15.4H13.2A2.9 2.9 0 0 1 13.2 21.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12.2 3V4.8M18.6 5.4L17.4 6.6M20.4 11.8H22M6.2 5.4L7.4 6.6' }),
      new SvgPrimitiveNode('path', { d: 'M15.8 11.8A3.8 3.8 0 0 0 10.2 8.2' }),
      new SvgPrimitiveNode('path', { d: 'M13.2 21.2H7.4A4.6 4.6 0 1 1 12 15.4H13.2A2.9 2.9 0 0 1 13.2 21.2Z' }),
    ],
  }),

  // NT-22 — 参考: icons0.dev (lucide/cloud-lightning)
  new SvgIconAsset({
    id: 'nature-i2-thunder-cloud',
    specimenCode: 'NT-22',
    nameJa: '雷雲サンダー',
    nameEn: 'Thunderstorm Cloud',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['雷', '雷雲', '稲妻', '荒天', '嵐', 'thunder', 'lightning', 'storm'],
    description: '厚い雨雲から鋭い稲妻ボルトが閃く雷雨・サンダー天気SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6 15.8A6.4 6.4 0 1 1 15.8 8.4H17.4A4.2 4.2 0 0 1 18 16.6' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6 15.8A6.4 6.4 0 1 1 15.8 8.4H17.4A4.2 4.2 0 0 1 18 16.6' }),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M13 12L10.2 16.6H13.8L11 21.4',
          stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke,
        },
        'customStroke',
      ),
    ],
  }),

  // NT-23 — 参考: icons0.dev (lucide/sunset)
  new SvgIconAsset({
    id: 'nature-i2-golden-sunset',
    specimenCode: 'NT-23',
    nameJa: '水平線の夕焼け',
    nameEn: 'Golden Sunset',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['夕焼け', '日没', 'サンセット', '夕方', '水平線', 'sunset', 'dusk', 'horizon'],
    description: '水平線の彼方へ静かに沈みゆく夕陽と下向き矢印を組み合わせた日没SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8 18A4 4 0 0 1 16 18Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 21.2H21.4M8 18A4 4 0 0 1 16 18' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 18H4.6M19.4 18H21.4M5.4 11.4L6.8 12.8M18.6 11.4L17.2 12.8' }),
      new SvgPrimitiveNode('path', { d: 'M12 2.8V10.4M8.8 7.2L12 10.4L15.2 7.2' }),
    ],
  }),

  // NT-24 — 参考: icons0.dev (lucide/mountain-snow)
  new SvgIconAsset({
    id: 'nature-i2-snowy-peak',
    specimenCode: 'NT-24',
    nameJa: '雪化粧の連峰',
    nameEn: 'Snowy Mountain Peak',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['山', '雪山', '登山', 'アルプス', '絶景', 'mountain', 'snow', 'peak'],
    description: '険しい稜線の山頂部に波打つ雪化粧を戴く高山アルプスSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8.4 3.4L12.4 11.2L16.8 6.4L21.4 20.6H2.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.4 3.4L12.4 11.2L16.8 6.4L21.4 20.6H2.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M4.8 14.6Q8.6 12.2 12.4 15.2C15 17 17.6 17 19.8 15.4' }),
    ],
  }),

  // NT-25 — 参考: icons0.dev (lucide/tree-palm)
  new SvgIconAsset({
    id: 'nature-i2-tropical-palm',
    specimenCode: 'NT-25',
    nameJa: '南国ヤシの木',
    nameEn: 'Tropical Palm Tree',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['ヤシの木', '南国', 'リゾート', 'ビーチ', '夏', 'palm', 'tropical', 'beach'],
    description: '海風になびく大きな葉冠としなやかな幹を描いた南国ヤシの木SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M13 8.2C13 5.4 10.6 3.2 7.6 3.2S2.4 5.4 2.4 8.2H13Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13 8.2C13 5.4 10.6 3.2 7.6 3.2S2.4 5.4 2.4 8.2H10.6' }),
      new SvgPrimitiveNode('path', { d: 'M13 7.4A5.4 5.4 0 0 1 16.4 6.2C19.4 6.2 21.6 8.4 21.6 11H13.8' }),
      new SvgPrimitiveNode('path', { d: 'M6 10C4 12 4 15 5.8 16.8L12.6 10C10.8 8.2 7.8 8.2 6 10Z' }),
      new SvgPrimitiveNode('path', { d: 'M11.2 15.2C11.6 17.6 11 19.6 10.2 21.4H14.2C16 16.2 13.6 10 13 8.2' }),
    ],
  }),

  // NT-26 — 参考: icons0.dev (tabler/volcano)
  new SvgIconAsset({
    id: 'nature-i2-active-volcano',
    specimenCode: 'NT-26',
    nameJa: '噴煙の活火山',
    nameEn: 'Active Volcano',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['火山', '噴火', 'マグマ', '自然現象', '地質', 'volcano', 'eruption', 'lava'],
    description: '火口から立ち上る噴煙と山肌を流れ落ちる溶岩ラインを描く活火山SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4 20.4L7.4 12.6A2 2 0 0 1 9.2 11.4H14.8A2 2 0 0 1 16.6 12.6L20 20.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4 20.4L7.4 12.6A2 2 0 0 1 9.2 11.4H14.8A2 2 0 0 1 16.6 12.6L20 20.4' }),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M6.4 15.4Q7.8 14.6 9.2 15.8T12 15.8T14.8 15.8T17.6 15.4',
          stroke: GLOBAL_THEME.svgMotifColors.flameOrange,
        },
        'customStroke',
      ),
      new SvgPrimitiveNode('path', { d: 'M12 8.4V4.2M9.2 8.4V7.2A1.8 1.8 0 1 0 5.6 7.2M14.8 8.4V7.2A1.8 1.8 0 1 1 18.4 7.2' }),
    ],
  }),

  // NT-27 — 参考: icons0.dev (lucide/tree-deciduous)
  new SvgIconAsset({
    id: 'nature-i2-deciduous-tree',
    specimenCode: 'NT-27',
    nameJa: '広葉樹の大木',
    nameEn: 'Deciduous Tree',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['木', '森林', '広葉樹', 'エコ', '公園', 'tree', 'forest', 'nature'],
    description: 'こんもり豊かな葉のシルエットを1本の幹が支える広葉樹の大木SVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M8.2 18.6A3.8 3.8 0 0 1 6 11.6A3.4 3.4 0 0 1 9.2 6.2A2.9 2.9 0 1 1 14.8 6.2A3.4 3.4 0 0 1 18 11.6A3.8 3.8 0 0 1 15.8 18.6Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M8.2 18.6A3.8 3.8 0 0 1 6 11.6A3.4 3.4 0 0 1 9.2 6.2A2.9 2.9 0 1 1 14.8 6.2A3.4 3.4 0 0 1 18 11.6A3.8 3.8 0 0 1 15.8 18.6Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M12 18.6V21.6M9.6 21.6H14.4' }),
    ],
  }),

  // NT-28 — 参考: icons0.dev (tabler/cactus)
  new SvgIconAsset({
    id: 'nature-i2-desert-cactus',
    specimenCode: 'NT-28',
    nameJa: '砂漠サボテン',
    nameEn: 'Desert Cactus',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['サボテン', '観葉植物', '多肉植物', '砂漠', 'ボタニカル', 'cactus', 'desert', 'plant'],
    description: '左右に愛らしく腕を広げた柱状の砂漠サボテンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 10, y: 3.4, width: 4, height: 17.6, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10 21V5.4A2 2 0 1 1 14 5.4V21' }),
      new SvgPrimitiveNode('path', { d: 'M6 9.4V10.4A2.8 2.8 0 0 0 8.8 13.2H10' }),
      new SvgPrimitiveNode('path', { d: 'M18 8.2V12.8A2.8 2.8 0 0 1 15.2 15.6H14' }),
      new SvgPrimitiveNode('line', { x1: 7, y1: 21, x2: 17, y2: 21 }),
    ],
  }),

  // =========================================================================
  // 動物・生き物 (AN-31 〜 AN-39: 9点)
  // =========================================================================

  // AN-31 — 参考: icons0.dev (lucide/panda)
  new SvgIconAsset({
    id: 'creature-i2-giant-panda',
    specimenCode: 'AN-31',
    nameJa: 'ジャイアントパンダ',
    nameEn: 'Giant Panda',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['パンダ', '動物', '動物園', 'かわいい', 'クマ', 'panda', 'animal', 'cute'],
    description: '丸い黒耳とたれ目模様のチャーミングなジャイアントパンダSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M20.2 9.8A4.2 4.2 0 1 0 13.6 4.6A8 8 0 0 0 10.4 4.6A4.2 4.2 0 1 0 3.8 9.8C2.8 11.2 2.4 12.8 2.4 14.4C2.4 19 6.6 21.4 12 21.4S21.6 19 21.6 14.4C21.6 12.8 21.2 11.2 20.2 9.8Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M20.2 9.8A4.2 4.2 0 1 0 13.6 4.6A8 8 0 0 0 10.4 4.6A4.2 4.2 0 1 0 3.8 9.8C2.8 11.2 2.4 12.8 2.4 14.4C2.4 19 6.6 21.4 12 21.4S21.6 19 21.6 14.4C21.6 12.8 21.2 11.2 20.2 9.8Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M8.8 12.2L7 14M15.2 12.2L17 14' }),
      new SvgPrimitiveNode('path', { d: 'M11.2 16.8H12.8L12 17.8Z' }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M6.4 6.6H6.45M17.6 6.6H17.65' }),
    ],
  }),

  // AN-32 — 参考: icons0.dev (lucide/shrimp)
  new SvgIconAsset({
    id: 'creature-i2-ocean-shrimp',
    specimenCode: 'AN-32',
    nameJa: '海老シュリンプ',
    nameEn: 'Ocean Shrimp',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['えび', 'エビ', '海老', 'シーフード', '海の生き物', 'shrimp', 'prawn', 'seafood'],
    description: '丸く反った節殻と長い触角を備えたシーフード・海老シュリンプSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.2 8.2H15.4A5.4 5.4 0 0 1 15.4 19H12A6.8 6.8 0 0 1 5.2 12.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', {
        d: 'M13.8 2.6A3.2 3.2 0 0 1 10.8 4.4L5 3.8A2.3 2.3 0 1 0 4.8 8.2H15.4A5.4 5.4 0 0 1 15.4 19A1 1 0 0 0 15.4 15.2H12A6.6 6.6 0 0 1 5.4 8.6V8.2',
      }),
      new SvgPrimitiveNode('path', { d: 'M14 8.2A8 8 0 0 1 14 15.6M15.8 15.6C17.8 15.6 20 12 19.6 10' }),
      new SvgPrimitiveNode('path', { d: 'M13 21.4C13.6 20.8 14.2 20.4 15.4 20.4C14.2 20.4 13.6 19.8 13 19.2' }),
      new SvgPrimitiveNode('circle', { cx: 10.8, cy: 11.8, r: 0.7 }, 'solidFill'),
    ],
  }),

  // AN-33 — 参考: icons0.dev (tabler/spider)
  new SvgIconAsset({
    id: 'creature-i2-garden-spider',
    specimenCode: 'AN-33',
    nameJa: '糸張りクモ',
    nameEn: 'Garden Spider',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['クモ', '蜘蛛', '昆虫', 'バグ', 'クローラー', 'spider', 'web', 'arachnid'],
    description: '丸い腹部と左右に広がる6本の脚を備えたクモ・ウェブクローラーSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 15, r: 3.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 9.2, r: 2 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 15, r: 3.8 }),
      new SvgPrimitiveNode('path', { d: 'M5.2 4.4V6.4L10 11M2.8 9.6L4.4 11.2H10M4.4 19V17L10 11.6' }),
      new SvgPrimitiveNode('path', { d: 'M18.8 4.4V6.4L14 11M21.2 9.6L19.6 11.2H14M19.6 19V17L14 11.6' }),
    ],
  }),

  // AN-34 — 参考: icons0.dev (tabler/pig)
  new SvgIconAsset({
    id: 'creature-i2-pink-piggy',
    specimenCode: 'AN-34',
    nameJa: 'こぶたピッグ',
    nameEn: 'Little Piggy',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['豚', 'こぶた', '動物', '貯金箱', '牧場', 'pig', 'piggy', 'farm'],
    description: 'ちょこんとした鼻先と丸い体型の愛嬌たっぷりなこぶたSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M15.8 3.6V7A5.8 5.8 0 0 1 18.4 10.2H19.8A1 1 0 0 1 20.8 11.2V13.2A1 1 0 0 1 19.8 14.2H18.4A5.8 5.8 0 0 1 16.8 16.6V18.6A1.4 1.4 0 0 1 14 18.6V18H9.8V18.6A1.4 1.4 0 0 1 7 18.6V16.6A5.8 5.8 0 0 1 9 6.4H11.4Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M15.8 3.6V7A5.8 5.8 0 0 1 18.4 10.2H19.8A1 1 0 0 1 20.8 11.2V13.2A1 1 0 0 1 19.8 14.2H18.4A5.8 5.8 0 0 1 16.8 16.6V18.6A1.4 1.4 0 0 1 14 18.6V18H9.8V18.6A1.4 1.4 0 0 1 7 18.6V16.6A5.8 5.8 0 0 1 9 6.4H11.4Z',
      }),
      new SvgPrimitiveNode('circle', { cx: 15, cy: 11, r: 0.7 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M3.2 11.6A1.6 1.6 0 1 1 4.8 13.2' }),
    ],
  }),

  // AN-35 — 参考: icons0.dev (lucide/birdhouse)
  new SvgIconAsset({
    id: 'creature-i2-bird-house',
    specimenCode: 'AN-35',
    nameJa: '小鳥の巣箱',
    nameEn: 'Garden Birdhouse',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['巣箱', '小鳥', '野鳥', '庭', 'バードウォッチング', 'birdhouse', 'bird', 'nest'],
    description: '三角屋根と丸い出入り口を備えた木製の小鳥の巣箱SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.2 6.8L12 2.4L18.8 6.8L16.8 17.8H7.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.2 8.2L10.8 2.8A2 2 0 0 1 13.2 2.8L20.8 8.2' }),
      new SvgPrimitiveNode('path', { d: 'M7.2 17.8L5.2 6.8M16.8 17.8L18.8 6.8M4.4 17.8H19.6M12 17.8V21.6' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 10.4, r: 2 }),
    ],
  }),

  // AN-36 — 参考: icons0.dev (tabler/fish-bone)
  new SvgIconAsset({
    id: 'creature-i2-fish-bone',
    specimenCode: 'AN-36',
    nameJa: '魚のほね標本',
    nameEn: 'Fish Skeleton',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['魚', '骨', '標本', '猫のおやつ', '化石', 'fishbone', 'skeleton', 'marine'],
    description: '頭と尾びれを背骨と肋骨で繋いだユーモラスな魚の骨標本SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M16.4 7.6A6.8 6.8 0 0 0 14.8 12A6.8 6.8 0 0 0 16.4 16.4C18.4 15.8 20.2 14.2 21.6 12C20.2 9.8 18.4 8.2 16.4 7.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.4 7.6A6.8 6.8 0 0 0 14.8 12A6.8 6.8 0 0 0 16.4 16.4C18.4 15.8 20.2 14.2 21.6 12C20.2 9.8 18.4 8.2 16.4 7.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M4.8 12H14.8M7.4 10V14M11 8.4V15.6' }),
      new SvgPrimitiveNode('path', { d: 'M2.4 9.6L4.8 12L2.4 14.4' }),
      new SvgPrimitiveNode('circle', { cx: 18, cy: 11, r: 0.65 }, 'solidFill'),
    ],
  }),

  // AN-37 — 参考: icons0.dev (tabler/egg-cracked)
  new SvgIconAsset({
    id: 'creature-i2-hatching-egg',
    specimenCode: 'AN-37',
    nameJa: '孵化かけタマゴ',
    nameEn: 'Hatching Cracked Egg',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['卵', '孵化', 'ひよこ', '誕生', 'スタート', 'egg', 'hatch', 'cracked'],
    description: '殻の上部にジグザグのヒビが入った今にも生まれそうな孵化タマゴSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M18.8 14C18.8 18 16 20.8 12 20.8C8 20.8 5.2 18 5.2 14C5.2 8.6 8.6 3.2 12 3.2C15.4 3.2 18.8 8.6 18.8 14Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M18.8 14C18.8 18 16 20.8 12 20.8C8 20.8 5.2 18 5.2 14C5.2 8.6 8.6 3.2 12 3.2C15.4 3.2 18.8 8.6 18.8 14Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 3.4L10.6 8L13.8 10.4L11.6 13.8' }),
    ],
  }),

  // AN-38 — 参考: icons0.dev (lucide/egg)
  new SvgIconAsset({
    id: 'creature-i2-nest-egg',
    specimenCode: 'AN-38',
    nameJa: 'ころんと卵',
    nameEn: 'Smooth Nest Egg',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['卵', 'たまご', '生命', 'イースター', '素材', 'egg', 'life', 'oval'],
    description: '黄金比のなめらかなオーバル曲線と光沢ハイライトを持つ卵SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 2.8C8.2 2.8 4.6 8.4 4.6 14A7.4 7.4 0 0 0 19.4 14C19.4 8.4 15.8 2.8 12 2.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 2.8C8.2 2.8 4.6 8.4 4.6 14A7.4 7.4 0 0 0 19.4 14C19.4 8.4 15.8 2.8 12 2.8Z' }),
      new SvgPrimitiveNode('path', { d: 'M8.6 10.4A3.8 5.6 0 0 1 10.6 6.8' }),
    ],
  }),

  // AN-39 — 参考: icons0.dev (tabler/fish-hook)
  new SvgIconAsset({
    id: 'creature-i2-angler-hook',
    specimenCode: 'AN-39',
    nameJa: '釣り針フック',
    nameEn: 'Angler Fish Hook',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['釣り', 'フィッシング', '釣り針', '海釣り', 'アウトドア', 'fishing', 'hook', 'angler'],
    description: '環付きアイとかえしを備えた繊細な曲線美のフィッシング釣り針SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 15.8, cy: 7, r: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 15.8, cy: 7, r: 2 }),
      new SvgPrimitiveNode('line', { x1: 15.8, y1: 2.8, x2: 15.8, y2: 5 }),
      new SvgPrimitiveNode('path', { d: 'M15.8 9V15A4.8 4.8 0 0 1 6.2 15V11L9.2 14' }),
    ],
  }),

  // =========================================================================
  // 交通・マップ (MB-20 〜 MB-28: 9点)
  // =========================================================================

  // MB-20 — 参考: icons0.dev (lucide/tractor)
  new SvgIconAsset({
    id: 'mob-i2-farm-tractor',
    specimenCode: 'MB-20',
    nameJa: '農場トラクター',
    nameEn: 'Farm Tractor',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['トラクター', '農業', '農場', '作業車', '働く車', 'tractor', 'farm', 'vehicle'],
    description: '巨大な後輪タイヤと垂直排気マフラーを備えた力強い農場トラクターSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M10.4 11.2L20.4 12A1 1 0 0 1 21.2 13L20.6 16.8A1 1 0 0 1 19.6 17.6H11.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.4 4.4H11A1 1 0 0 1 12 5.2L12.8 11.2M4.4 11V4.4M8.2 10.2V4.4M17.8 5.4A1 1 0 0 0 16.8 6.4V11.6' }),
      new SvgPrimitiveNode('path', { d: 'M10.4 11.2L20.4 12A1 1 0 0 1 21.2 13L20.6 16.8A1 1 0 0 1 19.6 17.6H11.6' }),
      new SvgPrimitiveNode('circle', { cx: 7.4, cy: 15.2, r: 4.6 }),
      new SvgPrimitiveNode('circle', { cx: 18, cy: 18, r: 2 }),
    ],
  }),

  // MB-21 — 参考: icons0.dev (lucide/caravan)
  new SvgIconAsset({
    id: 'mob-i2-camp-caravan',
    specimenCode: 'MB-21',
    nameJa: 'キャンピングトレーラー',
    nameEn: 'Camping Caravan',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['キャンピングカー', 'トレーラー', '車中泊', '旅', 'キャンプ', 'caravan', 'camper', 'roadtrip'],
    description: '丸屋根キャビンと小窓・ドアを備えた自由旅キャンピングトレーラーSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M17.8 18.8V9.2A3.8 3.8 0 0 0 14 5.4H6.2A3.8 3.8 0 0 0 2.4 9.2V16.8A2 2 0 0 0 4.4 18.8H17.8Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', { d: 'M17.8 18.8V9.2A3.8 3.8 0 0 0 14 5.4H6.2A3.8 3.8 0 0 0 2.4 9.2V16.8A2 2 0 0 0 4.4 18.8H6' }),
      new SvgPrimitiveNode('path', { d: 'M2.4 9.2H5.4A1 1 0 0 1 6.4 10.2V12.2A1 1 0 0 1 5.4 13.2H2.4M21.4 17V17.8A1 1 0 0 1 20.4 18.8H10.2V10.4A1 1 0 0 1 11.2 9.4H13A1 1 0 0 1 14 10.4V18.8' }),
      new SvgPrimitiveNode('circle', { cx: 8.2, cy: 18.8, r: 2 }),
    ],
  }),

  // MB-22 — 参考: icons0.dev (lucide/train-front)
  new SvgIconAsset({
    id: 'mob-i2-express-train',
    specimenCode: 'MB-22',
    nameJa: '特急エクスプレス正面',
    nameEn: 'Express Train Front',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['電車', '特急', '新幹線', '鉄道', '通勤', 'train', 'express', 'rail'],
    description: '流線型ノーズと左右ヘッドライト・線路レールを備えた特急電車正面SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M9 18.6C6.4 18.6 4.4 16.6 4.4 14V10A7.6 7.6 0 0 1 19.6 10V14C19.6 16.6 17.6 18.6 15 18.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9 18.6C6.4 18.6 4.4 16.6 4.4 14V10A7.6 7.6 0 0 1 19.6 10V14C19.6 16.6 17.6 18.6 15 18.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 3.4V7A3.6 3.6 0 0 0 15.6 7V3.4' }),
      new SvgPrimitiveNode('path', { d: 'M8.8 14.6L7.8 13.6M15.2 14.6L16.2 13.6' }),
      new SvgPrimitiveNode('path', { d: 'M8 18.6L6.2 21.6M16 18.6L17.8 21.6' }),
    ],
  }),

  // MB-23 — 参考: icons0.dev (lucide/luggage)
  new SvgIconAsset({
    id: 'mob-i2-travel-luggage',
    specimenCode: 'MB-23',
    nameJa: 'キャリースーツケース',
    nameEn: 'Rolling Travel Luggage',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['スーツケース', '旅行', 'キャリーケース', '観光', '出張', 'luggage', 'suitcase', 'travel'],
    description: '伸縮ハンドルとキャスター2輪で軽快に転がる旅行用スーツケースSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.4, y: 6.4, width: 15.2, height: 12.6, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.4 19A2 2 0 0 1 4.4 17V8.4A2 2 0 0 1 6.4 6.4H17.6A2 2 0 0 1 19.6 8.4V17A2 2 0 0 1 17.6 19' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 17.4V4.4A1.8 1.8 0 0 1 10.2 2.6H13.8A1.8 1.8 0 0 1 15.6 4.4V17.4M10 19H14' }),
      new SvgPrimitiveNode('circle', { cx: 8.4, cy: 19.8, r: 1.8 }),
      new SvgPrimitiveNode('circle', { cx: 15.6, cy: 19.8, r: 1.8 }),
    ],
  }),

  // MB-24 — 参考: icons0.dev (lucide/tickets-plane)
  new SvgIconAsset({
    id: 'mob-i2-boarding-pass',
    specimenCode: 'MB-24',
    nameJa: '航空搭乗チケット',
    nameEn: 'Flight Boarding Pass',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['航空券', '搭乗券', 'フライト', '旅行', '空港', 'boarding', 'ticket', 'flight'],
    description: 'ミシン目付きボーディングパスに上昇機影を印字した航空搭乗券SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.6, y: 8.4, width: 18.8, height: 12.2, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 8.4, width: 18.8, height: 12.2, rx: 2 }),
      new SvgPrimitiveNode('path', { d: 'M3.8 8.4L14.2 3.6A2 2 0 0 1 16.8 4.6L18.2 8.4' }),
      new SvgPrimitiveNode('path', { d: 'M6.6 10.4V8.4M6.6 14.2V15.4M6.6 18.6V20.6' }),
      new SvgPrimitiveNode('path', { d: 'M10.4 16.8H11.6A2 2 0 0 0 13 16.2L17.4 12.2M12 13.6L15.6 14.2' }),
    ],
  }),

  // MB-25 — 参考: icons0.dev (lucide/tent-tree)
  new SvgIconAsset({
    id: 'mob-i2-forest-camp',
    specimenCode: 'MB-25',
    nameJa: '森林キャンプサイト',
    nameEn: 'Forest Campsite',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['キャンプ', 'テント', 'アウトドア', '森', 'グランピング', 'camp', 'tent', 'outdoor'],
    description: '三角テントと針葉樹・朝日を1枚に収めた森林キャンプサイトSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12.6 13.8H7.2L2.6 21.2H21.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 4.6, cy: 4.6, r: 1.8 }),
      new SvgPrimitiveNode('path', { d: 'M14 5.4L16.8 2.6L19.6 5.4M14 10L16.8 7.2L19.6 10M16.8 13.8V2.6' }),
      new SvgPrimitiveNode('path', { d: 'M12.6 13.8H7.2L2.6 21.2H21.2ZM8.4 13.8V21.2M9.2 13.8L13.8 21.2' }),
    ],
  }),

  // MB-26 — 参考: icons0.dev (lucide/motorbike)
  new SvgIconAsset({
    id: 'mob-i2-street-moto',
    specimenCode: 'MB-26',
    nameJa: 'ロードバイク二輪',
    nameEn: 'Street Motorbike',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['バイク', 'オートバイ', 'ツーリング', '二輪', 'デリバリー', 'motorbike', 'motorcycle', 'ride'],
    description: '前傾フレームと前後2輪が疾走感を生むロードバイク・オートバイSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 5.4, cy: 17, r: 3 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 18.6, cy: 17, r: 3 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.8 14L16.8 11.2M3.4 9.2L9.2 11.2A2 2 0 0 1 11.2 9.2H13A2 2 0 0 1 15 11' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 17H11.2A1 1 0 0 0 12.2 16A5.6 5.6 0 0 1 17.8 10.4A1 1 0 0 0 18.8 9.4V8.8A4.6 4.6 0 0 0 16.8 5.2' }),
      new SvgPrimitiveNode('circle', { cx: 5.4, cy: 17, r: 3 }),
      new SvgPrimitiveNode('circle', { cx: 18.6, cy: 17, r: 3 }),
    ],
  }),

  // MB-27 — 参考: icons0.dev (lucide/ship-wheel)
  new SvgIconAsset({
    id: 'mob-i2-ship-helm',
    specimenCode: 'MB-27',
    nameJa: '帆船の舵輪ヘルム',
    nameEn: 'Ship Steering Wheel',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['舵輪', '船', '航海', 'クルーズ', '操舵', 'helm', 'ship', 'navigation'],
    description: '8本スポークが放射状に広がる大航海時代の帆船舵輪ヘルムSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 7.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 7.4 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 2.3 }),
      new SvgPrimitiveNode('path', { d: 'M12 2.4V9.6M12 14.4V21.6M2.4 12H9.6M14.4 12H21.6' }),
      new SvgPrimitiveNode('path', { d: 'M5.2 5.2L10.3 10.3M13.7 13.7L18.8 18.8M18.8 5.2L13.7 10.3M10.3 13.7L5.2 18.8' }),
    ],
  }),

  // MB-28 — 参考: icons0.dev (lucide/milestone)
  new SvgIconAsset({
    id: 'mob-i2-road-milestone',
    specimenCode: 'MB-28',
    nameJa: '街道道標マイルストーン',
    nameEn: 'Road Milestone Sign',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['道標', 'マイルストーン', '標識', '案内', 'ロードマップ', 'milestone', 'signpost', 'direction'],
    description: '進行方向を矢印型プレートで指し示す街道の道標・マイルストーンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.4 7A1 1 0 0 1 4.4 6H17.6A2 2 0 0 1 19 6.6L21 8.6A1.2 1.2 0 0 1 21 10.4L19 12.4A2 2 0 0 1 17.6 13H4.4A1 1 0 0 1 3.4 12Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.2V6M12 13V21' }),
      new SvgPrimitiveNode('path', { d: 'M3.4 7A1 1 0 0 1 4.4 6H17.6A2 2 0 0 1 19 6.6L21 8.6A1.2 1.2 0 0 1 21 10.4L19 12.4A2 2 0 0 1 17.6 13H4.4A1 1 0 0 1 3.4 12Z' }),
      new SvgPrimitiveNode('line', { x1: 8.6, y1: 21, x2: 15.4, y2: 21 }),
    ],
  }),

  // =========================================================================
  // ゲーム (GM-54 〜 GM-61: 8点)
  // =========================================================================

  // GM-54 — 参考: icons0.dev (lucide/castle)
  new SvgIconAsset({
    id: 'game-i2-fantasy-castle',
    specimenCode: 'GM-54',
    nameJa: '王国の城塞キャッスル',
    nameEn: 'Kingdom Castle',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['城', '王国', 'RPG', 'ファンタジー', '拠点', 'castle', 'kingdom', 'fortress'],
    description: '左右の砲塔とアーチ城門を備えたファンタジーRPGの王国城塞SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M2.8 9.2H6.4V4.8H17.6V9.2H21.2V19.4A1.6 1.6 0 0 1 19.6 21H4.4A1.6 1.6 0 0 1 2.8 19.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M21.2 9.2V19.4A1.6 1.6 0 0 1 19.6 21H4.4A1.6 1.6 0 0 1 2.8 19.4V9.2' }),
      new SvgPrimitiveNode('path', { d: 'M6.4 3.4V11M17.6 3.4V11M6.4 5.4H17.6M2.8 11H21.2M10.2 5.4V3.4M13.8 5.4V3.4' }),
      new SvgPrimitiveNode('path', { d: 'M9.2 21V18A2.8 2.8 0 0 1 14.8 18V21' }),
    ],
  }),

  // GM-55 — 参考: icons0.dev (lucide/crosshair)
  new SvgIconAsset({
    id: 'game-i2-sniper-crosshair',
    specimenCode: 'GM-55',
    nameJa: '狙撃照準レティクル',
    nameEn: 'Sniper Crosshair',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['照準', 'FPS', 'スナイパー', 'ターゲット', 'エイム', 'crosshair', 'aim', 'fps'],
    description: '4方向の目盛りラインで標的を精密に捉えるFPS狙撃照準レティクルSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.2 }),
      new SvgPrimitiveNode('path', { d: 'M12 2.4V6.4M12 17.6V21.6M2.4 12H6.4M17.6 12H21.6' }),
      new SvgPrimitiveNode(
        'circle',
        { cx: 12, cy: 12, r: 1.1, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed },
        'customFill',
      ),
    ],
  }),

  // GM-56 — 参考: icons0.dev (lucide/magnet)
  new SvgIconAsset({
    id: 'game-i2-item-magnet',
    specimenCode: 'GM-56',
    nameJa: 'アイテム吸引マグネット',
    nameEn: 'Item Magnet Powerup',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['マグネット', '磁石', 'パワーアップ', '回収', 'アイテム', 'magnet', 'powerup', 'pickup'],
    description: '周囲のコインや経験値を一気に引き寄せるU字型マグネットアイテムSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M3.2 10.6A1.2 1.2 0 0 0 3.2 12.2L5.4 14.4A1.2 1.2 0 0 0 7 14.4L12.8 8.6A1.1 1.1 0 1 1 15.4 11.2L9.6 17A1.2 1.2 0 0 0 9.6 18.6L11.8 20.8A1.2 1.2 0 0 0 13.4 20.8L19.4 14.8A5.8 5.8 0 0 0 9.2 4.6Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M3.2 10.6A1.2 1.2 0 0 0 3.2 12.2L5.4 14.4A1.2 1.2 0 0 0 7 14.4L12.8 8.6A1.1 1.1 0 1 1 15.4 11.2L9.6 17A1.2 1.2 0 0 0 9.6 18.6L11.8 20.8A1.2 1.2 0 0 0 13.4 20.8L19.4 14.8A5.8 5.8 0 0 0 9.2 4.6Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M5.6 8.2L9.4 12M12 14.6L15.8 18.4' }),
    ],
  }),

  // GM-57 — 参考: icons0.dev (lucide/anvil)
  new SvgIconAsset({
    id: 'game-i2-forge-anvil',
    specimenCode: 'GM-57',
    nameJa: '鍛冶屋の金床アンビル',
    nameEn: 'Blacksmith Anvil',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['鍛冶屋', '強化', 'クラフト', '装備精錬', 'アンビル', 'anvil', 'forge', 'craft'],
    description: '武器や防具を叩き鍛えて強化するRPG定番の鍛冶屋アンビルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.2 5.2A1 1 0 0 1 8.2 4.2H20.4A1 1 0 0 1 21.4 5.2A6.6 6.6 0 0 1 14.8 11.8H8.2A1 1 0 0 1 7.2 10.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.2 9.8H6.2A3.8 3.8 0 0 1 2.4 6A1 1 0 0 1 3.4 5H7.2' }),
      new SvgPrimitiveNode('path', { d: 'M7.2 5.2A1 1 0 0 1 8.2 4.2H20.4A1 1 0 0 1 21.4 5.2A6.6 6.6 0 0 1 14.8 11.8H8.2A1 1 0 0 1 7.2 10.8Z' }),
      new SvgPrimitiveNode('path', { d: 'M9.2 11.8V16.8M14.8 11.8V16.8M5.4 19.6A2.8 2.8 0 0 1 8.2 16.8H15.8A2.8 2.8 0 0 1 18.6 19.6A1 1 0 0 1 17.6 20.6H6.4A1 1 0 0 1 5.4 19.6Z' }),
    ],
  }),

  // GM-58 — 参考: icons0.dev (lucide/tower-control)
  new SvgIconAsset({
    id: 'game-i2-defense-tower',
    specimenCode: 'GM-58',
    nameJa: '防衛監視タワー',
    nameEn: 'Defense Watch Tower',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['タワーディフェンス', '防衛', '監視塔', '戦略', '基地', 'tower', 'defense', 'strategy'],
    description: '全方位を見張る展望デッキとアンテナを備えたタワーディフェンス拠点SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.4 6.2H19.6L18 12.2A1 1 0 0 1 17 13H7A1 1 0 0 1 6 12.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.4 6.2H19.6L18 12.2A1 1 0 0 1 17 13H7A1 1 0 0 1 6 12.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M8.2 13V21.4M15.8 13V21.4M9.2 6.2L10.2 13M14.8 6.2L13.8 13' }),
      new SvgPrimitiveNode('path', { d: 'M12 6.2V2.6M10.4 2.6H13.6' }),
    ],
  }),

  // GM-59 — 参考: icons0.dev (lucide/flag)
  new SvgIconAsset({
    id: 'game-i2-checkpoint-flag',
    specimenCode: 'GM-59',
    nameJa: '中間地点フラッグ',
    nameEn: 'Checkpoint Flag',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['フラッグ', 'チェックポイント', 'セーブ', 'ゴール', '旗', 'flag', 'checkpoint', 'goal'],
    description: 'ステージ攻略の通過点やセーブ拠点を示すたなびくチェックポイント旗SVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M4.8 4.2A5.6 5.6 0 0 1 8.4 2.6C11.2 2.6 13 4.4 15.4 4.4C17 4.4 18.2 4 19.2 3.4V13.8A5.6 5.6 0 0 1 15.6 15.4C12.8 15.4 11 13.6 8.4 13.6A5.6 5.6 0 0 0 4.8 15Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M4.8 4.2A5.6 5.6 0 0 1 8.4 2.6C11.2 2.6 13 4.4 15.4 4.4C17 4.4 18.2 4 19.2 3.4V13.8A5.6 5.6 0 0 1 15.6 15.4C12.8 15.4 11 13.6 8.4 13.6A5.6 5.6 0 0 0 4.8 15Z',
      }),
      new SvgPrimitiveNode('line', { x1: 4.8, y1: 3.4, x2: 4.8, y2: 21.4 }),
    ],
  }),

  // GM-60 — 参考: icons0.dev (tabler/chess-queen)
  new SvgIconAsset({
    id: 'game-i2-chess-queen',
    specimenCode: 'GM-60',
    nameJa: 'チェス・クイーン駒',
    nameEn: 'Chess Queen Piece',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['チェス', 'クイーン', 'ボードゲーム', '戦略', '王妃', 'chess', 'queen', 'boardgame'],
    description: '3つの宝珠冠を戴く最強のボードゲーム駒・チェスクイーンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8 16L6 5.6L10 9.4L12 4.8L14 9.4L18 5.6L16 16Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8 16L6 5.6L10 9.4L12 4.8L14 9.4L18 5.6L16 16' }),
      new SvgPrimitiveNode('path', { d: 'M8 16L6.6 16.8A1 1 0 0 0 6 17.8V20H18V17.8A1 1 0 0 0 17.4 16.8L16 16Z' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 3.8, r: 1 }),
      new SvgPrimitiveNode('circle', { cx: 5.8, cy: 4.8, r: 0.9 }),
      new SvgPrimitiveNode('circle', { cx: 18.2, cy: 4.8, r: 0.9 }),
    ],
  }),

  // GM-61 — 参考: icons0.dev (tabler/chess-rook)
  new SvgIconAsset({
    id: 'game-i2-chess-rook',
    specimenCode: 'GM-61',
    nameJa: 'チェス・ルーク駒',
    nameEn: 'Chess Rook Piece',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['チェス', 'ルーク', '戦車', 'ボードゲーム', '砦', 'chess', 'rook', 'tower'],
    description: '城壁の胸壁冠を持つ直線突撃の要・チェスルーク駒SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8.2 16L9.2 7.4H14.8L15.8 16Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.2 16L6.6 16.8A1 1 0 0 0 6 17.8V20H18V17.8A1 1 0 0 0 17.4 16.8L15.8 16Z' }),
      new SvgPrimitiveNode('path', { d: 'M8.2 16L9.2 7.4H14.8L15.8 16' }),
      new SvgPrimitiveNode('path', { d: 'M6.4 4.2L7 7.4H17L17.6 4.2M10 4.2V7.4M14 4.2V7.4' }),
    ],
  }),
];
