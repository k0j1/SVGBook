import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第4弾キュレーション（自然・天気 / 動物・生き物 / 乗り物・マップ / ゲーム・ファンタジー：計99点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_PACK4_WORLD_GAME_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // 自然・天気 (NT-35 〜 NT-59: 25点)
  // =========================================================================

  'nature-i4-soft-sun': new SvgAnimationProfile({
    hoverLabelJa: '穏やかな薄日サンの光源が温かく点灯し光の筋がやわらかく放射される',
    clickLabelJa: '穏やかな薄日サンのライト点灯',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M12 2.4V4.2M12 19.8V21.6M2.4 12H4.2M19.8 12H21.6' }),
        motion: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'viewbox' },
        strokeScale: 0.72,
      },
    ],
  }),

  'nature-i4-mild-sun': new SvgAnimationProfile({
    hoverLabelJa: 'ぽかぽか小春日和の光源が温かく点灯し光の筋がやわらかく放射される',
    clickLabelJa: 'ぽかぽか小春日和のライト点灯',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
      2: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'self' },
      3: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'self', delay: 1 },
      4: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'self', delay: 2 },
      5: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'self', delay: 3 },
      6: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'self' },
      7: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'self', delay: 1 },
    },
  }),

  'nature-i4-sun-snow': new SvgAnimationProfile({
    hoverLabelJa: '上空の雲がゆったり漂いながら下の雨粒・雪片がリズミカルに降り注ぐ',
    clickLabelJa: '晴れ時々雪・冬晴れの降水モーション',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'rainFall', click: 'rainFall', origin: 'self' },
      4: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 1 },
      5: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 1 },
      6: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 1 },
      7: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 1 },
      9: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 1 },
      10: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 2 },
    },
  }),

  'nature-i4-light-drizzle': new SvgAnimationProfile({
    hoverLabelJa: '上空の雲がゆったり漂いながら下の雨粒・雪片がリズミカルに降り注ぐ',
    clickLabelJa: '霧雨・こぬか雨雲の降水モーション',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
      2: { hover: 'rainFall', click: 'rainFall', origin: 'self' },
      3: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 1 },
      4: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 2 },
      5: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 3 },
      6: { hover: 'rainFall', click: 'rainFall', origin: 'self' },
      7: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 1 },
    },
  }),

  'nature-i4-morning-fog': new SvgAnimationProfile({
    hoverLabelJa: '濃霧・ホワイトアウト雲の層になった波・霧ラインが位相差をつけてゆったりと揺らめく',
    clickLabelJa: '濃霧・ホワイトアウト雲のウェーブフロー',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
      2: { hover: 'waveSway', click: 'waveSway', origin: 'self', delay: 1 },
      3: { hover: 'waveSway', click: 'waveSway', origin: 'self', delay: 2 },
    },
  }),

  'nature-i4-hail-storm': new SvgAnimationProfile({
    hoverLabelJa: '上空の雲がゆったり漂いながら下の雨粒・雪片がリズミカルに降り注ぐ',
    clickLabelJa: 'ひょう・あられ降雪雲の降水モーション',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
      2: { hover: 'rainFall', click: 'rainFall', origin: 'self' },
      3: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 1 },
      4: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 2 },
      5: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 3 },
      6: { hover: 'rainFall', click: 'rainFall', origin: 'self' },
      7: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 1 },
    },
  }),

  'nature-i4-night-rain': new SvgAnimationProfile({
    hoverLabelJa: '上空の雲がゆったり漂いながら下の雨粒・雪片がリズミカルに降り注ぐ',
    clickLabelJa: '夜雨と三日月雲の降水モーション',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'rainFall', click: 'rainFall', origin: 'self' },
      2: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
      4: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 1 },
    },
  }),

  'nature-i4-rain-wind': new SvgAnimationProfile({
    hoverLabelJa: '上空の雲がゆったり漂いながら下の雨粒・雪片がリズミカルに降り注ぐ',
    clickLabelJa: '横殴りの風雨ストームの降水モーション',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
    },
  }),

  'nature-i4-sun-shower': new SvgAnimationProfile({
    hoverLabelJa: '上空の雲がゆったり漂いながら下の雨粒・雪片がリズミカルに降り注ぐ',
    clickLabelJa: '天気雨・狐の嫁入りの降水モーション',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      6: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
      7: { hover: 'rainFall', click: 'rainFall', origin: 'self' },
      8: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 1 },
    },
  }),

  'nature-i4-fresh-greens': new SvgAnimationProfile({
    hoverLabelJa: '瑞々しい有機リーフが根元を支点にそよ風を受けて心地よく揺らめく',
    clickLabelJa: '瑞々しい有機リーフのボタニカルスウェイ',
    clickId: 'pop',
    contentMotion: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'nature-i4-daisy-flower': new SvgAnimationProfile({
    hoverLabelJa: '可憐なマーガレット花が根元を支点にそよ風を受けて心地よく揺らめく',
    clickLabelJa: '可憐なマーガレット花のボタニカルスウェイ',
    clickId: 'pop',
    contentMotion: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'nature-i4-garden-rose': new SvgAnimationProfile({
    hoverLabelJa: '気品ある一輪の薔薇が根元を支点にそよ風を受けて心地よく揺らめく',
    clickLabelJa: '気品ある一輪の薔薇のボタニカルスウェイ',
    clickId: 'pop',
    contentMotion: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'nature-i4-spring-tulip': new SvgAnimationProfile({
    hoverLabelJa: '春のチューリップ花が根元を支点にそよ風を受けて心地よく揺らめく',
    clickLabelJa: '春のチューリップ花のボタニカルスウェイ',
    clickId: 'pop',
    contentMotion: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'nature-i4-forest-campfire': new SvgAnimationProfile({
    hoverLabelJa: '下に組まれた薪を固定したまま中央の炎がゆらゆら力強く燃え上がる',
    clickLabelJa: 'キャンプファイア点火',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'flameFlicker', click: 'flameFlicker', origin: 'bottom' },
      3: { hover: 'flameFlicker', click: 'flameFlicker', origin: 'bottom' },
    },
  }),

  'nature-i4-young-seedling': new SvgAnimationProfile({
    hoverLabelJa: '大地から芽吹く若苗が根元を支点にそよ風を受けて心地よく揺らめく',
    clickLabelJa: '大地から芽吹く若苗のボタニカルスウェイ',
    clickId: 'pop',
    contentMotion: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'nature-i4-botanical-herb': new SvgAnimationProfile({
    hoverLabelJa: 'ボタニカル薬草ハーブが根元を支点にそよ風を受けて心地よく揺らめく',
    clickLabelJa: 'ボタニカル薬草ハーブのボタニカルスウェイ',
    clickId: 'pop',
    contentMotion: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'nature-i4-lotus-bloom': new SvgAnimationProfile({
    hoverLabelJa: '水辺の蓮フラワーが根元を支点にそよ風を受けて心地よく揺らめく',
    clickLabelJa: '水辺の蓮フラワーのボタニカルスウェイ',
    clickId: 'pop',
    contentMotion: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'nature-i4-evergreen-fir': new SvgAnimationProfile({
    hoverLabelJa: '聖夜のモミの木が根元を支点にそよ風を受けて心地よく揺らめく',
    clickLabelJa: '聖夜のモミの木のボタニカルスウェイ',
    clickId: 'pop',
    contentMotion: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'nature-i4-water-ripple': new SvgAnimationProfile({
    hoverLabelJa: '静水面の波紋ウェーブの層になった波・霧ラインが位相差をつけてゆったりと揺らめく',
    clickLabelJa: '静水面の波紋ウェーブのウェーブフロー',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
      2: { hover: 'waveSway', click: 'waveSway', origin: 'self', delay: 2 },
      3: { hover: 'waveSway', click: 'waveSway', origin: 'self', delay: 1 },
    },
  }),

  'nature-i4-shooting-meteor': new SvgAnimationProfile({
    hoverLabelJa: '夜空を駆ける流れ星が主役の輝きを放ち周囲にきらめきスパークルが弾ける',
    clickLabelJa: '夜空を駆ける流れ星のスパークル演出',
    hoverId: 'float',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M18.8 3.8V6.2M17.6 5H20' }),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M4.8 17.6V19.6M3.8 18.6H5.8' }),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 2 },
        strokeScale: 0.68,
      },
    ],
  }),

  'nature-i4-bright-comet': new SvgAnimationProfile({
    hoverLabelJa: '輝く大彗星コメットが主役の輝きを放ち周囲にきらめきスパークルが弾ける',
    clickLabelJa: '輝く大彗星コメットのスパークル演出',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
      4: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 1 },
    },
  }),

  'nature-i4-valley-mist': new SvgAnimationProfile({
    hoverLabelJa: '渓谷の朝霧ミストの層になった波・霧ラインが位相差をつけてゆったりと揺らめく',
    clickLabelJa: '渓谷の朝霧ミストのウェーブフロー',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
      2: { hover: 'waveSway', click: 'waveSway', origin: 'self', delay: 1 },
      3: { hover: 'waveSway', click: 'waveSway', origin: 'self', delay: 2 },
      4: { hover: 'waveSway', click: 'waveSway', origin: 'self', delay: 3 },
      5: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
      6: { hover: 'waveSway', click: 'waveSway', origin: 'self', delay: 1 },
    },
  }),

  'nature-i4-celsius-deg': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'nature-i4-uv-ray': new SvgAnimationProfile({
    hoverLabelJa: '紫外線UVインデックスの光源が温かく点灯し光の筋がやわらかく放射される',
    clickLabelJa: '紫外線UVインデックスのライト点灯',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
      1: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'self' },
      2: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'self', delay: 1 },
      3: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'self', delay: 2 },
      4: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'self', delay: 3 },
      6: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'self' },
      8: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'self', delay: 1 },
    },
  }),

  'nature-i4-windsock': new SvgAnimationProfile({
    hoverLabelJa: '支柱ポールを固定したまま吹流し本体が付け根基点で崩れず風になびく',
    clickLabelJa: '風向き吹流しテスト',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'flagWaveLeft', click: 'flagWaveLeft', origin: 'left' },
      3: { hover: 'flagWaveLeft', click: 'flagWaveLeft', origin: 'left' },
      4: { hover: 'flagWaveLeft', click: 'flagWaveLeft', origin: 'left' },
    },
  }),

  // =========================================================================
  // 動物・生き物 (AN-45 〜 AN-69: 25点)
  // =========================================================================

  'creature-i4-fish-emblem': new SvgAnimationProfile({
    hoverLabelJa: '一筆書きフィッシュ紋章が水面の流れに乗るようにしなやかにうねりながら泳ぐ',
    clickLabelJa: '一筆書きフィッシュ紋章のスイム推進',
    clickId: 'driveThroughRight',
    contentMotion: { hover: 'koiUndulate', click: 'koiUndulate', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creature-i4-forest-bear': new SvgAnimationProfile({
    hoverLabelJa: '森のやさしいクマが愛嬌たっぷりに揺れながら瞳を動かしてこちらを見つめる',
    clickLabelJa: '森のやさしいクマのアクションポーズ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
      2: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
      4: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
      5: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
    },
  }),

  'creature-i4-honey-hive': new SvgAnimationProfile({
    hoverLabelJa: 'ミツバチの巣箱ハイブがふわりと空中に浮かび上がり優雅にホバリングする',
    clickLabelJa: 'ミツバチの巣箱ハイブの羽ばたき上昇',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creature-i4-scarab-beetle': new SvgAnimationProfile({
    hoverLabelJa: '黄金のスカラベ甲虫がのびやかに体を揺らして豊かな生命感を見せる',
    clickLabelJa: '黄金のスカラベ甲虫のアクションポーズ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creature-i4-dairy-cow': new SvgAnimationProfile({
    hoverLabelJa: '牧場の乳牛カウが愛嬌たっぷりに揺れながら瞳を動かしてこちらを見つめる',
    clickLabelJa: '牧場の乳牛カウのアクションポーズ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
      3: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
    },
  }),

  'creature-i4-mythic-unicorn': new SvgAnimationProfile({
    hoverLabelJa: '伝説の一角獣ユニコーンが愛嬌たっぷりに揺れながら瞳を動かしてこちらを見つめる',
    clickLabelJa: '伝説の一角獣ユニコーンのアクションポーズ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
    },
  }),

  'creature-i4-arctic-narwhal': new SvgAnimationProfile({
    hoverLabelJa: '北極海のイッカク鯨が水面の流れに乗るようにしなやかにうねりながら泳ぐ',
    clickLabelJa: '北極海のイッカク鯨のスイム推進',
    clickId: 'driveThroughRight',
    contentMotion: { hover: 'koiUndulate', click: 'koiUndulate', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
    },
  }),

  'creature-i4-shark-fin': new SvgAnimationProfile({
    hoverLabelJa: '波間を裂くサメ背びれが水面の流れに乗るようにしなやかにうねりながら泳ぐ',
    clickLabelJa: '波間を裂くサメ背びれのスイム推進',
    clickId: 'driveThroughRight',
    contentMotion: { hover: 'koiUndulate', click: 'koiUndulate', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creature-i4-night-bat': new SvgAnimationProfile({
    hoverLabelJa: '夜空を舞うコウモリがふわりと空中に浮かび上がり優雅にホバリングする',
    clickLabelJa: '夜空を舞うコウモリの羽ばたき上昇',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creature-i4-rocking-pony': new SvgAnimationProfile({
    hoverLabelJa: 'ゆらゆら木馬ポニーがのびやかに体を揺らして豊かな生命感を見せる',
    clickLabelJa: 'ゆらゆら木馬ポニーのアクションポーズ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creature-i4-sea-octopus': new SvgAnimationProfile({
    hoverLabelJa: '深海のタコオクトパスが水面の流れに乗るようにしなやかにうねりながら泳ぐ',
    clickLabelJa: '深海のタコオクトパスのスイム推進',
    clickId: 'driveThroughRight',
    contentMotion: { hover: 'koiUndulate', click: 'koiUndulate', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      6: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
      7: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
      8: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
      9: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
    },
  }),

  'creature-i4-bath-duck': new SvgAnimationProfile({
    hoverLabelJa: 'ぷかぷか浮かぶアヒルちゃんが愛らしく羽をパタパタと動かす',
    clickLabelJa: 'アヒルちゃん羽ばたき',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'flapRight', click: 'flapRight', origin: 'left' },
      4: { hover: 'flapRight', click: 'flapRight', origin: 'left' },
    },
  }),

  'creature-i4-forest-hedgehog': new SvgAnimationProfile({
    hoverLabelJa: '森のハリネズミが軽快にぴょんと弾んで生き生きと動き出す',
    clickLabelJa: '森のハリネズミの元気ジャンプ',
    clickId: 'pop',
    contentMotion: { hover: 'gameSlimeBounce', click: 'gameSlimeBounce', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creature-i4-desert-camel': new SvgAnimationProfile({
    hoverLabelJa: '砂漠の旅ラクダがのびやかに体を揺らして豊かな生命感を見せる',
    clickLabelJa: '砂漠の旅ラクダのアクションポーズ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creature-i4-eucalyptus-koala': new SvgAnimationProfile({
    hoverLabelJa: 'ユーカリのコアラが愛嬌たっぷりに揺れながら瞳を動かしてこちらを見つめる',
    clickLabelJa: 'ユーカリのコアラのアクションポーズ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
      4: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
    },
  }),

  'creature-i4-savanna-leopard': new SvgAnimationProfile({
    hoverLabelJa: 'サバンナのヒョウ大猫が愛嬌たっぷりに揺れながら瞳を動かしてこちらを見つめる',
    clickLabelJa: 'サバンナのヒョウ大猫のアクションポーズ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
      2: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
      4: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
      5: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
    },
  }),

  'creature-i4-stallion-head': new SvgAnimationProfile({
    hoverLabelJa: '凛々しい駿馬ヘッドが愛嬌たっぷりに揺れながら瞳を動かしてこちらを見つめる',
    clickLabelJa: '凛々しい駿馬ヘッドのアクションポーズ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
    },
  }),

  'creature-i4-playful-monkey': new SvgAnimationProfile({
    hoverLabelJa: 'やんちゃな森のお猿さんがぷにっと元気に跳ねながら愛らしい瞳をきょろりと動かす',
    clickLabelJa: 'やんちゃな森のお猿さんの元気ジャンプ',
    clickId: 'pop',
    contentMotion: { hover: 'gameSlimeBounce', click: 'gameSlimeBounce', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      6: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
      7: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
    },
  }),

  'creature-i4-morning-cobweb': new SvgAnimationProfile({
    hoverLabelJa: '放射状のクモの巣が朝露を宿して静かに回転・きらめく',
    clickLabelJa: 'クモの巣朝露スパークル',
    clickId: 'pulseBurst',
    contentMotion: { hover: 'snowSpin', click: 'spinCwOnce', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creature-i4-night-owl': new SvgAnimationProfile({
    hoverLabelJa: '森の賢者フクロウが羽をパタパタ動かしながら瞬きする',
    clickLabelJa: 'フクロウ羽ばたき挨拶',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'blink', click: 'blink', origin: 'self' },
      4: { hover: 'blink', click: 'blink', origin: 'self' },
      5: { hover: 'flapRight', click: 'flapRight', origin: 'right' },
    },
  }),

  'creature-i4-river-hippo': new SvgAnimationProfile({
    hoverLabelJa: '水辺の大きなカバがぷにっと元気に跳ねながら愛らしい瞳をきょろりと動かす',
    clickLabelJa: '水辺の大きなカバの元気ジャンプ',
    clickId: 'pop',
    contentMotion: { hover: 'gameSlimeBounce', click: 'gameSlimeBounce', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      5: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
      6: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
    },
  }),

  'creature-i4-fluffy-sheep': new SvgAnimationProfile({
    hoverLabelJa: 'もこもこ牧場のヒツジが軽快にぴょんと弾んで生き生きと動き出す',
    clickLabelJa: 'もこもこ牧場のヒツジの元気ジャンプ',
    clickId: 'pop',
    contentMotion: { hover: 'gameSlimeBounce', click: 'gameSlimeBounce', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creature-i4-farm-piglet': new SvgAnimationProfile({
    hoverLabelJa: '牧場のこぶたフェイスが軽快にぴょんと弾んで生き生きと動き出す',
    clickLabelJa: '牧場のこぶたフェイスの元気ジャンプ',
    clickId: 'pop',
    contentMotion: { hover: 'gameSlimeBounce', click: 'gameSlimeBounce', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creature-i4-peace-pigeon': new SvgAnimationProfile({
    hoverLabelJa: '平和の白いハトが翼を大きく羽ばたかせて優雅に舞う',
    clickLabelJa: '白いハトの飛翔',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'flapLeft', click: 'flapLeft', origin: 'bottom' },
    },
  }),

  'creature-i4-morning-rooster': new SvgAnimationProfile({
    hoverLabelJa: '朝の元気なニワトリが翼を元気よく羽ばたかせて時を告げる',
    clickLabelJa: 'ニワトリの羽ばたき',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'flapLeft', click: 'flapLeft', origin: 'right' },
      3: { hover: 'flapRight', click: 'flapRight', origin: 'topLeft' },
    },
  }),

  // =========================================================================
  // 乗り物・マップ (MB-35 〜 MB-59: 25点)
  // =========================================================================

  'mob-i4-car-front': new SvgAnimationProfile({
    hoverLabelJa: 'フロントビュー乗用車のヘッドライトが点灯し車体が軽快にサスペンション弾みする',
    clickLabelJa: 'フロントビュー乗用車のドライブ発進',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
      3: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self', delay: 1 },
    },
  }),

  'mob-i4-city-taxi': new SvgAnimationProfile({
    hoverLabelJa: '配車シティタクシーのヘッドライトが点灯し車体が軽快にサスペンション弾みする',
    clickLabelJa: '配車シティタクシーのドライブ発進',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
      4: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self', delay: 1 },
    },
  }),

  'mob-i4-shuttle-bus': new SvgAnimationProfile({
    hoverLabelJa: 'シャトルバス正面のヘッドライトが点灯し車体が軽快にサスペンション弾みする',
    clickLabelJa: 'シャトルバス正面のドライブ発進',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      6: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
      7: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self', delay: 1 },
    },
  }),

  'mob-i4-railway-track': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'mob-i4-flight-takeoff': new SvgAnimationProfile({
    hoverLabelJa: '滑走路を固定したまま飛行機が斜め右上へ力強く離陸上昇する',
    clickLabelJa: 'フライト離陸テイクオフ',
    clickId: 'flyThroughNe',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'liftUpLoop', click: 'liftUp', origin: 'viewbox' },
    },
  }),

  'mob-i4-flight-landing': new SvgAnimationProfile({
    hoverLabelJa: '滑走路を固定したまま飛行機が緩やかに降下して着陸アプローチする',
    clickLabelJa: 'フライト着陸ランディング',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'dropDown', click: 'dropDown', origin: 'viewbox' },
    },
  }),

  'mob-i4-map-pinned': new SvgAnimationProfile({
    hoverLabelJa: '現在地ピン留めマップの位置マーカーがポンと上下バウンドして目的地を明確に示す',
    clickLabelJa: '現在地ピン留めマップのスポットロック',
    clickId: 'pinGuideDrop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self' },
    },
  }),

  'mob-i4-checkin-pin': new SvgAnimationProfile({
    hoverLabelJa: 'チェックイン完了ピンの枠を固定したまま確認チェックが鮮やかな緑色で一筆書きされる',
    clickLabelJa: 'チェックイン完了ピンの認証完了マーク',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M15.04 16.92 l1.88 1.88 l3.76 -3.76', pathLength: 100, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
        motion: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self' },
        strokeScale: 1.15,
      },
    ],
  }),

  'mob-i4-add-spot-pin': new SvgAnimationProfile({
    hoverLabelJa: 'マップピン本体を固定したまま端のプラス登録記号のみが弾む',
    clickLabelJa: '新規スポット登録確定',
    clickId: 'pinGuideDrop',
    nodeMotions: {
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'mob-i4-home-address-pin': new SvgAnimationProfile({
    hoverLabelJa: 'マップピン本体を固定したまま端のホームアイコンのみが弾む',
    clickLabelJa: '自宅・拠点ピン選択',
    clickId: 'pinGuideDrop',
    nodeMotions: {
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'mob-i4-optimal-route': new SvgAnimationProfile({
    hoverLabelJa: '始点と終点のピンが脈打ち最適ルート経路が一筆で滑らかに描かれる',
    clickLabelJa: '最適ルート経路案内の経路ナビ開始',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      2: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M9.18 18.58 h7.99 a3.29 3.29 0 0 0 0 -6.58 h-10.34 a3.29 3.29 0 0 1 0 -6.58 H14.82', pathLength: 100 }),
        motion: { hover: 'growthLineDraw', click: 'growthLineDraw', origin: 'self' },
        strokeScale: 1.05,
      },
    ],
  }),

  'mob-i4-gps-locate': new SvgAnimationProfile({
    hoverLabelJa: 'GPS現在地ロック測位の位置マーカーがポンと上下バウンドして目的地を明確に示す',
    clickLabelJa: 'GPS現在地ロック測位のスポットロック',
    clickId: 'pinGuideDrop',
    contentMotion: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  'mob-i4-road-directions': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'mob-i4-parking-meter': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'mob-i4-speedometer': new SvgAnimationProfile({
    hoverLabelJa: 'メーター盤を固定したまま指針がぐんと右へ振り切れて加速を表す',
    clickLabelJa: '車両スピードメーターの動作チェック',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'needleSeek', click: 'needleSeek', origin: 'bottom' },
    },
  }),

  'mob-i4-kick-scooter': new SvgAnimationProfile({
    hoverLabelJa: '街乗りキックスクーターがスピード感あふれる動きでルートを前進走行する',
    clickLabelJa: '街乗りキックスクーターのドライブ発進',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'mob-i4-e-scooter': new SvgAnimationProfile({
    hoverLabelJa: '電動キックボードEVがスピード感あふれる動きでルートを前進走行する',
    clickLabelJa: '電動キックボードEVのドライブ発進',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'mob-i4-delivery-moped': new SvgAnimationProfile({
    hoverLabelJa: 'デリバリー原付スクーターがスピード感あふれる動きでルートを前進走行する',
    clickLabelJa: 'デリバリー原付スクーターのドライブ発進',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'mob-i4-camper-van': new SvgAnimationProfile({
    hoverLabelJa: '旅するキャンピングカーがスピード感あふれる動きでルートを前進走行する',
    clickLabelJa: '旅するキャンピングカーのドライブ発進',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'mob-i4-fire-engine': new SvgAnimationProfile({
    hoverLabelJa: '緊急はしご消防車がスピード感あふれる動きでルートを前進走行する',
    clickLabelJa: '緊急はしご消防車のドライブ発進',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'mob-i4-bus-stop': new SvgAnimationProfile({
    hoverLabelJa: '街角のバス停標識の線を一切動かさず中面の明滅と光彩アクセントで表現する',
    clickLabelJa: '街角のバス停標識の光彩ハイライト',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M18.6 3.4 L19.1 4.7 L20.4 5.2 L19.1 5.7 L18.6 7 L18.1 5.7 L16.8 5.2 L18.1 4.7 Z' }, 'solidFill'),
        motion: { hover: 'toothGleamStar', click: 'toothGleamStar', origin: 'self', delay: 0 },
        strokeScale: 0.72,
      },
    ],
  }),

  'mob-i4-sky-parachute': new SvgAnimationProfile({
    hoverLabelJa: 'パラシュートが風を受けながらゆらゆら穏やかに空中降下する',
    clickLabelJa: '空中パラシュート着地',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'mob-i4-speed-boat': new SvgAnimationProfile({
    hoverLabelJa: '快速スピードボートが水面のうねりに乗って軽快に海上・渓流を滑走する',
    clickLabelJa: '快速スピードボートの水上クルーズ',
    hoverId: 'sailCruise',
    clickId: 'driveThroughRight',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'mob-i4-river-kayak': new SvgAnimationProfile({
    hoverLabelJa: '渓流パドルカヤックが水面のうねりに乗って軽快に海上・渓流を滑走する',
    clickLabelJa: '渓流パドルカヤックの水上クルーズ',
    hoverId: 'sailCruise',
    clickId: 'driveThroughRight',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'mob-i4-highway-road': new SvgAnimationProfile({
    hoverLabelJa: 'ハイウェイ幹線道路のルート線・道路ガイドに沿って滑らかに走行ラインが流れる',
    clickLabelJa: 'ハイウェイ幹線道路の経路ナビ開始',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'trafficFlow', click: 'trafficFlow', origin: 'self' },
      2: { hover: 'trafficFlow', click: 'trafficFlow', origin: 'self', delay: 1 },
    },
  }),

  // =========================================================================
  // ゲーム・ファンタジー (GM-67 〜 GM-90: 24点)
  // =========================================================================

  'game-i4-chess-king': new SvgAnimationProfile({
    hoverLabelJa: 'チェス・キング王駒が主役の輝きを放ち周囲にきらめきスパークルが弾ける',
    clickLabelJa: 'チェス・キング王駒のスパークル演出',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
      4: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 1 },
    },
  }),

  'game-i4-hunter-bow': new SvgAnimationProfile({
    hoverLabelJa: '狩人のロングボウ弓矢が狙いを定めて矢を鋭く引き絞り放つ',
    clickLabelJa: '狩人のロングボウ弓矢の必中ショット',
    clickId: 'launch',
    contentMotion: { hover: 'gameArrowDraw', click: 'dartShoot', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'game-i4-war-hammer': new SvgAnimationProfile({
    hoverLabelJa: 'ドワーフ戦鎚ウォーハンマーが力強く振り下ろされ衝撃の軌跡アークが閃く',
    clickLabelJa: 'ドワーフ戦鎚ウォーハンマーの渾身の一撃',
    clickId: 'pop',
    contentMotion: { hover: 'gameAxeCleave', click: 'gameAxeCleave', origin: 'bottomLeft' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M15.6 5.2C18.4 7.4 19.6 10.6 19 14' }),
        motion: { hover: 'gameSlashArc', click: 'gameSlashArc', origin: 'self' },
        strokeScale: 0.75,
      },
    ],
  }),

  'game-i4-mech-wrench': new SvgAnimationProfile({
    hoverLabelJa: 'クラフト修理レンチが力強く振り下ろされ衝撃の軌跡アークが閃く',
    clickLabelJa: 'クラフト修理レンチの渾身の一撃',
    clickId: 'pop',
    contentMotion: { hover: 'gameAxeCleave', click: 'gameAxeCleave', origin: 'bottomLeft' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M15.6 5.2C18.4 7.4 19.6 10.6 19 14' }),
        motion: { hover: 'gameSlashArc', click: 'gameSlashArc', origin: 'self' },
        strokeScale: 0.75,
      },
    ],
  }),

  'game-i4-capture-orb': new SvgAnimationProfile({
    hoverLabelJa: '捕獲カプセルが左右にゆらゆら揺れ中央ボタンがキャッチ点灯する',
    clickLabelJa: 'モンスター捕獲ロック',
    hoverId: 'wiggle',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'game-i4-arcade-chomper': new SvgAnimationProfile({
    hoverLabelJa: 'レトロドットイーターの主要パーツが小気味よくアクションしてゲームプレイを盛り上げる',
    clickLabelJa: 'レトロドットイーターのプレイアクション',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'game-i4-space-ufo': new SvgAnimationProfile({
    hoverLabelJa: '空飛ぶ円盤UFO敵機がミステリアスに宙を浮遊しながら不気味な光を発する',
    clickLabelJa: '空飛ぶ円盤UFO敵機のSFワープ出現',
    clickId: 'pulseBurst',
    contentMotion: { hover: 'gameGhostFloat', click: 'gameGhostFloat', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      5: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self', delay: 1 },
      6: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self' },
      7: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self', delay: 2 },
    },
  }),

  'game-i4-deck-cards': new SvgAnimationProfile({
    hoverLabelJa: 'トランプデッキ手札の線を一切動かさず中面の明滅と光彩アクセントで表現する',
    clickLabelJa: 'トランプデッキ手札の光彩ハイライト',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M18.6 3.4 L19.1 4.7 L20.4 5.2 L19.1 5.7 L18.6 7 L18.1 5.7 L16.8 5.2 L18.1 4.7 Z' }, 'solidFill'),
        motion: { hover: 'toothGleamStar', click: 'toothGleamStar', origin: 'self', delay: 0 },
        strokeScale: 0.72,
      },
    ],
  }),

  'game-i4-bowling-strike': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'game-i4-baseball': new SvgAnimationProfile({
    hoverLabelJa: 'ベースボール硬球が回転しながら軽快にバウンドして試合の躍動感を表す',
    clickLabelJa: 'ベースボール硬球のスピンシュート',
    clickId: 'spinFull',
    contentMotion: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'game-i4-basketball': new SvgAnimationProfile({
    hoverLabelJa: 'バスケットボール球が回転しながら軽快にバウンドして試合の躍動感を表す',
    clickLabelJa: 'バスケットボール球のスピンシュート',
    clickId: 'spinFull',
    contentMotion: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'game-i4-soccer-ball': new SvgAnimationProfile({
    hoverLabelJa: 'サッカーフットボール球が回転しながら軽快にバウンドして試合の躍動感を表す',
    clickLabelJa: 'サッカーフットボール球のスピンシュート',
    clickId: 'spinFull',
    contentMotion: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'game-i4-tennis-ball': new SvgAnimationProfile({
    hoverLabelJa: 'テニスボール球が回転しながら軽快にバウンドして試合の躍動感を表す',
    clickLabelJa: 'テニスボール球のスピンシュート',
    clickId: 'spinFull',
    contentMotion: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'game-i4-volleyball': new SvgAnimationProfile({
    hoverLabelJa: 'ビーチバレーボール球が回転しながら軽快にバウンドして試合の躍動感を表す',
    clickLabelJa: 'ビーチバレーボール球のスピンシュート',
    clickId: 'spinFull',
    contentMotion: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'game-i4-table-tennis': new SvgAnimationProfile({
    hoverLabelJa: 'ラケット本体を崩さず固定したままピンポン球のみが軽快に弾み上がる',
    clickLabelJa: '卓球スマッシュサーブ',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'game-i4-golf-hole': new SvgAnimationProfile({
    hoverLabelJa: 'ゴルフカップを固定したまま旗竿が根元から一体でしなやかに風になびく',
    clickLabelJa: 'ホールインワン達成',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'golfFlagSway', click: 'golfFlagSway', origin: 'viewbox' },
    },
  }),

  'game-i4-archery-arrow': new SvgAnimationProfile({
    hoverLabelJa: '羽根付きアーチェリー矢が狙いを定めて矢を鋭く引き絞り放つ',
    clickLabelJa: '羽根付きアーチェリー矢の必中ショット',
    clickId: 'launch',
    contentMotion: { hover: 'gameArrowDraw', click: 'dartShoot', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'game-i4-paladin-crest': new SvgAnimationProfile({
    hoverLabelJa: '聖騎士紋章シールドの外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '聖騎士紋章シールドの中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'game-i4-racing-helmet': new SvgAnimationProfile({
    hoverLabelJa: 'レースドライバーヘルメットの主要パーツが小気味よくアクションしてゲームプレイを盛り上げる',
    clickLabelJa: 'レースドライバーヘルメットのプレイアクション',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'game-i4-enchanter-wand': new SvgAnimationProfile({
    hoverLabelJa: 'エンチャント魔導ステッキが主役の輝きを放ち周囲にきらめきスパークルが弾ける',
    clickLabelJa: 'エンチャント魔導ステッキのスパークル演出',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 1 },
      4: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 2 },
    },
  }),

  'game-i4-alien-ufo': new SvgAnimationProfile({
    hoverLabelJa: 'SF円盤UFO襲来がミステリアスに宙を浮遊しながら不気味な光を発する',
    clickLabelJa: 'SF円盤UFO襲来のSFワープ出現',
    clickId: 'pulseBurst',
    contentMotion: { hover: 'gameGhostFloat', click: 'gameGhostFloat', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      5: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self', delay: 1 },
      6: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self' },
      7: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self', delay: 2 },
    },
  }),

  'game-i4-space-alien': new SvgAnimationProfile({
    hoverLabelJa: '宇宙人エイリアン顔がミステリアスに宙を浮遊しながら不気味な光を発する',
    clickLabelJa: '宇宙人エイリアン顔のSFワープ出現',
    clickId: 'pulseBurst',
    contentMotion: { hover: 'gameGhostFloat', click: 'gameGhostFloat', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'game-i4-chess-tower': new SvgAnimationProfile({
    hoverLabelJa: 'チェス駒の台座と塔身が分離せず一体となって軽やかに浮上する',
    clickLabelJa: 'ルーク駒の前進',
    clickId: 'pop',
    contentMotion: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom' },
  }),

  'game-i4-stage-clear': new SvgAnimationProfile({
    hoverLabelJa: 'クラッカー本体を固定したまま飛び出す紙吹雪パーツのみが華やかに舞い弾ける',
    clickLabelJa: 'ステージクリア祝砲',
    clickId: 'pulseBurst',
    nodeMotions: {
      1: { hover: 'gradConfetti', click: 'gradConfetti', origin: 'bottomLeft', delay: 0 },
      2: { hover: 'gradConfetti', click: 'gradConfetti', origin: 'bottomLeft', delay: 1 },
      3: { hover: 'gradConfetti', click: 'gradConfetti', origin: 'bottomLeft', delay: 2 },
      4: { hover: 'gradConfetti', click: 'gradConfetti', origin: 'bottomLeft', delay: 0 },
      5: { hover: 'gradConfetti', click: 'gradConfetti', origin: 'bottomLeft', delay: 1 },
      6: { hover: 'gradConfetti', click: 'gradConfetti', origin: 'bottomLeft', delay: 2 },
      7: { hover: 'gradConfetti', click: 'gradConfetti', origin: 'bottomLeft', delay: 0 },
      8: { hover: 'gradConfetti', click: 'gradConfetti', origin: 'bottomLeft', delay: 1 },
      9: { hover: 'gradConfetti', click: 'gradConfetti', origin: 'bottomLeft', delay: 2 },
    },
  }),

};
