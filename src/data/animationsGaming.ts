import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * サイコロ1〜6共通の宙返りダイスロールプロファイルを生成するヘルパー関数。
 */
const createDiceRollProfile = (pipCount: number): SvgAnimationProfile =>
  new SvgAnimationProfile({
    hoverLabelJa: `${pipCount}の目のサイコロが軽快に宙返りして着地`,
    clickLabelJa: `ダイスロール（${pipCount}の目）`,
    contentMotion: {
      hover: 'gameDiceRoll',
      click: 'gameDiceRoll',
      origin: 'viewbox',
    },
  });

/**
 * ゲーム・エンタメカテゴリー（42点）の固有アニメーション定義。
 * コントローラー・武器防具・サイコロ（1〜6）・キャラクター職業・モンスター・
 * 各種ゲームアイテムそれぞれの生態や演出をパーツ単位で生き生きと表現する。
 */
export const GAMING_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  'game-controller': new SvgAnimationProfile({
    hoverLabelJa: '十字キーとABボタンが軽快に操作され無線信号が発信',
    clickLabelJa: 'ゲームコマンド連打入力',
    nodeMotions: {
      2: { hover: 'gameDpadTilt', click: 'gameDpadTilt', origin: 'self' },
      3: { hover: 'gameDpadTilt', click: 'gameDpadTilt', origin: 'self' },
      4: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'self', delay: 0 },
      5: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'self', delay: 2 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M9.6 4.8A4.2 4.2 0 0 1 14.4 4.8' }),
        motion: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottom' },
        strokeScale: 0.75,
      },
    ],
  }),
  'game-sword': new SvgAnimationProfile({
    hoverLabelJa: '剣を振り下ろすと同時に鋭い斬撃の円弧光跡が閃く',
    clickLabelJa: 'クリティカルスラッシュ斬撃',
    contentMotion: {
      hover: 'gameSwordSlash',
      click: 'gameSwordSlash',
      origin: 'bottomLeft',
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', {
          d: 'M12.2 2.8A10.2 10.2 0 0 1 21 11.6',
          pathLength: 100,
        }),
        motion: { hover: 'gameSlashArc', click: 'gameSlashArc' },
        strokeScale: 0.88,
      },
    ],
  }),
  'game-shield': new SvgAnimationProfile({
    hoverLabelJa: 'シールドが衝撃を受け止めて防御バリア波紋を放つ',
    clickLabelJa: 'ジャストガード発動',
    contentMotion: {
      hover: 'gameShieldGuard',
      click: 'gameShieldGuard',
      origin: 'viewbox',
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M5.2 5.4L12 2.4L18.8 5.4' }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'top' },
        strokeScale: 0.72,
      },
    ],
  }),
  'game-hp-heart': new SvgAnimationProfile({
    hoverLabelJa: 'ライフハートが力強く鼓動し回復プラス光が昇る',
    clickLabelJa: 'HP全回復パルス',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'heartbeat', origin: 'viewbox' },
      1: { hover: 'heartbeat', click: 'heartbeat', origin: 'viewbox' },
      2: { hover: 'heartbeat', click: 'heartbeat', origin: 'viewbox' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 18.8, y1: 5.2, x2: 18.8, y2: 8, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen },
          'customStroke'
        ),
        motion: { hover: 'motionSplashUp', click: 'motionSplashUp', origin: 'self', delay: 1 },
        strokeScale: 0.82,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 17.4, y1: 6.6, x2: 20.2, y2: 6.6, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen },
          'customStroke'
        ),
        motion: { hover: 'motionSplashUp', click: 'motionSplashUp', origin: 'self', delay: 1 },
        strokeScale: 0.82,
      },
    ],
  }),
  'game-potion': new SvgAnimationProfile({
    hoverLabelJa: '瓶内の回復液が揺らぎ気泡が次々と湧き上がる',
    clickLabelJa: 'エリクサー調合バブル',
    nodeMotions: {
      0: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'bottom' },
      3: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'bottom' },
      4: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', origin: 'self', delay: 0 },
      5: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', origin: 'self', delay: 2 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 12.2, cy: 13.8, r: 0.65 }, 'solidFill'),
        motion: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', origin: 'self', delay: 1 },
      },
    ],
  }),
  'game-trophy': new SvgAnimationProfile({
    hoverLabelJa: '優勝トロフィーが誇らしく輝き金色の祝福線が放たれる',
    clickLabelJa: '実績解除ファンファーレ',
    nodeMotions: {
      0: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'bottom' },
      1: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'bottom' },
      2: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'bottom' },
      3: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 12, y1: 1.5, x2: 12, y2: 3, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 0 },
        strokeScale: 0.85,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 6.2, y1: 2.6, x2: 7.4, y2: 3.8, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 1 },
        strokeScale: 0.85,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 17.8, y1: 2.6, x2: 16.6, y2: 3.8, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 2 },
        strokeScale: 0.85,
      },
    ],
  }),
  'game-coin': new SvgAnimationProfile({
    hoverLabelJa: 'ゴールドコインが横軸回転しながら弾んで閃く',
    clickLabelJa: 'コイン獲得スピン',
    contentMotion: {
      hover: 'gameCoinSpin',
      click: 'gameCoinSpin',
      origin: 'viewbox',
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 19.2, y1: 3.2, x2: 19.2, y2: 5.6, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
        strokeScale: 0.78,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 18, y1: 4.4, x2: 20.4, y2: 4.4, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
        strokeScale: 0.78,
      },
    ],
  }),
  'game-crown': new SvgAnimationProfile({
    hoverLabelJa: '王冠の3つの宝玉が順に煌めき威厳ある輝きを放つ',
    clickLabelJa: 'チャンピオン戴冠フラッシュ',
    nodeMotions: {
      0: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'bottom' },
      1: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'bottom' },
      2: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'bottom' },
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 0 },
      4: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 1 },
      5: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 2 },
    },
  }),
  'game-treasure-chest': new SvgAnimationProfile({
    hoverLabelJa: '宝箱の蓋が開いて中から黄金の宝光が溢れ出す',
    clickLabelJa: 'トレジャーオープン演出',
    nodeMotions: {
      2: { hover: 'giftLidPop', click: 'giftLidPop', origin: 'bottom' },
      5: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 12, y1: 9.2, x2: 12, y2: 5.2, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'bottom', delay: 0 },
        strokeScale: 0.85,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 9.4, y1: 9.4, x2: 7.2, y2: 6.2, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'bottom', delay: 1 },
        strokeScale: 0.85,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 14.6, y1: 9.4, x2: 16.8, y2: 6.2, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'bottom', delay: 2 },
        strokeScale: 0.85,
      },
    ],
  }),
  'game-joystick': new SvgAnimationProfile({
    hoverLabelJa: 'スティックレバーが左右に傾き連射ボタンを叩く',
    clickLabelJa: 'コマンド技入力アクション',
    nodeMotions: {
      2: { hover: 'gameJoystickTilt', click: 'gameJoystickTilt', origin: 'bottom' },
      3: { hover: 'gameJoystickTilt', click: 'gameJoystickTilt', origin: 'bottom' },
      4: { hover: 'gameJoystickTilt', click: 'gameJoystickTilt', origin: 'bottom' },
      5: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'bottom' },
    },
  }),
  'game-ghost': new SvgAnimationProfile({
    hoverLabelJa: 'ゴーストがふわふわ浮遊しながら左右へ瞳をキョロキョロ動かす',
    clickLabelJa: 'アーケード追跡モード',
    nodeMotions: {
      0: { hover: 'gameGhostFloat', click: 'gameGhostFloat', origin: 'self' },
      1: { hover: 'gameGhostFloat', click: 'gameGhostFloat', origin: 'self' },
      2: { hover: 'gameGhostFloat', click: 'gameGhostFloat', origin: 'self' },
      3: { hover: 'gameGhostFloat', click: 'gameGhostFloat', origin: 'self' },
      4: { hover: 'eyeLookAround', click: 'eyeLookAround', origin: 'self' },
      5: { hover: 'eyeLookAround', click: 'eyeLookAround', origin: 'self' },
    },
  }),

  // --- サイコロ 1〜6の目 ---
  'game-dice-1': createDiceRollProfile(1),
  'game-dice-2': createDiceRollProfile(2),
  'game-dice-3': createDiceRollProfile(3),
  'game-dice-4': createDiceRollProfile(4),
  'game-dice-5': createDiceRollProfile(5),
  'game-dice-6': createDiceRollProfile(6),

  // --- RPG キャラクター・職業別アイコン ---
  'game-job-king': new SvgAnimationProfile({
    hoverLabelJa: '王様の王冠宝玉が輝き黄金の威光オーラが放たれる',
    clickLabelJa: '国王の勅命フラッシュ',
    nodeMotions: {
      0: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'bottom' },
      1: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'bottom' },
      4: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
      5: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 12, y1: 1.6, x2: 12, y2: 3.4, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 0 },
        strokeScale: 0.85,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 7.4, y1: 3, x2: 8.6, y2: 4.3, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 1 },
        strokeScale: 0.85,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 16.6, y1: 3, x2: 15.4, y2: 4.3, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 2 },
        strokeScale: 0.85,
      },
    ],
  }),
  'game-job-hero': new SvgAnimationProfile({
    hoverLabelJa: '勇者が剣を力強く掲げて振り、右手の盾で身を守る',
    clickLabelJa: '勇者の剣盾バトルアクション',
    nodeMotions: {
      4: { hover: 'gameHeroSwordRaise', click: 'gameHeroSwordRaise', origin: 'right' },
      5: { hover: 'gameHeroSwordRaise', click: 'gameHeroSwordRaise', origin: 'bottom' },
      6: { hover: 'gameShieldGuard', click: 'gameShieldGuard', origin: 'self' },
      7: { hover: 'gameShieldGuard', click: 'gameShieldGuard', origin: 'self' },
      8: { hover: 'gameShieldGuard', click: 'gameShieldGuard', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 5.6, y1: 1.2, x2: 5.6, y2: 2.6, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
        strokeScale: 0.8,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 4.6, y1: 2.1, x2: 6.6, y2: 2.1, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
        strokeScale: 0.8,
      },
    ],
  }),
  'game-job-warrior': new SvgAnimationProfile({
    hoverLabelJa: '騎士兜が衝撃に身構えてT字バイザーへ鋼の光沢が走る',
    clickLabelJa: '重装戦士ウォークライ',
    contentMotion: {
      hover: 'gameShieldGuard',
      click: 'gameShieldGuard',
      origin: 'viewbox',
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M8.2 12.2H15.8', pathLength: 100 }),
        motion: { hover: 'circuitPulse', click: 'circuitPulse', delay: 0 },
        strokeScale: 0.9,
      },
    ],
  }),
  'game-job-mage': new SvgAnimationProfile({
    hoverLabelJa: '魔導士の帽子が魔力で浮遊し星屑の魔法粒子が煌めく',
    clickLabelJa: '詠唱マジックバースト',
    nodeMotions: {
      0: { hover: 'gameGhostFloat', click: 'gameGhostFloat', origin: 'self' },
      1: { hover: 'gameGhostFloat', click: 'gameGhostFloat', origin: 'self' },
      2: { hover: 'gameGhostFloat', click: 'gameGhostFloat', origin: 'self' },
      3: { hover: 'gameGhostFloat', click: 'gameGhostFloat', origin: 'self' },
      4: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 18.6, cy: 6.4, r: 0.85, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill },
          'customFill'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 0 },
      },
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 5.4, cy: 9.2, r: 0.7, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill },
          'customFill'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 2 },
      },
    ],
  }),
  'game-job-priest': new SvgAnimationProfile({
    hoverLabelJa: '聖なる回復クロスが灯り緑の治癒リングが広がる',
    clickLabelJa: '聖光ヒール発動',
    nodeMotions: {
      2: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
      3: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 12, cy: 8.2, r: 5.2, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen },
          'customStroke'
        ),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self' },
        strokeScale: 0.72,
      },
    ],
  }),
  'game-job-archer': new SvgAnimationProfile({
    hoverLabelJa: '矢をギリッと引き絞って狙い撃つ弓術ドロー動作',
    clickLabelJa: '精密スナイプショット',
    nodeMotions: {
      2: { hover: 'gameArrowDraw', click: 'gameArrowDraw', origin: 'self' },
      3: { hover: 'gameArrowDraw', click: 'gameArrowDraw', origin: 'self' },
      4: { hover: 'gameArrowDraw', click: 'gameArrowDraw', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M17.2 2.4L21.4 6.6', pathLength: 100 }),
        motion: { hover: 'prismRayOut', click: 'prismRayOut', delay: 1 },
        strokeScale: 0.72,
      },
    ],
  }),
  'game-job-rogue': new SvgAnimationProfile({
    hoverLabelJa: '盗賊がスカーフをなびかせて素早く踏み込み短剣が閃く',
    clickLabelJa: 'ステルス双剣ダッシュ',
    contentMotion: {
      hover: 'gameRogueDash',
      click: 'gameRogueDash',
      origin: 'viewbox',
    },
    nodeMotions: {
      2: { hover: 'ribbonFlutterL', click: 'ribbonFlutterL', origin: 'right' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M17.2 10.8L20.8 8.2', pathLength: 100 }),
        motion: { hover: 'circuitPulse', click: 'circuitPulse', delay: 0 },
        strokeScale: 0.9,
      },
    ],
  }),

  // --- RPG モンスターアイコン ---
  'game-monster-slime': new SvgAnimationProfile({
    hoverLabelJa: 'ぷるんと潰れて軽やかに飛び跳ねるスライムバウンス',
    clickLabelJa: 'スライムぷるぷるジャンプ',
    contentMotion: {
      hover: 'gameSlimeBounce',
      click: 'gameSlimeBounce',
      origin: 'bottom',
    },
  }),
  'game-monster-dragon': new SvgAnimationProfile({
    hoverLabelJa: 'ドラゴンが大きく翼を羽ばたかせ尾を揺らし炎のブレスを放つ',
    clickLabelJa: 'ドラゴン飛翔＆ファイアブレス',
    nodeMotions: {
      0: { hover: 'eagleWingLeft', click: 'eagleWingLeft', origin: 'right' },
      1: { hover: 'eagleWingLeft', click: 'eagleWingLeft', origin: 'right' },
      2: { hover: 'eagleWingLeft', click: 'eagleWingLeft', origin: 'right' },
      3: { hover: 'eagleBodyLift', click: 'eagleBodyLift', origin: 'self' },
      4: { hover: 'eagleBodyLift', click: 'eagleBodyLift', origin: 'self' },
      5: { hover: 'koiTailWag', click: 'koiTailWag', origin: 'right' },
      7: { hover: 'eagleBodyLift', click: 'eagleBodyLift', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'path',
          { d: 'M21.1 7.6Q22.2 7.1 23 7.7', stroke: GLOBAL_THEME.svgMotifColors.flameOrange },
          'customStroke'
        ),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'left', delay: 0 },
        strokeScale: 0.9,
      },
      {
        node: new SvgPrimitiveNode(
          'path',
          { d: 'M20.9 8.8Q22 9.2 22.8 8.9', stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'left', delay: 1 },
        strokeScale: 0.85,
      },
    ],
  }),
  'game-monster-goblin': new SvgAnimationProfile({
    hoverLabelJa: 'ゴブリンが狡猾に首を揺らしながら黄色い瞳を光らせる',
    clickLabelJa: 'ゴブリン奇襲ニヤリ',
    contentMotion: {
      hover: 'seeSaw',
      click: 'seeSaw',
      origin: 'viewbox',
    },
    nodeMotions: {
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
      4: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
  }),
  'game-monster-skeleton': new SvgAnimationProfile({
    hoverLabelJa: 'スケルトンの頭蓋骨がカタカタと不気味に震える',
    clickLabelJa: 'アンデッドラトル震動',
    contentMotion: {
      hover: 'gameSkullRattle',
      click: 'gameSkullRattle',
      origin: 'viewbox',
    },
  }),
  'game-monster-bat': new SvgAnimationProfile({
    hoverLabelJa: '左右の翼を力強く羽ばたかせて洞窟を滑空する',
    clickLabelJa: 'ナイトバット羽ばたき急降下',
    nodeMotions: {
      0: { hover: 'eagleWingLeft', click: 'eagleWingLeft', origin: 'right' },
      1: { hover: 'eagleWingLeft', click: 'eagleWingLeft', origin: 'right' },
      2: { hover: 'eagleWingRight', click: 'eagleWingRight', origin: 'left' },
      3: { hover: 'eagleWingRight', click: 'eagleWingRight', origin: 'left' },
      4: { hover: 'eagleBodyLift', click: 'eagleBodyLift', origin: 'self' },
      5: { hover: 'eagleBodyLift', click: 'eagleBodyLift', origin: 'self' },
      6: { hover: 'eagleBodyLift', click: 'eagleBodyLift', origin: 'self' },
      7: { hover: 'eagleBodyLift', click: 'eagleBodyLift', origin: 'self' },
    },
  }),
  'game-monster-mimic': new SvgAnimationProfile({
    hoverLabelJa: '宝箱の蓋と鋭い牙がガブッと開閉し赤い瞳が怪しく光る',
    clickLabelJa: 'ミミック奇襲バイト',
    nodeMotions: {
      2: { hover: 'gameMimicChomp', click: 'gameMimicChomp', origin: 'bottom' },
      3: { hover: 'gameMimicChomp', click: 'gameMimicChomp', origin: 'bottom' },
      5: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self' },
      6: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self' },
    },
  }),

  // --- 各種ゲームアイテム・装備・消耗品 ---
  'game-item-bomb': new SvgAnimationProfile({
    hoverLabelJa: '爆弾が膨張パルスを打ち導火線の先端から火花が散る',
    clickLabelJa: 'ボム点火カウントダウン',
    nodeMotions: {
      0: { hover: 'gameBombPulse', click: 'gameBombPulse', origin: 'self' },
      1: { hover: 'gameBombPulse', click: 'gameBombPulse', origin: 'self' },
      2: { hover: 'gameBombPulse', click: 'gameBombPulse', origin: 'self' },
      4: { hover: 'gameBombPulse', click: 'gameBombPulse', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 20, y1: 2.2, x2: 20, y2: 3.6, stroke: GLOBAL_THEME.svgMotifColors.flameOrange },
          'customStroke'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 0 },
        strokeScale: 0.85,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 21.1, y1: 4.5, x2: 22.4, y2: 4.5, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 1 },
        strokeScale: 0.85,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 18.2, y1: 3.2, x2: 19.1, y2: 4, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 2 },
        strokeScale: 0.85,
      },
    ],
  }),
  'game-item-gem': new SvgAnimationProfile({
    hoverLabelJa: '多面カットの魔法宝石が気高く輝き星光が煌めく',
    clickLabelJa: 'レアジェム獲得シャイン',
    contentMotion: {
      hover: 'awardStarGleam',
      click: 'awardStarGleam',
      origin: 'viewbox',
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 19.5, y1: 3.2, x2: 19.5, y2: 5.4, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 0 },
        strokeScale: 0.78,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 18.4, y1: 4.3, x2: 20.6, y2: 4.3, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 0 },
        strokeScale: 0.78,
      },
    ],
  }),
  'game-item-scroll': new SvgAnimationProfile({
    hoverLabelJa: '巻物に記された魔法ルーンが上から順に淡く発光する',
    clickLabelJa: 'スペルスクロール発動',
    nodeMotions: {
      4: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self', delay: 0 },
      5: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self', delay: 1 },
      6: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self', delay: 2 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M8.8 9.6H15.2', pathLength: 100 }),
        motion: { hover: 'pencilInkTrace', click: 'pencilInkTrace', delay: 0 },
        strokeScale: 0.9,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M8.8 12.2H13.8', pathLength: 100 }),
        motion: { hover: 'pencilInkTrace', click: 'pencilInkTrace', delay: 1 },
        strokeScale: 0.9,
      },
    ],
  }),
  'game-item-dungeon-key': new SvgAnimationProfile({
    hoverLabelJa: '黄金のダンジョンキーがくるりと回転して封印を解錠する',
    clickLabelJa: 'ボス部屋アンロック',
    contentMotion: {
      hover: 'keyUnlockTurn',
      click: 'keyUnlockTurn',
      origin: 'viewbox',
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 17.8, cy: 5.2, r: 0.85, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill },
          'customFill'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
      },
    ],
  }),
  'game-item-magic-wand': new SvgAnimationProfile({
    hoverLabelJa: '魔法の杖が軽やかに振られ先端の星から魔力粒子が煌めく',
    clickLabelJa: 'マジックワンド詠唱',
    nodeMotions: {
      0: { hover: 'swing', click: 'swing', origin: 'bottomLeft' },
      1: { hover: 'swing', click: 'swing', origin: 'bottomLeft' },
      2: { hover: 'swing', click: 'swing', origin: 'bottomLeft' },
      3: { hover: 'swing', click: 'swing', origin: 'bottomLeft' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 20.6, cy: 4.2, r: 0.8, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill },
          'customFill'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 0 },
      },
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 12.2, cy: 3.6, r: 0.65, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill },
          'customFill'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 1 },
      },
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 20.8, cy: 10.6, r: 0.65, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill },
          'customFill'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 2 },
      },
    ],
  }),
  'game-item-battle-axe': new SvgAnimationProfile({
    hoverLabelJa: '両刃のバトルアックスが重厚に振り下ろされ斬撃弧が閃く',
    clickLabelJa: 'ヘビーアックス一閃',
    contentMotion: {
      hover: 'gameAxeCleave',
      click: 'gameAxeCleave',
      origin: 'bottom',
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', {
          d: 'M4.8 4.2A11 11 0 0 1 19.2 4.2',
          pathLength: 100,
        }),
        motion: { hover: 'gameSlashArc', click: 'gameSlashArc' },
        strokeScale: 0.82,
      },
    ],
  }),
  'game-item-armor': new SvgAnimationProfile({
    hoverLabelJa: '鉄の鎧が衝撃を弾き返し胸当てへ金属の光沢が走る',
    clickLabelJa: '鉄壁ディフェンス装備',
    contentMotion: {
      hover: 'gameShieldGuard',
      click: 'gameShieldGuard',
      origin: 'viewbox',
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M8.5 8.8L15.5 14.8', pathLength: 100 }),
        motion: { hover: 'circuitPulse', click: 'circuitPulse', delay: 0 },
        strokeScale: 0.78,
      },
    ],
  }),
  'game-item-boots': new SvgAnimationProfile({
    hoverLabelJa: '羽根付きブーツが軽快に前へ蹴り出し疾走の風線が流れる',
    clickLabelJa: 'ヘイスト疾走ダッシュ',
    contentMotion: {
      hover: 'gameBootDash',
      click: 'gameBootDash',
      origin: 'bottom',
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 2.2, y1: 15.2, x2: 5.2, y2: 15.2 }),
        motion: { hover: 'motionTrailLeft', click: 'motionTrailLeft', delay: 0 },
        strokeScale: 0.75,
      },
      {
        node: new SvgPrimitiveNode('line', { x1: 2.6, y1: 17.6, x2: 5.6, y2: 17.6 }),
        motion: { hover: 'motionTrailLeft', click: 'motionTrailLeft', delay: 1 },
        strokeScale: 0.75,
      },
    ],
  }),
  'game-item-ring': new SvgAnimationProfile({
    hoverLabelJa: '力の指輪の魔石が燦然と輝きエンチャント波紋が広がる',
    clickLabelJa: 'パワーリング効果発動',
    nodeMotions: {
      0: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
      1: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 12, cy: 6.2, r: 3.4, stroke: GLOBAL_THEME.svgMotifColors.gemVioletStroke },
          'customStroke'
        ),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self' },
        strokeScale: 0.72,
      },
    ],
  }),
  'game-item-mana-bottle': new SvgAnimationProfile({
    hoverLabelJa: '蒼い魔力液が揺らぎマナの泡がふつふつと湧き上がる',
    clickLabelJa: 'MPマナチャージ回復',
    nodeMotions: {
      0: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'bottom' },
      3: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'bottom' },
      4: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', origin: 'self', delay: 0 },
      5: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', origin: 'self', delay: 2 },
    },
  }),
  'game-item-meat': new SvgAnimationProfile({
    hoverLabelJa: '焼き立ての骨付き肉から美味しそうな湯気が立ち昇る',
    clickLabelJa: 'スタミナ満タン回復',
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M9.2 6.8Q8.4 5.2 9.4 3.8' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom', delay: 0 },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M12 6.2Q11.2 4.6 12.2 3.2' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom', delay: 1 },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M14.8 6.8Q14 5.2 15 3.8' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom', delay: 2 },
        strokeScale: 0.72,
      },
    ],
  }),
  'game-item-backpack': new SvgAnimationProfile({
    hoverLabelJa: '冒険者のリュックが弾むように揺れて留め具が光る',
    clickLabelJa: 'インベントリ展開バウンス',
    contentMotion: {
      hover: 'gameSlimeBounce',
      click: 'gameSlimeBounce',
      origin: 'bottom',
    },
    nodeMotions: {
      4: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
    },
  }),
};
