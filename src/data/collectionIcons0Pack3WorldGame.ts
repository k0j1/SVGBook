import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';

/**
 * icons0.dev 第3弾キュレーション（自然・天気 / 動物・生き物 / 交通・マップ / ゲーム・エンタメ：計22点）。
 * すべて24×24デュオトーン設計のオリジナルSVGとしてゼロから再構築。
 */
export const ICONS0_PACK3_WORLD_GAME_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // 自然・天気 (NT-29 〜 NT-34: 6点)
  // =========================================================================

  // NT-29 — 参考: icons0.dev (lucide/haze)
  new SvgIconAsset({
    id: 'nature-i3-morning-haze',
    specimenCode: 'NT-29',
    nameJa: '朝靄と水平線の太陽',
    nameEn: 'Morning Haze Horizon',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['朝靄', '霞', '霧', '夜明け', '気象', 'haze', 'mist', 'dawn'],
    description: '水平にたなびく霧層の上から柔らかな朝日と光芒が昇る朝靄モーニングSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.4 13.6A4.6 4.6 0 0 1 16.6 13.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.4 13.6A4.6 4.6 0 0 1 16.6 13.6' }),
      new SvgPrimitiveNode('path', { d: 'M12 4.2V6.2M5.6 7.4L7 8.8M18.4 7.4L17 8.8' }),
      new SvgPrimitiveNode('line', { x1: 3.4, y1: 13.6, x2: 20.6, y2: 13.6 }),
      new SvgPrimitiveNode('line', { x1: 4.8, y1: 17, x2: 19.2, y2: 17 }),
      new SvgPrimitiveNode('line', { x1: 7.4, y1: 20.2, x2: 16.6, y2: 20.2 }),
    ],
  }),

  // NT-30 — 参考: icons0.dev (lucide/cloud-moon)
  new SvgIconAsset({
    id: 'nature-i3-cloud-moon',
    specimenCode: 'NT-30',
    nameJa: '朧月と夜雲',
    nameEn: 'Cloudy Moonlit Night',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['夜空', '朧月', '曇り夜', '天気予報', '月夜', 'cloud-moon', 'night', 'weather'],
    description: 'ふっくらとした夜雲の後ろから静かに顔を出す三日月の夜間天気アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.8 19.6H15.4A3.6 3.6 0 0 0 15.8 12.4A4.8 4.8 0 0 0 6.6 11.4A3.8 3.8 0 0 0 6.8 19.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.4 4.2A4.4 4.4 0 0 0 19.8 9.6A4.6 4.6 0 0 1 17.8 12.6' }),
      new SvgPrimitiveNode('path', { d: 'M12.4 7.4A4.6 4.6 0 0 1 14.4 4.2' }),
      new SvgPrimitiveNode('path', { d: 'M6.8 19.6H15.4A3.6 3.6 0 0 0 15.8 12.4A4.8 4.8 0 0 0 6.6 11.4A3.8 3.8 0 0 0 6.8 19.6Z' }),
    ],
  }),

  // NT-31 — 参考: icons0.dev (lucide/thermometer-sun)
  new SvgIconAsset({
    id: 'nature-i3-summer-heat',
    specimenCode: 'NT-31',
    nameJa: '真夏の猛暑温度計',
    nameEn: 'Summer Heat Thermometer',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['猛暑', '気温', '真夏日', '熱中症対策', '温度計', 'heat', 'thermometer', 'summer'],
    description: '照りつける太陽と水銀柱が上昇する温度計を組み合わせた猛暑・高温天気SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 16, cy: 17.4, r: 3 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 8.6, cy: 9.2, r: 3.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14 5.4A2 2 0 0 1 18 5.4V14.6A3.2 3.2 0 1 1 14 14.6Z' }),
      new SvgPrimitiveNode('line', { x1: 16, y1: 10.6, x2: 16, y2: 17.4 }),
      new SvgPrimitiveNode('path', { d: 'M8.6 12.4A3.2 3.2 0 1 1 11.4 7.6' }),
      new SvgPrimitiveNode('path', { d: 'M8.6 3.6V4.6M4.4 5.2L5.2 6M3.2 9.2H4.2M4.4 13.2L5.2 12.4' }),
    ],
  }),

  // NT-32 — 参考: icons0.dev (lucide/shrub)
  new SvgIconAsset({
    id: 'nature-i3-garden-shrub',
    specimenCode: 'NT-32',
    nameJa: '新緑の低木ブッシュ',
    nameEn: 'Lush Garden Shrub',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['低木', '植栽', 'ガーデニング', '公園', '自然緑化', 'shrub', 'bush', 'garden'],
    description: '丸く茂った葉冠と分岐する若幹で庭園や公園の豊かな緑を表す低木SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.2 15.8A4.2 4.2 0 0 1 7.8 7.8A4.6 4.6 0 0 1 16.2 7.8A4.2 4.2 0 0 1 16.8 15.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.2 15.8A4.2 4.2 0 0 1 7.8 7.8A4.6 4.6 0 0 1 16.2 7.8A4.2 4.2 0 0 1 16.8 15.8Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 20.6V11.2M12 14.8L9.6 12.6M12 16.2L14.4 14' }),
    ],
  }),

  // NT-33 — 参考: icons0.dev (lucide/wheat)
  new SvgIconAsset({
    id: 'nature-i3-wheat-harvest',
    specimenCode: 'NT-33',
    nameJa: '実りの黄金稲穂',
    nameEn: 'Golden Wheat Stalk',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['稲穂', '小麦', '収穫', '農業', 'オーガニック', 'wheat', 'harvest', 'grain'],
    description: '斜めに伸びる茎の両側に粒の揃った穂先が並ぶ実りの小麦・稲穂SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M13.6 10.4C15.8 8.2 18.8 7.4 19.8 4.2C16.6 5.2 15.8 8.2 13.6 10.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 4.2, y1: 19.8, x2: 19.2, y2: 4.8 }),
      new SvgPrimitiveNode('path', { d: 'M8.4 15.6C6.4 13.6 6.4 11 8.4 9.2C10.2 11 10.2 13.6 8.4 15.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M12.6 11.4C10.6 9.4 10.6 6.8 12.6 5C14.4 6.8 14.4 9.4 12.6 11.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 15.6C10.4 17.6 13 17.6 14.8 15.6C13 13.8 10.4 13.8 8.4 15.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M12.6 11.4C14.6 13.4 17.2 13.4 19 11.4C17.2 9.6 14.6 9.6 12.6 11.4Z' }),
    ],
  }),

  // NT-34 — 参考: icons0.dev (lucide/eclipse)
  new SvgIconAsset({
    id: 'nature-i3-solar-eclipse',
    specimenCode: 'NT-34',
    nameJa: '皆既日食エクリプス',
    nameEn: 'Solar Eclipse Ring',
    category: 'nature',
    styleVariant: 'duotone',
    tags: ['日食', 'エクリプス', '天体現象', '月食', '宇宙', 'eclipse', 'solar', 'astronomy'],
    description: '月の影と太陽の光輪が重なり合う神秘的な皆既日食・エクリプスSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.6 }),
      new SvgPrimitiveNode('path', { d: 'M12 3.4A6.8 6.8 0 0 0 12 20.6' }),
    ],
  }),

  // =========================================================================
  // 動物・生き物 (AN-40 〜 AN-44: 5点)
  // =========================================================================

  // AN-40 — 参考: icons0.dev (lucide-lab/bee)
  new SvgIconAsset({
    id: 'creature-i3-honeybee',
    specimenCode: 'AN-40',
    nameJa: 'ミツバチハニービー',
    nameEn: 'Honeybee Insect',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['ミツバチ', '蜂', '昆虫', 'はちみつ', '受粉', 'bee', 'honeybee', 'insect'],
    description: '透き通る左右の羽としま模様ボディが愛らしい働きミツバチSVG。',
    nodes: [
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 14.4, rx: 4.2, ry: 5.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 14.4, rx: 4.2, ry: 5.4 }),
      new SvgPrimitiveNode('path', { d: 'M8.2 13H15.8M8.4 16H15.6' }),
      new SvgPrimitiveNode('path', { d: 'M10 9.6L7.6 5.4C5.4 6.2 4.2 8.2 5.4 10.6C6.4 12.2 8.2 12 9 11.4' }),
      new SvgPrimitiveNode('path', { d: 'M14 9.6L16.4 5.4C18.6 6.2 19.8 8.2 18.6 10.6C17.6 12.2 15.8 12 15 11.4' }),
      new SvgPrimitiveNode('path', { d: 'M10.4 9.2L9.2 6.2M13.6 9.2L14.8 6.2' }),
    ],
  }),

  // AN-41 — 参考: icons0.dev (lucide-lab/crab)
  new SvgIconAsset({
    id: 'creature-i3-sea-crab',
    specimenCode: 'AN-41',
    nameJa: '砂浜のカニクラブ',
    nameEn: 'Coastal Sea Crab',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['カニ', '甲殻類', '海辺', '夏', '生き物', 'crab', 'beach', 'sea'],
    description: '大きなハサミを高く掲げて横歩きする砂浜の愛嬌たっぷりなカニSVG。',
    nodes: [
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 14.4, rx: 6, ry: 4.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 14.4, rx: 6, ry: 4.4 }),
      new SvgPrimitiveNode('path', { d: 'M7.4 11.2L5.4 8.6A2.6 2.6 0 0 1 6.4 4.2L7.4 6.6L9.4 5.2A2.6 2.6 0 0 1 8.4 9.2' }),
      new SvgPrimitiveNode('path', { d: 'M16.6 11.2L18.6 8.6A2.6 2.6 0 0 0 17.6 4.2L16.6 6.6L14.6 5.2A2.6 2.6 0 0 0 15.6 9.2' }),
      new SvgPrimitiveNode('path', { d: 'M6.2 15.2L3.4 16.4M7.2 17.4L4.6 19.6M17.8 15.2L20.6 16.4M16.8 17.4L19.4 19.6' }),
      new SvgPrimitiveNode('circle', { cx: 10.2, cy: 13.6, r: 0.7 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 13.8, cy: 13.6, r: 0.7 }, 'solidFill'),
    ],
  }),

  // AN-42 — 参考: icons0.dev (lucide-lab/frog-face)
  new SvgIconAsset({
    id: 'creature-i3-pond-frog',
    specimenCode: 'AN-42',
    nameJa: '水辺のアマガエル',
    nameEn: 'Pond Tree Frog',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['カエル', 'アマガエル', '梅雨', '両生類', '水辺', 'frog', 'amphibian', 'pond'],
    description: 'くりっと飛び出た大きな瞳と微笑む口元がチャーミングな水辺のカエルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.4 13.6C4.4 10.2 7.8 8.4 12 8.4C16.2 8.4 19.6 10.2 19.6 13.6C19.6 17.2 16.2 19.4 12 19.4C7.8 19.4 4.4 17.2 4.4 13.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.2 10.8A2.8 2.8 0 1 1 10 8.6H14A2.8 2.8 0 1 1 18.8 10.8C19.6 11.8 20 12.8 20 14C20 17.4 16.4 19.6 12 19.6C7.6 19.6 4 17.4 4 14C4 12.8 4.4 11.8 5.2 10.8Z' }),
      new SvgPrimitiveNode('circle', { cx: 7.4, cy: 8, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 16.6, cy: 8, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M8 14.8C9.8 16.2 14.2 16.2 16 14.8' }),
    ],
  }),

  // AN-43 — 参考: icons0.dev (lucide-lab/shark)
  new SvgIconAsset({
    id: 'creature-i3-ocean-shark',
    specimenCode: 'AN-43',
    nameJa: '回遊オーシャンシャーク',
    nameEn: 'Ocean Shark',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['サメ', 'シャーク', '海洋生物', '背びれ', '海', 'shark', 'ocean', 'marine'],
    description: '鋭い背びれと流線型フォルムで大海原を悠然と泳ぐオーシャンシャークSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.6 13.2C6.4 9.6 10.6 8.8 15.6 10.4L19.8 7.8L18.4 12.4L20.4 16.4L15.6 14.4C11.4 16 6.8 15.8 3.6 13.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.6 13.2C6.4 9.6 10.6 8.8 15.6 10.4L19.8 7.8L18.4 12.4L20.4 16.4L15.6 14.4C11.4 16 6.8 15.8 3.6 13.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M9.6 9.6L11.8 5.4L13.6 9.8' }),
      new SvgPrimitiveNode('path', { d: 'M10.4 15.4L12.2 18.6L13.8 15' }),
      new SvgPrimitiveNode('circle', { cx: 7.4, cy: 12.2, r: 0.7 }, 'solidFill'),
    ],
  }),

  // AN-44 — 参考: icons0.dev (iconoir/jellyfish)
  new SvgIconAsset({
    id: 'creature-i3-jellyfish',
    specimenCode: 'AN-44',
    nameJa: 'ふわり泳ぐクラゲ',
    nameEn: 'Floating Jellyfish',
    category: 'creatures',
    styleVariant: 'duotone',
    tags: ['クラゲ', '海月', '水族館', '深海', '海洋生物', 'jellyfish', 'marine', 'ocean'],
    description: '丸い傘と優美になびく3本の触手で海中を漂う姿を描いたクラゲSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M5.4 11.4C5.4 6.8 8.2 4 12 4C15.8 4 18.6 6.8 18.6 11.4C18.6 12.4 17.8 13.2 16.8 13.2H7.2C6.2 13.2 5.4 12.4 5.4 11.4Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M5.4 11.4C5.4 6.8 8.2 4 12 4C15.8 4 18.6 6.8 18.6 11.4C18.6 12.4 17.8 13.2 16.8 13.2H7.2C6.2 13.2 5.4 12.4 5.4 11.4Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M8.6 8.2A3.8 3.8 0 0 1 13.4 6.6' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 13.2C7.4 15.2 9.4 16.8 8 19.6' }),
      new SvgPrimitiveNode('path', { d: 'M12 13.2C13 15.4 11 17.4 12.2 20.4' }),
      new SvgPrimitiveNode('path', { d: 'M15.6 13.2C16.6 15.2 14.6 16.8 16 19.6' }),
    ],
  }),

  // =========================================================================
  // 交通・マップ (MB-29 〜 MB-34: 6点)
  // =========================================================================

  // MB-29 — 参考: icons0.dev (tabler/helicopter)
  new SvgIconAsset({
    id: 'mob-i3-helicopter',
    specimenCode: 'MB-29',
    nameJa: 'ヘリコプター回転翼',
    nameEn: 'Rescue Helicopter',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['ヘリコプター', '空輸', 'レスキュー', '航空', '回転翼', 'helicopter', 'chopper', 'air'],
    description: '上部メインローターと着陸スキッドを備えた機動性抜群のヘリコプターSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M10.4 9.6H15.8A4.4 4.4 0 0 1 20.2 14V15.6A1.6 1.6 0 0 1 18.6 17.2H11.4A2.4 2.4 0 0 1 9 14.8V11A1.4 1.4 0 0 1 10.4 9.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 6.4, y1: 6, x2: 20.4, y2: 6 }),
      new SvgPrimitiveNode('line', { x1: 13.4, y1: 6, x2: 13.4, y2: 9.6 }),
      new SvgPrimitiveNode('path', { d: 'M10.4 9.6H15.8A4.4 4.4 0 0 1 20.2 14V15.6A1.6 1.6 0 0 1 18.6 17.2H11.4A2.4 2.4 0 0 1 9 14.8V11A1.4 1.4 0 0 1 10.4 9.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M9 12.6H3.8L2.8 10.6M3.8 12.6L2.8 14.4' }),
      new SvgPrimitiveNode('path', { d: 'M11.6 17.2V19.6M17.2 17.2V19.6M8.8 19.6H20' }),
    ],
  }),

  // MB-30 — 参考: icons0.dev (tabler/submarine)
  new SvgIconAsset({
    id: 'mob-i3-submarine',
    specimenCode: 'MB-30',
    nameJa: '深海潜水艦サブマリン',
    nameEn: 'Deep-Sea Submarine',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['潜水艦', '深海探査', 'サブマリン', '海', '乗り物', 'submarine', 'deep-sea', 'vessel'],
    description: '潜望鏡と3連丸窓を備えた深海探査用カプセル潜水艦サブマリンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5.4, y: 11.4, width: 15.2, height: 7.4, rx: 3.7 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 5.4, y: 11.4, width: 15.2, height: 7.4, rx: 3.7 }),
      new SvgPrimitiveNode('path', { d: 'M10.4 11.4V8.8A1.4 1.4 0 0 1 11.8 7.4H14.8A1.4 1.4 0 0 1 16.2 8.8V11.4' }),
      new SvgPrimitiveNode('path', { d: 'M13.3 7.4V4.4H15.4' }),
      new SvgPrimitiveNode('path', { d: 'M5.4 15.1H3.2M3.2 12.8V17.4' }),
      new SvgPrimitiveNode('circle', { cx: 10.2, cy: 15.1, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 13.4, cy: 15.1, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 16.6, cy: 15.1, r: 0.9 }, 'solidFill'),
    ],
  }),

  // MB-31 — 参考: icons0.dev (tabler/traffic-lights)
  new SvgIconAsset({
    id: 'mob-i3-traffic-lights',
    specimenCode: 'MB-31',
    nameJa: '交通信号機シグナル',
    nameEn: 'Traffic Signal Lights',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['信号機', '交通', '交差点', '安全運転', 'シグナル', 'traffic', 'signal', 'lights'],
    description: '縦に並んだ3つのシグナルランプで交通制御や進行ステータスを表す信号機SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 7.4, y: 3.2, width: 9.2, height: 17.6, rx: 4.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 7.4, y: 3.2, width: 9.2, height: 17.6, rx: 4.6 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 7.4, r: 1.4 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 1.4 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 16.6, r: 1.4 }),
    ],
  }),

  // MB-32 — 参考: icons0.dev (lucide/circle-parking)
  new SvgIconAsset({
    id: 'mob-i3-parking-sign',
    specimenCode: 'MB-32',
    nameJa: 'パーキング駐車場標識',
    nameEn: 'Parking Lot Sign',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['駐車場', 'パーキング', 'P標識', 'マップ', '車', 'parking', 'sign', 'lot'],
    description: '円形マップマーカーの中央に視認性の高いP文字を配した駐車場標識SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.6 }),
      new SvgPrimitiveNode('path', { d: 'M9.6 16.8V7.2H13.2A2.6 2.6 0 0 1 13.2 12.4H9.6' }),
    ],
  }),

  // MB-33 — 参考: icons0.dev (tabler/charging-pile)
  new SvgIconAsset({
    id: 'mob-i3-ev-charger',
    specimenCode: 'MB-33',
    nameJa: 'EV急速充電スタンド',
    nameEn: 'EV Charging Station',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['EV充電', '電気自動車', 'スタンド', 'モビリティ', '急速充電', 'ev', 'charger', 'station'],
    description: '稲妻マーク入りの充電タワーとサイド給電ノズルを備えたEV急速充電スタンドSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.4, y: 4.2, width: 10.4, height: 15.8, rx: 1.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.4, y: 4.2, width: 10.4, height: 15.8, rx: 1.8 }),
      new SvgPrimitiveNode('line', { x1: 3.2, y1: 20, x2: 16, y2: 20 }),
      new SvgPrimitiveNode('path', { d: 'M14.8 9.2H16.6A1.6 1.6 0 0 1 18.2 10.8V15.4A1.6 1.6 0 0 0 19.8 17A1.6 1.6 0 0 0 21.4 15.4V9.4L19.4 7.2' }),
      new SvgPrimitiveNode('path', { d: 'M10.2 8.4L7.8 12.4H11.4L9 16.4' }),
    ],
  }),

  // MB-34 — 参考: icons0.dev (lucide/navigation-2)
  new SvgIconAsset({
    id: 'mob-i3-gps-arrow',
    specimenCode: 'MB-34',
    nameJa: 'GPS方位ナビ矢印',
    nameEn: 'GPS Navigation Arrow',
    category: 'mobility',
    styleVariant: 'duotone',
    tags: ['ナビゲーション', 'GPS', '現在地', '進行方向', '方位', 'navigation', 'gps', 'arrow'],
    description: '進行方向を鋭く指し示すデルタ型カーソルでルート案内を表すGPSナビ矢印SVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '12,3.4 19.2,20 12,16.4 4.8,20' }, 'duotoneFill'),
      new SvgPrimitiveNode('polygon', { points: '12,3.4 19.2,20 12,16.4 4.8,20' }),
    ],
  }),

  // =========================================================================
  // ゲーム・エンタメ (GM-62 〜 GM-66: 5点)
  // =========================================================================

  // GM-62 — 参考: icons0.dev (lucide/chess-bishop)
  new SvgIconAsset({
    id: 'game-i3-chess-bishop',
    specimenCode: 'GM-62',
    nameJa: 'チェス・ビショップ駒',
    nameEn: 'Chess Bishop Piece',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['チェス', 'ビショップ', 'ボードゲーム', '駒', '戦略', 'chess', 'bishop', 'boardgame'],
    description: '斜めスリットの入った僧帽ヘッドと台座を備えたチェス・ビショップ駒SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8 16.4C8 12.6 8.8 9.2 12 6.8C15.2 9.2 16 12.6 16 16.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 4.8, r: 1.6 }),
      new SvgPrimitiveNode('path', { d: 'M8 16.4C8 12.6 8.8 9.2 12 6.8C15.2 9.2 16 12.6 16 16.4' }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 11, x2: 14.6, y2: 8.6 }),
      new SvgPrimitiveNode('rect', { x: 6, y: 16.4, width: 12, height: 3.8, rx: 1.2 }),
    ],
  }),

  // GM-63 — 参考: icons0.dev (lucide/chess-pawn)
  new SvgIconAsset({
    id: 'game-i3-chess-pawn',
    specimenCode: 'GM-63',
    nameJa: 'チェス・ポーン駒',
    nameEn: 'Chess Pawn Piece',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['チェス', 'ポーン', '歩兵', 'ボードゲーム', '駒', 'chess', 'pawn', 'piece'],
    description: '端正な球体ヘッドと襟飾り、台座で形作られたチェス・ポーン駒SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 6.8, r: 3.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 6.8, r: 3.2 }),
      new SvgPrimitiveNode('line', { x1: 8.6, y1: 10.6, x2: 15.4, y2: 10.6 }),
      new SvgPrimitiveNode('path', { d: 'M9.8 10.6C9.4 13.2 8.2 15 6.8 16.4H17.2C15.8 15 14.6 13.2 14.2 10.6' }),
      new SvgPrimitiveNode('rect', { x: 5.8, y: 16.4, width: 12.4, height: 3.8, rx: 1.2 }),
    ],
  }),

  // GM-64 — 参考: icons0.dev (tabler/diamonds)
  new SvgIconAsset({
    id: 'game-i3-card-diamond',
    specimenCode: 'GM-64',
    nameJa: 'トランプのダイヤ',
    nameEn: 'Playing Card Diamond',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['トランプ', 'ダイヤ', 'カードゲーム', 'ポーカー', 'スート', 'diamond', 'suit', 'cards'],
    description: '緩やかに内湾する4辺が優美なクラシカル・トランプのダイヤスートSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.4C14.2 7.2 16.4 9.8 19.6 12C16.4 14.2 14.2 16.8 12 20.6C9.8 16.8 7.6 14.2 4.4 12C7.6 9.8 9.8 7.2 12 3.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.4C14.2 7.2 16.4 9.8 19.6 12C16.4 14.2 14.2 16.8 12 20.6C9.8 16.8 7.6 14.2 4.4 12C7.6 9.8 9.8 7.2 12 3.4Z' }),
    ],
  }),

  // GM-65 — 参考: icons0.dev (tabler/hearts)
  new SvgIconAsset({
    id: 'game-i3-card-heart',
    specimenCode: 'GM-65',
    nameJa: 'トランプのハート',
    nameEn: 'Playing Card Heart',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['トランプ', 'ハート', 'カードゲーム', 'ポーカー', 'スート', 'heart', 'suit', 'cards'],
    description: '端正なシンメトリー曲線と中央の光沢ハイライトを備えたトランプのハートスートSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 20C12 20 4.2 14.8 4.2 9.2A4.4 4.4 0 0 1 12 6.6A4.4 4.4 0 0 1 19.8 9.2C19.8 14.8 12 20 12 20Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 20C12 20 4.2 14.8 4.2 9.2A4.4 4.4 0 0 1 12 6.6A4.4 4.4 0 0 1 19.8 9.2C19.8 14.8 12 20 12 20Z' }),
      new SvgPrimitiveNode('path', { d: 'M7.4 8.6A1.8 1.8 0 0 1 9.2 6.8' }),
    ],
  }),

  // GM-66 — 参考: icons0.dev (tabler/crystal-ball)
  new SvgIconAsset({
    id: 'game-i3-crystal-orb',
    specimenCode: 'GM-66',
    nameJa: '魔法の水晶玉オーブ',
    nameEn: 'Magic Crystal Orb',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['水晶玉', '占い', '魔法オーブ', 'RPG', 'ファンタジー', 'crystal', 'orb', 'magic'],
    description: '装飾台座に乗った透き通る水晶球の中で魔力の星が瞬くファンタジーオーブSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 10.6, r: 6.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 10.6, r: 6.6 }),
      new SvgPrimitiveNode('path', { d: 'M8.4 8.6A4.2 4.2 0 0 1 11.4 6.4' }),
      new SvgPrimitiveNode('path', { d: 'M7.4 16.8L6 20.2H18L16.6 16.8' }),
      new SvgPrimitiveNode('path', { d: 'M13.6 9.8V12.6M12.2 11.2H15' }),
    ],
  }),
];
