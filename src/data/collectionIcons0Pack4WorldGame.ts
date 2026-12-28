import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';

/**
 * icons0.dev 第4弾キュレーション（自然・天気 / 動物・生き物 / 乗り物・マップ / ゲーム・ファンタジー：計99点）。
 * すべて24×24光学フレーム・パーツ分離済みデュオトーン設計のオリジナルSVGとして再構築。
 */
export const ICONS0_PACK4_WORLD_GAME_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // 自然・天気 (NT-35 〜 NT-59: 25点)
  // =========================================================================

  // NT-35 — 参考: icons0.dev (lucide/sun-dim)
  new SvgIconAsset({
    id: 'nature-i4-soft-sun',
    specimenCode: 'NT-35',
    nameJa: '穏やかな薄日サン',
    nameEn: 'Soft Dim Sunlight',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['薄日', 'やわらかい日差し', '朝', 'sun-dim', 'gentle'],
    description: '繊細なドット光芒で曇り空越しの穏やかな日差しを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 3.76 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 3.76 }),
      new SvgPrimitiveNode('path', { d: 'M12 4.48 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M12 19.52 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M17.32 6.68 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M17.32 17.32 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M6.69 17.32 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M6.69 6.68 h0.01' }),
    ],
  }),

  // NT-36 — 参考: icons0.dev (lucide/sun-medium)
  new SvgIconAsset({
    id: 'nature-i4-mild-sun',
    specimenCode: 'NT-36',
    nameJa: 'ぽかぽか小春日和',
    nameEn: 'Mild Warm Sun',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['小春日和', '晴天', '日差し', 'sun-medium', 'warm'],
    description: '中庸な放射光線を持つ心地よい晴天の太陽アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 3.76 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 3.76 }),
      new SvgPrimitiveNode('path', { d: 'M12 3.54 v0.94' }),
      new SvgPrimitiveNode('path', { d: 'M12 19.52 v0.94' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 h0.94' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 12 h0.94' }),
      new SvgPrimitiveNode('path', { d: 'M17.98 6.02 l-0.66 0.66' }),
      new SvgPrimitiveNode('path', { d: 'M6.68 17.32 l-0.66 0.66' }),
      new SvgPrimitiveNode('path', { d: 'M6.02 6.02 l0.66 0.66' }),
      new SvgPrimitiveNode('path', { d: 'M17.32 17.32 l0.66 0.66' }),
    ],
  }),

  // NT-37 — 参考: icons0.dev (lucide/sun-snow)
  new SvgIconAsset({
    id: 'nature-i4-sun-snow',
    specimenCode: 'NT-37',
    nameJa: '晴れ時々雪・冬晴れ',
    nameEn: 'Sunny Winter Snow',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['冬晴れ', '晴れ時々雪', 'ウィンター', 'sun-snow', 'winter'],
    description: '太陽と雪結晶を左右に融合した冬晴れ・スキー日和天気SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.12 20.46 v-0.94' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 4.48 V3.54' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 9.18 a2.82 2.82 0 0 0 0 5.64' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 19.52 l1.17 -2.35 L17.64 17.64' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 4.48 l1.17 2.35 L17.64 6.36' }),
      new SvgPrimitiveNode('path', { d: 'M15.98 19.74 l-2.82 -5.64 l1.41 -2.82 H21.4' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 2.82 l-2.82 5.64 l1.41 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 12 h0.94' }),
      new SvgPrimitiveNode('path', { d: 'M18.8 9.4 l-1.41 1.88 l1.41 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M4.14 17.98 l0.66 -0.66' }),
      new SvgPrimitiveNode('path', { d: 'M4.8 6.68 l-0.66 -0.66' }),
    ],
  }),

  // NT-38 — 参考: icons0.dev (lucide/cloud-drizzle)
  new SvgIconAsset({
    id: 'nature-i4-light-drizzle',
    specimenCode: 'NT-38',
    nameJa: '霧雨・こぬか雨雲',
    nameEn: 'Light Drizzle Cloud',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['霧雨', '小雨', '梅雨', 'drizzle', 'rain'],
    description: '雲の下から繊細な小雨滴が舞い落ちる霧雨ウェザーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 14.73 A6.58 6.58 0 1 1 15.49 8.24 h1.68 a4.23 4.23 0 0 1 2.35 7.75' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 18.58 v0.94' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 13.88 v0.94' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 18.58 v0.94' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 13.88 v0.94' }),
      new SvgPrimitiveNode('path', { d: 'M12 20.46 v0.94' }),
      new SvgPrimitiveNode('path', { d: 'M12 15.76 v0.94' }),
    ],
  }),

  // NT-39 — 参考: icons0.dev (lucide/cloud-fog)
  new SvgIconAsset({
    id: 'nature-i4-morning-fog',
    specimenCode: 'NT-39',
    nameJa: '濃霧・ホワイトアウト雲',
    nameEn: 'Dense Fog Cloud',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['濃霧', '霧', '視界不良', 'fog', 'mist'],
    description: '雲の下に厚い霧の帯が棚引く濃霧気象アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 14.73 A6.58 6.58 0 1 1 15.49 8.24 h1.68 a4.23 4.23 0 0 1 2.35 7.75' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 16.7 H7.3' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 20.46 H9.18' }),
    ],
  }),

  // NT-40 — 参考: icons0.dev (lucide/cloud-hail)
  new SvgIconAsset({
    id: 'nature-i4-hail-storm',
    specimenCode: 'NT-40',
    nameJa: 'ひょう・あられ降雪雲',
    nameEn: 'Hailstorm Cloud',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['雹', 'あられ', '荒天', 'hail', 'storm'],
    description: '氷の粒が雲から降り注ぐ激しいひょう・あられ天気SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 14.73 A6.58 6.58 0 1 1 15.49 8.24 h1.68 a4.23 4.23 0 0 1 2.35 7.75' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 13.88 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 13.88 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 19.52 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 19.52 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M12 15.76 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M12 21.4 h0.01' }),
    ],
  }),

  // NT-41 — 参考: icons0.dev (lucide/cloud-moon-rain)
  new SvgIconAsset({
    id: 'nature-i4-night-rain',
    specimenCode: 'NT-41',
    nameJa: '夜雨と三日月雲',
    nameEn: 'Moonlit Rainy Night',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['夜雨', '夜の天気', '雨雲', 'night-rain', 'moon'],
    description: '三日月が覗く夜雲から静かに雨が降る夜間雨天SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11.06 19.52 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M17.99 14.36 a5.64 5.64 0 0 0 3.25 -3.88 c0.14 -0.59 -0.62 -0.91 -1.17 -0.67 a3.76 3.76 0 0 1 -4.94 -4.94 c0.24 -0.55 -0.08 -1.31 -0.67 -1.17 a5.64 5.64 0 0 0 -4.32 5.04' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 19.52 a4.7 4.7 0 1 1 8.37 -3.76 H12.94 a2.82 2.82 0 0 1 1.88 4.93' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 18.58 v1.88' }),
    ],
  }),

  // NT-42 — 参考: icons0.dev (lucide/cloud-rain-wind)
  new SvgIconAsset({
    id: 'nature-i4-rain-wind',
    specimenCode: 'NT-42',
    nameJa: '横殴りの風雨ストーム',
    nameEn: 'Windy Rainstorm',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['暴風雨', '台風', '横殴り雨', 'rain-wind', 'typhoon'],
    description: '斜めに吹き付ける雨脚で台風・荒天を表す風雨雲SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 14.73 A6.58 6.58 0 1 1 15.49 8.24 h1.68 a4.23 4.23 0 0 1 2.35 7.75' }),
      new SvgPrimitiveNode('path', { d: 'M9.37 21.4 l2.82 -6.58' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 12.94 l-2.82 6.58' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 12.94 l-2.82 6.58' }),
    ],
  }),

  // NT-43 — 参考: icons0.dev (lucide/cloud-sun-rain)
  new SvgIconAsset({
    id: 'nature-i4-sun-shower',
    specimenCode: 'NT-43',
    nameJa: '天気雨・狐の嫁入り',
    nameEn: 'Sun Shower Weather',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['天気雨', 'にわか雨', '晴れ時々雨', 'sun-shower', 'weather'],
    description: '太陽の光を浴びながら通り雨が降る情緒豊かな天気雨SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 2.6 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M5.35 5.35 l1.33 1.33' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 12 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M18.65 5.35 l-1.33 1.33' }),
      new SvgPrimitiveNode('path', { d: 'M15.71 12.61 a3.76 3.76 0 0 0 -5.57 -3.88' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 19.52 a4.7 4.7 0 1 1 8.37 -3.76 H12.94 a2.82 2.82 0 0 1 1.88 4.93' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 19.52 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 18.58 v1.88' }),
    ],
  }),

  // NT-44 — 参考: icons0.dev (lucide/leafy-green)
  new SvgIconAsset({
    id: 'nature-i4-fresh-greens',
    specimenCode: 'NT-44',
    nameJa: '瑞々しい有機リーフ',
    nameEn: 'Organic Leafy Green',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['有機野菜', 'ハーブ', '新緑', 'leafy', 'organic'],
    description: '丸く茂った葉脈が美しいハーブ・フレッシュグリーンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M2.6 21.4 c1.17 -0.93 2.13 -1.86 3.67 -2.07 a5.23 5.23 0 0 1 3.57 1.41 a3.76 3.76 0 0 0 5.82 -2.21 a3.29 3.29 0 0 0 3.47 -4.81 A3.29 3.29 0 0 0 20.41 8.24 A3.29 3.29 0 1 0 15.76 3.59 a3.29 3.29 0 0 0 -5.48 1.29 a3.29 3.29 0 0 0 -4.81 3.47 a3.76 3.76 0 0 0 -2.21 5.79 C4.01 15.21 4.86 16.43 4.67 17.73 C4.41 19.28 3.55 20.21 2.6 21.4' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 21.4 c1.17 -0.93 2.13 -1.86 3.67 -2.07 a5.23 5.23 0 0 1 3.57 1.41 a3.76 3.76 0 0 0 5.82 -2.21 a3.29 3.29 0 0 0 3.47 -4.81 A3.29 3.29 0 0 0 20.41 8.24 A3.29 3.29 0 1 0 15.76 3.59 a3.29 3.29 0 0 0 -5.48 1.29 a3.29 3.29 0 0 0 -4.81 3.47 a3.76 3.76 0 0 0 -2.21 5.79 C4.01 15.21 4.86 16.43 4.67 17.73 C4.41 19.28 3.55 20.21 2.6 21.4' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 21.4 L16.7 7.3' }),
    ],
  }),

  // NT-45 — 参考: icons0.dev (lucide/flower)
  new SvgIconAsset({
    id: 'nature-i4-daisy-flower',
    specimenCode: 'NT-45',
    nameJa: '可憐なマーガレット花',
    nameEn: 'Blooming Daisy Flower',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['マーガレット', '花', '春', 'daisy', 'flower'],
    description: '中心花芯を囲む可憐な花びらが咲くボタニカルフラワーSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 2.82 }),
      new SvgPrimitiveNode('path', { d: 'M12 16.23 A4.23 4.23 0 1 1 7.77 12 A4.23 4.23 0 1 1 12 7.77 a4.23 4.23 0 1 1 4.23 4.23 a4.23 4.23 0 1 1 -4.23 4.23' }),
      new SvgPrimitiveNode('path', { d: 'M12 7.77 V9.18' }),
      new SvgPrimitiveNode('path', { d: 'M7.77 12 H9.18' }),
      new SvgPrimitiveNode('path', { d: 'M16.23 12 H14.82' }),
      new SvgPrimitiveNode('path', { d: 'M12 16.23 V14.82' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 8.24 l1.77 1.77' }),
      new SvgPrimitiveNode('path', { d: 'M14 10.01 L15.76 8.24' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 15.76 l1.77 -1.77' }),
      new SvgPrimitiveNode('path', { d: 'M14 13.99 L15.76 15.76' }),
    ],
  }),

  // NT-46 — 参考: icons0.dev (lucide/rose)
  new SvgIconAsset({
    id: 'nature-i4-garden-rose',
    specimenCode: 'NT-46',
    nameJa: '気品ある一輪の薔薇',
    nameEn: 'Blooming Garden Rose',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['薔薇', 'バラ', 'フラワー', 'rose', 'bloom'],
    description: '幾重にも巻かれた花弁と葉を備えた優雅な一輪のバラSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.7 10.12 h-0.94 a3.76 3.76 0 1 1 3.76 -3.76 v0.5' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 6.36 h0.94 a3.76 3.76 0 0 1 1.33 7.28 l-2.15 0.82 a5.64 5.64 0 0 1 -5.02 -10.04 l1.94 -1.23' }),
      new SvgPrimitiveNode('path', { d: 'M4.95 16.7 c2.63 -0.47 4.14 0 5.17 0.75 s1.69 2.07 2.16 3.48 c-1.88 0.38 -3.29 0.38 -4.51 -0.28 c-1.13 -0.56 -2.16 -1.79 -2.82 -3.95' }),
      new SvgPrimitiveNode('path', { d: 'M9.9 12 C4.48 14.82 2.6 21.4 2.6 21.4' }),
      new SvgPrimitiveNode('circle', { cx: 16.7, cy: 8.24, r: 1.88 }),
    ],
  }),

  // NT-47 — 参考: icons0.dev (lucide-lab/flower-tulip)
  new SvgIconAsset({
    id: 'nature-i4-spring-tulip',
    specimenCode: 'NT-47',
    nameJa: '春のチューリップ花',
    nameEn: 'Spring Tulip Flower',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['チューリップ', '春の花', '花壇', 'tulip', 'spring'],
    description: 'ふっくらとした花冠と対称の葉が愛らしい春のチューリップSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 13.88 c3.1 0 5.64 -2.54 5.64 -5.64 V3.54 c-5.83 0.85 -10.15 10.34 -5.64 10.34' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 7.3 c-1.88 -3.01 -5.64 -3.76 -5.64 -3.76 v4.7 c0 3.1 2.54 5.64 5.64 5.64 v7.52' }),
      new SvgPrimitiveNode('path', { d: 'M9.65 4.95 C10.12 3.54 12 2.6 12 2.6 s1.88 0.94 2.35 2.35' }),
      new SvgPrimitiveNode('path', { d: 'M12 13.88 c3.1 0 5.64 -2.54 5.64 -5.64 V3.54 c-5.83 0.85 -10.15 10.34 -5.64 10.34' }),
      new SvgPrimitiveNode('path', { d: 'M12 21.4 c-3.95 0 -6.58 -1.6 -6.58 -4.7 c3.95 0 6.58 1.6 6.58 4.7' }),
      new SvgPrimitiveNode('path', { d: 'M12 21.4 c3.95 0 6.58 -1.6 6.58 -4.7 c-3.95 0 -6.58 1.6 -6.58 4.7' }),
    ],
  }),

  // NT-48 — 参考: icons0.dev (tabler/campfire)
  new SvgIconAsset({
    id: 'nature-i4-forest-campfire',
    specimenCode: 'NT-48',
    nameJa: '森のキャンプファイア',
    nameEn: 'Forest Campfire',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['キャンプファイア', '焚き火', 'アウトドア', 'campfire', 'outdoor'],
    description: '交差した薪の上で勢いよく燃え上がるキャンプの焚き火SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 14.82 a3.76 3.76 0 0 0 3.76 -3.76 c0 -2.82 -1.88 -2.82 -1.88 -7.52 c-3.76 1.88 -5.64 4.7 -5.64 7.52 a3.76 3.76 0 0 0 3.76 3.76' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.76 19.74 l15.04 -3.76' }),
      new SvgPrimitiveNode('path', { d: 'M18.8 19.74 L4.48 16.7' }),
      new SvgPrimitiveNode('path', { d: 'M12 14.82 a3.76 3.76 0 0 0 3.76 -3.76 c0 -2.82 -1.88 -2.82 -1.88 -7.52 c-3.76 1.88 -5.64 4.7 -5.64 7.52 a3.76 3.76 0 0 0 3.76 3.76' }),
    ],
  }),

  // NT-49 — 参考: icons0.dev (tabler/seedling)
  new SvgIconAsset({
    id: 'nature-i4-young-seedling',
    specimenCode: 'NT-49',
    nameJa: '大地から芽吹く若苗',
    nameEn: 'Growing Seedling',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['若苗', '発芽', 'エコ', 'seedling', 'eco'],
    description: '大地から力強く双葉が伸びる成長・サステナビリティSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 10.12 a5.64 5.64 0 0 0 -5.64 -5.64 H3.54 v1.88 a5.64 5.64 0 0 0 5.64 5.64 h2.82' }),
      new SvgPrimitiveNode('path', { d: 'M12 13.88 a5.64 5.64 0 0 1 5.64 -5.64 h2.82 v0.94 a5.64 5.64 0 0 1 -5.64 5.64 h-2.82' }),
      new SvgPrimitiveNode('path', { d: 'M12 19.52 V10.12' }),
    ],
  }),

  // NT-50 — 参考: icons0.dev (tabler/plant)
  new SvgIconAsset({
    id: 'nature-i4-botanical-herb',
    specimenCode: 'NT-50',
    nameJa: 'ボタニカル薬草ハーブ',
    nameEn: 'Botanical Herb Plant',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['ハーブ', '植物', 'ボタニカル', 'herb', 'plant'],
    description: '左右にバランスよく葉を広げるナチュラルボタニカルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.3 14.82 h9.4 v3.76 a1.88 1.88 0 0 1 -1.88 1.88 H9.18 a1.88 1.88 0 0 1 -1.88 -1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.3 14.82 h9.4 v3.76 a1.88 1.88 0 0 1 -1.88 1.88 H9.18 a1.88 1.88 0 0 1 -1.88 -1.88 z' }),
      new SvgPrimitiveNode('path', { d: 'M12 9.18 a5.64 5.64 0 0 0 -5.64 -5.64 H3.54 v1.88 a5.64 5.64 0 0 0 5.64 5.64 h2.82' }),
      new SvgPrimitiveNode('path', { d: 'M12 11.06 a5.64 5.64 0 0 1 5.64 -5.64 h2.82 v0.94 a5.64 5.64 0 0 1 -5.64 5.64 h-2.82' }),
      new SvgPrimitiveNode('path', { d: 'M12 14.82 V9.18' }),
    ],
  }),

  // NT-51 — 参考: icons0.dev (tabler/plant-2)
  new SvgIconAsset({
    id: 'nature-i4-lotus-bloom',
    specimenCode: 'NT-51',
    nameJa: '水辺の蓮フラワー',
    nameEn: 'Water Lotus Bloom',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['蓮の花', 'ロータス', '自然', 'lotus', 'botanical'],
    description: '3枚の花弁がシンメトリックに開く清らかな蓮の花SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 9.18 a9.4 9.4 0 1 0 18.8 0' }),
      new SvgPrimitiveNode('path', { d: 'M12 18.58 A9.4 9.4 0 0 1 21.4 9.18' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 9.18 a9.4 9.4 0 0 1 9.4 9.4' }),
      new SvgPrimitiveNode('path', { d: 'M12 4.48 a9.12 9.12 0 0 1 2.81 7.05' }),
      new SvgPrimitiveNode('path', { d: 'M9.19 11.53 A9.12 9.12 0 0 1 12 4.48' }),
    ],
  }),

  // NT-52 — 参考: icons0.dev (tabler/christmas-tree)
  new SvgIconAsset({
    id: 'nature-i4-evergreen-fir',
    specimenCode: 'NT-52',
    nameJa: '聖夜のモミの木',
    nameEn: 'Evergreen Fir Tree',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['モミの木', 'クリスマス', '常緑樹', 'fir-tree', 'winter'],
    description: '段々に枝を広げた冬の森を彩る常緑モミの木SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M11.28 2.82 l3.76 3.76 l-1.88 0.94 l3.76 3.76 l-2.82 0.94 l3.76 3.76 H5.42 l3.76 -3.76 l-2.82 -0.94 l3.76 -3.76 l-1.88 -0.94 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11.28 2.82 l3.76 3.76 l-1.88 0.94 l3.76 3.76 l-2.82 0.94 l3.76 3.76 H5.42 l3.76 -3.76 l-2.82 -0.94 l3.76 -3.76 l-1.88 -0.94 z' }),
      new SvgPrimitiveNode('path', { d: 'M13.16 15.98 v2.82 a0.94 0.94 0 0 1 -0.94 0.94 h-1.88 a0.94 0.94 0 0 1 -0.94 -0.94 v-2.82' }),
    ],
  }),

  // NT-53 — 参考: icons0.dev (tabler/ripple)
  new SvgIconAsset({
    id: 'nature-i4-water-ripple',
    specimenCode: 'NT-53',
    nameJa: '静水面の波紋ウェーブ',
    nameEn: 'Water Surface Ripple',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['波紋', '水面', '清流', 'ripple', 'water'],
    description: '3層の穏やかな曲線で清らかな水面のゆらぎを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 7.3 q4.23 -2.82 8.46 0 c4.23 2.82 5.64 1.88 8.46 0' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 16.7 q4.23 -2.82 8.46 0 c4.23 2.82 5.64 1.88 8.46 0' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 q4.23 -2.82 8.46 0 c4.23 2.82 5.64 1.88 8.46 0' }),
    ],
  }),

  // NT-54 — 参考: icons0.dev (tabler/meteor)
  new SvgIconAsset({
    id: 'nature-i4-shooting-meteor',
    specimenCode: 'NT-54',
    nameJa: '夜空を駆ける流れ星',
    nameEn: 'Shooting Meteor Star',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['流れ星', '流星群', '夜空', 'meteor', 'shooting-star'],
    description: '光の尾を引いて斜めに駆け抜けるロマンチックな流れ星SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'm19.74 2.82 l-4.7 8.46 h4.7 l-6.48 6.66 A6.11 6.11 0 1 1 5.66 9.73 L12.94 3.54 l-0.94 4.7 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.74 2.82 l-4.7 8.46 h4.7 l-6.48 6.66 A6.11 6.11 0 1 1 5.66 9.73 L12.94 3.54 l-0.94 4.7 z' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 14.35 a2.35 2.35 0 1 0 4.7 0 a2.35 2.35 0 1 0 -4.7 0' }),
    ],
  }),

  // NT-55 — 参考: icons0.dev (tabler/comet)
  new SvgIconAsset({
    id: 'nature-i4-bright-comet',
    specimenCode: 'NT-55',
    nameJa: '輝く大彗星コメット',
    nameEn: 'Bright Space Comet',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['彗星', '星', '天体', 'comet', 'space'],
    description: '星核と長い彗星尾で神秘的な宇宙現象を描くコメットSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M14.57 17.39 l-2.82 1.41 l0.47 -3.29 l-1.88 -1.88 l2.82 -0.47 l1.41 -2.82 l1.41 2.82 l2.82 0.47 l-1.88 1.88 l0.47 3.29 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.57 17.39 l-2.82 1.41 l0.47 -3.29 l-1.88 -1.88 l2.82 -0.47 l1.41 -2.82 l1.41 2.82 l2.82 0.47 l-1.88 1.88 l0.47 3.29 z' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 4.48 l6.58 6.58' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 4.48 l3.29 3.29' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 9.18 l3.29 3.29' }),
    ],
  }),

  // NT-56 — 参考: icons0.dev (tabler/mist)
  new SvgIconAsset({
    id: 'nature-i4-valley-mist',
    specimenCode: 'NT-56',
    nameJa: '渓谷の朝霧ミスト',
    nameEn: 'Valley Morning Mist',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['朝霧', 'ミスト', '渓谷', 'mist', 'fog'],
    description: '幾重にもたなびく繊細な水平ラインで幻想的な霧を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.42 5.42 h2.82' }),
      new SvgPrimitiveNode('path', { d: 'M12 5.42 h8.46' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 10.12 h10.34' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 10.12 h0.94' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 14.82 h4.7' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 14.82 h6.58' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 19.52 h8.46' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 19.52 h2.82' }),
    ],
  }),

  // NT-57 — 参考: icons0.dev (tabler/temperature-celsius)
  new SvgIconAsset({
    id: 'nature-i4-celsius-deg',
    specimenCode: 'NT-57',
    nameJa: '摂氏気温℃サイン',
    nameEn: 'Celsius Temperature',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['摂氏', '気温', '℃', 'celsius', 'temp'],
    description: '天気予報の定番表記となる端正な摂氏度℃マークSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 8.24 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 1 0 -3.76 0' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 9.18 a2.82 2.82 0 0 0 -2.82 -2.82 h-0.94 a2.82 2.82 0 0 0 -2.82 2.82 v5.64 a2.82 2.82 0 0 0 2.82 2.82 h0.94 a2.82 2.82 0 0 0 2.82 -2.82' }),
    ],
  }),

  // NT-58 — 参考: icons0.dev (tabler/uv-index)
  new SvgIconAsset({
    id: 'nature-i4-uv-ray',
    specimenCode: 'NT-58',
    nameJa: '紫外線UVインデックス',
    nameEn: 'UV Index Sunlight',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['紫外線', 'UV対策', '日焼け', 'uv', 'sunlight'],
    description: '太陽の光線とUV表記で紫外線強度・日差し対策を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 h0.94' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 12 h0.94' }),
      new SvgPrimitiveNode('path', { d: 'M5.98 5.98 l0.66 0.66' }),
      new SvgPrimitiveNode('path', { d: 'M18.01 5.98 l-0.66 0.66' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 12 a3.76 3.76 0 1 1 7.52 0' }),
      new SvgPrimitiveNode('path', { d: 'M12 4.48 V3.54' }),
      new SvgPrimitiveNode('path', { d: 'M12.94 15.76 l1.88 4.7 h0.94 l1.88 -4.7' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 15.76 v2.82 a1.88 1.88 0 1 0 3.76 0 v-2.82' }),
    ],
  }),

  // NT-59 — 参考: icons0.dev (tabler/windsock)
  new SvgIconAsset({
    id: 'nature-i4-windsock',
    specimenCode: 'NT-59',
    nameJa: '風向き吹流しポール',
    nameEn: 'Weather Windsock',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['吹流し', '風速', '風向', 'windsock', 'wind'],
    description: 'ポール先で風を受けてたなびく気象観測用吹流しSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.36 3.54 v16.92' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 11.06 l11.28 -0.94 V6.36 L6.36 5.42' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 5.89 v4.7' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 6.36 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 20.46 h3.76' }),
    ],
  }),

  // =========================================================================
  // 動物・生き物 (AN-45 〜 AN-69: 25点)
  // =========================================================================

  // AN-45 — 参考: icons0.dev (lucide/fish-symbol)
  new SvgIconAsset({
    id: 'creature-i4-fish-emblem',
    specimenCode: 'AN-45',
    nameJa: '一筆書きフィッシュ紋章',
    nameEn: 'Minimal Fish Emblem',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['魚紋章', 'シンボル', '海', 'fish', 'emblem'],
    description: '滑らかな一筆リボン曲線で魚の躍動美を描いたミニマル魚SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 15.76 s8.46 -14.1 18.8 -3.76 C11.06 22.34 2.6 8.24 2.6 8.24' }),
    ],
  }),

  // AN-46 — 参考: icons0.dev (lucide-lab/bear-face)
  new SvgIconAsset({
    id: 'creature-i4-forest-bear',
    specimenCode: 'AN-46',
    nameJa: '森のやさしいクマ',
    nameEn: 'Woodland Bear Face',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['クマ', '熊', '森の動物', 'bear', 'woodland'],
    description: '丸い耳と愛嬌ある鼻先が親しみやすい森のクマフェイスSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M20.27 4.67 c-1.5 -1.5 -3.85 -1.5 -5.36 0 l-0.94 0.94 a12.78 12.78 0 0 0 -3.95 0 l-0.94 -0.94 a3.76 3.76 0 0 0 -5.45 5.22 A6.58 6.58 0 0 0 2.6 13.41 C2.6 17.83 6.83 21.4 12 21.4 s9.4 -3.57 9.4 -7.99 a6.58 6.58 0 0 0 -1.03 -3.57 c1.41 -1.5 1.41 -3.76 -0.09 -5.17' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.64 6.58 l0.47 0.47' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 7.3 l-0.47 0.47' }),
      new SvgPrimitiveNode('path', { d: 'M20.27 4.67 c-1.5 -1.5 -3.85 -1.5 -5.36 0 l-0.94 0.94 a12.78 12.78 0 0 0 -3.95 0 l-0.94 -0.94 a3.76 3.76 0 0 0 -5.45 5.22 A6.58 6.58 0 0 0 2.6 13.41 C2.6 17.83 6.83 21.4 12 21.4 s9.4 -3.57 9.4 -7.99 a6.58 6.58 0 0 0 -1.03 -3.57 c1.41 -1.5 1.41 -3.76 -0.09 -5.17' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 12 v-0.47' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 12 v-0.47' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 15.76 h-3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12 15.76 v1.88' }),
    ],
  }),

  // AN-47 — 参考: icons0.dev (lucide-lab/bee-hive)
  new SvgIconAsset({
    id: 'creature-i4-honey-hive',
    specimenCode: 'AN-47',
    nameJa: 'ミツバチの巣箱ハイブ',
    nameEn: 'Honeybee Hive',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['蜂の巣', 'はちみつ', '養蜂', 'beehive', 'honey'],
    description: '段重ねの丸い巣と出入り口を備えた自然のミツバチハイブSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.48, y: 6.36, width: 15.04, height: 3.76, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 7.3, y: 2.6, width: 9.4, height: 3.76, rx: 1.88 }),
      new SvgPrimitiveNode('rect', { x: 4.48, y: 6.36, width: 15.04, height: 3.76, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M13.88 13.88 h5.64 a1.88 1.88 0 1 0 0 -3.76 H4.48 a1.88 1.88 0 1 0 0 3.76 h5.64' }),
      new SvgPrimitiveNode('rect', { x: 10.12, y: 10.12, width: 3.76, height: 7.52, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M18.58 13.88 a1.88 1.88 0 1 1 0 3.76 H5.42 a1.88 1.88 0 1 1 0 -3.76' }),
      new SvgPrimitiveNode('rect', { x: 5.42, y: 17.64, width: 13.16, height: 3.76, rx: 1.88 }),
    ],
  }),

  // AN-48 — 参考: icons0.dev (lucide-lab/beetle-scarab)
  new SvgIconAsset({
    id: 'creature-i4-scarab-beetle',
    specimenCode: 'AN-48',
    nameJa: '黄金のスカラベ甲虫',
    nameEn: 'Scarab Jewel Beetle',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['甲虫', 'スカラベ', '昆虫標本', 'scarab', 'beetle'],
    description: '美しい甲羅のシンメトリーを持つ昆虫図鑑のスカラベ甲虫SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 19.52 c-3.1 0 -5.64 -2.54 -5.64 -5.64 v-2.82 a3.76 3.76 0 0 1 3.76 -3.76 h3.76 a3.76 3.76 0 0 1 3.76 3.76 v2.82 c0 3.1 -2.54 5.64 -5.64 5.64' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.52 1.88 l1.77 1.77' }),
      new SvgPrimitiveNode('path', { d: 'M13.28 3.65 L15.76 2.6' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 7.42 V6.36 a2.82 2.82 0 1 1 5.64 0 v1.06' }),
      new SvgPrimitiveNode('path', { d: 'M12 19.52 c-3.1 0 -5.64 -2.54 -5.64 -5.64 v-2.82 a3.76 3.76 0 0 1 3.76 -3.76 h3.76 a3.76 3.76 0 0 1 3.76 3.76 v2.82 c0 3.1 -2.54 5.64 -5.64 5.64' }),
      new SvgPrimitiveNode('path', { d: 'M12 19.52 v-8.46' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 5.23 C3.73 6.55 2.6 8.71 2.6 11.06 h18.8 c0 -2.35 -1.13 -4.51 -2.82 -5.83' }),
      new SvgPrimitiveNode('path', { d: 'M6.44 14.82 h-3.76 c0.19 2.26 1.17 4.14 2.63 5.64' }),
      new SvgPrimitiveNode('path', { d: 'M18.68 20.46 a8.46 8.84 0 0 0 2.65 -5.64 h-3.76' }),
    ],
  }),

  // AN-49 — 参考: icons0.dev (lucide-lab/cow-head)
  new SvgIconAsset({
    id: 'creature-i4-dairy-cow',
    specimenCode: 'AN-49',
    nameJa: '牧場の乳牛カウ',
    nameEn: 'Pasture Dairy Cow',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['牛', '牧場', 'ミルク', 'cow', 'farm'],
    description: '小さな角と優しい瞳が印象的な牧場の乳牛フェイスSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M14.82 21.4 a3.76 3.76 0 1 0 -2.82 -6.2 A3.76 3.76 0 1 0 9.18 21.4 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.45 14.91 a9.4 9.4 0 0 0 0.85 -6.67 h0.28 c1.6 0 2.82 -1.22 2.82 -2.82 V3.54 h-2.82 c-1.22 0 -2.26 0.75 -2.63 1.79 a9.4 9.4 0 0 0 -7.9 0 C7.68 4.29 6.64 3.54 5.42 3.54 H2.6 v1.88 c0 1.6 1.22 2.82 2.82 2.82 h0.28 a9.4 9.4 0 0 0 0.85 6.67' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 9.65 v0.47' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 9.65 v0.47' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 21.4 a3.76 3.76 0 1 0 -2.82 -6.2 A3.76 3.76 0 1 0 9.18 21.4 Z' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 17.64 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 17.64 h0.01' }),
    ],
  }),

  // AN-50 — 参考: icons0.dev (lucide-lab/unicorn-head)
  new SvgIconAsset({
    id: 'creature-i4-mythic-unicorn',
    specimenCode: 'AN-50',
    nameJa: '伝説の一角獣ユニコーン',
    nameEn: 'Mythic Unicorn',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['ユニコーン', '伝説生物', '幻想', 'unicorn', 'mythic'],
    description: '額に螺旋の角を宿す気高いファンタジーユニコーン横顔SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.66 4.51 l2.54 2.16' }),
      new SvgPrimitiveNode('path', { d: 'M15.29 10.12 S18.58 7.3 21.4 2.6 c-5.64 1.88 -9.4 4.7 -9.4 4.7' }),
      new SvgPrimitiveNode('path', { d: 'M11.53 12 H11.06' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 14.82 a3.76 3.76 0 0 0 3.76 3.76 h7.33 l0.28 0.28 a2.82 2.82 0 0 0 3.76 -4.19 L12 7.3 c0 -2.82 -0.94 -4.7 -0.94 -4.7 S8.24 3.54 8.24 7.3 c-3.76 0.94 -5.64 2.82 -5.64 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 4.95 C4.48 3.54 6.36 3.54 6.36 3.54 l1.88 3.76' }),
      new SvgPrimitiveNode('path', { d: 'M6.49 17.45 S4.48 18.58 2.6 21.4' }),
    ],
  }),

  // AN-51 — 参考: icons0.dev (lucide-lab/whale-narwhal)
  new SvgIconAsset({
    id: 'creature-i4-arctic-narwhal',
    specimenCode: 'AN-51',
    nameJa: '北極海のイッカク鯨',
    nameEn: 'Arctic Narwhal Whale',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['イッカク', 'クジラ', '北極海', 'narwhal', 'whale'],
    description: '長い牙角を前方へ伸ばして泳ぐ神秘的な北極海のイッカクSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.36 9.84 L4.39 8.62 C3.26 7.96 2.6 6.74 2.6 5.42 V3.54 c1.88 0 3.76 1.88 3.76 1.88 s1.88 -1.88 3.76 -1.88 v1.88 c0 1.32 -0.66 2.54 -1.79 3.2 l-3.57 2.26 A4.7 4.7 0 0 0 7.3 19.52 h11.28 c1.6 0 2.82 -1.22 2.82 -2.82 v-2.82 c0 -2.63 -2.07 -4.7 -4.7 -4.7 c-2.54 0 -4.79 1.32 -6.02 3.38 L9.84 13.88 A1.88 1.88 0 0 1 6.36 12.94 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.52 10.1 s0.94 -2.82 0.94 -6.58 c-2.82 1.88 -4.7 5.64 -4.7 5.72' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 9.84 L4.39 8.62 C3.26 7.96 2.6 6.74 2.6 5.42 V3.54 c1.88 0 3.76 1.88 3.76 1.88 s1.88 -1.88 3.76 -1.88 v1.88 c0 1.32 -0.66 2.54 -1.79 3.2 l-3.57 2.26 A4.7 4.7 0 0 0 7.3 19.52 h11.28 c1.6 0 2.82 -1.22 2.82 -2.82 v-2.82 c0 -2.63 -2.07 -4.7 -4.7 -4.7 c-2.54 0 -4.79 1.32 -6.02 3.38 L9.84 13.88 A1.88 1.88 0 0 1 6.36 12.94 Z' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 14.82 h0.01' }),
    ],
  }),

  // AN-52 — 参考: icons0.dev (lucide-lab/waves-shark-fin)
  new SvgIconAsset({
    id: 'creature-i4-shark-fin',
    specimenCode: 'AN-52',
    nameJa: '波間を裂くサメ背びれ',
    nameEn: 'Ocean Shark Fin',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['サメ背びれ', '海面', 'シャーク', 'shark-fin', 'ocean'],
    description: 'うねる波間から鋭く突き出た迫力のシャーク背びれSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.98 14.63 C15.1 11.06 15.57 6.55 18.58 3.54 C11.62 3.54 5.98 8.9 5.51 15.76' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 14.82 c0.56 0.47 1.13 0.94 2.35 0.94 c2.35 0 2.35 -1.88 4.7 -1.88 c2.44 0 2.26 1.88 4.7 1.88 c2.35 0 2.35 -1.88 4.7 -1.88 c1.22 0 1.79 0.47 2.35 0.94' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 20.46 c0.56 0.47 1.13 0.94 2.35 0.94 c2.35 0 2.35 -1.88 4.7 -1.88 c2.44 0 2.26 1.88 4.7 1.88 c2.35 0 2.35 -1.88 4.7 -1.88 c1.22 0 1.79 0.47 2.35 0.94' }),
    ],
  }),

  // AN-53 — 参考: icons0.dev (tabler/bat)
  new SvgIconAsset({
    id: 'creature-i4-night-bat',
    specimenCode: 'AN-53',
    nameJa: '夜空を舞うコウモリ',
    nameEn: 'Night Flying Bat',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['コウモリ', '夜行性', '翼', 'bat', 'nocturnal'],
    description: '大きく翼を広げて夜の森を滑空する野生コウモリSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M16.7 15.76 c0.7 -2.15 2.61 -3.54 4.7 -2.82 c-0.16 -2.44 0.12 -5 -1.88 -7.05 c-1.61 2.49 -3.16 2.4 -4.7 2.35 V4.48 l-2.82 1.88 l-2.82 -1.88 v3.76 c-1.54 0.05 -3.09 0.14 -4.7 -2.35 c-2 2.05 -1.72 4.61 -1.88 7.05 c2.09 -0.72 4 0.67 4.7 2.82 c2.44 0 3.66 0.89 4.7 3.76 c1.04 -2.87 2.26 -3.76 4.7 -3.76' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.7 15.76 c0.7 -2.15 2.61 -3.54 4.7 -2.82 c-0.16 -2.44 0.12 -5 -1.88 -7.05 c-1.61 2.49 -3.16 2.4 -4.7 2.35 V4.48 l-2.82 1.88 l-2.82 -1.88 v3.76 c-1.54 0.05 -3.09 0.14 -4.7 -2.35 c-2 2.05 -1.72 4.61 -1.88 7.05 c2.09 -0.72 4 0.67 4.7 2.82 c2.44 0 3.66 0.89 4.7 3.76 c1.04 -2.87 2.26 -3.76 4.7 -3.76' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 8.24 a2.82 2.82 0 0 0 5.64 0' }),
    ],
  }),

  // AN-54 — 参考: icons0.dev (tabler/horse-toy)
  new SvgIconAsset({
    id: 'creature-i4-rocking-pony',
    specimenCode: 'AN-54',
    nameJa: 'ゆらゆら木馬ポニー',
    nameEn: 'Rocking Pony Toy',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['木馬', 'ポニー', 'キッズ', 'pony', 'rocking'],
    description: '愛らしい弧脚で前後に揺れるクラシックな木馬ポニーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.01 17.17 q7.99 6.58 15.98 0' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 18.11 L16.7 10.12 l0.94 -1.88 l1.88 0.94 l1.41 -1.41 L18.58 3.54 c-4.75 0.2 -5.63 2.95 -6.58 5.64 H6.36 a2.82 2.82 0 0 0 -2.82 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 18.11 L7.3 9.18' }),
      new SvgPrimitiveNode('path', { d: 'M7.52 18.8 l1.88 -4.7 h3.76 l1.88 4.7' }),
    ],
  }),

  // AN-55 — 参考: icons0.dev (hugeicons/octopus)
  new SvgIconAsset({
    id: 'creature-i4-sea-octopus',
    specimenCode: 'AN-55',
    nameJa: '深海のタコオクトパス',
    nameEn: 'Ocean Octopus',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['タコ', '蛸', '海洋生物', 'octopus', 'sea'],
    description: '丸い頭とくるんと巻いた足がユニークな海のタコSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.85 12.94 C16.92 12.09 17.64 10.92 17.64 9.62 C17.64 7.04 14.77 2.6 12 2.6 C9.23 2.6 6.36 7.04 6.36 9.62 c0 1.3 0.72 2.47 1.79 3.32' }),
      new SvgPrimitiveNode('path', { d: 'M13.41 13.88 c-0.45 3.76 0.38 5.37 3.29 7.52' }),
      new SvgPrimitiveNode('path', { d: 'M10.59 13.88 c0.45 3.76 -0.38 5.37 -3.29 7.52' }),
      new SvgPrimitiveNode('path', { d: 'M13.41 13.88 c0.94 1.88 3.37 4.23 5.21 4.23 c1.85 0 2.78 -1.16 2.78 -2.58 S20.36 12.94 19.09 12.94' }),
      new SvgPrimitiveNode('path', { d: 'M10.59 13.88 c-0.94 1.88 -3.37 4.23 -5.22 4.23 S2.6 16.95 2.6 15.53 S3.64 12.94 4.91 12.94' }),
      new SvgPrimitiveNode('path', { d: 'M10.24 10.12 H10.12' }),
      new SvgPrimitiveNode('path', { d: 'M10.36 10.12 a0.24 0.24 0 1 1 -0.47 0 a0.24 0.24 0 0 1 0.47 0 Z' }),
      new SvgPrimitiveNode('path', { d: 'M14 10.12 H13.88' }),
      new SvgPrimitiveNode('path', { d: 'M14.12 10.12 a0.24 0.24 0 1 1 -0.47 0 a0.24 0.24 0 0 1 0.47 0 Z' }),
    ],
  }),

  // AN-56 — 参考: icons0.dev (hugeicons/rubber-duck)
  new SvgIconAsset({
    id: 'creature-i4-bath-duck',
    specimenCode: 'AN-56',
    nameJa: 'ぷかぷかアヒルちゃん',
    nameEn: 'Floating Bath Duck',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['アヒル', 'ダック', '水鳥', 'duck', 'pond'],
    description: '水面をぷかぷか浮かぶ丸みのある愛らしいアヒルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M11.06 17.64 h1.41 c2.08 0 4.7 -2.62 4.7 -4.7 h-6.11 a2.35 2.35 0 0 0 0 4.7' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.07 6.36 a3.76 3.76 0 0 1 7.4 0.94 a3.76 3.76 0 0 1 -1.27 2.82 h5.48 C17.98 10.12 18.58 9.07 18.58 7.77 c3.29 3.29 2.79 7.05 2.79 7.05 c0 3.29 -3.26 5.64 -8.43 5.64 H9.17 a5.17 5.17 0 0 1 -5.16 -5.17 a5.17 5.17 0 0 1 2.94 -4.67 A3.76 3.76 0 0 1 5.45 9.18' }),
      new SvgPrimitiveNode('path', { d: 'M5.06 6.36 L2.6 7.3 c0.18 0.94 1 1.88 2.85 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M5.07 6.36 l0.55 0.8 A1.6 1.6 0 0 1 5.45 9.18' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 17.64 h1.41 c2.08 0 4.7 -2.62 4.7 -4.7 h-6.11 a2.35 2.35 0 0 0 0 4.7' }),
      new SvgPrimitiveNode('path', { d: 'M8.48 6.6 h0.12' }),
      new SvgPrimitiveNode('path', { d: 'M8.72 6.6 a0.24 0.24 0 1 0 -0.47 0 a0.24 0.24 0 0 0 0.47 0 Z' }),
    ],
  }),

  // AN-57 — 参考: icons0.dev (lucide-lab/hedgehog)
  new SvgIconAsset({
    id: 'creature-i4-forest-hedgehog',
    specimenCode: 'AN-57',
    nameJa: '森のハリネズミ',
    nameEn: 'Forest Hedgehog',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['ハリネズミ', '小動物', '森', 'hedgehog', 'animal'],
    description: '丸い背中にとげとげの針をまとった愛らしい森のハリネズミSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.54 15.76 c2.63 0 4.7 -2.07 4.7 -4.7 c3.1 0 5.64 2.54 5.64 5.64 a3.76 3.76 0 0 0 3.76 3.76 h-7.52 c-1.03 0 -2.44 -0.56 -3.2 -1.32 z v-0.94' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 11.06 L3.54 7.96 L6.08 7.3 l0.09 -2.63 l2.54 0.56 l1.22 -2.44 L12 4.48 l2.07 -1.69 l1.22 2.44 l2.54 -0.56 l0.09 2.63 l2.54 0.66 l-1.13 2.35 L21.4 12 l-2.07 1.69 l1.13 2.35 l-2.82 0.66' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 16.7 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 15.76 c2.63 0 4.7 -2.07 4.7 -4.7 c3.1 0 5.64 2.54 5.64 5.64 a3.76 3.76 0 0 0 3.76 3.76 h-7.52 c-1.03 0 -2.44 -0.56 -3.2 -1.32 z v-0.94' }),
    ],
  }),

  // AN-58 — 参考: icons0.dev (hugeicons/camel)
  new SvgIconAsset({
    id: 'creature-i4-desert-camel',
    specimenCode: 'AN-58',
    nameJa: '砂漠の旅ラクダ',
    nameEn: 'Desert Caravan Camel',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['ラクダ', '砂漠', 'キャラバン', 'camel', 'desert'],
    description: '背中のこぶと長い脚で砂丘を悠然と歩む旅ラクダSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 13.62 V19.52 H8.71 l1.41 -1.88 l-0.94 -4.23 C6.36 13.41 4.95 10.12 4.95 8.24 H3.54 a0.94 0.94 0 0 1 -0.94 -0.94 a1.88 1.88 0 0 1 1.88 -1.88 h1.41 l0.25 -0.38 a1.17 1.17 0 0 1 1.95 1.3 L7.77 6.83 c-0.16 0.63 -0.19 1.97 0.94 2.35 c0.63 0.16 1.97 0 2.35 -1.88 c0.47 -1.41 1.41 -3.76 3.29 -3.76 c1.52 0 1.81 2.15 3.6 3.72 c0.85 0.74 1.57 1.72 1.57 2.84 V19.52 h-2.82 l0.94 -1.88 l-0.47 -3.54 c-1.6 0.49 -3.72 0.39 -5.17 -0.48' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 13.62 c-0.65 -0.39 -0.94 -0.84 -0.94 -1.15' }),
      new SvgPrimitiveNode('path', { d: 'M12 13.62 V19.52 H8.71 l1.41 -1.88 l-0.94 -4.23 C6.36 13.41 4.95 10.12 4.95 8.24 H3.54 a0.94 0.94 0 0 1 -0.94 -0.94 a1.88 1.88 0 0 1 1.88 -1.88 h1.41 l0.25 -0.38 a1.17 1.17 0 0 1 1.95 1.3 L7.77 6.83 c-0.16 0.63 -0.19 1.97 0.94 2.35 c0.63 0.16 1.97 0 2.35 -1.88 c0.47 -1.41 1.41 -3.76 3.29 -3.76 c1.52 0 1.81 2.15 3.6 3.72 c0.85 0.74 1.57 1.72 1.57 2.84 V19.52 h-2.82 l0.94 -1.88 l-0.47 -3.54 c-1.6 0.49 -3.72 0.39 -5.17 -0.48' }),
      new SvgPrimitiveNode('path', { d: 'M18.86 8.24 S21.4 8.71 21.4 12' }),
    ],
  }),

  // AN-59 — 参考: icons0.dev (icon-park-outline/koala-bear)
  new SvgIconAsset({
    id: 'creature-i4-eucalyptus-koala',
    specimenCode: 'AN-59',
    nameJa: 'ユーカリのコアラ',
    nameEn: 'Eucalyptus Koala',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['コアラ', '動物', '癒し', 'koala', 'cute'],
    description: 'ふさふさの大きな丸耳と丸い鼻が愛らしいユーカリのコアラSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12.94, r: 7.05 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12.94, r: 7.05 }),
      new SvgPrimitiveNode('path', { d: 'M10.59 15.55 C10.59 14.66 12 12 12 12 s1.41 2.66 1.41 3.55 C13.41 16.45 12.78 17.17 12 17.17 s-1.41 -0.72 -1.41 -1.62 Z' }),
      new SvgPrimitiveNode('circle', { cx: 8.73, cy: 11.76, r: 0.94 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.31, cy: 11.76, r: 0.94 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M8.71 6.33 C8.06 5.2 4.71 3.58 3.23 5.09 C2.61 5.62 2.12 7.98 3.41 11.53 L5.42 10.11' }),
      new SvgPrimitiveNode('path', { d: 'M15.29 6.33 c0.65 -1.13 4 -2.74 5.48 -1.23 c0.63 0.52 1.11 2.89 -0.18 6.44 L18.58 10.11' }),
    ],
  }),

  // AN-60 — 参考: icons0.dev (lucide-lab/cat-big)
  new SvgIconAsset({
    id: 'creature-i4-savanna-leopard',
    specimenCode: 'AN-60',
    nameJa: 'サバンナのヒョウ大猫',
    nameEn: 'Savanna Big Cat',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['ヒョウ', '猛獣', 'ネコ科', 'leopard', 'bigcat'],
    description: '凛々しいヒゲと鋭い瞳を備えたサバンナのネコ科猛獣SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.42 12.94 a4.7 4.7 0 1 0 6.39 6.77 l2.82 -3.38 A0.94 0.94 0 0 0 13.88 14.82 h-3.76 a0.94 0.94 0 0 0 -0.75 1.5 l2.82 3.38 A4.7 4.7 0 1 0 18.58 12.94 h2.82 c0 -1.13 -0.38 -2.26 -0.94 -3.2 a2.82 2.82 0 0 0 -5.45 -4.98 l-0.94 0.94 a6.58 3.76 0 0 0 -4.14 0 l-0.94 -0.94 A2.82 2.82 0 0 0 3.54 9.74 c-0.56 0.94 -0.94 2.07 -0.94 3.2 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.64 6.58 l0.47 0.47' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 7.3 l-0.47 0.47' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 12.94 a4.7 4.7 0 1 0 6.39 6.77 l2.82 -3.38 A0.94 0.94 0 0 0 13.88 14.82 h-3.76 a0.94 0.94 0 0 0 -0.75 1.5 l2.82 3.38 A4.7 4.7 0 1 0 18.58 12.94 h2.82 c0 -1.13 -0.38 -2.26 -0.94 -3.2 a2.82 2.82 0 0 0 -5.45 -4.98 l-0.94 0.94 a6.58 3.76 0 0 0 -4.14 0 l-0.94 -0.94 A2.82 2.82 0 0 0 3.54 9.74 c-0.56 0.94 -0.94 2.07 -0.94 3.2 Z' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 11.06 v-0.47' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 11.06 v-0.47' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 17.64 H2.6' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 17.64 h2.82' }),
    ],
  }),

  // AN-61 — 参考: icons0.dev (lucide-lab/horse-head)
  new SvgIconAsset({
    id: 'creature-i4-stallion-head',
    specimenCode: 'AN-61',
    nameJa: '凛々しい駿馬ヘッド',
    nameEn: 'Noble Stallion Head',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['馬', 'ホース', 'たてがみ', 'horse', 'stallion'],
    description: '風になびくたてがみと力強い横顔を描く駿馬ヘッドSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11.53 12 H11.06' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 14.82 a3.76 3.76 0 0 0 3.76 3.76 h7.33 l0.28 0.28 a2.82 2.82 0 0 0 3.76 -4.19 L12 7.3 c0 -2.82 -0.94 -4.7 -0.94 -4.7 S8.24 3.54 8.24 7.3 c-3.76 0.94 -5.64 2.82 -5.64 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M6.49 17.45 S4.48 18.58 2.6 21.4' }),
    ],
  }),

  // AN-62 — 参考: icons0.dev (icon-park-outline/monkey)
  new SvgIconAsset({
    id: 'creature-i4-playful-monkey',
    specimenCode: 'AN-62',
    nameJa: 'やんちゃな森のお猿さん',
    nameEn: 'Playful Forest Monkey',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['サル', '猿', 'モンキー', 'monkey', 'primate'],
    description: '丸い耳と愛嬌たっぷりの表情が元気な森のお猿さんSVG。',
    nodes: [
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 15.29, rx: 7.05, ry: 5.64 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.92 10.59 a4.91 4.91 0 0 1 -0.56 -2.28 C6.36 5.41 8.89 3.07 12 3.07 s5.64 2.34 5.64 5.24 c0 0.82 -0.2 1.59 -0.56 2.28' }),
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 15.29, rx: 7.05, ry: 5.64 }),
      new SvgPrimitiveNode('path', { d: 'M15.06 16.64 c-1.72 1.72 -4.57 1.68 -6.35 -0.11' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 11.53 c-1.56 0 -2.82 -1.05 -2.82 -2.35 s1.26 -2.35 2.82 -2.35' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 11.53 c1.56 0 2.82 -1.05 2.82 -2.35 s-1.26 -2.35 -2.82 -2.35' }),
      new SvgPrimitiveNode('circle', { cx: 10.12, cy: 7.3, r: 0.94 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 13.88, cy: 7.3, r: 0.94 }, 'solidFill'),
    ],
  }),

  // AN-63 — 参考: icons0.dev (lucide-lab/spider-web)
  new SvgIconAsset({
    id: 'creature-i4-morning-cobweb',
    specimenCode: 'AN-63',
    nameJa: '朝露のクモの巣',
    nameEn: 'Morning Dew Cobweb',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['クモの巣', '蜘蛛', '幾何学', 'spider-web', 'cobweb'],
    description: '放射状の糸が精緻な同心円を描く朝露のクモの巣SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M16.7 14.73 V9.27 l-4.7 -2.44 l-4.7 2.44 v5.45 l4.7 2.44 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M20.46 16.89 V7.11 L12 2.6 L3.54 7.11 v9.78 l8.46 4.51 Z' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 17.45 L21.4 6.55' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 6.55 l18.8 10.9' }),
      new SvgPrimitiveNode('path', { d: 'M12 2.6 v18.8' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 14.73 V9.27 l-4.7 -2.44 l-4.7 2.44 v5.45 l4.7 2.44 Z' }),
    ],
  }),

  // AN-64 — 参考: icons0.dev (lucide-lab/owl)
  new SvgIconAsset({
    id: 'creature-i4-night-owl',
    specimenCode: 'AN-64',
    nameJa: '森の賢者フクロウ',
    nameEn: 'Wise Night Owl',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['フクロウ', '梟', '夜鳥', 'owl', 'bird'],
    description: '大きな瞳と羽角で夜の森を見守る賢者フクロウSVG。',
    nodes: [
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 9.18, rx: 7.52, ry: 6.58 }, 'duotoneFill'),
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 9.18, rx: 7.52, ry: 6.58 }),
      new SvgPrimitiveNode('path', { d: 'M12 9.18 a3.76 3.76 0 1 1 7.52 0 v11.28 h-3.76 C9.56 20.46 4.48 15.38 4.48 9.18 a3.76 3.76 0 1 1 7.52 0 v0.94' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 9.18 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 9.18 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 20.46 a3.67 3.67 0 1 1 0 -7.33' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 18.96 V21.4' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 20.32 V21.4' }),
    ],
  }),

  // AN-65 — 参考: icons0.dev (icon-park-outline/hippo)
  new SvgIconAsset({
    id: 'creature-i4-river-hippo',
    specimenCode: 'AN-65',
    nameJa: '水辺の大きなカバ',
    nameEn: 'River Hippopotamus',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['カバ', '河馬', '水辺', 'hippo', 'animal'],
    description: 'おおらかな口元と小さな耳が親しみやすい水辺のカバSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.01, y: 12.47, width: 15.98, height: 8.46, rx: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.01, y: 12.47, width: 15.98, height: 8.46, rx: 2.82 }),
      new SvgPrimitiveNode('circle', { cx: 8.71, cy: 16.7, r: 1.41 }),
      new SvgPrimitiveNode('circle', { cx: 15.29, cy: 16.7, r: 1.41 }),
      new SvgPrimitiveNode('path', { d: 'M5.89 9.65 a2.82 2.82 0 0 1 2.82 -2.82 h6.58 a2.82 2.82 0 0 1 2.82 2.82 v2.82 H5.89 z' }),
      new SvgPrimitiveNode('circle', { cx: 10.12, cy: 9.65, r: 0.94 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 13.88, cy: 9.65, r: 0.94 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M9.18 3.07 a1.41 1.41 0 0 1 1.41 1.41 v2.35 h-2.82 V4.48 a1.41 1.41 0 0 1 1.41 -1.41 Z' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 3.07 a1.41 1.41 0 0 1 1.41 1.41 v2.35 h-2.82 V4.48 a1.41 1.41 0 0 1 1.41 -1.41 Z' }),
    ],
  }),

  // AN-66 — 参考: icons0.dev (icon-park-outline/sheep-zodiac)
  new SvgIconAsset({
    id: 'creature-i4-fluffy-sheep',
    specimenCode: 'AN-66',
    nameJa: 'もこもこ牧場のヒツジ',
    nameEn: 'Fluffy Meadow Sheep',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['ヒツジ', '羊', '牧場', 'sheep', 'wool'],
    description: '雲のようにふわふわな羊毛に包まれた愛らしい牧場のヒツジSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.07 7.3 c-0.7 -1.17 -0.94 -3.76 1.41 -4.23 c0.94 -0.07 1.65 0.24 2.82 1.41 l5.17 5.64 l-1.41 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M9.65 7.3 c-1.91 0.33 -5.64 1.88 -5.17 6.58 c0.24 1.41 0.87 2.79 2.35 4.23 v2.35' }),
      new SvgPrimitiveNode('path', { d: 'M14.35 8.71 c1.98 -0.2 6.26 0.21 7.05 3.76 c0.26 0.87 0.03 3.36 -2.35 6.11 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M16.23 20.46 c0 -1.82 -1.6 -2.82 -3.29 -2.82 s-3.29 1 -3.29 2.82' }),
    ],
  }),

  // AN-67 — 参考: icons0.dev (lucide-lab/pig-head)
  new SvgIconAsset({
    id: 'creature-i4-farm-piglet',
    specimenCode: 'AN-67',
    nameJa: '牧場のこぶたフェイス',
    nameEn: 'Farm Piglet Face',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['ブタ', 'こぶた', '牧場', 'pig', 'farm'],
    description: 'まんまるな鼻と垂れ耳がほほえましい牧場のこぶたSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M13.88 21.4 a3.76 3.76 0 1 0 -1.88 -7 A3.76 3.76 0 1 0 10.12 21.4 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.64 17.55 c1.69 -0.85 2.82 -2.35 2.82 -4.79 c0 -1.69 -0.47 -3.2 -1.41 -4.61 c1.41 -0.28 2.35 -1.41 2.35 -2.82 V3.54 h-2.82 c-1.22 0 -2.26 0.75 -2.63 1.88 a9.4 9.4 0 0 0 -7.9 0 C7.68 4.29 6.64 3.54 5.42 3.54 H2.6 v1.88 a2.82 2.82 0 0 0 2.35 2.73 C4.01 9.46 3.54 11.06 3.54 12.75 c0 2.44 1.13 3.95 2.82 4.79' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 13.87 v-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 13.87 v-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 21.4 a3.76 3.76 0 1 0 -1.88 -7 A3.76 3.76 0 1 0 10.12 21.4 Z' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 17.64 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 17.64 h0.01' }),
    ],
  }),

  // AN-68 — 参考: icons0.dev (icon-park-outline/pigeon)
  new SvgIconAsset({
    id: 'creature-i4-peace-pigeon',
    specimenCode: 'AN-68',
    nameJa: '平和の白いハト',
    nameEn: 'Peace White Pigeon',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['ハト', '鳩', '平和', 'pigeon', 'dove'],
    description: 'ふわりと翼を休める穏やかなシルエットの白いハトSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8.36 13.85 C4.48 11.8 2.84 14.91 2.6 16.58 c1.88 0 4.08 1.37 5.04 2.74 c1.73 2.19 4.4 1.67 5.52 1.14 c3.46 -1.83 4.64 -1.67 4.8 -1.37 c0.19 1.46 0.72 1.83 0.96 1.83 c1.73 0.18 2.32 -1.9 2.4 -2.97 c0.38 -4.38 -0.64 -4.56 -1.2 -4.11 c-2.3 2.74 -3.68 3.27 -4.08 3.19 c-1.73 -0.37 -1.52 -1.06 -1.2 -1.37 C17.91 13.12 17.88 7.46 17.48 4.95 c-1.15 2.74 -3.04 3.88 -3.84 4.11 c-4.8 1.28 -5.52 3.73 -5.28 4.79' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.3 12.94 c-0.49 -0.84 -1.01 -2.61 0.94 -4.81 c0.57 -0.54 1.32 -1.24 2.69 -1.61 C12.4 5.83 13.13 4.72 12.15 3.07 C12.88 3.53 14.35 5.28 14.35 8.58' }),
      new SvgPrimitiveNode('path', { d: 'M8.36 13.85 C4.48 11.8 2.84 14.91 2.6 16.58 c1.88 0 4.08 1.37 5.04 2.74 c1.73 2.19 4.4 1.67 5.52 1.14 c3.46 -1.83 4.64 -1.67 4.8 -1.37 c0.19 1.46 0.72 1.83 0.96 1.83 c1.73 0.18 2.32 -1.9 2.4 -2.97 c0.38 -4.38 -0.64 -4.56 -1.2 -4.11 c-2.3 2.74 -3.68 3.27 -4.08 3.19 c-1.73 -0.37 -1.52 -1.06 -1.2 -1.37 C17.91 13.12 17.88 7.46 17.48 4.95 c-1.15 2.74 -3.04 3.88 -3.84 4.11 c-4.8 1.28 -5.52 3.73 -5.28 4.79' }),
      new SvgPrimitiveNode('circle', { cx: 6.36, cy: 15.48, r: 0.94 }, 'solidFill'),
    ],
  }),

  // AN-69 — 参考: icons0.dev (icon-park-outline/chicken)
  new SvgIconAsset({
    id: 'creature-i4-morning-rooster',
    specimenCode: 'AN-69',
    nameJa: '朝の元気なニワトリ',
    nameEn: 'Morning Farm Rooster',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['ニワトリ', '鶏', '朝', 'chicken', 'rooster'],
    description: '立派なトサカと丸いフォルムが元気な朝のニワトリSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.03 12.48 C5.91 12.61 4.48 14.19 4.48 15.76 c0 1.65 0.73 2.35 1.41 2.82 s1.75 0.94 2.64 0.94 S14.12 19.99 16.23 19.52 s2.35 -0.94 3.29 -1.88 c0.51 -0.51 0.88 -1.22 1.12 -1.77 a10.58 10.58 0 0 0 0.55 -1.65 c0.17 -0.67 0.34 -1.64 0.2 -2.46 c-0.23 -1.41 -0.94 -2.35 -3.29 -3.52 c-2.16 -1.08 -4.06 -0.57 -4.35 -0.48 l-0.08 0.03 c-0.38 0.13 -3.41 1.22 -4.7 2.1 c-1.32 0.9 -2.8 2.44 -2.93 2.58 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.63 8 a5.03 5.03 0 0 0 -0.8 -0.6 l-0.69 -0.41 a6.25 6.25 0 0 0 -2.07 -0.78 l-0.25 -0.05 a12.74 12.74 0 0 1 -3.78 -1.34 a1.31 1.31 0 1 0 -1.39 1.6 A10.72 10.72 0 0 1 10.59 9.01' }),
      new SvgPrimitiveNode('path', { d: 'M6.03 12.48 C5.91 12.61 4.48 14.19 4.48 15.76 c0 1.65 0.73 2.35 1.41 2.82 s1.75 0.94 2.64 0.94 S14.12 19.99 16.23 19.52 s2.35 -0.94 3.29 -1.88 c0.51 -0.51 0.88 -1.22 1.12 -1.77 a10.58 10.58 0 0 0 0.55 -1.65 c0.17 -0.67 0.34 -1.64 0.2 -2.46 c-0.23 -1.41 -0.94 -2.35 -3.29 -3.52 c-2.16 -1.08 -4.06 -0.57 -4.35 -0.48 l-0.08 0.03 c-0.38 0.13 -3.41 1.22 -4.7 2.1 c-1.32 0.9 -2.8 2.44 -2.93 2.58 z' }),
      new SvgPrimitiveNode('path', { d: 'M3.59 10.12 a1.31 1.31 0 1 1 1.39 -1.6 a12.74 12.74 0 0 0 3.78 1.34 l0.25 0.05 c0.73 0.13 1.43 0.4 2.07 0.78 l0.69 0.41 a5.03 5.03 0 0 1 1.22 1.03 l0.19 0.22 a3.1 3.1 0 0 1 0.72 2.43 l-0.01 0.1 a2.8 2.8 0 0 1 -0.77 1.58 l-0.22 0.22 a3.13 3.13 0 0 1 -2.76 0.9 a3.92 3.92 0 0 1 -2.08 -1.05 l-0.35 -0.34 a4.37 4.37 0 0 1 -0.72 -0.91 l-1.02 -1.72 l-0.3 -0.6 a10.72 10.72 0 0 0 -2.09 -2.87' }),
    ],
  }),

  // =========================================================================
  // 乗り物・マップ (MB-35 〜 MB-59: 25点)
  // =========================================================================

  // MB-35 — 参考: icons0.dev (lucide/car-front)
  new SvgIconAsset({
    id: 'mob-i4-car-front',
    specimenCode: 'MB-35',
    nameJa: 'フロントビュー乗用車',
    nameEn: 'Front View Sedan Car',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['正面車', 'マイカー', 'ドライブ', 'car-front', 'drive'],
    description: 'ヘッドライトとグリルを正面から捉えたスタイリッシュ乗用車SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 10.12, width: 16.92, height: 7.52, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.74 7.52 l-1.88 1.88 l-1.41 -3.48 A1.88 1.88 0 0 0 15.43 5.42 H8.62 a1.88 1.88 0 0 0 -1.79 1.18 L5.42 10.12 L3.54 8.24' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 13.88 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 13.88 h0.01' }),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 10.12, width: 16.92, height: 7.52, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M5.42 17.64 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 17.64 v1.88' }),
    ],
  }),

  // MB-36 — 参考: icons0.dev (lucide/car-taxi-front)
  new SvgIconAsset({
    id: 'mob-i4-city-taxi',
    specimenCode: 'MB-36',
    nameJa: '配車シティタクシー',
    nameEn: 'City Dispatch Taxi',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['タクシー', '配車', '送迎', 'taxi', 'cab'],
    description: '屋根に行灯サインを載せた配車アプリ定番のタクシーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 10.12, width: 16.92, height: 7.52, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.12 2.6 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 8.24 l-1.88 1.88 l-1.41 -3.48 A1.88 1.88 0 0 0 15.43 5.42 H8.62 a1.88 1.88 0 0 0 -1.79 1.18 L5.42 10.12 L3.54 8.24' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 13.88 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 13.88 h0.01' }),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 10.12, width: 16.92, height: 7.52, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M5.42 17.64 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 17.64 v1.88' }),
    ],
  }),

  // MB-37 — 参考: icons0.dev (lucide/bus-front)
  new SvgIconAsset({
    id: 'mob-i4-shuttle-bus',
    specimenCode: 'MB-37',
    nameJa: 'シャトルバス正面',
    nameEn: 'Shuttle Bus Front',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['シャトルバス', '高速バス', '送迎', 'bus-front', 'shuttle'],
    description: '大きなフロントガラスを備えた観光・空港シャトルバスSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.48, y: 3.54, width: 15.04, height: 15.04, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 6.36 L2.6 7.3' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 6.36 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 7.3 l-1.88 -0.94' }),
      new SvgPrimitiveNode('rect', { x: 4.48, y: 3.54, width: 15.04, height: 15.04, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M4.48 11.06 h15.04' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 14.82 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 14.82 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 18.58 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 20.46 v-1.88' }),
    ],
  }),

  // MB-38 — 参考: icons0.dev (lucide/train-track)
  new SvgIconAsset({
    id: 'mob-i4-railway-track',
    specimenCode: 'MB-38',
    nameJa: '鉄道レール線路',
    nameEn: 'Railway Train Track',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['線路', '鉄道', 'レール', 'track', 'railway'],
    description: '斜めに伸びる2本のレールと枕木で鉄道路線を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 16.7 L16.7 2.6' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 13.88 l7.52 7.52' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 11.06 l7.52 7.52' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 8.24 l7.52 7.52' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 5.42 l7.52 7.52' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 l7.52 7.52' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 21.4 L21.4 7.3' }),
    ],
  }),

  // MB-39 — 参考: icons0.dev (lucide/plane-takeoff)
  new SvgIconAsset({
    id: 'mob-i4-flight-takeoff',
    specimenCode: 'MB-39',
    nameJa: '離陸フライト出発',
    nameEn: 'Flight Plane Takeoff',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['離陸', '出発便', 'フライト', 'takeoff', 'departure'],
    description: '滑走路から大空へ角度をつけて舞い上がる出発フライトSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.7 17.08 L4.48 16.7 l-1.88 -3.76 l1.03 -0.52 a1.88 1.88 0 0 1 1.69 0 l0.16 0.09 a1.88 1.88 0 0 0 1.69 0 L8.24 12 L5.42 6.36 l0.85 -0.42 a1.88 1.88 0 0 1 1.96 0.19 l3.78 2.82 a1.88 1.88 0 0 0 1.97 0.19 l3.94 -1.94 a2.26 2.26 0 0 1 1.63 -0.16 L20.46 7.3 a1.32 1.32 0 0 1 0.82 1.87 l-0.36 0.71 c-0.22 0.43 -0.56 0.79 -1.01 1.02 L7.85 16.89 a1.88 1.88 0 0 1 -1.15 0.17 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 21.4 h18.8' }),
      new SvgPrimitiveNode('path', { d: 'M6.7 17.08 L4.48 16.7 l-1.88 -3.76 l1.03 -0.52 a1.88 1.88 0 0 1 1.69 0 l0.16 0.09 a1.88 1.88 0 0 0 1.69 0 L8.24 12 L5.42 6.36 l0.85 -0.42 a1.88 1.88 0 0 1 1.96 0.19 l3.78 2.82 a1.88 1.88 0 0 0 1.97 0.19 l3.94 -1.94 a2.26 2.26 0 0 1 1.63 -0.16 L20.46 7.3 a1.32 1.32 0 0 1 0.82 1.87 l-0.36 0.71 c-0.22 0.43 -0.56 0.79 -1.01 1.02 L7.85 16.89 a1.88 1.88 0 0 1 -1.15 0.17 Z' }),
    ],
  }),

  // MB-40 — 参考: icons0.dev (lucide/plane-landing)
  new SvgIconAsset({
    id: 'mob-i4-flight-landing',
    specimenCode: 'MB-40',
    nameJa: '着陸フライト到着',
    nameEn: 'Flight Plane Landing',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['着陸', '到着便', '空港', 'landing', 'arrival'],
    description: '滑走路へ向かって緩やかに降下する到着フライトSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.26 10.84 L2.6 9.18 l1.88 -4.23 l1.03 0.52 c0.52 0.26 0.85 0.79 0.85 1.36 s0.33 1.1 0.85 1.36 L8.24 8.71 l2.82 -5.64 l0.99 0.5 a1.88 1.88 0 0 1 1.02 1.43 l0.68 5.08 a1.88 1.88 0 0 0 1.02 1.43 l4.14 2.07 c0.39 0.21 0.73 0.52 0.95 0.9 l0.56 0.97 c0.46 0.83 -0.06 1.86 -1 1.97 l-1.11 0.14 c-0.44 0.06 -0.89 -0.02 -1.29 -0.23 L4.75 11.2 a1.88 1.88 0 0 1 -0.49 -0.36' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 21.4 h18.8' }),
      new SvgPrimitiveNode('path', { d: 'M4.26 10.84 L2.6 9.18 l1.88 -4.23 l1.03 0.52 c0.52 0.26 0.85 0.79 0.85 1.36 s0.33 1.1 0.85 1.36 L8.24 8.71 l2.82 -5.64 l0.99 0.5 a1.88 1.88 0 0 1 1.02 1.43 l0.68 5.08 a1.88 1.88 0 0 0 1.02 1.43 l4.14 2.07 c0.39 0.21 0.73 0.52 0.95 0.9 l0.56 0.97 c0.46 0.83 -0.06 1.86 -1 1.97 l-1.11 0.14 c-0.44 0.06 -0.89 -0.02 -1.29 -0.23 L4.75 11.2 a1.88 1.88 0 0 1 -0.49 -0.36' }),
    ],
  }),

  // MB-41 — 参考: icons0.dev (lucide/map-pinned)
  new SvgIconAsset({
    id: 'mob-i4-map-pinned',
    specimenCode: 'MB-41',
    nameJa: '現在地ピン留めマップ',
    nameEn: 'Pinned Map Location',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['現在地', 'ピン留め', 'スポット', 'map-pinned', 'spot'],
    description: '地図シートの上に目的地ピンを確実に立てたロケーションSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M17.64 8.24 c0 3.4 -3.64 6.98 -5.07 8.27 a0.94 0.94 0 0 1 -1.14 0 C10 15.22 6.36 11.64 6.36 8.24 a5.64 5.64 0 0 1 11.28 0' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.64 8.24 c0 3.4 -3.64 6.98 -5.07 8.27 a0.94 0.94 0 0 1 -1.14 0 C10 15.22 6.36 11.64 6.36 8.24 a5.64 5.64 0 0 1 11.28 0' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 8.24, r: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M8.91 13.88 h-3.49 a0.94 0.94 0 0 0 -0.89 0.64 l-1.88 5.64 A0.94 0.94 0 0 0 3.54 21.4 h16.92 a0.94 0.94 0 0 0 0.89 -1.24 l-1.88 -5.64 a0.94 0.94 0 0 0 -0.89 -0.64 h-3.49' }),
    ],
  }),

  // MB-42 — 参考: icons0.dev (lucide/map-pin-check)
  new SvgIconAsset({
    id: 'mob-i4-checkin-pin',
    specimenCode: 'MB-42',
    nameJa: 'チェックイン完了ピン',
    nameEn: 'Check-in Verified Pin',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['チェックイン', '到着完了', '訪問済', 'checkin', 'pin'],
    description: 'チェックマークを添えたスポット到着・チェックイン完了SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 10.12, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M18.98 12.88 c0.34 -0.91 0.54 -1.84 0.54 -2.76 a7.52 7.52 0 0 0 -15.04 0 c0 4.69 5.21 9.58 6.96 11.09 a0.94 0.94 0 0 0 1.13 0 a30.08 30.08 0 0 0 0.76 -0.68' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 10.12, r: 2.82 }),
      new SvgPrimitiveNode('path', { d: 'M15.04 16.92 l1.88 1.88 l3.76 -3.76' }),
    ],
  }),

  // MB-43 — 参考: icons0.dev (lucide/map-pin-plus)
  new SvgIconAsset({
    id: 'mob-i4-add-spot-pin',
    specimenCode: 'MB-43',
    nameJa: '新規スポット登録ピン',
    nameEn: 'Add Map Spot Pin',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['スポット追加', 'お気に入り場所', '登録', 'pin-plus', 'add'],
    description: 'プラス記号を添えた新しい目的地・経由地登録ピンSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 10.12, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.44 11.16 A6.58 6.58 0 0 0 19.52 10.12 a7.52 7.52 0 0 0 -15.04 0 c0 4.69 5.21 9.58 6.96 11.09 a0.94 0.94 0 0 0 1.13 0 a30.08 30.08 0 0 0 0.77 -0.69' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 10.12, r: 2.82 }),
      new SvgPrimitiveNode('path', { d: 'M15.76 17.64 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 14.82 v5.64' }),
    ],
  }),

  // MB-44 — 参考: icons0.dev (lucide/map-pin-house)
  new SvgIconAsset({
    id: 'mob-i4-home-address-pin',
    specimenCode: 'MB-44',
    nameJa: '自宅・拠点アドレスピン',
    nameEn: 'Home Address Pin',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['自宅住所', '拠点', '配送先', 'home-pin', 'address'],
    description: '家のシルエットを収めた自宅・マイホーム登録マップピンSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 10.12, cy: 10.12, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.82 21.4 a0.94 0.94 0 0 1 -0.94 -0.94 v-3.76 a0.94 0.94 0 0 1 0.42 -0.78 l2.82 -1.88 a0.94 0.94 0 0 1 1.04 0 l2.82 1.88 A0.94 0.94 0 0 1 21.4 16.7 v3.76 a0.94 0.94 0 0 1 -0.94 0.94 z' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 10.12 a7.52 7.52 0 0 0 -15.04 0 c0 4.69 5.21 9.58 6.96 11.09 a0.94 0.94 0 0 0 0.56 0.19' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 21.4 v-2.82' }),
      new SvgPrimitiveNode('circle', { cx: 10.12, cy: 10.12, r: 2.82 }),
    ],
  }),

  // MB-45 — 参考: icons0.dev (lucide/route)
  new SvgIconAsset({
    id: 'mob-i4-optimal-route',
    specimenCode: 'MB-45',
    nameJa: '最適ルート経路案内',
    nameEn: 'Optimal Route Path',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['ルート案内', '経路検索', '最適経路', 'route', 'path'],
    description: '出発点から目的地までS字に結ぶナビゲーション経路SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 6.36, cy: 18.58, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 6.36, cy: 18.58, r: 2.82 }),
      new SvgPrimitiveNode('path', { d: 'M9.18 18.58 h7.99 a3.29 3.29 0 0 0 0 -6.58 h-10.34 a3.29 3.29 0 0 1 0 -6.58 H14.82' }),
      new SvgPrimitiveNode('circle', { cx: 17.64, cy: 5.42, r: 2.82 }),
    ],
  }),

  // MB-46 — 参考: icons0.dev (lucide/locate-fixed)
  new SvgIconAsset({
    id: 'mob-i4-gps-locate',
    specimenCode: 'MB-46',
    nameJa: 'GPS現在地ロック測位',
    nameEn: 'GPS Locate Fixed',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['現在地測位', 'GPS照準', '位置情報', 'gps', 'locate'],
    description: '精密な十字ターゲットで現在座標をロックするGPS測位SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 6.58 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 12 h2.82' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 12 h2.82' }),
      new SvgPrimitiveNode('path', { d: 'M12 2.6 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M12 18.58 v2.82' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 6.58 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 2.82 }),
    ],
  }),

  // MB-47 — 参考: icons0.dev (lucide/signpost-big)
  new SvgIconAsset({
    id: 'mob-i4-road-directions',
    specimenCode: 'MB-47',
    nameJa: '分岐案内ロードサイン',
    nameEn: 'Branching Road Sign',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['案内標識', '分岐', '観光案内', 'signpost', 'directions'],
    description: '左右2方向へ指し示す分かりやすい道路分岐標識SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.12 9.18 H4.48 L2.6 7.3 l1.88 -1.88 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 5.42 h5.64 l1.88 1.88 l-1.88 1.88 h-5.64' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 21.4 V4.48 a1.88 1.88 0 1 1 3.76 0 v16.92' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 21.4 h7.52' }),
    ],
  }),

  // MB-48 — 参考: icons0.dev (lucide/parking-meter)
  new SvgIconAsset({
    id: 'mob-i4-parking-meter',
    specimenCode: 'MB-48',
    nameJa: 'コインパーキング精算機',
    nameEn: 'Street Parking Meter',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['パーキングメーター', '駐車料金', '路上駐車', 'parking', 'meter'],
    description: '時間表示ダイヤルを備えた街角のパーキングメーターSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M15.09 18.58 a0.94 0.94 0 0 0 0.89 -0.64 l2.23 -6.57 a6.58 6.58 0 1 0 -12.41 0 l2.23 6.57 a0.94 0.94 0 0 0 0.89 0.64 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11.06 14.82 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M12 12 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M12 18.58 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M15.09 18.58 a0.94 0.94 0 0 0 0.89 -0.64 l2.23 -6.57 a6.58 6.58 0 1 0 -12.41 0 l2.23 6.57 a0.94 0.94 0 0 0 0.89 0.64 z' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 9.18 a2.82 2.82 0 1 1 5.64 0' }),
    ],
  }),

  // MB-49 — 参考: icons0.dev (lucide/gauge)
  new SvgIconAsset({
    id: 'mob-i4-speedometer',
    specimenCode: 'MB-49',
    nameJa: '車両スピードメーター',
    nameEn: 'Vehicle Speedometer',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['スピードメーター', '速度計', 'ドライブ', 'gauge', 'speed'],
    description: '指針が軽快に振れるコックピット速度計・タコメーターSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11.28 13.16 l3.76 -3.76' }),
      new SvgPrimitiveNode('path', { d: 'M3.86 18.58 a9.4 9.4 0 1 1 16.28 0' }),
    ],
  }),

  // MB-50 — 参考: icons0.dev (tabler/scooter)
  new SvgIconAsset({
    id: 'mob-i4-kick-scooter',
    specimenCode: 'MB-50',
    nameJa: '街乗りキックスクーター',
    nameEn: 'Urban Kick Scooter',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['キックボード', 'マイクロモビリティ', '街乗り', 'scooter', 'urban'],
    description: 'ラストワンマイル移動に便利なスマートキックスクーターSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.76 16.7 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 1 0 -3.76 0' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 16.7 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 1 0 -3.76 0' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 16.7 h4.7 a5.64 5.64 0 0 1 4.7 -4.7 V7.3 a1.88 1.88 0 0 0 -1.88 -1.88 h-0.94' }),
    ],
  }),

  // MB-51 — 参考: icons0.dev (tabler/scooter-electric)
  new SvgIconAsset({
    id: 'mob-i4-e-scooter',
    specimenCode: 'MB-51',
    nameJa: '電動キックボードEV',
    nameEn: 'Electric E-Scooter',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['電動キックボード', 'シェアモビリティ', 'EV', 'e-scooter', 'ev'],
    description: '稲妻マーク付きの次世代シェアリング電動キックボードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.76 16.7 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 1 0 -3.76 0' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 16.7 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 1 0 -3.76 0' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 16.7 h4.7 a5.64 5.64 0 0 1 4.7 -4.7 V7.3 a1.88 1.88 0 0 0 -1.88 -1.88 h-0.94' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 4.48 L8.24 8.24 h2.82 l-1.88 3.76' }),
    ],
  }),

  // MB-52 — 参考: icons0.dev (tabler/moped)
  new SvgIconAsset({
    id: 'mob-i4-delivery-moped',
    specimenCode: 'MB-52',
    nameJa: 'デリバリー原付スクーター',
    nameEn: 'Delivery City Moped',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['原付', 'スクーター', '宅配バイク', 'moped', 'delivery'],
    description: '街中を軽快に駆け抜けるフード配達・通勤スクーターSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.76 16.7 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 1 0 -3.76 0' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 15.76 v0.94 a1.88 1.88 0 0 0 3.76 0 v-4.7 H6.36 a2.82 2.82 0 0 0 -2.82 2.82 v0.94 h9.4 a5.64 5.64 0 0 1 4.7 -3.76 V7.3 a1.88 1.88 0 0 0 -1.88 -1.88 h-0.94' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 9.18 h2.82' }),
    ],
  }),

  // MB-53 — 参考: icons0.dev (tabler/camper)
  new SvgIconAsset({
    id: 'mob-i4-camper-van',
    specimenCode: 'MB-53',
    nameJa: '旅するキャンピングカー',
    nameEn: 'Roadtrip Camper Van',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['キャンピングカー', '車中泊', 'バンライフ', 'camper', 'vanlife'],
    description: 'ルーフバンクを備えた自由な車中泊旅のキャンピングカーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.42 17.64 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 0 0 -3.76 0' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 17.64 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 0 0 -3.76 0' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 17.64 H4.48 a0.94 0.94 0 0 1 -0.94 -0.94 V6.36 a1.88 1.88 0 0 1 1.88 -1.88 h11.28 a3.76 3.76 0 0 1 3.76 3.76 H3.54' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 17.64 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 17.64 h0.94 a0.94 0.94 0 0 0 0.94 -0.94 v-3.76 l-2.82 -4.7' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 12.94 h-6.58' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 8.24 v9.4' }),
    ],
  }),

  // MB-54 — 参考: icons0.dev (tabler/firetruck)
  new SvgIconAsset({
    id: 'mob-i4-fire-engine',
    specimenCode: 'MB-54',
    nameJa: '緊急はしご消防車',
    nameEn: 'Emergency Fire Engine',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['消防車', '緊急車両', 'レスキュー', 'firetruck', 'rescue'],
    description: '上部にはしごを搭載した緊急出動レスキュー消防車SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 16.7 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 1 0 -3.76 0' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 16.7 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 1 0 -3.76 0' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 17.64 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 17.64 h1.88 v-5.64 a4.7 4.7 0 0 0 -4.7 -4.7 h-0.94 l1.41 4.7 H20.46' }),
      new SvgPrimitiveNode('path', { d: 'M12 17.64 V7.3 h2.82' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 16.7 v-4.7 h8.46' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 9.18 l16.92 -5.64' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 12 V8.24' }),
    ],
  }),

  // MB-55 — 参考: icons0.dev (tabler/bus-stop)
  new SvgIconAsset({
    id: 'mob-i4-bus-stop',
    specimenCode: 'MB-55',
    nameJa: '街角のバス停標識',
    nameEn: 'City Bus Stop Sign',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['バス停', '停留所', '公共交通', 'bus-stop', 'transit'],
    description: '丸看板と時刻表パネルを備えた公共交通バス停留所SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 4.48 a0.94 0.94 0 0 1 0.94 -0.94 h1.88 a0.94 0.94 0 0 1 0.94 0.94 v3.76 a0.94 0.94 0 0 1 -0.94 0.94 H4.48 a0.94 0.94 0 0 1 -0.94 -0.94 z' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 16.7 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 1 0 -3.76 0' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 5.42 h6.58 c2.6 0 4.7 2.95 4.7 6.58 v4.7 h-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 16.7 H8.24' }),
      new SvgPrimitiveNode('path', { d: 'M15.04 4.7 l1.41 6.58 H21.4' }),
      new SvgPrimitiveNode('path', { d: 'M9.65 10.12 H16.7' }),
      new SvgPrimitiveNode('path', { d: 'M12 5.42 v4.7' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 9.18 v10.34' }),
    ],
  }),

  // MB-56 — 参考: icons0.dev (tabler/parachute)
  new SvgIconAsset({
    id: 'mob-i4-sky-parachute',
    specimenCode: 'MB-56',
    nameJa: '空中降下パラシュート',
    nameEn: 'Skydiving Parachute',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['パラシュート', 'スカイスポーツ', '空輸', 'parachute', 'sky'],
    description: '大きく開いたキャノピーで優雅に降下するパラシュートSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M21.4 12 a9.4 9.4 0 1 0 -18.8 0' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 12 c0 -1.56 -1.37 -2.82 -3.05 -2.82 c-1.69 0 -3.05 1.26 -3.05 2.82 c0 -1.56 -1.48 -2.82 -3.29 -2.82 s-3.29 1.26 -3.29 2.82 c0 -1.56 -1.37 -2.82 -3.05 -2.82 C3.96 9.18 2.6 10.44 2.6 12' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 12 l9.4 9.4 l-3.29 -9.4' }),
      new SvgPrimitiveNode('path', { d: 'M15.29 12 L12 21.4 l9.4 -9.4' }),
    ],
  }),

  // MB-57 — 参考: icons0.dev (tabler/speedboat)
  new SvgIconAsset({
    id: 'mob-i4-speed-boat',
    specimenCode: 'MB-57',
    nameJa: '快速スピードボート',
    nameEn: 'Fast Speedboat',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['スピードボート', 'モーターボート', '海上', 'speedboat', 'marine'],
    description: '流麗な船体で海面を軽快に疾走するスピードボートSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M2.6 16.7 h13.54 a2.82 2.82 0 0 0 2.35 -1.26 L21.4 11.06 h-5.86 a3.76 3.76 0 0 0 -1.4 0.27 l-3.35 1.33 a3.76 3.76 0 0 1 -1.4 0.27 H4.01 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.6 16.7 h13.54 a2.82 2.82 0 0 0 2.35 -1.26 L21.4 11.06 h-5.86 a3.76 3.76 0 0 0 -1.4 0.27 l-3.35 1.33 a3.76 3.76 0 0 1 -1.4 0.27 H4.01 z' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 12.94 l1.41 -4.7' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 8.24 h7.52 l1.88 2.82' }),
    ],
  }),

  // MB-58 — 参考: icons0.dev (tabler/kayak)
  new SvgIconAsset({
    id: 'mob-i4-river-kayak',
    specimenCode: 'MB-58',
    nameJa: '渓流パドルカヤック',
    nameEn: 'River Paddle Kayak',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['カヤック', 'カヌー', 'アウトドア', 'kayak', 'paddle'],
    description: 'ダブルパドルと細身艇体で清流を進むレジャーカヤックSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M21.4 3.07 C12.02 5.51 4.83 10.54 2.6 21.4 c9.38 -2.44 16.57 -7.47 18.8 -18.33' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.75 6.75 a1.88 1.88 0 0 0 0 -2.66 L5.42 2.76 L2.76 5.42 l1.33 1.33 a1.88 1.88 0 0 0 2.66 0' }),
      new SvgPrimitiveNode('path', { d: 'M17.25 17.25 a1.88 1.88 0 0 0 0 2.66 L18.58 21.24 L21.24 18.58 l-1.33 -1.33 a1.88 1.88 0 0 0 -2.66 0' }),
      new SvgPrimitiveNode('path', { d: 'M6.83 6.83 l10.34 10.34' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 3.07 C12.02 5.51 4.83 10.54 2.6 21.4 c9.38 -2.44 16.57 -7.47 18.8 -18.33' }),
      new SvgPrimitiveNode('path', { d: 'M6.83 12.47 l4.7 4.7' }),
      new SvgPrimitiveNode('path', { d: 'M12.47 6.83 l4.7 4.7' }),
    ],
  }),

  // MB-59 — 参考: icons0.dev (tabler/road)
  new SvgIconAsset({
    id: 'mob-i4-highway-road',
    specimenCode: 'MB-59',
    nameJa: 'ハイウェイ幹線道路',
    nameEn: 'Perspective Highway Road',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['高速道路', 'ハイウェイ', 'ドライブ', 'road', 'highway'],
    description: '遠近パースと中央破線で広がるハイウェイ幹線道路SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 18.58 L8.24 5.42' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 5.42 l3.76 13.16' }),
      new SvgPrimitiveNode('path', { d: 'M12 8.24 V6.36' }),
      new SvgPrimitiveNode('path', { d: 'M12 12.94 v-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M12 17.64 v-1.88' }),
    ],
  }),

  // =========================================================================
  // ゲーム・ファンタジー (GM-67 〜 GM-90: 24点)
  // =========================================================================

  // GM-67 — 参考: icons0.dev (lucide/chess-king)
  new SvgIconAsset({
    id: 'game-i4-chess-king',
    specimenCode: 'GM-67',
    nameJa: 'チェス・キング王駒',
    nameEn: 'Chess King Piece',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['チェス', 'キング', '王将', 'chess', 'king'],
    description: '頭頂に十字冠を戴くチェス盤面の最高司令官キング駒SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.48 19.52 a1.88 1.88 0 0 1 1.88 -1.88 h11.28 a1.88 1.88 0 0 1 1.88 1.88 v0.94 a0.94 0.94 0 0 1 -0.94 0.94 H5.42 a0.94 0.94 0 0 1 -0.94 -0.94 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 19.52 a1.88 1.88 0 0 1 1.88 -1.88 h11.28 a1.88 1.88 0 0 1 1.88 1.88 v0.94 a0.94 0.94 0 0 1 -0.94 0.94 H5.42 a0.94 0.94 0 0 1 -0.94 -0.94 z' }),
      new SvgPrimitiveNode('path', { d: 'M7.02 17.64 l-0.94 -0.94 C4.81 15.46 3.54 13.96 3.54 12 a4.7 4.7 0 0 1 4.65 -4.7 c1.49 0 2.54 0.43 3.81 1.71 C13.27 7.73 14.32 7.3 15.81 7.3 A4.7 4.7 0 0 1 20.46 12 c0 1.96 -1.28 3.45 -2.54 4.7 l-0.94 0.94' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 4.48 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12 2.6 v6.41' }),
    ],
  }),

  // GM-68 — 参考: icons0.dev (lucide/bow-arrow)
  new SvgIconAsset({
    id: 'game-i4-hunter-bow',
    specimenCode: 'GM-68',
    nameJa: '狩人のロングボウ弓矢',
    nameEn: 'Hunter Longbow Arrow',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['弓矢', 'ロングボウ', '遠距離武器', 'bow', 'arrow'],
    description: '弦を引き絞り矢を番えたRPG定番のロングボウ武器SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.3 13.88 a1.6 1.6 0 0 0 -1.13 0.47 l-2.49 2.49 A0.47 0.47 0 0 0 4.01 17.64 H5.42 a0.94 0.94 0 0 1 0.94 0.94 v1.41 a0.47 0.47 0 0 0 0.8 0.33 L9.65 17.83 A1.6 1.6 0 0 0 10.12 16.7 v-1.88 a0.94 0.94 0 0 0 -0.94 -0.94 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.7 3.54 h3.76 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M18.18 11.14 a12.22 12.22 0 0 1 0.99 8.49 a1.1 1.1 0 0 1 -1.8 0.56 L13.88 16.7' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 10.12 L3.81 6.63 a1.1 1.1 0 0 1 0.56 -1.8 a12.22 12.22 0 0 1 8.49 0.99' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 13.88 a1.6 1.6 0 0 0 -1.13 0.47 l-2.49 2.49 A0.47 0.47 0 0 0 4.01 17.64 H5.42 a0.94 0.94 0 0 1 0.94 0.94 v1.41 a0.47 0.47 0 0 0 0.8 0.33 L9.65 17.83 A1.6 1.6 0 0 0 10.12 16.7 v-1.88 a0.94 0.94 0 0 0 -0.94 -0.94 z' }),
      new SvgPrimitiveNode('path', { d: 'M9.84 14.16 L20.46 3.54' }),
    ],
  }),

  // GM-69 — 参考: icons0.dev (lucide/hammer)
  new SvgIconAsset({
    id: 'game-i4-war-hammer',
    specimenCode: 'GM-69',
    nameJa: 'ドワーフ戦鎚ウォーハンマー',
    nameEn: 'Dwarf War Hammer',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['戦鎚', 'ハンマー', '鍛冶', 'hammer', 'weapon'],
    description: '重厚な打撃ヘッドを備えたクラフト＆戦闘用ウォーハンマーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.1 11.28 l-8.81 8.81 a0.94 0.94 0 0 1 -2.82 -2.82 L12 9.18' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 14.82 l3.76 -3.76' }),
      new SvgPrimitiveNode('path', { d: 'M20.21 10.81 l-1.8 -1.8 A1.88 1.88 0 0 1 18.58 8.4 v-0.32 a1.88 1.88 0 0 0 -0.55 -1.33 l-1.56 -1.56 A5.64 5.64 0 0 0 12.49 3.54 H9.18 l1.17 1.17 A5.64 5.64 0 0 1 12 8.7 V10.12 l1.88 1.88 h1.1 a1.88 1.88 0 0 1 1.33 0.55 L18.11 14.35' }),
    ],
  }),

  // GM-70 — 参考: icons0.dev (lucide/wrench)
  new SvgIconAsset({
    id: 'game-i4-mech-wrench',
    specimenCode: 'GM-70',
    nameJa: 'クラフト修理レンチ',
    nameEn: 'Craft Repair Wrench',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['修理', '装備強化', 'メカニック', 'wrench', 'repair'],
    description: '装備のメンテナンスや基地クラフトを表すメカニックレンチSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M14.54 6.64 a0.94 0.94 0 0 0 0 1.32 l1.5 1.5 a0.94 0.94 0 0 0 1.32 0 l2.92 -2.92 c0.3 -0.3 0.81 -0.21 0.92 0.2 a5.64 5.64 0 0 1 -7.76 6.63 l-7.44 7.44 a0.94 0.94 0 0 1 -2.82 -2.82 l7.44 -7.44 a5.64 5.64 0 0 1 6.63 -7.76 c0.41 0.11 0.51 0.62 0.21 0.92 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.54 6.64 a0.94 0.94 0 0 0 0 1.32 l1.5 1.5 a0.94 0.94 0 0 0 1.32 0 l2.92 -2.92 c0.3 -0.3 0.81 -0.21 0.92 0.2 a5.64 5.64 0 0 1 -7.76 6.63 l-7.44 7.44 a0.94 0.94 0 0 1 -2.82 -2.82 l7.44 -7.44 a5.64 5.64 0 0 1 6.63 -7.76 c0.41 0.11 0.51 0.62 0.21 0.92 z' }),
    ],
  }),

  // GM-71 — 参考: icons0.dev (tabler/pokeball)
  new SvgIconAsset({
    id: 'game-i4-capture-orb',
    specimenCode: 'GM-71',
    nameJa: 'モンスター捕獲カプセル',
    nameEn: 'Monster Capture Orb',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['捕獲玉', 'モンスターボール', '収集RPG', 'capture', 'orb'],
    description: '上下二分割と中央ボタンを備えたモンスター捕獲カプセルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 12 a2.82 2.82 0 1 0 5.64 0 a2.82 2.82 0 1 0 -5.64 0' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 12 h5.64' }),
    ],
  }),

  // GM-72 — 参考: icons0.dev (tabler/pacman)
  new SvgIconAsset({
    id: 'game-i4-arcade-chomper',
    specimenCode: 'GM-72',
    nameJa: 'レトロドットイーター',
    nameEn: 'Retro Arcade Chomper',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['レトロゲーム', 'アーケード', 'ドットイート', 'arcade', 'retro'],
    description: '大きく口を開けてドットを食べ進む懐かしのアーケードキャラSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.96 6.02 a8.46 8.46 0 0 1 12.59 0.7 L14.27 12 l5.28 5.28 A8.46 8.46 0 1 1 6.96 6.02' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.96 6.02 a8.46 8.46 0 0 1 12.59 0.7 L14.27 12 l5.28 5.28 A8.46 8.46 0 1 1 6.96 6.02' }),
      new SvgPrimitiveNode('path', { d: 'M11.53 7.77 a0.94 0.94 0 1 0 1.88 0 a0.94 0.94 0 0 0 -1.88 0' }),
    ],
  }),

  // GM-73 — 参考: icons0.dev (tabler/ufo)
  new SvgIconAsset({
    id: 'game-i4-space-ufo',
    specimenCode: 'GM-73',
    nameJa: '空飛ぶ円盤UFO敵機',
    nameEn: 'Flying Saucer UFO',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['UFO', '円盤', '宇宙船', 'ufo', 'spaceship'],
    description: 'レトロSFシューティングの空を飛来する未知の円盤UFO敵機SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.3 9.18 c0 1.04 2.1 1.88 4.7 1.88 s4.7 -0.84 4.7 -1.88 v-0.03 C16.7 6.57 14.6 4.48 12 4.48 S7.3 6.57 7.3 9.15 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.65 9.19 c2.84 0.69 4.75 2 4.75 3.49 C21.4 14.91 17.19 16.7 12 16.7 S2.6 14.91 2.6 12.68 C2.6 11.19 4.52 9.87 7.37 9.18' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 9.18 c0 1.04 2.1 1.88 4.7 1.88 s4.7 -0.84 4.7 -1.88 v-0.03 C16.7 6.57 14.6 4.48 12 4.48 S7.3 6.57 7.3 9.15 z' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 16.7 l1.88 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M8.71 16.7 L7.3 19.52' }),
      new SvgPrimitiveNode('path', { d: 'M12 13.88 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 12.94 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 12.94 h0.01' }),
    ],
  }),

  // GM-74 — 参考: icons0.dev (tabler/cards)
  new SvgIconAsset({
    id: 'game-i4-deck-cards',
    specimenCode: 'GM-74',
    nameJa: 'トランプデッキ手札',
    nameEn: 'Playing Cards Deck',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['カードデッキ', 'TCG', '手札', 'cards', 'deck'],
    description: '扇状に広げた複数枚のカードでTCGやポーカー手札を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.39 6.77 l6.71 -2.92 a0.9 0.9 0 0 1 1.19 0.5 l4.63 11.19 a0.94 0.94 0 0 1 -0.48 1.23 L9.45 20.39 a0.9 0.9 0 0 1 -1.19 -0.5 L3.62 8.71 a0.94 0.94 0 0 1 0.48 -1.23 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.39 6.77 l6.71 -2.92 a0.9 0.9 0 0 1 1.19 0.5 l4.63 11.19 a0.94 0.94 0 0 1 -0.48 1.23 L9.45 20.39 a0.9 0.9 0 0 1 -1.19 -0.5 L3.62 8.71 a0.94 0.94 0 0 1 0.48 -1.23 z' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 4.48 h0.94 a0.94 0.94 0 0 1 0.94 0.94 v3.29' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 6.36 q0.37 0.16 0.72 0.3 a0.94 0.94 0 0 1 0.5 1.23 L18.58 12.94' }),
    ],
  }),

  // GM-75 — 参考: icons0.dev (tabler/bowling)
  new SvgIconAsset({
    id: 'game-i4-bowling-strike',
    specimenCode: 'GM-75',
    nameJa: 'ボウリングストライク球',
    nameEn: 'Bowling Strike Ball',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['ボウリング', 'ストライク', 'パーティゲーム', 'bowling', 'sport'],
    description: '3つの指穴を備えた定番レジャーのボウリングボールSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M14.79 5.42 c0 1.41 0.94 1.88 0.94 3.76 c0 2.35 -1.88 4.23 -1.88 6.58 c0 2.44 1.79 5.64 1.79 5.64 h3.85 s1.88 -3.2 1.88 -5.64 c0 -2.35 -1.88 -4.23 -1.88 -6.58 c0 -1.88 0.94 -2.35 0.94 -3.76 a2.82 2.82 0 1 0 -5.64 0' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.3 11.06 v0.01' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 10.12 v0.01' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 13.88 v0.01' }),
      new SvgPrimitiveNode('path', { d: 'M11.12 6.43 a7.52 7.52 0 1 0 0.3 14.86' }),
      new SvgPrimitiveNode('path', { d: 'M15.73 9.18 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M14.79 5.42 c0 1.41 0.94 1.88 0.94 3.76 c0 2.35 -1.88 4.23 -1.88 6.58 c0 2.44 1.79 5.64 1.79 5.64 h3.85 s1.88 -3.2 1.88 -5.64 c0 -2.35 -1.88 -4.23 -1.88 -6.58 c0 -1.88 0.94 -2.35 0.94 -3.76 a2.82 2.82 0 1 0 -5.64 0' }),
    ],
  }),

  // GM-76 — 参考: icons0.dev (tabler/ball-baseball)
  new SvgIconAsset({
    id: 'game-i4-baseball',
    specimenCode: 'GM-76',
    nameJa: 'ベースボール硬球',
    nameEn: 'Baseball Seam Ball',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['野球', 'ベースボール', 'スポーツゲーム', 'baseball', 'sport'],
    description: '左右の縫い目ステッチが鮮やかな野球ベースボールSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.02 17.98 A8.46 8.46 0 1 0 17.98 6.02 A8.46 8.46 0 0 0 6.02 17.98' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.02 17.98 A8.46 8.46 0 1 0 17.98 6.02 A8.46 8.46 0 0 0 6.02 17.98' }),
      new SvgPrimitiveNode('path', { d: 'M12.47 3.56 a8.46 8.46 0 0 1 -8.91 8.91' }),
      new SvgPrimitiveNode('path', { d: 'M20.44 11.54 a8.46 8.46 0 0 0 -8.91 8.91' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 9.18 l1.88 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M12.94 12.94 l1.88 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 7.3 l1.88 0.94' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 11.06 l0.94 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 11.06 l0.94 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 15.76 l1.88 0.94' }),
    ],
  }),

  // GM-77 — 参考: icons0.dev (tabler/ball-basketball)
  new SvgIconAsset({
    id: 'game-i4-basketball',
    specimenCode: 'GM-77',
    nameJa: 'バスケットボール球',
    nameEn: 'Basketball Court Ball',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['バスケ', 'バスケットボール', 'スポーツ', 'basketball', 'sport'],
    description: 'クラシックなリブ曲線を刻んだバスケットボールアイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }),
      new SvgPrimitiveNode('path', { d: 'M6.03 6.03 l11.94 11.94' }),
      new SvgPrimitiveNode('path', { d: 'M6.03 17.97 l11.94 -11.94' }),
      new SvgPrimitiveNode('path', { d: 'M12 3.54 a8.46 8.46 0 0 0 8.46 8.46' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 0 1 8.46 8.46' }),
    ],
  }),

  // GM-78 — 参考: icons0.dev (tabler/ball-football)
  new SvgIconAsset({
    id: 'game-i4-soccer-ball',
    specimenCode: 'GM-78',
    nameJa: 'サッカーフットボール球',
    nameEn: 'Soccer Football Ball',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['サッカー', 'フットボール', '試合', 'soccer', 'football'],
    description: '五角形パネルパターンを備えたサッカーボールSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M11.28 6.58 l4.47 3.24 L14.82 15.76 H9.18 l-1.65 -5.22 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }),
      new SvgPrimitiveNode('path', { d: 'M11.28 6.58 l4.47 3.24 L14.82 15.76 H9.18 l-1.65 -5.22 z' }),
      new SvgPrimitiveNode('path', { d: 'M11.28 6.58 V3.54' }),
      new SvgPrimitiveNode('path', { d: 'M14.1 15.76 l2.35 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M15.75 10.54 L19.99 9.18' }),
      new SvgPrimitiveNode('path', { d: 'M9.24 15.81 L6.83 18.58' }),
      new SvgPrimitiveNode('path', { d: 'M7.53 10.54 L4.01 9.18' }),
    ],
  }),

  // GM-79 — 参考: icons0.dev (tabler/ball-tennis)
  new SvgIconAsset({
    id: 'game-i4-tennis-ball',
    specimenCode: 'GM-79',
    nameJa: 'テニスボール球',
    nameEn: 'Tennis Court Ball',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['テニス', 'ラケットスポーツ', 'ゲーム', 'tennis', 'sport'],
    description: '滑らかな曲線シームが描かれたテニスボールアイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 5.7 a8.46 8.46 0 0 1 0 12.6' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 5.7 a8.46 8.46 0 0 0 0 12.6' }),
    ],
  }),

  // GM-80 — 参考: icons0.dev (tabler/ball-volleyball)
  new SvgIconAsset({
    id: 'game-i4-volleyball',
    specimenCode: 'GM-80',
    nameJa: 'ビーチバレーボール球',
    nameEn: 'Beach Volleyball',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['バレーボール', 'ビーチ', 'スポーツ', 'volleyball', 'sport'],
    description: '三方向パネル模様が回転するバレーボールアイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 12 a8.46 8.46 0 1 0 16.92 0 a8.46 8.46 0 1 0 -16.92 0' }),
      new SvgPrimitiveNode('path', { d: 'M12 12 a7.52 7.52 0 0 0 7.52 3.76' }),
      new SvgPrimitiveNode('path', { d: 'M7.77 13.41 A11.28 11.28 0 0 0 15.76 19.52' }),
      new SvgPrimitiveNode('path', { d: 'M12 12 a7.52 7.52 0 0 0 -7.02 4.63' }),
      new SvgPrimitiveNode('path', { d: 'M12.89 7.63 a11.28 11.28 0 0 0 -9.29 3.86' }),
      new SvgPrimitiveNode('path', { d: 'M12 12 a7.52 7.52 0 0 0 -0.5 -8.39' }),
      new SvgPrimitiveNode('path', { d: 'M15.34 14.96 a11.28 11.28 0 0 0 1.3 -9.97' }),
    ],
  }),

  // GM-81 — 参考: icons0.dev (tabler/ping-pong)
  new SvgIconAsset({
    id: 'game-i4-table-tennis',
    specimenCode: 'GM-81',
    nameJa: '卓球ピンポンラケット',
    nameEn: 'Table Tennis Paddle',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['卓球', 'ピンポン', '対戦', 'pingpong', 'paddle'],
    description: 'シェークハンドラケットとピンポン球の軽快な卓球ゲームSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12.67 20.19 a7.18 7.18 0 0 1 -7.03 -11.99 l0.68 -0.68 a7.18 7.18 0 0 1 8.56 -1.21 L17.12 4.11 a1.96 1.96 0 0 1 2.87 2.65 l-0.11 0.12 l-2.21 2.24 a7.18 7.18 0 0 1 -0.99 8.33' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 17.64 a2.82 2.82 0 1 0 5.64 0 a2.82 2.82 0 1 0 -5.64 0' }),
      new SvgPrimitiveNode('path', { d: 'M9.46 5.7 l8.84 8.84' }),
    ],
  }),

  // GM-82 — 参考: icons0.dev (tabler/golf)
  new SvgIconAsset({
    id: 'game-i4-golf-hole',
    specimenCode: 'GM-82',
    nameJa: 'ゴルフカップフラッグ',
    nameEn: 'Golf Hole Flag',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['ゴルフ', 'ホールインワン', 'スポーツ', 'golf', 'flag'],
    description: 'グリーンカップとフラッグポールでホールインワンを目指すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 17.64 V3.54 l6.58 3.76 l-6.58 3.76' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 17.33 c-0.58 0.34 -0.94 0.77 -0.94 1.25 c0 1.03 1.69 1.88 3.76 1.88 s3.76 -0.85 3.76 -1.88 c0 -0.47 -0.36 -0.91 -0.94 -1.25' }),
    ],
  }),

  // GM-83 — 参考: icons0.dev (tabler/archery-arrow)
  new SvgIconAsset({
    id: 'game-i4-archery-arrow',
    specimenCode: 'GM-83',
    nameJa: '羽根付きアーチェリー矢',
    nameEn: 'Fletched Archery Arrow',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['アーチェリー', '矢', '必中', 'archery', 'arrow'],
    description: '鋭い矢じりと羽根飾りを備えた直進アーチェリーの矢SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.88 7.3 v2.82 h2.82 l2.82 -2.82 h-2.82 V4.48 z' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 10.12 l-8.46 8.46' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 14.82 v3.76 h3.76' }),
    ],
  }),

  // GM-84 — 参考: icons0.dev (tabler/shield-chevron)
  new SvgIconAsset({
    id: 'game-i4-paladin-crest',
    specimenCode: 'GM-84',
    nameJa: '聖騎士紋章シールド',
    nameEn: 'Paladin Chevron Shield',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['聖騎士', '紋章盾', 'ギルド', 'paladin', 'crest'],
    description: 'V字シェブロン紋章を刻んだ堅牢なパラディンギルド盾SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.54 a11.28 11.28 0 0 0 7.99 2.82 A11.28 11.28 0 0 1 12 20.46 A11.28 11.28 0 0 1 4.01 6.36 A11.28 11.28 0 0 0 12 3.54' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.54 a11.28 11.28 0 0 0 7.99 2.82 A11.28 11.28 0 0 1 12 20.46 A11.28 11.28 0 0 1 4.01 6.36 A11.28 11.28 0 0 0 12 3.54' }),
      new SvgPrimitiveNode('path', { d: 'M3.76 13.16 l7.52 -2.82 l7.52 2.82' }),
    ],
  }),

  // GM-85 — 参考: icons0.dev (tabler/helmet)
  new SvgIconAsset({
    id: 'game-i4-racing-helmet',
    specimenCode: 'GM-85',
    nameJa: 'レースドライバーヘルメット',
    nameEn: 'Racing Driver Helmet',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['レースゲーム', 'ヘルメット', 'モータースポーツ', 'helmet', 'racing'],
    description: 'フルフェイスバイザーを備えたレーシングゲームのドライバー兜SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 4.48 a8.46 8.46 0 0 1 5.32 15.04 H6.68 A8.46 8.46 0 0 1 12 4.48' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 4.48 a8.46 8.46 0 0 1 5.32 15.04 H6.68 A8.46 8.46 0 0 1 12 4.48' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 9.18 h-8.27 a0.94 0.94 0 0 0 -0.91 1.17 q0.71 2.82 3.07 4 q2.82 1.41 6.58 1.41' }),
    ],
  }),

  // GM-86 — 参考: icons0.dev (tabler/wand)
  new SvgIconAsset({
    id: 'game-i4-enchanter-wand',
    specimenCode: 'GM-86',
    nameJa: 'エンチャント魔導ステッキ',
    nameEn: 'Enchanter Magic Wand',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['魔導ステッキ', 'エンチャント', '魔法', 'wand', 'magic'],
    description: '先端から魔力の閃きを放つシンプルな魔導師ステッキSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.36 20.46 L20.46 6.36 l-2.82 -2.82 L3.54 17.64 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.36 20.46 L20.46 6.36 l-2.82 -2.82 L3.54 17.64 z' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 6.36 l2.82 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 3.54 a1.88 1.88 0 0 0 1.88 1.88 a1.88 1.88 0 0 0 -1.88 1.88 a1.88 1.88 0 0 0 -1.88 -1.88 a1.88 1.88 0 0 0 1.88 -1.88' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 12.94 a1.88 1.88 0 0 0 1.88 1.88 a1.88 1.88 0 0 0 -1.88 1.88 a1.88 1.88 0 0 0 -1.88 -1.88 a1.88 1.88 0 0 0 1.88 -1.88' }),
    ],
  }),

  // GM-87 — 参考: icons0.dev (tabler/ufo)
  new SvgIconAsset({
    id: 'game-i4-alien-ufo',
    specimenCode: 'GM-87',
    nameJa: 'SF円盤UFO襲来',
    nameEn: 'Sci-Fi Alien UFO',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['UFO', 'エイリアン', 'SFゲーム', 'ufo', 'scifi'],
    description: 'ガラスドームと光ビームを備えたSFシューティング円盤UFO SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.3 9.18 c0 1.04 2.1 1.88 4.7 1.88 s4.7 -0.84 4.7 -1.88 v-0.03 C16.7 6.57 14.6 4.48 12 4.48 S7.3 6.57 7.3 9.15 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.65 9.19 c2.84 0.69 4.75 2 4.75 3.49 C21.4 14.91 17.19 16.7 12 16.7 S2.6 14.91 2.6 12.68 C2.6 11.19 4.52 9.87 7.37 9.18' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 9.18 c0 1.04 2.1 1.88 4.7 1.88 s4.7 -0.84 4.7 -1.88 v-0.03 C16.7 6.57 14.6 4.48 12 4.48 S7.3 6.57 7.3 9.15 z' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 16.7 l1.88 2.82' }),
      new SvgPrimitiveNode('path', { d: 'M8.71 16.7 L7.3 19.52' }),
      new SvgPrimitiveNode('path', { d: 'M12 13.88 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 12.94 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 12.94 h0.01' }),
    ],
  }),

  // GM-88 — 参考: icons0.dev (tabler/alien)
  new SvgIconAsset({
    id: 'game-i4-space-alien',
    specimenCode: 'GM-88',
    nameJa: '宇宙人エイリアン顔',
    nameEn: 'Space Alien Face',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['エイリアン', '宇宙人', 'SFキャラ', 'alien', 'space'],
    description: '大きなアーモンドアイを持つミステリアスな宇宙人キャラSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.54 C7.62 3.54 5.05 5.73 4.61 8.8 a11.11 11.11 0 0 0 1.88 8.08 a10.15 10.15 0 0 0 3.01 2.88 c1.57 0.94 3.44 0.94 5.01 0 a10.15 10.15 0 0 0 3.01 -2.88 a11.19 11.19 0 0 0 1.88 -8.08 C18.96 5.73 16.39 3.54 12 3.54 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11.06 16.7 a2.35 2.35 0 0 0 1.88 0' }),
      new SvgPrimitiveNode('path', { d: 'M12 3.54 C7.62 3.54 5.05 5.73 4.61 8.8 a11.11 11.11 0 0 0 1.88 8.08 a10.15 10.15 0 0 0 3.01 2.88 c1.57 0.94 3.44 0.94 5.01 0 a10.15 10.15 0 0 0 3.01 -2.88 a11.19 11.19 0 0 0 1.88 -8.08 C18.96 5.73 16.39 3.54 12 3.54 z' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 11.06 l1.88 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 11.06 l-1.88 1.88' }),
    ],
  }),

  // GM-89 — 参考: icons0.dev (tabler/chess)
  new SvgIconAsset({
    id: 'game-i4-chess-tower',
    specimenCode: 'GM-89',
    nameJa: '要塞ルークチェス塔',
    nameEn: 'Fortress Rook Tower',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['チェス塔', '戦略ゲーム', '盤面', 'rook', 'strategy'],
    description: '胸壁クラウンを戴く堅牢な盤面ストラテジーチェス駒SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.54 a2.82 2.82 0 0 1 2.82 2.82 c0 1.05 -0.56 2.33 -1.41 2.82 l1.41 6.58 H9.18 l1.41 -6.58 C9.74 8.69 9.18 7.41 9.18 6.36 a2.82 2.82 0 0 1 2.82 -2.82' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.54 a2.82 2.82 0 0 1 2.82 2.82 c0 1.05 -0.56 2.33 -1.41 2.82 l1.41 6.58 H9.18 l1.41 -6.58 C9.74 8.69 9.18 7.41 9.18 6.36 a2.82 2.82 0 0 1 2.82 -2.82' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 9.18 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M7 16.49 a0.94 0.94 0 0 0 -0.64 0.89 V18.58 a0.94 0.94 0 0 0 0.94 0.94 h9.4 a0.94 0.94 0 0 0 0.94 -0.94 v-1.2 a0.94 0.94 0 0 0 -0.64 -0.89 L14.82 15.76 H9.18 z' }),
    ],
  }),

  // GM-90 — 参考: icons0.dev (tabler/confetti)
  new SvgIconAsset({
    id: 'game-i4-stage-clear',
    specimenCode: 'GM-90',
    nameJa: 'ステージクリア紙吹雪',
    nameEn: 'Stage Clear Confetti',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['クリア祝福', '紙吹雪', 'ガチャ演出', 'confetti', 'clear'],
    description: '祝福の紙吹雪と星が弾け飛ぶステージクリア・大当たり演出SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M13.88 16.25 L7.75 10.12 l-4.13 9.01 a0.94 0.94 0 0 0 1.25 1.25 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 5.42 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 4.48 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M11.53 4.48 L11.06 6.36' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 5.42 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 4.48 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 9.18 l-0.94 0.94' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 12.94 l1.88 -0.47' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 18.58 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 17.64 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 16.25 L7.75 10.12 l-4.13 9.01 a0.94 0.94 0 0 0 1.25 1.25 z' }),
    ],
  }),

];
