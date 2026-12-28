import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 題材コレクション（自然・天気 / 動物・生き物 / 乗り物・旅 / ゲーム：40点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_WORLD_GAME_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // 自然・天気 (NT-10 〜 NT-19)
  // =========================================================================
  'nature-i0-pine-forest': new SvgAnimationProfile({
    hoverLabelJa: '大小2本の針葉樹が森のそよ風を受けてゆったりと揺れ合う',
    clickLabelJa: '森林リフレッシュ揺れ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom', delay: 0 },
      1: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom', delay: 0 },
      2: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom', delay: 2 },
    },
  }),

  'nature-i0-bloom-flower': new SvgAnimationProfile({
    hoverLabelJa: '5弁の花冠が優雅に回り左右の若葉がそよ風に揺れる',
    clickLabelJa: 'フラワー開花スピン',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'self' },
      2: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'self' },
      4: { hover: 'leafRustle', click: 'leafRustle', origin: 'right' },
      5: { hover: 'leafRustle', click: 'leafRustle', origin: 'left' },
    },
  }),

  'nature-i0-sky-rainbow': new SvgAnimationProfile({
    hoverLabelJa: '7色の虹アーチが外側から内側へ鮮やかに空へ架かる',
    clickLabelJa: '雨上がり7色レインボー出現',
    clickId: 'draw',
    nodeMotions: {
      0: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'bottom', delay: 0 },
      1: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'bottom', delay: 0 },
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'bottom', delay: 1 },
      3: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'bottom', delay: 1 },
      4: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'bottom', delay: 2 },
      5: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'bottom', delay: 2 },
      6: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'bottom', delay: 3 },
    },
  }),

  'nature-i0-spring-wind': new SvgAnimationProfile({
    hoverLabelJa: '3本の気流ラインが時間差で軽やかに右方向へ吹き抜ける',
    clickLabelJa: '爽快ブリーズ一陣の風',
    clickId: 'draw',
    nodeMotions: {
      0: { hover: 'breezeFlow', click: 'breezeFlow', origin: 'left', delay: 0 },
      1: { hover: 'breezeFlow', click: 'breezeFlow', origin: 'left', delay: 1 },
      2: { hover: 'breezeFlow', click: 'breezeFlow', origin: 'left', delay: 2 },
    },
  }),

  'nature-i0-swirl-tornado': new SvgAnimationProfile({
    hoverLabelJa: '多段スワールラインが左右へ激しくうねり竜巻の渦を描く',
    clickLabelJa: 'サイクロン旋風回転',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'faderSlideA', click: 'faderSlideA', origin: 'self', delay: 0 },
      2: { hover: 'faderSlideB', click: 'faderSlideB', origin: 'self', delay: 1 },
      3: { hover: 'faderSlideA', click: 'faderSlideA', origin: 'self', delay: 2 },
      4: { hover: 'faderSlideB', click: 'faderSlideB', origin: 'self', delay: 3 },
    },
  }),

  'nature-i0-fresh-sprout': new SvgAnimationProfile({
    hoverLabelJa: '新芽の茎がすくすく伸び左右の双葉が生き生きと開く',
    clickLabelJa: '双葉スプラウト成長',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottomLeft' },
      2: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottomLeft' },
      1: { hover: 'leafRustle', click: 'leafRustle', origin: 'right', delay: 1 },
      3: { hover: 'leafRustle', click: 'leafRustle', origin: 'right', delay: 1 },
      4: { hover: 'growY', click: 'growY', origin: 'bottom' },
    },
  }),

  'nature-i0-water-droplets': new SvgAnimationProfile({
    hoverLabelJa: '大小2粒の水滴が時間差でしっとりと落ちるリズムを刻む',
    clickLabelJa: '潤いドロップ落下',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 0 },
      2: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 0 },
      1: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 2 },
      3: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 2 },
    },
  }),

  'nature-i0-day-night': new SvgAnimationProfile({
    hoverLabelJa: '周囲の太陽光線がゆっくり回転し三日月と昼夜を巡る',
    clickLabelJa: 'デイ・ナイト切替ターン',
    clickId: 'spinFull',
    nodeMotions: {
      2: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'viewbox' },
      1: { hover: 'swing', click: 'swingOnce', origin: 'self' },
    },
  }),

  'nature-i0-lucky-clover': new SvgAnimationProfile({
    hoverLabelJa: '四つ葉のクローバーが風に揺れて幸運のきらめきを運ぶ',
    clickLabelJa: 'ラッキークローバー回転',
    hoverId: 'wiggle',
    clickId: 'spinFull',
    nodeMotions: {
      0: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M18.6 4.4V7M17.3 5.7H19.9', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
        strokeScale: 0.78,
      },
    ],
  }),

  'nature-i0-rain-umbrella': new SvgAnimationProfile({
    hoverLabelJa: '開いた傘が軽やかに揺れ上方から雨粒がしとしと降り注ぐ',
    clickLabelJa: 'アンブレラガード弾み',
    hoverId: 'wiggle',
    clickId: 'pop',
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 7.4, y1: 3.2, x2: 6.4, y2: 6 }),
        motion: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 0 },
        strokeScale: 0.75,
      },
      {
        node: new SvgPrimitiveNode('line', { x1: 17.2, y1: 3.6, x2: 16.2, y2: 6.4 }),
        motion: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 2 },
        strokeScale: 0.75,
      },
    ],
  }),

  // =========================================================================
  // 動物・生き物 (AN-21 〜 AN-30)
  // =========================================================================
  'creature-i0-song-bird': new SvgAnimationProfile({
    hoverLabelJa: '小鳥が羽をパタパタ震わせてくちばしから楽しげにさえずる',
    clickLabelJa: '小鳥ホップ＆さえずり',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'flapLeft', click: 'flapLeft', origin: 'right' },
      2: { hover: 'swing', click: 'swingOnce', origin: 'left' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M20.4 5.8A2.8 2.8 0 0 1 21.8 8.4' }),
        motion: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottomLeft' },
        strokeScale: 0.72,
      },
    ],
  }),

  'creature-i0-coral-fish': new SvgAnimationProfile({
    hoverLabelJa: '尾びれをしなやかに振りながら魚が水中をすいすい泳ぐ',
    clickLabelJa: '魚スイスイ横断スイム',
    hoverId: 'float',
    clickId: 'driveThroughRight',
    nodeMotions: {
      0: { hover: 'koiUndulate', click: 'koiUndulate', origin: 'self' },
      1: { hover: 'koiUndulate', click: 'koiUndulate', origin: 'self' },
      2: { hover: 'koiTailWag', click: 'koiTailWag', origin: 'right' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 20.6, cy: 7.4, r: 0.8 }),
        motion: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', origin: 'self' },
        strokeScale: 0.72,
      },
    ],
  }),

  'creature-i0-happy-puppy': new SvgAnimationProfile({
    hoverLabelJa: '元気な子犬が尻尾をぶんぶん振って嬉しそうに駆け寄る',
    clickLabelJa: '子犬ハッピージャンプ',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'koiTailWag', click: 'koiTailWag', origin: 'right' },
      3: { hover: 'swing', click: 'swingOnce', origin: 'top' },
    },
  }),

  'creature-i0-hopping-rabbit': new SvgAnimationProfile({
    hoverLabelJa: '長い耳をぴょこぴょこ揺らしながらウサギが軽快に跳ねる',
    clickLabelJa: 'ウサギ大ジャンプ',
    hoverId: 'stagBound',
    clickId: 'launch',
    nodeMotions: {
      1: { hover: 'swing', click: 'swingOnce', origin: 'bottom' },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'creature-i0-fluffy-squirrel': new SvgAnimationProfile({
    hoverLabelJa: '大きなふわふわ尻尾をゆらゆら揺らしながらリスが弾む',
    clickLabelJa: '木の実リスぴょん跳ね',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'swing', click: 'swingOnce', origin: 'bottom' },
      1: { hover: 'swing', click: 'swingOnce', origin: 'bottom' },
    },
  }),

  'creature-i0-ladybug-beetle': new SvgAnimationProfile({
    hoverLabelJa: '6本の小さな脚をわさわさ動かしながら甲虫がトコトコ歩く',
    clickLabelJa: 'てんとう虫ぷるぷる行進',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'swing', click: 'swingOnce', origin: 'bottom' },
      4: { hover: 'gallopFront', click: 'gallopFront', origin: 'self' },
    },
  }),

  'creature-i0-nautilus-shell': new SvgAnimationProfile({
    hoverLabelJa: '黄金螺旋の巻き貝が波に揺られるようにゆっくり回転する',
    clickLabelJa: 'オウムガイ螺旋スピン',
    clickId: 'spinFull',
    nodeMotions: {
      1: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
    },
  }),

  'creature-i0-soft-feather': new SvgAnimationProfile({
    hoverLabelJa: '軽やかな羽根が風に乗ってゆらゆらと空中を舞い降りる',
    clickLabelJa: 'フェザー優雅な滑空',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottomLeft' },
      1: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottomLeft' },
      2: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottomLeft' },
    },
  }),

  'creature-i0-curious-mouse': new SvgAnimationProfile({
    hoverLabelJa: 'ネズミがちょこまか小走りしながら尻尾をぴくぴく揺らす',
    clickLabelJa: 'ネズミ素早いダッシュ',
    hoverId: 'horseGallop',
    clickId: 'driveThroughRight',
    nodeMotions: {
      3: { hover: 'koiTailWag', click: 'koiTailWag', origin: 'right' },
    },
  }),

  'creature-i0-inch-worm': new SvgAnimationProfile({
    hoverLabelJa: 'S字の胴体をくねくねと伸縮させながらイモムシが進む',
    clickLabelJa: 'イモムシ尺取り移動',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'snailGlide', click: 'snailGlide', origin: 'bottom' },
      1: { hover: 'snailGlide', click: 'snailGlide', origin: 'bottom' },
      2: { hover: 'snailGlide', click: 'snailGlide', origin: 'bottom' },
    },
  }),

  // =========================================================================
  // 乗り物・旅 (MB-10 〜 MB-19)
  // =========================================================================
  'mob-i0-jet-plane': new SvgAnimationProfile({
    hoverLabelJa: '旅客ジェット機が右上空へ向かって滑らかにテイクオフ滑空する',
    clickLabelJa: 'ジェット機大空フライスルー',
    hoverId: 'glideNe',
    clickId: 'flyThroughNe',
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 3.4, y1: 20.6, x2: 7.4, y2: 16.6 }),
        motion: { hover: 'exhaustStream', click: 'exhaustStream', origin: 'self' },
        strokeScale: 0.72,
      },
    ],
  }),

  'mob-i0-city-sedan': new SvgAnimationProfile({
    hoverLabelJa: '2つのタイヤを転がしながらセダン車が軽快にドライブ巡航する',
    clickLabelJa: 'セダン快走ドライブスルー',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      3: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
      4: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
    },
  }),

  'mob-i0-city-bus': new SvgAnimationProfile({
    hoverLabelJa: '路線バスが軽やかに揺れ両側のヘッドライトが点灯する',
    clickLabelJa: 'シティバス出発バウンス',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      4: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'mob-i0-cruise-ship': new SvgAnimationProfile({
    hoverLabelJa: 'クルーズ客船が波間をゆったり航海し下部の海面が揺らぐ',
    clickLabelJa: 'オーシャンクルーズ出航',
    hoverId: 'sailCruise',
    clickId: 'driveThroughRight',
    nodeMotions: {
      3: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M12 2.4C11.8 1.6 13 1.2 12.8 0.4' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom' },
        strokeScale: 0.72,
      },
    ],
  }),

  'mob-i0-street-tram': new SvgAnimationProfile({
    hoverLabelJa: '路面電車が架線下をリズミカルに揺れヘッドライトを灯す',
    clickLabelJa: 'トラム発車ベル＆加速',
    hoverId: 'trainCruise',
    clickId: 'expressSurge',
    nodeMotions: {
      4: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      5: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'mob-i0-fuel-station': new SvgAnimationProfile({
    hoverLabelJa: '給油ノズルホースが揺れ燃料ゲージが満タンへチャージされる',
    clickLabelJa: '満タン給油完了',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'batteryChargeBar', click: 'batteryChargeBar', origin: 'bottom' },
      4: { hover: 'swing', click: 'swingOnce', origin: 'left' },
    },
  }),

  'mob-i0-traffic-cone': new SvgAnimationProfile({
    hoverLabelJa: '安全コーンが注意喚起するように小刻みに揺れ反射帯が光る',
    clickLabelJa: 'セーフティ警告バウンス',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      4: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
    },
  }),

  'mob-i0-trail-signpost': new SvgAnimationProfile({
    hoverLabelJa: '上下2枚の道標ボードが左右それぞれの目的地へガイド揺れする',
    clickLabelJa: 'ルート案内切り替え',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'slideRight', click: 'slideRight', origin: 'left' },
      3: { hover: 'slideRight', click: 'slideRight', origin: 'left' },
      1: { hover: 'slideLeft', click: 'slideLeft', origin: 'right' },
      4: { hover: 'slideLeft', click: 'slideLeft', origin: 'right' },
    },
  }),

  'mob-i0-cable-gondola': new SvgAnimationProfile({
    hoverLabelJa: '固定された鋼鉄ロープに沿ってゴンドラ客室だけが優雅に揺れながら行き来する',
    clickLabelJa: '山頂ロープウェイ出発',
    clickId: 'none',
    nodeMotions: {
      0: { hover: 'gondolaCableRide', click: 'gondolaCableRide', origin: 'viewbox' },
      2: { hover: 'gondolaCableRide', click: 'gondolaCableRide', origin: 'viewbox' },
      3: { hover: 'gondolaCableRide', click: 'gondolaCableRide', origin: 'viewbox' },
      4: { hover: 'gondolaCableRide', click: 'gondolaCableRide', origin: 'viewbox' },
      5: { hover: 'gondolaCableRide', click: 'gondolaCableRide', origin: 'viewbox' },
      6: { hover: 'gondolaCableRide', click: 'gondolaCableRide', origin: 'viewbox' },
    },
  }),

  'mob-i0-walking-steps': new SvgAnimationProfile({
    hoverLabelJa: '左足と右足の足跡がトコトコと交互にステップを踏み出す',
    clickLabelJa: 'ウォーキング軽快ステップ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'pawStepA', click: 'pawStepA', origin: 'self' },
      2: { hover: 'pawStepA', click: 'pawStepA', origin: 'self' },
      1: { hover: 'pawStepB', click: 'pawStepB', origin: 'self' },
      3: { hover: 'pawStepB', click: 'pawStepB', origin: 'self' },
    },
  }),

  // =========================================================================
  // ゲーム (GM-44 〜 GM-53)
  // =========================================================================
  'game-i0-card-spade': new SvgAnimationProfile({
    hoverLabelJa: 'トランプのスペードが鮮やかに反転フリップして切り札を示す',
    clickLabelJa: 'エースカードフリップ',
    hoverId: 'float',
    clickId: 'flip180',
    nodeMotions: {
      0: { hover: 'gameCoinSpin', click: 'gameCoinSpin', origin: 'self' },
      1: { hover: 'gameCoinSpin', click: 'gameCoinSpin', origin: 'self' },
    },
  }),

  'game-i0-card-club': new SvgAnimationProfile({
    hoverLabelJa: '三つ葉のクラブスートが軽やかに弾みカードドローを演出する',
    clickLabelJa: 'クラブスートフリップ',
    hoverId: 'bounce',
    clickId: 'flip180',
    nodeMotions: {
      0: { hover: 'gameCoinSpin', click: 'gameCoinSpin', origin: 'self' },
      1: { hover: 'gameCoinSpin', click: 'gameCoinSpin', origin: 'self' },
    },
  }),

  'game-i0-jigsaw-puzzle': new SvgAnimationProfile({
    hoverLabelJa: 'パズルピースが正しい角度を探るように小気味よく揺れて嵌まる',
    clickLabelJa: 'パズル謎解きクリア',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'self' },
      1: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'self' },
    },
  }),

  'game-i0-chess-knight': new SvgAnimationProfile({
    hoverLabelJa: 'チェスのナイト駒がL字軌道で勇ましく盤面を跳躍する',
    clickLabelJa: 'ナイト戦術リープ移動',
    hoverId: 'stagBound',
    clickId: 'launch',
  }),

  'game-i0-save-bonfire': new SvgAnimationProfile({
    hoverLabelJa: 'セーブポイントの焚き火が温かくゆらめき火の粉が舞い上がる',
    clickLabelJa: '冒険の記録をセーブ',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'flameFlicker', click: 'flameFlicker', origin: 'bottom' },
      1: { hover: 'flameFlicker', click: 'flameFlicker', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 9.2, cy: 5.2, r: 0.7, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill }, 'customFill'),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom', delay: 0 },
      },
      {
        node: new SvgPrimitiveNode('circle', { cx: 15.2, cy: 4.8, r: 0.65, fill: GLOBAL_THEME.svgMotifColors.flameOrange }, 'customFill'),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom', delay: 2 },
      },
    ],
  }),

  'game-i0-mining-pickaxe': new SvgAnimationProfile({
    hoverLabelJa: 'ツルハシ全体が柄尻を支点に一体となって振り下ろされ鉱石の火花が散る',
    clickLabelJa: '鉱石クリティカル採掘',
    clickId: 'pop',
    contentMotion: { hover: 'gameAxeCleave', click: 'gameAxeCleave', origin: 'bottomLeft' },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M18.6 5.2V7.8M17.3 6.5H19.9', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
        strokeScale: 0.85,
      },
    ],
  }),

  'game-i0-treasure-shovel': new SvgAnimationProfile({
    hoverLabelJa: 'シャベル全体が一体となって力強く振り抜かれ地面からお宝を掘り起こす',
    clickLabelJa: 'トレジャー発掘ヒット',
    clickId: 'pop',
    contentMotion: { hover: 'gameSwordSlash', click: 'gameSwordSlash', origin: 'viewbox' },
  }),

  'game-i0-quest-medal': new SvgAnimationProfile({
    hoverLabelJa: '栄誉の勲章メダルが誇らしく揺れてゴールドの輝きを放つ',
    clickLabelJa: 'クエスト実績アンロック',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'top' },
      2: { hover: 'swing', click: 'swingOnce', origin: 'top' },
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
  }),

  'game-i0-field-tent': new SvgAnimationProfile({
    hoverLabelJa: '野営テントが安らぎの光を灯し夜空の星がきらめく',
    clickLabelJa: 'フィールド野営・全回復',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'lampGlow', click: 'lampGlow', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M18.2 4.8V7.2M17 6H19.4', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
        strokeScale: 0.8,
      },
    ],
  }),

  'game-i0-alchemy-flask': new SvgAnimationProfile({
    hoverLabelJa: '錬金術フラスコ内の紫エリクサーが泡立ち魔力気泡が昇る',
    clickLabelJa: 'エリクサー調合完成',
    hoverId: 'wiggle',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'bottom' },
      3: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', origin: 'self', delay: 0 },
      4: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', origin: 'self', delay: 2 },
    },
  }),
};
