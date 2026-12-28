import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';

/**
 * icons0.dev 第2弾キュレーション（自然・天気 / 動物・生き物 / 交通・マップ / ゲーム：計35点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_PACK2_WORLD_GAME_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // 自然・天気 (NT-20 〜 NT-28: 9点)
  // =========================================================================

  'nature-i2-snow-cloud': new SvgAnimationProfile({
    hoverLabelJa: '雪雲の下から3粒の粉雪が時間差で静かに舞い落ちる',
    clickLabelJa: '降雪スノーシャワー',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 0 },
      3: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 1 },
      4: { hover: 'rainFall', click: 'rainFall', origin: 'self', delay: 2 },
    },
  }),

  'nature-i2-sunny-cloud': new SvgAnimationProfile({
    hoverLabelJa: '雲の奥の太陽から光線がきらめき晴れ間が心地よく広がる',
    clickLabelJa: '快晴サンシャイン展開',
    hoverId: 'float',
    clickId: 'pulseBurst',
    nodeMotions: {
      1: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'self' },
      2: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'nature-i2-thunder-cloud': new SvgAnimationProfile({
    hoverLabelJa: '雨雲の下で黄色い稲妻ボルトが鋭く明滅しながら走り抜ける',
    clickLabelJa: '落雷サンダーフラッシュ',
    hoverId: 'wiggle',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'sparkle', click: 'sparkle', origin: 'top' },
    },
  }),

  'nature-i2-golden-sunset': new SvgAnimationProfile({
    hoverLabelJa: '夕陽が水平線へ静かに沈み放射状の夕焼け光線が淡く揺らめく',
    clickLabelJa: 'サンセット黄昏トランジション',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'dropDown', click: 'dropDown', origin: 'top' },
      2: { hover: 'sunriseRay', click: 'sunriseRay', origin: 'bottom' },
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'bottom' },
    },
  }),

  'nature-i2-snowy-peak': new SvgAnimationProfile({
    hoverLabelJa: '連峰の雪渓ラインが凛と描かれ澄んだ山の空気が漂う',
    clickLabelJa: 'アルプス登頂フラッシュ',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'left' },
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'bottom' },
    },
  }),

  'nature-i2-tropical-palm': new SvgAnimationProfile({
    hoverLabelJa: '大きなヤシの葉が南国の潮風を受けて心地よくそよぐ',
    clickLabelJa: 'トロピカルブリーズ揺れ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'leafRustle', click: 'leafRustle', origin: 'right' },
      1: { hover: 'leafRustle', click: 'leafRustle', origin: 'right' },
      2: { hover: 'leafRustle', click: 'leafRustle', origin: 'left', delay: 1 },
      3: { hover: 'leafRustle', click: 'leafRustle', origin: 'top', delay: 2 },
    },
  }),

  'nature-i2-active-volcano': new SvgAnimationProfile({
    hoverLabelJa: '火口から噴煙が立ち上りオレンジの溶岩ラインが熱く揺らめく',
    clickLabelJa: '火山マグマ噴火パルス',
    hoverId: 'wiggle',
    clickId: 'pulseBurst',
    nodeMotions: {
      3: { hover: 'steamRise', click: 'steamRise', origin: 'bottom' },
      2: { hover: 'flameFlicker', click: 'flameFlicker', origin: 'self' },
    },
  }),

  'nature-i2-deciduous-tree': new SvgAnimationProfile({
    hoverLabelJa: '豊かな広葉樹の葉冠が森のそよ風にやさしく揺れ動く',
    clickLabelJa: 'フォレストリフレッシュ揺れ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
      1: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    },
  }),

  'nature-i2-desert-cactus': new SvgAnimationProfile({
    hoverLabelJa: '砂漠サボテンが太陽を浴びて左右の腕を愛らしく揺らす',
    clickLabelJa: 'サボテン元気バウンス',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'swing', click: 'swingOnce', origin: 'right' },
      3: { hover: 'swing', click: 'swingOnce', origin: 'left', delay: 1 },
    },
  }),

  // =========================================================================
  // 動物・生き物 (AN-31 〜 AN-39: 9点)
  // =========================================================================

  'creature-i2-giant-panda': new SvgAnimationProfile({
    hoverLabelJa: 'ジャイアントパンダが愛らしく首を傾げ垂れ目がまばたきする',
    clickLabelJa: 'パンダご機嫌バウンス',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'blink', click: 'blink', origin: 'self' },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'creature-i2-ocean-shrimp': new SvgAnimationProfile({
    hoverLabelJa: '海老シュリンプが水中で尾びれを弾ませ軽快に泳ぎ回る',
    clickLabelJa: 'シュリンプぷりっと跳ね',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'koiTailWag', click: 'koiTailWag', origin: 'top' },
      0: { hover: 'koiUndulate', click: 'koiUndulate', origin: 'self' },
    },
  }),

  'creature-i2-garden-spider': new SvgAnimationProfile({
    hoverLabelJa: 'クモが糸を伝うように左右の脚を器用に動かして待機する',
    clickLabelJa: 'クモ糸スイング降下',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'flapLeft', click: 'flapLeft', origin: 'right' },
      4: { hover: 'flapRight', click: 'flapRight', origin: 'left' },
    },
  }),

  'creature-i2-pink-piggy': new SvgAnimationProfile({
    hoverLabelJa: 'こぶたがトコトコ歩いて可愛らしく尻尾をくるりと揺らす',
    clickLabelJa: 'こぶた元気ジャンプ',
    hoverId: 'penguinWaddle',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'blink', click: 'blink', origin: 'self' },
      3: { hover: 'koiTailWag', click: 'koiTailWag', origin: 'right' },
    },
  }),

  'creature-i2-bird-house': new SvgAnimationProfile({
    hoverLabelJa: '可愛らしい小鳥が外から舞い降りて巣箱の丸窓へすっと入っていく',
    clickLabelJa: '小鳥の帰巣ウェルカム',
    clickId: 'pop',
    contentMotion: { hover: 'birdhouseWelcome', click: 'birdhouseWelcome' },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', {
          d: 'M10.4 10.5C11.1 9.5 12.5 9.4 13.4 10.2C13.9 10.6 14.3 10.8 14.8 10.5C14.4 11.4 13.4 11.8 12.1 11.7C11.3 11.6 10.8 11.2 10.4 10.5ZM10.4 10.5L9.5 10.8',
        }),
        motion: { hover: 'birdEnterHouse', click: 'birdEnterHouse' },
        strokeScale: 0.9,
      },
    ],
  }),

  'creature-i2-fish-bone': new SvgAnimationProfile({
    hoverLabelJa: '魚の骨標本が尾びれをユーモラスに振りながらふわりと漂う',
    clickLabelJa: 'さかな標本スイング',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'koiTailWag', click: 'koiTailWag', origin: 'right' },
      2: { hover: 'koiUndulate', click: 'koiUndulate', origin: 'self' },
    },
  }),

  'creature-i2-hatching-egg': new SvgAnimationProfile({
    hoverLabelJa: 'ヒビの入ったタマゴが今にも生まれそうにカタカタ揺れ動く',
    clickLabelJa: 'タマゴ孵化クラック弾み',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'top' },
    },
  }),

  'creature-i2-nest-egg': new SvgAnimationProfile({
    hoverLabelJa: 'ころんと丸い卵が起き上がりこぼしのように優しく揺れる',
    clickLabelJa: 'タマゴころりんバウンス',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
  }),

  'creature-i2-angler-hook': new SvgAnimationProfile({
    hoverLabelJa: '釣り針フックが水中で振り子のようにゆらりと誘いを掛ける',
    clickLabelJa: 'ヒット引き上げアクション',
    clickId: 'launch',
    nodeMotions: {
      3: { hover: 'swing', click: 'swingOnce', origin: 'top' },
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  // =========================================================================
  // 交通・マップ (MB-20 〜 MB-28: 9点)
  // =========================================================================

  'mob-i2-farm-tractor': new SvgAnimationProfile({
    hoverLabelJa: '大小のタイヤが力強く回転し農場トラクターが畑を走る',
    clickLabelJa: 'トラクター力走ドライブ',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      3: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
      4: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M17.2 3.8C17 2.8 18.2 2.2 18 1.4' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom' },
        strokeScale: 0.72,
      },
    ],
  }),

  'mob-i2-camp-caravan': new SvgAnimationProfile({
    hoverLabelJa: 'トレーラー車輪が軽快に回りキャンピング旅へ出発する',
    clickLabelJa: 'キャラバンロードトリップ出発',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      3: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
    },
  }),

  'mob-i2-express-train': new SvgAnimationProfile({
    hoverLabelJa: '特急電車のヘッドライトが明滅し正面から颯爽と駆け抜ける',
    clickLabelJa: '特急エクスプレス加速発進',
    hoverId: 'trainCruise',
    clickId: 'expressSurge',
    nodeMotions: {
      3: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  'mob-i2-travel-luggage': new SvgAnimationProfile({
    hoverLabelJa: '2つのキャスター車輪が軽やかに転がり旅行バッグが弾む',
    clickLabelJa: 'スーツケース旅行出発',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      3: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
      4: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
    },
  }),

  'mob-i2-boarding-pass': new SvgAnimationProfile({
    hoverLabelJa: '搭乗券に描かれた飛行機シルエットが右上空へ向かって飛び立つ',
    clickLabelJa: 'フライト搭乗チェックイン',
    hoverId: 'float',
    clickId: 'flyThroughNe',
    nodeMotions: {
      4: { hover: 'expandArrowNe', click: 'expandArrowNe', origin: 'bottomLeft' },
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'mob-i2-forest-camp': new SvgAnimationProfile({
    hoverLabelJa: '朝日がきらめき針葉樹がそよ風になびく穏やかなキャンプ風景',
    clickLabelJa: 'キャンプ設営完了ポップ',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      2: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    },
  }),

  'mob-i2-street-moto': new SvgAnimationProfile({
    hoverLabelJa: '前後2輪が高速回転しロードバイクが風を切って疾走する',
    clickLabelJa: 'オートバイフルスロットル疾走',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      4: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
      5: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 1.4, y1: 15, x2: 3.6, y2: 15 }),
        motion: { hover: 'exhaustStream', click: 'exhaustStream', origin: 'right' },
        strokeScale: 0.72,
      },
    ],
  }),

  'mob-i2-ship-helm': new SvgAnimationProfile({
    hoverLabelJa: '8本スポークの帆船舵輪がゆっくりと回転し針路を定める',
    clickLabelJa: '舵輪フルターン操舵',
    clickId: 'spinFull',
    nodeMotions: {
      3: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'viewbox' },
      4: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'viewbox' },
    },
  }),

  'mob-i2-road-milestone': new SvgAnimationProfile({
    hoverLabelJa: '矢印型の道標プレートが進行方向を力強く指し示す',
    clickLabelJa: 'マイルストーン到達スタンプ',
    clickId: 'pinGuideDrop',
    nodeMotions: {
      0: { hover: 'slideRight', click: 'slideRight', origin: 'left' },
      2: { hover: 'slideRight', click: 'slideRight', origin: 'left' },
    },
  }),

  // =========================================================================
  // ゲーム (GM-54 〜 GM-61: 8点)
  // =========================================================================

  'game-i2-fantasy-castle': new SvgAnimationProfile({
    hoverLabelJa: '王国の城塞が威厳ある光を放ち冒険の拠点として聳え立つ',
    clickLabelJa: '王国城塞へ帰還セーブ',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'bottom' },
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'bottom' },
    },
  }),

  'game-i2-sniper-crosshair': new SvgAnimationProfile({
    hoverLabelJa: '照準レティクルが標的へ絞り込まれ赤い中心点がロックオンする',
    clickLabelJa: 'スナイパー精密射撃ロック',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'viewbox' },
      3: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self' },
    },
  }),

  'game-i2-item-magnet': new SvgAnimationProfile({
    hoverLabelJa: 'U字マグネットが磁力波を放ち周囲のドロップアイテムを引き寄せる',
    clickLabelJa: 'アイテム一括マグネット回収',
    hoverId: 'wiggle',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 6.4, cy: 17.6, r: 3.4 }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self' },
        strokeScale: 0.7,
      },
    ],
  }),

  'game-i2-forge-anvil': new SvgAnimationProfile({
    hoverLabelJa: '鍛冶屋の金床が鍛造の衝撃で弾み装備強化の火花が散る',
    clickLabelJa: '武器精錬ハンマー打撃',
    hoverId: 'bounce',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'cartBounceLoad', click: 'cartBounceLoad', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M12 2.4L13 4.4M16 2.8L15 4.6' }),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'bottom' },
        strokeScale: 0.72,
      },
    ],
  }),

  'game-i2-defense-tower': new SvgAnimationProfile({
    hoverLabelJa: '防衛監視タワーの頂上アンテナが警戒シグナルを周囲へ送信する',
    clickLabelJa: '防衛タワー迎撃モード',
    clickId: 'pulseBurst',
    nodeMotions: {
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 12, cy: 2.6, r: 2.4 }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self' },
        strokeScale: 0.68,
      },
    ],
  }),

  'game-i2-checkpoint-flag': new SvgAnimationProfile({
    hoverLabelJa: '支柱ポールを固定したままチェックポイントの旗布が付け根基点で崩れずはためく',
    clickLabelJa: '中間チェックポイント通過',
    clickId: 'pinGuideDrop',
    nodeMotions: {
      0: { hover: 'flagWaveLeft', click: 'flagWaveLeft', origin: 'left' },
      1: { hover: 'flagWaveLeft', click: 'flagWaveLeft', origin: 'left' },
    },
  }),

  'game-i2-chess-queen': new SvgAnimationProfile({
    hoverLabelJa: 'チェスクイーンの3つの宝珠冠がきらめき最強の駒が堂々と浮かぶ',
    clickLabelJa: 'クイーン縦横無尽チェックメイト',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 0 },
      4: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 1 },
      5: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 2 },
    },
  }),

  'game-i2-chess-rook': new SvgAnimationProfile({
    hoverLabelJa: '城壁の冠を持つルーク駒が重厚に前進し盤面を制圧する',
    clickLabelJa: 'ルーク直線突撃キャストリング',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'gameShieldGuard', click: 'gameShieldGuard', origin: 'bottom' },
      3: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom' },
    },
  }),
};
