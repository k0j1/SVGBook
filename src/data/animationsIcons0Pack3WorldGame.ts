import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第3弾キュレーション（自然・天気 / 動物・生き物 / 交通・マップ / ゲーム・エンタメ：計22点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_PACK3_WORLD_GAME_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // 自然・天気 (NT-29 〜 NT-34: 6点)
  // =========================================================================

  'nature-i3-morning-haze': new SvgAnimationProfile({
    hoverLabelJa: '水平線の朝日が柔らかに昇り3層の朝靄ラインがゆったり漂う',
    clickLabelJa: '夜明けサンライズ点灯',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'sunriseGrow', click: 'sunriseGrow', origin: 'bottom' },
      2: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'bottom' },
      4: { hover: 'waveSway', click: 'waveSway', origin: 'self', delay: 0 },
      5: { hover: 'waveSway', click: 'waveSway', origin: 'self', delay: 1 },
    },
  }),

  'nature-i3-cloud-moon': new SvgAnimationProfile({
    hoverLabelJa: '夜雲がゆったり横へ漂い奥の三日月が静かに輝く',
    clickLabelJa: '夜空の朧月プレビュー',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
      3: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
      1: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'nature-i3-summer-heat': new SvgAnimationProfile({
    hoverLabelJa: '太陽の光芒が照りつけ温度計の水銀柱がぐっと上昇する',
    clickLabelJa: '猛暑日気温アラート',
    clickId: 'pulseBurst',
    nodeMotions: {
      1: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'growY', click: 'growY', origin: 'bottom' },
      5: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'self' },
    },
  }),

  'nature-i3-garden-shrub': new SvgAnimationProfile({
    hoverLabelJa: '丸く茂った新緑の葉冠がそよ風を受けて心地よく揺れる',
    clickLabelJa: '庭園グリーンそよ風',
    clickId: 'pop',
    contentMotion: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
  }),

  'nature-i3-wheat-harvest': new SvgAnimationProfile({
    hoverLabelJa: '黄金色に実った稲穂が秋の収穫風にしなやかに揺れる',
    clickLabelJa: '豊作ハーベストスウェイ',
    clickId: 'pop',
    contentMotion: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottomLeft' },
  }),

  'nature-i3-solar-eclipse': new SvgAnimationProfile({
    hoverLabelJa: '月影の境界弧がゆったり重なり皆既日食の神秘的な光輪が輝く',
    clickLabelJa: 'エクリプス天体観測',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
    },
  }),

  // =========================================================================
  // 動物・生き物 (AN-40 〜 AN-44: 5点)
  // =========================================================================

  'creature-i3-honeybee': new SvgAnimationProfile({
    hoverLabelJa: 'ミツバチがふわりとホバリングしながら左右の羽を軽快に羽ばたく',
    clickLabelJa: 'ハニービー受粉フライト',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'flapLeft', click: 'flapLeft', origin: 'right' },
      4: { hover: 'flapRight', click: 'flapRight', origin: 'left' },
    },
  }),

  'creature-i3-sea-crab': new SvgAnimationProfile({
    hoverLabelJa: '砂浜のカニが両ハサミを元気よく振りながら軽やかに横歩きする',
    clickLabelJa: 'カニクラブ横歩きダッシュ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'flapLeft', click: 'flapLeft', origin: 'bottom' },
      3: { hover: 'flapRight', click: 'flapRight', origin: 'bottom' },
    },
  }),

  'creature-i3-pond-frog': new SvgAnimationProfile({
    hoverLabelJa: '水辺のカエルがぴょんと元気に跳ねて大きな瞳をきょろりと動かす',
    clickLabelJa: 'アマガエルジャンプ',
    clickId: 'pop',
    contentMotion: { hover: 'gameSlimeBounce', click: 'gameSlimeBounce', origin: 'bottom' },
    nodeMotions: {
      2: { hover: 'eyeLookAround', click: 'eyeLookAround', origin: 'self' },
      3: { hover: 'eyeLookAround', click: 'eyeLookAround', origin: 'self' },
    },
  }),

  'creature-i3-ocean-shark': new SvgAnimationProfile({
    hoverLabelJa: 'オーシャンシャークがしなやかに波を切って大海原を悠然と回遊する',
    clickLabelJa: 'シャーク高速回遊スイム',
    clickId: 'driveThroughRight',
    contentMotion: { hover: 'koiUndulate', click: 'koiUndulate', origin: 'viewbox' },
  }),

  'creature-i3-jellyfish': new SvgAnimationProfile({
    hoverLabelJa: 'クラゲの傘がゆったり拍動しながら3本の触手が優雅にゆらめく',
    clickLabelJa: '深海クラゲふわり推進',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'jellyfishBellPulse', click: 'jellyfishBellPulse', origin: 'top' },
      1: { hover: 'jellyfishBellPulse', click: 'jellyfishBellPulse', origin: 'top' },
      2: { hover: 'jellyfishBellPulse', click: 'jellyfishBellPulse', origin: 'top' },
      3: { hover: 'waveSway', click: 'waveSway', origin: 'top', delay: 0 },
      4: { hover: 'waveSway', click: 'waveSway', origin: 'top', delay: 1 },
      5: { hover: 'waveSway', click: 'waveSway', origin: 'top', delay: 2 },
    },
  }),

  // =========================================================================
  // 交通・マップ (MB-29 〜 MB-34: 6点)
  // =========================================================================

  'mob-i3-helicopter': new SvgAnimationProfile({
    hoverLabelJa: 'ヘリコプターが空中ホバリングしながら上部ローターが高速回転感を放つ',
    clickLabelJa: 'レスキューヘリ出動飛行',
    hoverId: 'float',
    clickId: 'driveThroughRight',
    nodeMotions: {
      1: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'self' },
    },
  }),

  'mob-i3-submarine': new SvgAnimationProfile({
    hoverLabelJa: '深海潜水艦がゆったり潜航しながら3連丸窓が順番に点灯する',
    clickLabelJa: '深海探査サブマリン潜航',
    hoverId: 'sailCruise',
    clickId: 'driveThroughRight',
    nodeMotions: {
      5: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 0 },
      6: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 1 },
      7: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 2 },
    },
  }),

  'mob-i3-traffic-lights': new SvgAnimationProfile({
    hoverLabelJa: '上・中・下の3つの信号ランプが赤・黄・青のように順に明滅する',
    clickLabelJa: '交通シグナル切替サイクル',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      4: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
    },
  }),

  'mob-i3-parking-sign': new SvgAnimationProfile({
    hoverLabelJa: 'パーキング円形標識がフォーカス脈動し駐車可能スポットを案内する',
    clickLabelJa: '駐車場マップピン確定',
    clickId: 'pinGuideDrop',
    contentMotion: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'mob-i3-ev-charger': new SvgAnimationProfile({
    hoverLabelJa: 'スタンド中央の稲妻シンボルが鮮やかに発光しEV急速充電を示す',
    clickLabelJa: 'EV急速チャージ開始',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      4: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'path',
          {
            d: 'M10.2 8.4L7.8 12.4H11.4L9 16.4',
            pathLength: 100,
            stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay,
          },
          'customStroke'
        ),
        motion: { hover: 'cableElectricFlow', click: 'cableElectricFlow', origin: 'self' },
        strokeScale: 1.12,
      },
    ],
  }),

  'mob-i3-gps-arrow': new SvgAnimationProfile({
    hoverLabelJa: 'GPS方位カーソルが進行方向へ軽快に前進パルスしながらルートを先導する',
    clickLabelJa: 'ルートナビゲーション開始',
    clickId: 'launch',
    contentMotion: { hover: 'liftUpLoop', click: 'liftUp', origin: 'viewbox' },
  }),

  // =========================================================================
  // ゲーム・エンタメ (GM-62 〜 GM-66: 5点)
  // =========================================================================

  'game-i3-chess-bishop': new SvgAnimationProfile({
    hoverLabelJa: 'チェス・ビショップ駒全体が盤面から軽やかに浮き上がり斜め前進を構える',
    clickLabelJa: 'ビショップ駒着地ムーブ',
    clickId: 'pop',
    contentMotion: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom' },
  }),

  'game-i3-chess-pawn': new SvgAnimationProfile({
    hoverLabelJa: 'チェス・ポーン駒全体が一歩前進するように弾みながら進軍する',
    clickLabelJa: 'ポーン一歩前進着地',
    clickId: 'pop',
    contentMotion: { hover: 'cartBounceLoad', click: 'cartBounceLoad', origin: 'bottom' },
  }),

  'game-i3-card-diamond': new SvgAnimationProfile({
    hoverLabelJa: 'トランプのダイヤスートが鮮やかに輝きながらカードめくり演出を行う',
    clickLabelJa: 'ダイヤカードフリップ',
    clickId: 'flip180',
    contentMotion: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'viewbox' },
  }),

  'game-i3-card-heart': new SvgAnimationProfile({
    hoverLabelJa: 'トランプのハートスートがトクンと力強く鼓動して切り札の熱量を示す',
    clickLabelJa: 'ハート切り札ドロー',
    clickId: 'pulseBurst',
    contentMotion: { hover: 'snsLikePop', click: 'snsLikePop', origin: 'viewbox' },
  }),

  'game-i3-crystal-orb': new SvgAnimationProfile({
    hoverLabelJa: '水晶球が神秘的に輝き内部の魔力スターがきらめき未来を映し出す',
    clickLabelJa: '水晶オーブ魔力占い発動',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      4: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 12, cy: 10.6, r: 4.4, stroke: GLOBAL_THEME.svgMotifColors.gemVioletStroke },
          'customStroke'
        ),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self' },
        strokeScale: 0.72,
      },
    ],
  }),
};
