import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev のオープンソースアイコン群を題材に、
 * 自然・天気 / 動物・生き物 / 乗り物・旅 / ゲーム の4カテゴリー各10点（計40点）を
 * 24×24 デュオトーン設計のオリジナルSVGとしてゼロから再構築したコレクション。
 */
export const ICONS0_WORLD_GAME_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // 自然・天気 (NT-10 〜 NT-19)
  // =========================================================================

  // NT-10 — 参考: icons0.dev (lucide/trees)
  new SvgIconAsset({
    id: 'nature-i0-pine-forest',
    specimenCode: 'NT-10',
    nameJa: '針葉樹の森',
    nameEn: 'Pine Forest',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['森', '森林', '木々', '自然', 'エコ', 'trees', 'forest', 'eco'],
    description: '大小2本の針葉樹を奥行きある重なりで描いた森林・アウトドア象徴SVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '9.4,4.2 14.8,14.8 4,14.8' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9.4 4.2L14.6 14.8H4.2L9.4 4.2ZM9.4 14.8V20.2' }),
      new SvgPrimitiveNode('path', { d: 'M16.4 8.2L20.4 16H12.8L16.4 8.2ZM16.4 16V20.2' }),
    ],
  }),

  // NT-11 — 参考: icons0.dev (lucide/flower-2)
  new SvgIconAsset({
    id: 'nature-i0-bloom-flower',
    specimenCode: 'NT-11',
    nameJa: '咲き誇る花びら',
    nameEn: 'Blooming Flower',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['花', 'フラワー', '春', '植物', 'ガーデン', 'flower', 'bloom', 'spring'],
    description: '5弁の丸い花冠と左右の若葉が優雅に揺れるボタニカルフラワーSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 8.6, r: 5 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 8.6, r: 2 }),
      new SvgPrimitiveNode('path', { d: 'M12 6.6A2.2 2.2 0 1 1 14 8.6A2.2 2.2 0 1 1 12 10.6A2.2 2.2 0 1 1 10 8.6A2.2 2.2 0 1 1 12 6.6' }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 13.4, x2: 12, y2: 20.6 }),
      new SvgPrimitiveNode('path', { d: 'M12 19.6C9.2 19.6 7.4 18 7 15.6C9.4 15.6 11.4 17 12 19.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 19.6C14.8 19.6 16.6 18 17 15.6C14.6 15.6 12.6 17 12 19.6Z' }),
    ],
  }),

  // NT-12 — 参考: icons0.dev (lucide/rainbow)
  new SvgIconAsset({
    id: 'nature-i0-sky-rainbow',
    specimenCode: 'NT-12',
    nameJa: '雨上がりの虹',
    nameEn: 'After-Rain Rainbow',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['虹', 'レインボー', '7色', '晴れ間', '希望', '天気', 'rainbow', 'sky', 'weather'],
    description: '赤・橙・黄・緑・水色・青・紫の鮮やかな7色アーチが空へ架かる雨上がりの虹SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M1.5 18.8A10.5 10.5 0 0 1 22.5 18.8', stroke: GLOBAL_THEME.svgMotifColors.rainbowRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M2.9 18.8A9.1 9.1 0 0 1 21.1 18.8', stroke: GLOBAL_THEME.svgMotifColors.rainbowOrange }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M4.3 18.8A7.7 7.7 0 0 1 19.7 18.8', stroke: GLOBAL_THEME.svgMotifColors.rainbowYellow }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M5.7 18.8A6.3 6.3 0 0 1 18.3 18.8', stroke: GLOBAL_THEME.svgMotifColors.rainbowGreen }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M7.1 18.8A4.9 4.9 0 0 1 16.9 18.8', stroke: GLOBAL_THEME.svgMotifColors.rainbowCyan }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M8.5 18.8A3.5 3.5 0 0 1 15.5 18.8', stroke: GLOBAL_THEME.svgMotifColors.rainbowBlue }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M9.9 18.8A2.1 2.1 0 0 1 14.1 18.8', stroke: GLOBAL_THEME.svgMotifColors.rainbowViolet }, 'customStroke'),
    ],
  }),

  // NT-13 — 参考: icons0.dev (lucide/wind)
  new SvgIconAsset({
    id: 'nature-i0-spring-wind',
    specimenCode: 'NT-13',
    nameJa: '吹き抜ける春風',
    nameEn: 'Spring Breeze Wind',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['風', 'そよ風', '空調', '換気', '天気', 'wind', 'breeze', 'air'],
    description: '先端がくるりと渦を巻く3本の流線で爽やかな気流を表現する風SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.4 9.2H14.8A2.2 2.2 0 1 0 13.4 5.4' }),
      new SvgPrimitiveNode('path', { d: 'M3.4 12.8H18.4A2.2 2.2 0 1 1 17 16.6' }),
      new SvgPrimitiveNode('path', { d: 'M3.4 16.4H11.4A1.8 1.8 0 1 1 10.2 19.6' }),
    ],
  }),

  // NT-14 — 参考: icons0.dev (lucide/tornado)
  new SvgIconAsset({
    id: 'nature-i0-swirl-tornado',
    specimenCode: 'NT-14',
    nameJa: '渦巻く竜巻',
    nameEn: 'Swirling Tornado',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['竜巻', '台風', '旋風', '気象警報', '渦', 'tornado', 'cyclone', 'storm'],
    description: '上広下狭の多段スワールラインでダイナミックな気象の渦を描く竜巻SVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '4,5.4 20,5.4 13.2,19.4 10.6,19.4' }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 3.6, y1: 5.4, x2: 20.4, y2: 5.4 }),
      new SvgPrimitiveNode('line', { x1: 6, y1: 9.2, x2: 18.4, y2: 9.2 }),
      new SvgPrimitiveNode('line', { x1: 8.6, y1: 13, x2: 16.4, y2: 13 }),
      new SvgPrimitiveNode('line', { x1: 10.4, y1: 16.6, x2: 14.6, y2: 16.6 }),
      new SvgPrimitiveNode('line', { x1: 11.4, y1: 20, x2: 13.2, y2: 20 }),
    ],
  }),

  // NT-15 — 参考: icons0.dev (lucide/sprout)
  new SvgIconAsset({
    id: 'nature-i0-fresh-sprout',
    specimenCode: 'NT-15',
    nameJa: '芽吹く双葉スプラウト',
    nameEn: 'Fresh Sprout',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['双葉', '新芽', '成長', 'エコ', 'サステナブル', 'sprout', 'seedling', 'growth'],
    description: '大地からまっすぐ伸びる茎に左右の双葉が開く成長・環境シンボルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 12.6C12 8.2 15.2 5.4 19.6 5.4C19.6 9.8 16.4 12.6 12 12.6Z', fill: GLOBAL_THEME.svgMotifColors.goblinGreenFill, opacity: 0.28 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M12 14.4C12 10.6 9 8.2 5 8.2C5 12 8 14.4 12 14.4Z', fill: GLOBAL_THEME.svgMotifColors.goblinGreenFill, opacity: 0.28 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M12 12.6C12 8.2 15.2 5.4 19.6 5.4C19.6 9.8 16.4 12.6 12 12.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 14.4C12 10.6 9 8.2 5 8.2C5 12 8 14.4 12 14.4Z' }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 11.8, x2: 12, y2: 20 }),
      new SvgPrimitiveNode('line', { x1: 6.4, y1: 20.2, x2: 17.6, y2: 20.2 }),
    ],
  }),

  // NT-16 — 参考: icons0.dev (lucide/droplets)
  new SvgIconAsset({
    id: 'nature-i0-water-droplets',
    specimenCode: 'NT-16',
    nameJa: 'しずくの水滴',
    nameEn: 'Water Droplets',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['水滴', 'しずく', '湿度', '水資源', '雨粒', 'droplets', 'water', 'humidity'],
    description: '大小2粒の澄んだ雫が落ちるみずみずしい湿度・水資源表示SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8 4.4C8 4.4 4.4 8.6 4.4 11.4A3.6 3.6 0 0 0 11.6 11.4C11.6 8.6 8 4.4 8 4.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16 10.2C16 10.2 12.6 14 12.6 16.6A3.4 3.4 0 0 0 19.4 16.6C19.4 14 16 10.2 16 10.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8 4.4C8 4.4 4.4 8.6 4.4 11.4A3.6 3.6 0 0 0 11.6 11.4C11.6 8.6 8 4.4 8 4.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M16 10.2C16 10.2 12.6 14 12.6 16.6A3.4 3.4 0 0 0 19.4 16.6C19.4 14 16 10.2 16 10.2Z' }),
    ],
  }),

  // NT-17 — 参考: icons0.dev (lucide/sun-moon)
  new SvgIconAsset({
    id: 'nature-i0-day-night',
    specimenCode: 'NT-17',
    nameJa: '太陽と三日月',
    nameEn: 'Sun and Moon',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['昼夜', '太陽と月', 'テーマ切替', '朝晩', '天体', 'sun-moon', 'daynight', 'theme'],
    description: '光線付きの太陽と寄り添う三日月で1日のリズムやテーマ切替を表す天体SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 11.4, cy: 12.4, r: 4.2, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill, opacity: 0.28 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M12 8.2A4.2 4.2 0 1 0 16.2 12.4A3.4 3.4 0 0 1 12 8.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 3.2V5M12 19V20.8M3.2 12H5M19 12H20.8M5.8 5.8L7.2 7.2M16.8 16.8L18.2 18.2M5.8 18.2L7.2 16.8' }),
    ],
  }),

  // NT-18 — 参考: icons0.dev (lucide/clover)
  new SvgIconAsset({
    id: 'nature-i0-lucky-clover',
    specimenCode: 'NT-18',
    nameJa: '四つ葉のクローバー',
    nameEn: 'Four-Leaf Clover',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['クローバー', '四つ葉', '幸運', '植物', 'ラッキー', 'clover', 'lucky', 'leaf'],
    description: '4枚のハート型小葉が中央で結ばれる、幸運と自然美の四つ葉クローバーSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 10.8, r: 5.6, fill: GLOBAL_THEME.svgMotifColors.goblinGreenFill, opacity: 0.24 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M12 11C9.2 8.2 9.4 4.2 12 4.2C14.6 4.2 14.8 8.2 12 11Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 11C14.8 8.2 18.8 8.4 18.8 11C18.8 13.6 14.8 13.8 12 11Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 11C14.8 13.8 14.6 17.8 12 17.8C9.4 17.8 9.2 13.8 12 11Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 11C9.2 13.8 5.2 13.6 5.2 11C5.2 8.4 9.2 8.2 12 11Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 11C12 15.8 14.2 18.6 17.4 20.2' }),
    ],
  }),

  // NT-19 — 参考: icons0.dev (lucide/umbrella)
  new SvgIconAsset({
    id: 'nature-i0-rain-umbrella',
    specimenCode: 'NT-19',
    nameJa: '雨粒アンブレラ',
    nameEn: 'Rain Umbrella',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['傘', '雨予報', '梅雨', 'アンブレラ', '保護', 'umbrella', 'rain', 'weather'],
    description: '大きく開いたドーム傘とJ字ハンドルで降水確率・雨天予報を伝える傘SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.4 12.2A8.6 8.6 0 0 1 20.6 12.2H3.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.4 12.2A8.6 8.6 0 0 1 20.6 12.2H3.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 3.6V2.4M12 12.2V18.4A2 2 0 0 1 8 18.4' }),
    ],
  }),

  // =========================================================================
  // 動物・生き物 (AN-21 〜 AN-30)
  // =========================================================================

  // AN-21 — 参考: icons0.dev (lucide/bird)
  new SvgIconAsset({
    id: 'creature-i0-song-bird',
    specimenCode: 'AN-21',
    nameJa: 'さえずる小鳥',
    nameEn: 'Songbird',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['鳥', '小鳥', 'さえずり', '野鳥', '羽ばたき', 'bird', 'songbird', 'animal'],
    description: 'ふっくら胸元と軽やかな翼ラインで春の訪れを告げるさえずり小鳥SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M17.2 8.2A3.6 3.6 0 0 0 10.6 9.8C10 12.4 7.4 14 4.2 15.2C6.4 17.4 10.8 18 14.2 16.4C16.8 15 17.4 11.4 17.2 8.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.2 8.2A3.6 3.6 0 0 0 10.6 9.8C10 12.4 7.4 14 4.2 15.2C6.4 17.4 10.8 18 14.2 16.4C16.8 15 17.4 11.4 17.2 8.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M17.2 7.8L20.4 8.6L17.4 10.2' }),
      new SvgPrimitiveNode('path', { d: 'M8.8 13.8C10.6 12.8 12.6 12.8 14.2 13.8' }),
      new SvgPrimitiveNode('circle', { cx: 15.2, cy: 7.8, r: 0.7 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M10.4 17.6V20.2M13.6 17V20.2' }),
    ],
  }),

  // AN-22 — 参考: icons0.dev (lucide/fish)
  new SvgIconAsset({
    id: 'creature-i0-coral-fish',
    specimenCode: 'AN-22',
    nameJa: '泳ぐトロピカル魚',
    nameEn: 'Swimming Fish',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['魚', '熱帯魚', '海', '水族館', 'マリン', 'fish', 'marine', 'ocean'],
    description: '流線型ボディと広がる尾びれ・えら弧で軽快に泳ぐお魚モチーフSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.4 12C9.6 7.6 16 7.4 20.2 12C16 16.6 9.6 16.4 7.4 12Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.4 12C9.6 7.6 16 7.4 20.2 12C16 16.6 9.6 16.4 7.4 12Z' }),
      new SvgPrimitiveNode('path', { d: 'M7.4 12L3.6 8.2V15.8L7.4 12Z' }),
      new SvgPrimitiveNode('path', { d: 'M14.4 9.2A4.2 4.2 0 0 0 14.4 14.8' }),
      new SvgPrimitiveNode('circle', { cx: 16.8, cy: 11.4, r: 0.8 }, 'solidFill'),
    ],
  }),

  // AN-23 — 参考: icons0.dev (lucide/dog)
  new SvgIconAsset({
    id: 'creature-i0-happy-puppy',
    specimenCode: 'AN-23',
    nameJa: '元気な子犬',
    nameEn: 'Happy Puppy',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['犬', '子犬', 'ペット', 'ワンちゃん', '動物', 'dog', 'puppy', 'pet'],
    description: '垂れ耳とぴんと立った尻尾が愛嬌たっぷりの元気な子犬シルエットSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.8 11.4H15.2A2.6 2.6 0 0 1 17.8 14V16.6H6.8V11.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.6 7.6A2.6 2.6 0 0 1 19.6 8.2L20.8 9.2V11.4H17.8L16.8 12.6V19.6M13.8 16.6V19.6M9.6 16.6V19.6M6.8 13.4V19.6' }),
      new SvgPrimitiveNode('path', { d: 'M6.8 12.6H15.8M6.8 12.6C5 11.8 4 10.2 3.8 8.4' }),
      new SvgPrimitiveNode('path', { d: 'M14.8 7.8C13.8 8.6 13.6 10.4 14.4 11.4' }),
      new SvgPrimitiveNode('circle', { cx: 17.8, cy: 8.8, r: 0.7 }, 'solidFill'),
    ],
  }),

  // AN-24 — 参考: icons0.dev (lucide/rabbit)
  new SvgIconAsset({
    id: 'creature-i0-hopping-rabbit',
    specimenCode: 'AN-24',
    nameJa: 'ぴょんぴょんウサギ',
    nameEn: 'Hopping Rabbit',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['ウサギ', '兎', '動物', 'ペット', 'ジャンプ', 'rabbit', 'bunny', 'hop'],
    description: 'ぴんと立てた長い耳と丸い尻尾で今にも跳ね出しそうなウサギSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.4 15.2A4.8 4.4 0 0 1 15.8 14.4V18.8H6.4V15.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.4 9.6V4.2A1.6 1.6 0 0 1 17.4 4.8V9.2' }),
      new SvgPrimitiveNode('path', { d: 'M15.6 9.4A3 3 0 0 1 19.8 12.2A2.4 2.4 0 0 1 17.4 14.6H16.2V19.2H6.6A3.6 3.6 0 0 1 6.4 12.2A4.8 4.8 0 0 1 13.6 10.2' }),
      new SvgPrimitiveNode('circle', { cx: 4.8, cy: 16.4, r: 1.4 }),
      new SvgPrimitiveNode('circle', { cx: 17.4, cy: 11.6, r: 0.7 }, 'solidFill'),
    ],
  }),

  // AN-25 — 参考: icons0.dev (lucide/squirrel)
  new SvgIconAsset({
    id: 'creature-i0-fluffy-squirrel',
    specimenCode: 'AN-25',
    nameJa: 'ふわふわ尻尾のリス',
    nameEn: 'Fluffy Squirrel',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['リス', '森の動物', '尻尾', '秋', '小動物', 'squirrel', 'forest', 'cute'],
    description: '背中より大きく丸まったふわふわ尻尾がチャームポイントの森のリスSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M11.4 18.8C6 19.2 3.4 15.4 4.2 11C4.8 7.6 8 6.4 10.2 8.2C11.8 9.4 11 11.8 9.2 12.2' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11.4 18.8C6 19.2 3.4 15.4 4.2 11C4.8 7.6 8 6.4 10.2 8.2C11.8 9.4 11 11.8 9.2 12.2' }),
      new SvgPrimitiveNode('path', { d: 'M11.2 18.8H18.4A2.2 2.2 0 0 0 18.6 14.4H16.4L19.4 10.8A2.8 2.8 0 0 0 15.4 7L12.6 10.6C11.2 12.6 11 15.8 11.2 18.8Z' }),
      new SvgPrimitiveNode('circle', { cx: 17.2, cy: 9.2, r: 0.7 }, 'solidFill'),
    ],
  }),

  // AN-26 — 参考: icons0.dev (lucide/bug)
  new SvgIconAsset({
    id: 'creature-i0-ladybug-beetle',
    specimenCode: 'AN-26',
    nameJa: 'てんとう虫ビートル',
    nameEn: 'Garden Beetle',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['虫', 'てんとう虫', '甲虫', '昆虫', '自然', 'beetle', 'ladybug', 'insect'],
    description: '丸い羽鞘と左右6本の小さな脚・触角で愛らしく描いたガーデン甲虫SVG。',
    nodes: [
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 13.8, rx: 4.8, ry: 5.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 13.8, rx: 4.8, ry: 5.4 }),
      new SvgPrimitiveNode('path', { d: 'M9 8.8A3 3 0 0 1 15 8.8M9.6 5.6L8.2 4.2M14.4 5.6L15.8 4.2' }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 8.6, x2: 12, y2: 19.2 }),
      new SvgPrimitiveNode('path', { d: 'M7.2 12.2H4.2M16.8 12.2H19.8M7.6 16L4.8 17.8M16.4 16L19.2 17.8' }),
    ],
  }),

  // AN-27 — 参考: icons0.dev (lucide/shell)
  new SvgIconAsset({
    id: 'creature-i0-nautilus-shell',
    specimenCode: 'AN-27',
    nameJa: 'オウムガイ巻き貝',
    nameEn: 'Nautilus Shell',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['貝殻', '巻き貝', 'オウムガイ', '海辺', '螺旋', 'shell', 'nautilus', 'beach'],
    description: '自然界の黄金螺旋を優美な一筆渦巻きで描き出した浜辺の巻き貝SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14 11.4A2 2 0 1 1 10 11.4A3.8 3.8 0 1 1 17.6 11.4A6 6 0 1 1 5.6 11.4A8.2 8.2 0 1 1 18.6 18' }),
    ],
  }),

  // AN-28 — 参考: icons0.dev (lucide/feather)
  new SvgIconAsset({
    id: 'creature-i0-soft-feather',
    specimenCode: 'AN-28',
    nameJa: '舞い降りる羽根',
    nameEn: 'Floating Feather',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['羽根', 'フェザー', '軽やか', '鳥', '執筆', 'feather', 'quill', 'light'],
    description: 'しなやかな羽軸と切り込み羽弁が風に乗ってふわりと舞う羽根SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M19.8 4.2C14.8 4.2 9.4 7.6 7.4 13.6L6.4 17.6L10.4 16.6C16.4 14.6 19.8 9.2 19.8 4.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.8 4.2C14.8 4.2 9.4 7.6 7.4 13.6L6.4 17.6L10.4 16.6C16.4 14.6 19.8 9.2 19.8 4.2Z' }),
      new SvgPrimitiveNode('line', { x1: 4.2, y1: 19.8, x2: 15.6, y2: 8.4 }),
      new SvgPrimitiveNode('line', { x1: 11.6, y1: 12.4, x2: 15.6, y2: 12.4 }),
    ],
  }),

  // AN-29 — 参考: icons0.dev (lucide/rat)
  new SvgIconAsset({
    id: 'creature-i0-curious-mouse',
    specimenCode: 'AN-29',
    nameJa: 'ちょこまかネズミ',
    nameEn: 'Curious Mouse',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['ネズミ', 'マウス', '小動物', 'かわいい', '干支', 'mouse', 'rat', 'rodent'],
    description: '丸耳とちょこんと伸びた長い尻尾が愛らしい好奇心旺盛なネズミSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.4 15.4A5.4 4.8 0 0 1 17.4 13.2L19.8 14.4A1.4 1.4 0 0 1 19 17H7.4V15.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.4 10.6A2.2 2.2 0 1 0 12.2 9.2' }),
      new SvgPrimitiveNode('path', { d: 'M7.2 17H19A1.5 1.5 0 0 0 19.8 14.2L16.4 11.8A5.4 5.4 0 0 0 6.8 14.2V17' }),
      new SvgPrimitiveNode('path', { d: 'M6.8 17H4.4A1.6 1.6 0 0 1 4.4 13.8' }),
      new SvgPrimitiveNode('circle', { cx: 16.4, cy: 13.8, r: 0.7 }, 'solidFill'),
    ],
  }),

  // AN-30 — 参考: icons0.dev (lucide/worm)
  new SvgIconAsset({
    id: 'creature-i0-inch-worm',
    specimenCode: 'AN-30',
    nameJa: 'くねくねイモムシ',
    nameEn: 'Wiggling Worm',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['イモムシ', '青虫', '生き物', '庭', '昆虫', 'worm', 'caterpillar', 'garden'],
    description: 'S字にくねりながら前へ進む愛嬌たっぷりのガーデンイモムシSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M17.2 6.8A2 2 0 1 1 19.6 9.6L16.2 13A4.2 4.2 0 0 1 10.2 13A1.6 1.6 0 0 0 7.8 15.2L5.6 17.6A1.8 1.8 0 1 1 3.2 15L5.4 12.6A4.6 4.6 0 0 1 12 12.6A1.4 1.4 0 0 0 14 10.6L17.2 6.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.2 6.8A2 2 0 1 1 19.6 9.6L16.2 13A4.2 4.2 0 0 1 10.2 13A1.6 1.6 0 0 0 7.8 15.2L5.6 17.6A1.8 1.8 0 1 1 3.2 15L5.4 12.6A4.6 4.6 0 0 1 12 12.6A1.4 1.4 0 0 0 14 10.6L17.2 6.8Z' }),
      new SvgPrimitiveNode('circle', { cx: 18.2, cy: 7.8, r: 0.7 }, 'solidFill'),
    ],
  }),

  // =========================================================================
  // 乗り物・旅 (MB-10 〜 MB-19)
  // =========================================================================

  // MB-10 — 参考: icons0.dev (lucide/plane)
  new SvgIconAsset({
    id: 'mob-i0-jet-plane',
    specimenCode: 'MB-10',
    nameJa: '旅客ジェット機',
    nameEn: 'Passenger Jet Plane',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['飛行機', 'フライト', '海外旅行', '空港', '航空', 'plane', 'flight', 'aviation'],
    description: '後退主翼と尾翼のシャープなシルエットで空の旅を象徴するジェット旅客機SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M19.8 4.2C18.6 3 16.4 4.4 14.4 6.4L5 4.4L3.6 5.8L10.8 10L7.4 13.4L4.6 13L3.6 14L6.8 17.2L10 20.4L11 19.4L10.6 16.6L14 13.2L18.2 20.4L19.6 19L17.6 9.6C19.6 7.6 21 5.4 19.8 4.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.8 4.2C18.6 3 16.4 4.4 14.4 6.4L5 4.4L3.6 5.8L10.8 10L7.4 13.4L4.6 13L3.6 14L6.8 17.2L10 20.4L11 19.4L10.6 16.6L14 13.2L18.2 20.4L19.6 19L17.6 9.6C19.6 7.6 21 5.4 19.8 4.2Z' }),
    ],
  }),

  // MB-11 — 参考: icons0.dev (lucide/car)
  new SvgIconAsset({
    id: 'mob-i0-city-sedan',
    specimenCode: 'MB-11',
    nameJa: 'コンパクトセダン車',
    nameEn: 'Compact Sedan Car',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['車', '自動車', 'ドライブ', 'レンタカー', '交通', 'car', 'drive', 'auto'],
    description: '傾斜フロントガラスと2つの回転タイヤを備えたドライブ・カーシェア用乗用車SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.2 11.4L6.6 6.4A1.8 1.8 0 0 1 8.2 5.4H15.4A1.8 1.8 0 0 1 17 6.4L19.6 11.4V16.6H4.2V11.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.8 16.6V12.2L17 6.4A1.6 1.6 0 0 0 15.5 5.4H8.5A1.6 1.6 0 0 0 7 6.4L4.2 12.2V16.6H6M9.6 16.6H14.4M18 16.6H19.8' }),
      new SvgPrimitiveNode('line', { x1: 5.2, y1: 11.4, x2: 18.8, y2: 11.4 }),
      new SvgPrimitiveNode('circle', { cx: 7.8, cy: 17, r: 2 }),
      new SvgPrimitiveNode('circle', { cx: 16.2, cy: 17, r: 2 }),
    ],
  }),

  // MB-12 — 参考: icons0.dev (lucide/bus)
  new SvgIconAsset({
    id: 'mob-i0-city-bus',
    specimenCode: 'MB-12',
    nameJa: '路線シティバス',
    nameEn: 'City Transit Bus',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['バス', '路線バス', '公共交通', '通学', '旅行', 'bus', 'transit', 'shuttle'],
    description: 'ワイドフロント窓とヘッドライトを備えた公共交通案内用シティバスSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.8, y: 4.2, width: 14.4, height: 13.4, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.8, y: 4.2, width: 14.4, height: 13.4, rx: 2.2 }),
      new SvgPrimitiveNode('line', { x1: 4.8, y1: 11.4, x2: 19.2, y2: 11.4 }),
      new SvgPrimitiveNode('circle', { cx: 8.2, cy: 14.6, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.8, cy: 14.6, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M7.4 17.6V20M16.6 17.6V20' }),
    ],
  }),

  // MB-13 — 参考: icons0.dev (lucide/ship)
  new SvgIconAsset({
    id: 'mob-i0-cruise-ship',
    specimenCode: 'MB-13',
    nameJa: '大型クルーズ客船',
    nameEn: 'Ocean Cruise Ship',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['船', 'クルーズ', 'フェリー', '航海', '海運', 'ship', 'cruise', 'ferry'],
    description: '船橋キャビンと波間を切る鋭い船首で構成したオーシャンクルーズ客船SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.2 12.6L12 10L18.8 12.6L17.4 17.6H6.6L5.2 12.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7 11.8V6.4A1.2 1.2 0 0 1 8.2 5.2H15.8A1.2 1.2 0 0 1 17 6.4V11.8M12 5.2V3' }),
      new SvgPrimitiveNode('path', { d: 'M4.4 13L12 10L19.6 13L17.6 17.6H6.4L4.4 13Z' }),
      new SvgPrimitiveNode('path', { d: 'M3.2 20.2C5.2 18.8 7.2 18.8 9.2 20.2C11.2 18.8 12.8 18.8 14.8 20.2C16.8 18.8 18.8 18.8 20.8 20.2' }),
    ],
  }),

  // MB-14 — 参考: icons0.dev (lucide/tram-front)
  new SvgIconAsset({
    id: 'mob-i0-street-tram',
    specimenCode: 'MB-14',
    nameJa: '路面トラム電車',
    nameEn: 'Street Tram',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['路面電車', 'トラム', '電車', '鉄道', '都市交通', 'tram', 'rail', 'train'],
    description: '架線パンタグラフとレール枕木を備えた街の路面電車・トラムSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5.4, y: 5.6, width: 13.2, height: 11.4, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 5.4, y: 5.6, width: 13.2, height: 11.4, rx: 2.2 }),
      new SvgPrimitiveNode('path', { d: 'M8.4 3.2H15.6M12 3.2V5.6' }),
      new SvgPrimitiveNode('line', { x1: 5.4, y1: 11.4, x2: 18.6, y2: 11.4 }),
      new SvgPrimitiveNode('circle', { cx: 8.6, cy: 14.2, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.4, cy: 14.2, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M8.4 17L6.4 20.4M15.6 17L17.6 20.4' }),
    ],
  }),

  // MB-15 — 参考: icons0.dev (lucide/fuel)
  new SvgIconAsset({
    id: 'mob-i0-fuel-station',
    specimenCode: 'MB-15',
    nameJa: 'ガソリン給油所',
    nameEn: 'Fuel Station',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['ガソリン', '給油', 'スタンド', 'エネルギー', 'ドライブ', 'fuel', 'gas', 'station'],
    description: '計量メーター画面と給油ノズルホースを備えたドライブスポット用給油所SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.4, y: 4.2, width: 9.6, height: 16, rx: 1.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.4, y: 4.2, width: 9.6, height: 16, rx: 1.6 }),
      new SvgPrimitiveNode('line', { x1: 4.4, y1: 10.6, x2: 14, y2: 10.6 }),
      new SvgPrimitiveNode('line', { x1: 3.2, y1: 20.2, x2: 15.2, y2: 20.2 }),
      new SvgPrimitiveNode('path', { d: 'M14 12.6H15.8A1.4 1.4 0 0 1 17.2 14V16.8A1.6 1.6 0 0 0 20.4 16.8V9.2L17.6 6.4' }),
    ],
  }),

  // MB-16 — 参考: icons0.dev (lucide/traffic-cone)
  new SvgIconAsset({
    id: 'mob-i0-traffic-cone',
    specimenCode: 'MB-16',
    nameJa: '道路安全コーン',
    nameEn: 'Traffic Safety Cone',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['パイロン', 'コーン', '工事中', '安全管理', '道路', 'cone', 'safety', 'roadwork'],
    description: '反射ストライプ帯を巻いた鮮やかなオレンジ系セーフティコーンSVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '10.6,4 13.4,4 17.6,19.4 6.4,19.4', fill: GLOBAL_THEME.svgMotifColors.flameOrange, opacity: 0.24 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M6.4 19.4L10.4 4.4A0.8 0.8 0 0 1 11.2 3.8H12.8A0.8 0.8 0 0 1 13.6 4.4L17.6 19.4' }),
      new SvgPrimitiveNode('line', { x1: 3.6, y1: 19.6, x2: 20.4, y2: 19.6 }),
      new SvgPrimitiveNode('line', { x1: 8.8, y1: 10.6, x2: 15.2, y2: 10.6 }),
      new SvgPrimitiveNode('line', { x1: 7.6, y1: 15, x2: 16.4, y2: 15 }),
    ],
  }),

  // MB-17 — 参考: icons0.dev (lucide/signpost)
  new SvgIconAsset({
    id: 'mob-i0-trail-signpost',
    specimenCode: 'MB-17',
    nameJa: '旅の道標サインポスト',
    nameEn: 'Trail Signpost',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['道標', '案内板', 'ガイド', 'ルート', 'ハイキング', 'signpost', 'direction', 'guide'],
    description: '左右逆方向を指す2枚の案内板で分岐ルートを示す旅の道標SVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '6,5.2 17.4,5.2 19.8,7.6 17.4,10 6,10' }, 'duotoneFill'),
      new SvgPrimitiveNode('polygon', { points: '18,12 6.6,12 4.2,14.4 6.6,16.8 18,16.8' }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 12, y1: 3.2, x2: 12, y2: 20.6 }),
      new SvgPrimitiveNode('polygon', { points: '6,5.2 17.4,5.2 19.8,7.6 17.4,10 6,10' }),
      new SvgPrimitiveNode('polygon', { points: '18,12 6.6,12 4.2,14.4 6.6,16.8 18,16.8' }),
    ],
  }),

  // MB-18 — 参考: icons0.dev (lucide/cable-car)
  new SvgIconAsset({
    id: 'mob-i0-cable-gondola',
    specimenCode: 'MB-18',
    nameJa: '展望ロープウェイ',
    nameEn: 'Mountain Cable Car',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['ロープウェイ', 'ゴンドラ', 'スキー', '展望', '観光', 'cable-car', 'gondola', 'mountain'],
    description: '傾斜ケーブルに吊り下げられて山頂へ登る展望ゴンドラ・ロープウェイSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5.2, y: 11.4, width: 13.6, height: 8.6, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 3.2, y1: 6.4, x2: 20.8, y2: 3.6 }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 5, x2: 12, y2: 11.4 }),
      new SvgPrimitiveNode('rect', { x: 5.2, y: 11.4, width: 13.6, height: 8.6, rx: 2 }),
      new SvgPrimitiveNode('line', { x1: 5.2, y1: 15.8, x2: 18.8, y2: 15.8 }),
      new SvgPrimitiveNode('line', { x1: 10, y1: 11.4, x2: 10, y2: 15.8 }),
      new SvgPrimitiveNode('line', { x1: 14, y1: 11.4, x2: 14, y2: 15.8 }),
    ],
  }),

  // MB-19 — 参考: icons0.dev (lucide/footprints)
  new SvgIconAsset({
    id: 'mob-i0-walking-steps',
    specimenCode: 'MB-19',
    nameJa: 'ウォーキング歩道',
    nameEn: 'Walking Footsteps',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['徒歩', 'ウォーキング', '歩数', '散歩', 'ルート', 'walk', 'footprints', 'steps'],
    description: '左右交互に踏み出す足跡ペアで徒歩ルートや歩数計を表すウォーキングSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.6 10.2C5.2 7.2 6.8 4.4 9 4.4C11.2 4.4 11.6 7.4 10.6 10.6H5.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.4 15.2C12.4 12 12.8 9 15 9C17.2 9 18.8 11.8 18.4 14.8H13.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.6 10.2C5.2 7.2 6.8 4.4 9 4.4C11.2 4.4 11.6 7.4 10.6 10.6H5.6ZM6.6 13.2A1.8 1.8 0 0 0 10.2 13.2' }),
      new SvgPrimitiveNode('path', { d: 'M13.4 15.2C12.4 12 12.8 9 15 9C17.2 9 18.8 11.8 18.4 14.8H13.4ZM13.8 17.8A1.8 1.8 0 0 0 17.4 17.8' }),
    ],
  }),

  // =========================================================================
  // ゲーム (GM-44 〜 GM-53)
  // =========================================================================

  // GM-44 — 参考: icons0.dev (lucide/spade)
  new SvgIconAsset({
    id: 'game-i0-card-spade',
    specimenCode: 'GM-44',
    nameJa: 'トランプのスペード',
    nameEn: 'Playing Card Spade',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['トランプ', 'スペード', 'カードゲーム', 'ポーカー', 'スート', 'spade', 'card', 'poker'],
    description: '鋭い剣先と端正な台座脚を備えたカードゲーム用スペードスートSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.6C12 3.6 4.8 9.2 4.8 13.4A3.8 3.8 0 0 0 12 15A3.8 3.8 0 0 0 19.2 13.4C19.2 9.2 12 3.6 12 3.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.6C12 3.6 4.8 9.2 4.8 13.4A3.8 3.8 0 0 0 12 15A3.8 3.8 0 0 0 19.2 13.4C19.2 9.2 12 3.6 12 3.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 15L9.4 20.4H14.6L12 15Z' }),
    ],
  }),

  // GM-45 — 参考: icons0.dev (lucide/club)
  new SvgIconAsset({
    id: 'game-i0-card-club',
    specimenCode: 'GM-45',
    nameJa: 'トランプのクラブ',
    nameEn: 'Playing Card Club',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['トランプ', 'クラブ', '三つ葉', 'カードゲーム', 'テーブルゲーム', 'club', 'card', 'suit'],
    description: '均衡の取れた三つ葉シルエットとフレア台座で構成したトランプのクラブSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.8A3.2 3.2 0 1 0 9.4 8.8A3.4 3.4 0 1 0 12 15A3.4 3.4 0 1 0 14.6 8.8A3.2 3.2 0 1 0 12 3.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.8A3.2 3.2 0 1 0 9.4 8.8A3.4 3.4 0 1 0 12 15A3.4 3.4 0 1 0 14.6 8.8A3.2 3.2 0 1 0 12 3.8Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 15L9.4 20.4H14.6L12 15Z' }),
    ],
  }),

  // GM-46 — 参考: icons0.dev (lucide/puzzle)
  new SvgIconAsset({
    id: 'game-i0-jigsaw-puzzle',
    specimenCode: 'GM-46',
    nameJa: 'ジグソーパズル',
    nameEn: 'Jigsaw Puzzle Piece',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['パズル', '謎解き', 'ジグソー', 'ギミック', 'アドオン', 'puzzle', 'jigsaw', 'riddle'],
    description: '凸凹の噛み合いタブで謎解きクエストや拡張ギミックを象徴するパズルピースSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M9.6 5.6A2.2 2.2 0 1 1 13.6 5.6H17.4V9.4A2.2 2.2 0 1 1 17.4 13.4V18.4H13.4A2.2 2.2 0 1 0 9.4 18.4H5.4V13.4A2.2 2.2 0 1 0 5.4 9.4V5.6H9.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9.6 5.6A2.2 2.2 0 1 1 13.6 5.6H17.4V9.4A2.2 2.2 0 1 1 17.4 13.4V18.4H13.4A2.2 2.2 0 1 0 9.4 18.4H5.4V13.4A2.2 2.2 0 1 0 5.4 9.4V5.6H9.6Z' }),
    ],
  }),

  // GM-47 — 参考: icons0.dev (tabler/chess-knight)
  new SvgIconAsset({
    id: 'game-i0-chess-knight',
    specimenCode: 'GM-47',
    nameJa: 'チェスのナイト駒',
    nameEn: 'Chess Knight Piece',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['チェス', 'ナイト', 'ボードゲーム', '戦略', 'タクティクス', 'chess', 'knight', 'strategy'],
    description: '凛々しい馬頭シルエットと重厚な台座で戦術・ボードゲームを表すナイト駒SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8.2 16.6C8.2 12.6 10.4 11.4 11.4 10.4L8 11.4L6.8 9.2L10.4 5.4L11.6 3.8L13.8 5.2C16.8 6.8 18 11.2 16.6 16.6H8.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.2 16.6C8.2 12.6 10.4 11.4 11.4 10.4L8 11.4L6.8 9.2L10.4 5.4L11.6 3.8L13.8 5.2C16.8 6.8 18 11.2 16.6 16.6' }),
      new SvgPrimitiveNode('rect', { x: 6.4, y: 16.6, width: 11.6, height: 3.4, rx: 1.2 }),
      new SvgPrimitiveNode('circle', { cx: 11.4, cy: 7.4, r: 0.7 }, 'solidFill'),
    ],
  }),

  // GM-48 — 参考: icons0.dev (lucide/flame-kindling)
  new SvgIconAsset({
    id: 'game-i0-save-bonfire',
    specimenCode: 'GM-48',
    nameJa: '冒険セーブ焚き火',
    nameEn: 'Adventure Bonfire',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['焚き火', 'セーブポイント', 'キャンプ', '回復', 'RPG', 'bonfire', 'camp', 'checkpoint'],
    description: '交差する薪の上で温かい炎が揺れる、RPGの休息・セーブポイント焚き火SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 4C13.6 6.8 16.4 8.2 16.4 11.4A4.4 4.4 0 1 1 7.6 11.4C7.6 9.4 9 7.8 10 6.8C10.2 8.2 11.2 8.6 11.6 7.2C11.8 6.2 11.4 5 12 4Z', fill: GLOBAL_THEME.svgMotifColors.flameOrange, opacity: 0.28 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M12 4C13.6 6.8 16.4 8.2 16.4 11.4A4.4 4.4 0 1 1 7.6 11.4C7.6 9.4 9 7.8 10 6.8C10.2 8.2 11.2 8.6 11.6 7.2C11.8 6.2 11.4 5 12 4Z' }),
      new SvgPrimitiveNode('line', { x1: 5.4, y1: 16.8, x2: 18.6, y2: 20.2 }),
      new SvgPrimitiveNode('line', { x1: 18.6, y1: 16.8, x2: 5.4, y2: 20.2 }),
    ],
  }),

  // GM-49 — 参考: icons0.dev (lucide/pickaxe)
  new SvgIconAsset({
    id: 'game-i0-mining-pickaxe',
    specimenCode: 'GM-49',
    nameJa: '鉱山クラフトツルハシ',
    nameEn: 'Mining Pickaxe',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['ツルハシ', '採掘', 'クラフト', 'サンドボックス', '鉱石', 'pickaxe', 'mining', 'craft'],
    description: '弧を描く鋼鉄ブレードと長い木柄で鉱石採掘・クラフトゲームを表すツルハシSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M10.4 4.2A11.4 11.4 0 0 1 19.8 13.6L17.4 14.4A8.6 8.6 0 0 0 9.6 6.6L10.4 4.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.4 4.2A11.4 11.4 0 0 1 19.8 13.6L17.4 14.4A8.6 8.6 0 0 0 9.6 6.6L10.4 4.2Z' }),
      new SvgPrimitiveNode('line', { x1: 14.8, y1: 9.2, x2: 4.4, y2: 19.6 }),
    ],
  }),

  // GM-50 — 参考: icons0.dev (lucide/shovel)
  new SvgIconAsset({
    id: 'game-i0-treasure-shovel',
    specimenCode: 'GM-50',
    nameJa: 'トレジャーシャベル',
    nameEn: 'Treasure Shovel',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['シャベル', 'スコップ', '宝探し', '発掘', '冒険アイテム', 'shovel', 'dig', 'treasure'],
    description: 'D字グリップと鋭い掘削ブレードで隠された宝箱を掘り当てるシャベルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M9.8 11.2L12.8 14.2L8.2 18.8A2.8 2.8 0 0 1 4.2 14.8L8.8 10.2L9.8 11.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.2 4.4L19.6 6.8L17.8 8.6L15.4 6.2L17.2 4.4Z' }),
      new SvgPrimitiveNode('line', { x1: 16.4, y1: 7.6, x2: 10.8, y2: 13.2 }),
      new SvgPrimitiveNode('path', { d: 'M9.4 10.6L13.4 14.6L8.4 19.2A2.6 2.6 0 0 1 4.8 15.6L9.4 10.6Z' }),
    ],
  }),

  // GM-51 — 参考: icons0.dev (lucide/medal)
  new SvgIconAsset({
    id: 'game-i0-quest-medal',
    specimenCode: 'GM-51',
    nameJa: '実績クリア勲章',
    nameEn: 'Achievement Medal',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['勲章', 'メダル', '実績解除', 'トロフィー', 'ランク', 'medal', 'achievement', 'rank'],
    description: 'V字リボンに輝くゴールドメダルを下げたゲーム実績解除・クリア勲章SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 15.2, r: 4.8, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill, opacity: 0.28 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M7.2 3.8L10.4 10.6M16.8 3.8L13.6 10.6M10.4 3.8L12 7.4L13.6 3.8' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 15.2, r: 4.8 }),
      new SvgPrimitiveNode('path', { d: 'M12 13V17.4M10.8 13.8L12 13' }),
    ],
  }),

  // GM-52 — 参考: icons0.dev (lucide/tent)
  new SvgIconAsset({
    id: 'game-i0-field-tent',
    specimenCode: 'GM-52',
    nameJa: '冒険野営テント',
    nameEn: 'Adventure Field Tent',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['テント', '野営', '宿営', '全回復', 'RPGアイテム', 'tent', 'camp', 'rest'],
    description: 'クロス頂点ポールと三角入口でフィールド上の全回復・野営を表すテントSVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '12,6.2 20,19.4 4,19.4' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.2 19.4H20.8M4.2 19.4L13.4 4.2M19.8 19.4L10.6 4.2' }),
      new SvgPrimitiveNode('path', { d: 'M9.6 19.4L12 14L14.4 19.4' }),
    ],
  }),

  // GM-53 — 参考: icons0.dev (lucide/flask-round)
  new SvgIconAsset({
    id: 'game-i0-alchemy-flask',
    specimenCode: 'GM-53',
    nameJa: '錬金術エリクサー瓶',
    nameEn: 'Alchemy Elixir Flask',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['錬金術', 'エリクサー', 'ポーション', '調合', '魔法薬', 'elixir', 'alchemy', 'potion'],
    description: '紫の魔力液が泡立つ丸底ガラス瓶で調合・全回復アイテムを描く錬金瓶SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.8 14.2H17.2A5.6 5.6 0 1 1 6.8 14.2Z', fill: GLOBAL_THEME.svgMotifColors.gemVioletFill, opacity: 0.28 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M9.6 3.8H14.4M10.4 3.8V8.8A5.8 5.8 0 1 0 13.6 8.8V3.8' }),
      new SvgPrimitiveNode('line', { x1: 6.6, y1: 14.2, x2: 17.4, y2: 14.2 }),
      new SvgPrimitiveNode('circle', { cx: 10.4, cy: 16.8, r: 0.8 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 13.6, cy: 15.8, r: 0.7 }, 'solidFill'),
    ],
  }),
];
