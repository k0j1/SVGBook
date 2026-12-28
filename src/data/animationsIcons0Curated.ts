import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 由来の再構築オリジナルSVG（全16カテゴリー・16点）に対応する
 * 固有パーツアニメーション定義。
 */
export const ICONS0_CURATED_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  'ui-filter-funnel': new SvgAnimationProfile({
    hoverLabelJa: '絞り込みバーが整列し漏斗の下から抽出データ粒が滴り落ちる',
    clickLabelJa: 'フィルター条件抽出を実行',
    nodeMotions: {
      2: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 0 },
      3: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 12, cy: 19.8, r: 0.95 }, 'solidFill'),
        motion: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 0 },
      },
      {
        node: new SvgPrimitiveNode('circle', { cx: 12, cy: 18.4, r: 0.75 }, 'solidFill'),
        motion: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 2 },
      },
    ],
  }),

  'tech-ai-robot': new SvgAnimationProfile({
    hoverLabelJa: 'ロボットの両目が瞬きしてアンテナ先端から通信波が発信',
    clickLabelJa: 'エージェント応答パルス起動',
    nodeMotions: {
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      6: { hover: 'eyeBlinkNatural', click: 'eyeBlinkNatural', origin: 'self' },
      7: { hover: 'eyeBlinkNatural', click: 'eyeBlinkNatural', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M9.4 2.4A4.2 4.2 0 0 1 14.6 2.4' }),
        motion: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottom' },
        strokeScale: 0.75,
      },
    ],
  }),

  'ec-coupon-ticket': new SvgAnimationProfile({
    hoverLabelJa: 'チケットが軽やかに揺れて星エンブレムがキラリと輝く',
    clickLabelJa: '割引クーポンを適用',
    contentMotion: {
      hover: 'swing',
      click: 'swingOnce',
      origin: 'viewbox',
    },
    nodeMotions: {
      5: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'self' },
    },
  }),

  'media-clapperboard': new SvgAnimationProfile({
    hoverLabelJa: '上部クラッパーアームが大きく開いてカチンと閉じる撮影開始動作',
    clickLabelJa: 'カチンコを鳴らして撮影スタート',
    nodeMotions: {
      4: { hover: 'clapperSnap', click: 'clapperSnap', origin: 'bottomLeft' },
    },
  }),

  'comm-megaphone': new SvgAnimationProfile({
    hoverLabelJa: 'メガホンから2重のアナウンス音波が力強く広がる',
    clickLabelJa: 'お知らせブロードキャスト発信',
    contentMotion: {
      hover: 'speakerThump',
      click: 'speakerThump',
      origin: 'left',
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M19.8 8.8A3.6 3.6 0 0 1 19.8 14' }),
        motion: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left', delay: 0 },
        strokeScale: 0.85,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M21.4 6.8A6.2 6.2 0 0 1 21.4 16' }),
        motion: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left', delay: 1 },
        strokeScale: 0.78,
      },
    ],
  }),

  'sns-party-celebrate': new SvgAnimationProfile({
    hoverLabelJa: 'クラッカーからリボンと紙吹雪が勢いよく舞い上がる',
    clickLabelJa: '祝福クラッカーを鳴らす',
    nodeMotions: {
      3: { hover: 'gradConfetti', click: 'gradConfetti', origin: 'bottomLeft', delay: 0 },
      4: { hover: 'gradConfetti', click: 'gradConfetti', origin: 'left', delay: 1 },
      5: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 1 },
      6: { hover: 'gradConfetti', click: 'gradConfetti', origin: 'self', delay: 2 },
      7: { hover: 'gradConfetti', click: 'gradConfetti', origin: 'self', delay: 0 },
    },
  }),

  'sec-face-id': new SvgAnimationProfile({
    hoverLabelJa: '四隅フレームがロックオンしスキャンレーザーが上下走査',
    clickLabelJa: '顔認証スキャンを実行',
    nodeMotions: {
      1: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'viewbox' },
      2: { hover: 'eyeBlinkNatural', click: 'eyeBlinkNatural', origin: 'self' },
      3: { hover: 'eyeBlinkNatural', click: 'eyeBlinkNatural', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 5.8, y1: 12, x2: 18.2, y2: 12 }),
        motion: { hover: 'scanBeamY', click: 'scanBeamY', origin: 'self' },
        strokeScale: 0.8,
      },
    ],
  }),

  'creative-scissors': new SvgAnimationProfile({
    hoverLabelJa: '上下の刃が支点を中心にチョキチョキと開閉してカット',
    clickLabelJa: 'トリミングカットを実行',
    nodeMotions: {
      0: { hover: 'scissorSnipUpper', click: 'scissorSnipUpper', origin: 'viewbox' },
      1: { hover: 'scissorSnipUpper', click: 'scissorSnipUpper', origin: 'viewbox' },
      2: { hover: 'scissorSnipLower', click: 'scissorSnipLower', origin: 'viewbox' },
      3: { hover: 'scissorSnipLower', click: 'scissorSnipLower', origin: 'viewbox' },
    },
  }),

  'biz-piggy-bank': new SvgAnimationProfile({
    hoverLabelJa: 'コインが頭上の投入口へ落ち込み貯金箱が弾む',
    clickLabelJa: '貯蓄コインをチャリンと投入',
    contentMotion: {
      hover: 'cartBounceLoad',
      click: 'cartBounceLoad',
      origin: 'bottom',
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 11.5, cy: 4.4, r: 1.7 }),
        motion: { hover: 'coinDropSlot', click: 'coinDropSlot', origin: 'self' },
        strokeScale: 0.85,
      },
    ],
  }),

  'med-syringe': new SvgAnimationProfile({
    hoverLabelJa: 'ピストンが押し込まれ針先から薬液のしずくがぽとりと落ちる',
    clickLabelJa: 'ワクチン投与モーション再生',
    nodeMotions: {
      5: { hover: 'syringePlunge', click: 'syringePlunge', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 3.1, cy: 20.6, r: 0.85 }, 'solidFill'),
        motion: { hover: 'syringeDrop', click: 'syringeDrop', origin: 'self' },
      },
    ],
  }),

  'edu-telescope': new SvgAnimationProfile({
    hoverLabelJa: '鏡筒が夜空へ向かって角度を変え前方の星々が瞬く',
    clickLabelJa: '星空を天体観測',
    nodeMotions: {
      0: { hover: 'seeSaw', click: 'seeSaw', origin: 'viewbox' },
      1: { hover: 'seeSaw', click: 'seeSaw', origin: 'viewbox' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M19.8 3.2V5.6M18.6 4.4H21' }),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 0 },
        strokeScale: 0.8,
      },
      {
        node: new SvgPrimitiveNode('circle', { cx: 14.4, cy: 3.6, r: 0.7 }, 'solidFill'),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 2 },
      },
    ],
  }),

  'nature-campfire-flame': new SvgAnimationProfile({
    hoverLabelJa: '外炎と橙色の内炎が有機的にゆらめき火の粉が舞い上がる',
    clickLabelJa: '炎が勢いよく燃え上がる',
    nodeMotions: {
      0: { hover: 'flameFlicker', click: 'flameFlicker', origin: 'bottom' },
      1: { hover: 'flameFlicker', click: 'flameFlicker', origin: 'bottom' },
      2: { hover: 'flameFlicker', click: 'flameFlicker', origin: 'bottom', delay: 1 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 8.6, cy: 6.2, r: 0.65, fill: GLOBAL_THEME.svgMotifColors.flameOrange },
          'solidFill'
        ),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'self', delay: 0 },
      },
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 15.8, cy: 5.4, r: 0.6, fill: GLOBAL_THEME.svgMotifColors.flameOrange },
          'solidFill'
        ),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'self', delay: 2 },
      },
    ],
  }),

  'creature-snail': new SvgAnimationProfile({
    hoverLabelJa: 'カタツムリがのんびり前へ進み二本の触角がゆらゆら揺れる',
    clickLabelJa: 'マイペース前進ステップ',
    nodeMotions: {
      0: { hover: 'snailGlide', click: 'snailGlide', origin: 'bottom' },
      1: { hover: 'snailGlide', click: 'snailGlide', origin: 'bottom' },
      2: { hover: 'snailGlide', click: 'snailGlide', origin: 'bottom' },
      3: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
      4: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
      5: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    },
  }),

  'life-alarm-clock': new SvgAnimationProfile({
    hoverLabelJa: 'ツインベルがジリリッと小刻みに振動し鳴動波が広がる',
    clickLabelJa: '目覚ましアラーム鳴動',
    contentMotion: {
      hover: 'alarmClockRing',
      click: 'alarmClockRing',
      origin: 'viewbox',
    },
    nodeMotions: {
      6: { hover: 'needleSeek', click: 'needleSeek', origin: 'viewbox' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M3.2 5.4A4.6 4.6 0 0 1 6.2 2.6' }),
        motion: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 0 },
        strokeScale: 0.78,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M20.8 5.4A4.6 4.6 0 0 0 17.8 2.6' }),
        motion: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 1 },
        strokeScale: 0.78,
      },
    ],
  }),

  'mob-harbor-anchor': new SvgAnimationProfile({
    hoverLabelJa: 'いかりが波に揺られるように振り子運動し水面の波紋が広がる',
    clickLabelJa: '港へ投錨して停泊',
    contentMotion: {
      hover: 'swing',
      click: 'swingOnce',
      origin: 'top',
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M6.8 21.4C9.2 22.4 14.8 22.4 17.2 21.4' }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self' },
        strokeScale: 0.78,
      },
    ],
  }),

  'game-crossed-swords': new SvgAnimationProfile({
    hoverLabelJa: '左右の双剣が鋭く打ち合い中央で金属火花が閃く',
    clickLabelJa: 'デュアルソード激突クラッシュ',
    nodeMotions: {
      0: { hover: 'swordClashLeft', click: 'swordClashLeft', origin: 'viewbox' },
      1: { hover: 'swordClashLeft', click: 'swordClashLeft', origin: 'viewbox' },
      2: { hover: 'swordClashRight', click: 'swordClashRight', origin: 'viewbox' },
      3: { hover: 'swordClashRight', click: 'swordClashRight', origin: 'viewbox' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'path',
          { d: 'M12 6.8V9.6M10.6 8.2H13.4', stroke: GLOBAL_THEME.svgMotifColors.warningYellowFill },
          'customStroke'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
        strokeScale: 0.85,
      },
    ],
  }),
};
