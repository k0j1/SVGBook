import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第4弾キュレーション（EC・ショッピング / メディア・音楽 / 通信・連絡 / SNS・コミュニティ：計99点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_PACK4_BIZ_MEDIA_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // EC・ショッピング (EC-37 〜 EC-61: 25点)
  // =========================================================================

  'ec-i4-euro-badge': new SvgAnimationProfile({
    hoverLabelJa: '外周コイン枠を保ったまま中央の通貨シンボルが誇らしく輝き弾む',
    clickLabelJa: 'ユーロ価格バッジの決済確定',
    clickId: 'spinFull',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'viewbox' },
      3: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'viewbox' },
    },
  }),

  'ec-i4-pound-badge': new SvgAnimationProfile({
    hoverLabelJa: '外周コイン枠を保ったまま中央の通貨シンボルが誇らしく輝き弾む',
    clickLabelJa: 'ポンド価格バッジの決済確定',
    clickId: 'spinFull',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'viewbox' },
      3: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'viewbox' },
      4: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'viewbox' },
    },
  }),

  'ec-i4-rupee-badge': new SvgAnimationProfile({
    hoverLabelJa: '外周コイン枠を保ったまま中央の通貨シンボルが誇らしく輝き弾む',
    clickLabelJa: 'ルピー価格バッジの決済確定',
    clickId: 'spinFull',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'viewbox' },
      3: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'viewbox' },
      4: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'viewbox' },
    },
  }),

  'ec-i4-cent-badge': new SvgAnimationProfile({
    hoverLabelJa: '外周コイン枠を保ったまま中央の通貨シンボルが誇らしく輝き弾む',
    clickLabelJa: 'セント小額決済バッジの決済確定',
    clickId: 'spinFull',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'viewbox' },
      3: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'viewbox' },
    },
  }),

  'ec-i4-dollar-coin': new SvgAnimationProfile({
    hoverLabelJa: '外周コイン枠を保ったまま中央の通貨シンボルが誇らしく輝き弾む',
    clickLabelJa: '米ドルコイン決済の決済確定',
    clickId: 'spinFull',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'viewbox' },
      3: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'viewbox' },
    },
  }),

  'ec-i4-slim-wallet': new SvgAnimationProfile({
    hoverLabelJa: '点の動きを省きスリム財布本体が落ち着いて脈打つ',
    clickLabelJa: 'スマート財布を開く',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'ec-i4-package-minus': new SvgAnimationProfile({
    hoverLabelJa: '在庫出庫パッケージの本体を保ちつつ解除・停止シンボルが明滅して操作を知らせる',
    clickLabelJa: '在庫出庫パッケージの解除アクション',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'ec-i4-package-track': new SvgAnimationProfile({
    hoverLabelJa: '配送荷物トラッキングの線を一切動かさず中面の明滅と光彩アクセントで表現する',
    clickLabelJa: '配送荷物トラッキングの光彩ハイライト',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 5.5, y1: 12, x2: 18.5, y2: 12 }),
        motion: { hover: 'scanBeamY', click: 'scanBeamY', origin: 'self' },
        strokeScale: 0.65,
      },
    ],
  }),

  'ec-i4-package-cancel': new SvgAnimationProfile({
    hoverLabelJa: '荷物本体を固定したまま右下の赤いバツ印のみが明滅する',
    clickLabelJa: '配送キャンセル確認',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'ec-i4-sealed-carton': new SvgAnimationProfile({
    hoverLabelJa: '密封段ボール梱包の線を一切動かさず中面の明滅と光彩アクセントで表現する',
    clickLabelJa: '密封段ボール梱包の光彩ハイライト',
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

  'ec-i4-bulk-inventory': new SvgAnimationProfile({
    hoverLabelJa: 'パレット積載ボックスの線を一切動かさず各ボックス中面のみが順番に穏やかに点滅する',
    clickLabelJa: '大量在庫パレットの在庫スキャン点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self', delay: 0 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'path',
          { d: 'M12 13.41 V18.58 l3.73 2.24 a1.88 1.88 0 0 0 1.94 0 l2.82 -1.69 a1.88 1.88 0 0 0 0.91 -1.61 v-3.05 a1.88 1.88 0 0 0 -0.91 -1.61 L16.7 10.59 z' },
          'duotoneFill'
        ),
        motion: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self', delay: 1 },
      },
      {
        node: new SvgPrimitiveNode(
          'path',
          { d: 'M8.21 4.87 A1.88 1.88 0 0 0 7.3 6.48 v4.11 l4.7 2.82 l4.7 -2.82 V6.48 a1.88 1.88 0 0 0 -0.91 -1.61 l-2.82 -1.69 a1.88 1.88 0 0 0 -1.94 0 z' },
          'duotoneFill'
        ),
        motion: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self', delay: 2 },
      },
    ],
  }),

  'ec-i4-warehouse-forklift': new SvgAnimationProfile({
    hoverLabelJa: 'フォークリフト車体を保ったまま前後2輪のタイヤのみが回転して右へ走行する',
    clickLabelJa: '物流フォークリフト発進',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      6: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
      7: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
    },
  }),

  'ec-i4-ticket-issue': new SvgAnimationProfile({
    hoverLabelJa: 'チケット枠を固定したまま中央のプラス記号のみが軽やかに弾む',
    clickLabelJa: '新規クーポン発行',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'ec-i4-ticket-use': new SvgAnimationProfile({
    hoverLabelJa: 'クーポン消費利用の線を一切動かさず中面の明滅と光彩アクセントで表現する',
    clickLabelJa: 'クーポン消費利用の光彩ハイライト',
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

  'ec-i4-ticket-expired': new SvgAnimationProfile({
    hoverLabelJa: 'チケット枠を固定したまま中央の赤いバツ印のみが明滅する',
    clickLabelJa: '期限切れチケット確認',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'ec-i4-cash-withdraw': new SvgAnimationProfile({
    hoverLabelJa: 'キャッシュ出金払出の本体を保ちつつ受信矢印が下方向へスッと降りて保存を示す',
    clickLabelJa: 'キャッシュ出金払出の転送実行',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'dropDown', click: 'dropDown', origin: 'self' },
      4: { hover: 'dropDown', click: 'dropDown', origin: 'self' },
    },
  }),

  'ec-i4-vip-concierge': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'ec-i4-pos-register': new SvgAnimationProfile({
    hoverLabelJa: '本体を固定したままキーや珠が順番にパチパチと入力動作する',
    clickLabelJa: 'POSレジ精算機の稼働チェック',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      5: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'self', delay: 1 },
      6: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'self' },
      7: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'self', delay: 3 },
      8: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'self' },
      9: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'self', delay: 2 },
      12: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'self', delay: 1 },
    },
  }),

  'ec-i4-bag-checkout': new SvgAnimationProfile({
    hoverLabelJa: '購入完了ショッピングバッグの枠を固定したまま確認チェックが鮮やかな緑色で一筆書きされる',
    clickLabelJa: '購入完了ショッピングバッグの認証完了マーク',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M14.82 18.58 l1.88 1.88 l3.76 -3.76', pathLength: 100, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
        motion: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self' },
        strokeScale: 1.15,
      },
    ],
  }),

  'ec-i4-bag-sale': new SvgAnimationProfile({
    hoverLabelJa: 'バッグ本体を固定したまま右下端のパーセント記号のみが明滅する',
    clickLabelJa: 'セール割引バッグ確認',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      4: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      5: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'ec-i4-bag-wishlist': new SvgAnimationProfile({
    hoverLabelJa: 'ショッピングバッグを固定したまま右下の赤いハートが力強く鼓動する',
    clickLabelJa: 'ほしい物リスト追加',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      3: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
    },
  }),

  'ec-i4-cart-featured': new SvgAnimationProfile({
    hoverLabelJa: 'カート本体を固定したまま右下端のおすすめスターアイコンのみが明滅する',
    clickLabelJa: 'おすすめ厳選カート確認',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      5: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'ec-i4-receipt-refund': new SvgAnimationProfile({
    hoverLabelJa: 'レシート本体を固定したまま返金リターン矢印のみが左へスライドする',
    clickLabelJa: '返金・返品レシート確定',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
      3: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
    },
  }),

  'ec-i4-truck-return': new SvgAnimationProfile({
    hoverLabelJa: '返送ピックアップ便がスピード感あふれる動きでルートを前進走行する',
    clickLabelJa: '返送ピックアップ便のドライブ発進',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'ec-i4-gift-card': new SvgAnimationProfile({
    hoverLabelJa: '電子ギフトカードの外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '電子ギフトカードの中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  // =========================================================================
  // メディア・音楽 (MD-37 〜 MD-61: 25点)
  // =========================================================================

  'media-i4-stop-control': new SvgAnimationProfile({
    hoverLabelJa: '停止ストップボタンが生き生きと軽やかに弾みながら輪郭が際立つ',
    clickLabelJa: '停止ストップボタンのポップアクション',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'media-i4-volume-low': new SvgAnimationProfile({
    hoverLabelJa: '小音量スピーカーの送信源から電波・音波アークが外側へ順に放射される',
    clickLabelJa: '小音量スピーカーの信号パルス発信',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'speakerThump', click: 'speakerThump', origin: 'self' },
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self' },
    },
  }),

  'media-i4-volume-max': new SvgAnimationProfile({
    hoverLabelJa: '大音量フルスピーカーの送信源から電波・音波アークが外側へ順に放射される',
    clickLabelJa: '大音量フルスピーカーの信号パルス発信',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'speakerThump', click: 'speakerThump', origin: 'self' },
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self' },
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 1 },
    },
  }),

  'media-i4-volume-zero': new SvgAnimationProfile({
    hoverLabelJa: '音量ゼロ待機の赤い禁止斜線のみが明滅して無効・オフ状態を知らせる',
    clickLabelJa: '音量ゼロ待機のオフ状態確認',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'media-i4-mic-muted': new SvgAnimationProfile({
    hoverLabelJa: 'マイクミュート消音の赤い禁止斜線のみが明滅して無効・オフ状態を知らせる',
    clickLabelJa: 'マイクミュート消音のオフ状態確認',
    clickId: 'pop',
    nodeMotions: {
      5: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'media-i4-video-off': new SvgAnimationProfile({
    hoverLabelJa: 'カメラ映像オフの赤い禁止斜線のみが明滅して無効・オフ状態を知らせる',
    clickLabelJa: 'カメラ映像オフのオフ状態確認',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'media-i4-camera-ban': new SvgAnimationProfile({
    hoverLabelJa: '撮影禁止カメラの赤い禁止斜線のみが明滅して無効・オフ状態を知らせる',
    clickLabelJa: '撮影禁止カメラのオフ状態確認',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'media-i4-eighth-note': new SvgAnimationProfile({
    hoverLabelJa: 'シングル八分音符の本体を保ったまま周囲にキラリと光る輝きのみが現れる',
    clickLabelJa: 'シングル八分音符のキラリハイライト',
    clickId: 'pop',
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M18.8 3.2 L19.4 4.8 L21 5.4 L19.4 6 L18.8 7.6 L18.2 6 L16.6 5.4 L18.2 4.8 Z' }, 'solidFill'),
        motion: { hover: 'toothGleamStar', click: 'toothGleamStar', origin: 'self', delay: 0 },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M5.2 16.4 L5.6 17.5 L6.7 17.9 L5.6 18.3 L5.2 19.4 L4.8 18.3 L3.7 17.9 L4.8 17.5 Z' }, 'solidFill'),
        motion: { hover: 'toothGleamStar', click: 'toothGleamStar', origin: 'self', delay: 2 },
        strokeScale: 0.72,
      },
    ],
  }),

  'media-i4-quarter-note': new SvgAnimationProfile({
    hoverLabelJa: 'クラシカル四分音符の本体を保ったまま周囲にキラリと光る輝きのみが現れる',
    clickLabelJa: 'クラシカル四分音符のキラリハイライト',
    clickId: 'pop',
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M18.8 3.2 L19.4 4.8 L21 5.4 L19.4 6 L18.8 7.6 L18.2 6 L16.6 5.4 L18.2 4.8 Z' }, 'solidFill'),
        motion: { hover: 'toothGleamStar', click: 'toothGleamStar', origin: 'self', delay: 0 },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M5.2 16.4 L5.6 17.5 L6.7 17.9 L5.6 18.3 L5.2 19.4 L4.8 18.3 L3.7 17.9 L4.8 17.5 Z' }, 'solidFill'),
        motion: { hover: 'toothGleamStar', click: 'toothGleamStar', origin: 'self', delay: 2 },
        strokeScale: 0.72,
      },
    ],
  }),

  'media-i4-beamed-melody': new SvgAnimationProfile({
    hoverLabelJa: '連桁メロディ音符の本体を保ったまま周囲にキラリと光る輝きのみが現れる',
    clickLabelJa: '連桁メロディ音符のキラリハイライト',
    clickId: 'pop',
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M18.8 3.2 L19.4 4.8 L21 5.4 L19.4 6 L18.8 7.6 L18.2 6 L16.6 5.4 L18.2 4.8 Z' }, 'solidFill'),
        motion: { hover: 'toothGleamStar', click: 'toothGleamStar', origin: 'self', delay: 0 },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M5.2 16.4 L5.6 17.5 L6.7 17.9 L5.6 18.3 L5.2 19.4 L4.8 18.3 L3.7 17.9 L4.8 17.5 Z' }, 'solidFill'),
        motion: { hover: 'toothGleamStar', click: 'toothGleamStar', origin: 'self', delay: 2 },
        strokeScale: 0.72,
      },
    ],
  }),

  'media-i4-cd-album': new SvgAnimationProfile({
    hoverLabelJa: 'コンパクトディスク盤の回転機構・ディスクが滑らかに回転して稼働状態を示す',
    clickLabelJa: 'コンパクトディスク盤のサイクル回転',
    clickId: 'spinFull',
    contentMotion: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'media-i4-album-jacket': new SvgAnimationProfile({
    hoverLabelJa: 'アルバムジャケット盤の回転機構・ディスクが滑らかに回転して稼働状態を示す',
    clickLabelJa: 'アルバムジャケット盤のサイクル回転',
    clickId: 'spinFull',
    contentMotion: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'media-i4-music-playlist': new SvgAnimationProfile({
    hoverLabelJa: '音楽プレイリストの外枠を固定し内部のテキスト行・項目バーが上から順に伸びて読み込まれる',
    clickLabelJa: '音楽プレイリストの内容スキャン更新',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  'media-i4-video-queue': new SvgAnimationProfile({
    hoverLabelJa: '動画再生キューの外枠を固定し内部のテキスト行・項目バーが上から順に伸びて読み込まれる',
    clickLabelJa: '動画再生キューの内容スキャン更新',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  'media-i4-voice-eq': new SvgAnimationProfile({
    hoverLabelJa: '複数の音声周波数バーが音楽のリズムに合わせて上下に躍動する',
    clickLabelJa: 'イコライザー波形ピーク',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'eqBarA', click: 'eqBarA', origin: 'self' },
      2: { hover: 'eqBarB', click: 'eqBarB', origin: 'self', delay: 1 },
      3: { hover: 'eqBarC', click: 'eqBarC', origin: 'self', delay: 2 },
      4: { hover: 'eqBarA', click: 'eqBarA', origin: 'self', delay: 3 },
      5: { hover: 'eqBarB', click: 'eqBarB', origin: 'self' },
      6: { hover: 'eqBarC', click: 'eqBarC', origin: 'self', delay: 1 },
    },
  }),

  'media-i4-chromecast': new SvgAnimationProfile({
    hoverLabelJa: '画面枠を固定したまま左下端のキャスト電波アークのみが順に放射される',
    clickLabelJa: 'ワイヤレスTVキャスト接続',
    clickId: 'pulseBurst',
    nodeMotions: {
      4: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottomLeft', delay: 1 },
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottomLeft', delay: 2 },
    },
  }),

  'media-i4-screen-share': new SvgAnimationProfile({
    hoverLabelJa: 'モニター本体を固定したまま右上端の共有矢印のみが外側へ伸びる',
    clickLabelJa: '画面共有プレゼン開始',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'expandArrowNe', click: 'expandArrowNe', origin: 'self' },
      5: { hover: 'expandArrowNe', click: 'expandArrowNe', origin: 'self' },
    },
  }),

  'media-i4-pip-window': new SvgAnimationProfile({
    hoverLabelJa: 'ピクチャーインピクチャーの外枠を固定したまま内部のステータス要素やシンボルが連動して動く',
    clickLabelJa: 'ピクチャーインピクチャーの操作実行',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'media-i4-subtitles-box': new SvgAnimationProfile({
    hoverLabelJa: '字幕テキスト表示の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '字幕テキスト表示の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'media-i4-headphone-off': new SvgAnimationProfile({
    hoverLabelJa: 'ヘッドホン切断の赤い禁止斜線のみが明滅して無効・オフ状態を知らせる',
    clickLabelJa: 'ヘッドホン切断のオフ状態確認',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'media-i4-frame-next': new SvgAnimationProfile({
    hoverLabelJa: 'コマ送り次フレームの外枠を固定したまま内部のステータス要素やシンボルが連動して動く',
    clickLabelJa: 'コマ送り次フレームの操作実行',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
    },
  }),

  'media-i4-frame-prev': new SvgAnimationProfile({
    hoverLabelJa: 'コマ戻し前フレームの外枠を固定したまま内部のステータス要素やシンボルが連動して動く',
    clickLabelJa: 'コマ戻し前フレームの操作実行',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
    },
  }),

  'media-i4-repeat-one': new SvgAnimationProfile({
    hoverLabelJa: 'ループ矢印が循環サイクルを刻み中央の1トラック表示が弾む',
    clickLabelJa: '1曲リピート再生のサイクル回転',
    clickId: 'spinFull',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'repeatLoopCycle', click: 'repeatLoopCycle', origin: 'viewbox' },
      2: { hover: 'repeatLoopCycle', click: 'repeatLoopCycle', origin: 'viewbox' },
      3: { hover: 'repeatLoopCycle', click: 'repeatLoopCycle', origin: 'viewbox' },
      4: { hover: 'repeatLoopCycle', click: 'repeatLoopCycle', origin: 'viewbox' },
      5: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'media-i4-vhs-tape': new SvgAnimationProfile({
    hoverLabelJa: 'カセットテープと統一された動きで左右のVHSリールが回転しテープが流れる',
    clickLabelJa: 'VHSビデオ再生',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'spinCw', click: 'spinCwOnce', origin: 'self' },
      5: { hover: 'spinCw', click: 'spinCwOnce', origin: 'self' },
      4: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self' },
    },
  }),

  'media-i4-metronome': new SvgAnimationProfile({
    hoverLabelJa: 'メトロノーム本体を固定したまま振り子針とおもりのみが左右にリズムを刻む',
    clickLabelJa: 'メトロノームテンポ開始',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'metronomeTick', click: 'metronomeTick', origin: 'viewbox' },
      3: { hover: 'metronomeTick', click: 'metronomeTick', origin: 'viewbox' },
    },
  }),

  // =========================================================================
  // 通信・連絡 (CM-36 〜 CM-60: 25点)
  // =========================================================================

  'comm-i4-mail-compose': new SvgAnimationProfile({
    hoverLabelJa: '封筒本体を固定したまま右下端のプラス作成記号のみが軽やかに弾む',
    clickLabelJa: '新規メール作成を開く',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'comm-i4-mail-alert': new SvgAnimationProfile({
    hoverLabelJa: '封筒本体を固定したまま右下端の警告感嘆符のみが明快に脈打つ',
    clickLabelJa: '重要警告メール確認',
    clickId: 'ring',
    nodeMotions: {
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      4: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
    },
  }),

  'comm-i4-mail-failed': new SvgAnimationProfile({
    hoverLabelJa: '封筒本体を固定したまま右下端の送信エラー×記号のみが明滅する',
    clickLabelJa: '送信エラー詳細確認',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      4: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'comm-i4-mail-inquiry': new SvgAnimationProfile({
    hoverLabelJa: '封筒本体を固定したまま右下端のはてなマークのみが軽やかに弾む',
    clickLabelJa: 'お問い合わせメールを開く',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
    },
  }),

  'comm-i4-mail-stack': new SvgAnimationProfile({
    hoverLabelJa: '重なり合う複数レイヤーが段階的にふわっと浮き上がり奥行きを示す',
    clickLabelJa: '複数メール一括管理のレイヤー展開',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self', delay: 2 },
      2: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self' },
      3: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self', delay: 1 },
    },
  }),

  'comm-i4-send-arrow': new SvgAnimationProfile({
    hoverLabelJa: '送信矢印が進行方向である右に向かって力強く駆け抜ける',
    clickLabelJa: 'メッセージ即座送信',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'comm-i4-chat-resolved': new SvgAnimationProfile({
    hoverLabelJa: '解決済みチャットの枠を固定したまま確認チェックが鮮やかな緑色で一筆書きされる',
    clickLabelJa: '解決済みチャットの認証完了マーク',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M8.46 11.28 l1.88 1.88 l3.76 -3.76', pathLength: 100, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
        motion: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self' },
        strokeScale: 1.15,
      },
    ],
  }),

  'comm-i4-chat-new': new SvgAnimationProfile({
    hoverLabelJa: '新規トーク開始の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '新規トーク開始の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'comm-i4-chat-faq': new SvgAnimationProfile({
    hoverLabelJa: 'Q&Aヘルプ吹き出しの外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: 'Q&Aヘルプ吹き出しの中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'comm-i4-chat-notice': new SvgAnimationProfile({
    hoverLabelJa: '重要アナウンス会話の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '重要アナウンス会話の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'comm-i4-chat-blocked': new SvgAnimationProfile({
    hoverLabelJa: '会話ブロック終了の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '会話ブロック終了の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'comm-i4-comment-text': new SvgAnimationProfile({
    hoverLabelJa: 'コメント文章吹き出しの外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: 'コメント文章吹き出しの中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'comm-i4-code-review-chat': new SvgAnimationProfile({
    hoverLabelJa: 'コードレビュー相談の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: 'コードレビュー相談の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'comm-i4-feedback-diff': new SvgAnimationProfile({
    hoverLabelJa: '修正提案コメントの外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '修正提案コメントの中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'comm-i4-post-comment': new SvgAnimationProfile({
    hoverLabelJa: '新規コメント投稿の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '新規コメント投稿の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'comm-i4-share-quote': new SvgAnimationProfile({
    hoverLabelJa: '吹き出し本体を固定したまま右上端の共有矢印のみが外側へ伸びる',
    clickLabelJa: 'メッセージ外部共有',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'expandArrowNe', click: 'expandArrowNe', origin: 'self' },
      3: { hover: 'expandArrowNe', click: 'expandArrowNe', origin: 'self' },
    },
  }),

  'comm-i4-active-call': new SvgAnimationProfile({
    hoverLabelJa: '受話器が着信・通話に合わせてブルブルと震え通信信号が脈打つ',
    clickLabelJa: '通話中アクティブ電話の通話操作',
    clickId: 'ring',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self' },
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 1 },
      3: { hover: 'phoneRingVib', click: 'phoneRingVib', origin: 'self' },
    },
  }),

  'comm-i4-call-incoming': new SvgAnimationProfile({
    hoverLabelJa: '受話器本体を固定したまま右上端の着信矢印のみが内側へ引き込まれる',
    clickLabelJa: '着信通話に応答',
    clickId: 'ring',
    nodeMotions: {
      1: { hover: 'minimizeArrowSw', click: 'minimizeArrowSw', origin: 'self' },
      2: { hover: 'minimizeArrowSw', click: 'minimizeArrowSw', origin: 'self' },
    },
  }),

  'comm-i4-call-outgoing': new SvgAnimationProfile({
    hoverLabelJa: '受話器本体を固定したまま右上端の発信矢印のみが外側へ飛び出す',
    clickLabelJa: 'アウトゴーイング発信',
    clickId: 'launch',
    nodeMotions: {
      1: { hover: 'expandArrowNe', click: 'expandArrowNe', origin: 'self' },
      2: { hover: 'expandArrowNe', click: 'expandArrowNe', origin: 'self' },
    },
  }),

  'comm-i4-call-hangup': new SvgAnimationProfile({
    hoverLabelJa: '通話切断オフの赤い禁止斜線のみが明滅して無効・オフ状態を知らせる',
    clickLabelJa: '通話切断オフのオフ状態確認',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'comm-i4-call-hold': new SvgAnimationProfile({
    hoverLabelJa: '受話器本体を固定したまま右上端の保留バーのみが明滅する',
    clickLabelJa: '通話保留切替',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'minusBlink', click: 'minusBlink', origin: 'self', delay: 0 },
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self', delay: 1 },
    },
  }),

  'comm-i4-bell-ringing': new SvgAnimationProfile({
    hoverLabelJa: 'ベル本体を固定したまま左右外側の鳴動音波ラインのみが放射される',
    clickLabelJa: '鳴動アラート確認',
    clickId: 'ring',
    nodeMotions: {
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left', delay: 0 },
      4: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'right', delay: 0 },
    },
  }),

  'comm-i4-school-bell': new SvgAnimationProfile({
    hoverLabelJa: 'ベル本体を固定したまま端の鳴動アークと打鐘ハンマーのみが動作する',
    clickLabelJa: '電動チャイム鳴動',
    clickId: 'ring',
    nodeMotions: {
      1: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left' },
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'right' },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'comm-i4-single-reply': new SvgAnimationProfile({
    hoverLabelJa: '個別メッセージ返信のメッセージ矢印が送信方向へ軽快にスライドする',
    clickLabelJa: '個別メッセージ返信の転送実行',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
    },
  }),

  'comm-i4-forward-msg': new SvgAnimationProfile({
    hoverLabelJa: 'メッセージ転送矢印のメッセージ矢印が送信方向へ軽快にスライドする',
    clickLabelJa: 'メッセージ転送矢印の転送実行',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
    },
  }),

  // =========================================================================
  // SNS・コミュニティ (SN-37 〜 SN-60: 24点)
  // =========================================================================

  'social-i4-unlike-heart': new SvgAnimationProfile({
    hoverLabelJa: 'いいね解除ハートの赤い禁止斜線のみが明滅して無効・オフ状態を知らせる',
    clickLabelJa: 'いいね解除ハートのオフ状態確認',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'social-i4-unfollow-user': new SvgAnimationProfile({
    hoverLabelJa: 'ユーザー本体を固定したまま右端のマイナス解除記号のみが明滅する',
    clickLabelJa: 'フォロー解除確定',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'social-i4-block-user': new SvgAnimationProfile({
    hoverLabelJa: 'ユーザー本体を固定したまま右端のブロック×記号のみが明滅する',
    clickLabelJa: 'アカウントブロック確定',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      4: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'social-i4-influencer-star': new SvgAnimationProfile({
    hoverLabelJa: 'ユーザー本体を固定したまま右端の認証スターのみが誇らしく輝く',
    clickLabelJa: 'インフルエンサー認証確認',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'self' },
    },
  }),

  'social-i4-account-settings': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'social-i4-avatar-circle': new SvgAnimationProfile({
    hoverLabelJa: '丸型ユーザーアバターの外枠を固定したまま内部のステータス要素やシンボルが連動して動く',
    clickLabelJa: '丸型ユーザーアバターの操作実行',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
    },
  }),

  'social-i4-react-neutral': new SvgAnimationProfile({
    hoverLabelJa: 'フラット無表情リアクションの顔の表情を崩さずアイコン全体が軽やかに弾んでリアクションする',
    clickLabelJa: 'フラット無表情リアクションスタンプ送信',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'social-i4-react-sad': new SvgAnimationProfile({
    hoverLabelJa: 'しょんぼり残念リアクションの顔の表情を崩さずアイコン全体が軽やかに弾んでリアクションする',
    clickLabelJa: 'しょんぼり残念リアクションスタンプ送信',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'social-i4-react-angry': new SvgAnimationProfile({
    hoverLabelJa: 'お怒りプンプン反応の顔の表情を崩さずアイコン全体が軽やかに弾んでリアクションする',
    clickLabelJa: 'お怒りプンプン反応スタンプ送信',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'social-i4-react-awkward': new SvgAnimationProfile({
    hoverLabelJa: '苦笑い微妙リアクションの顔の表情を崩さずアイコン全体が軽やかに弾んでリアクションする',
    clickLabelJa: '苦笑い微妙リアクションスタンプ送信',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'social-i4-saved-post': new SvgAnimationProfile({
    hoverLabelJa: '保存済みブックマークの外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '保存済みブックマークの中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'social-i4-unsave-post': new SvgAnimationProfile({
    hoverLabelJa: '保存解除ブックマークの外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '保存解除ブックマークの中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'social-i4-report-flag': new SvgAnimationProfile({
    hoverLabelJa: '不適切投稿を通報の外枠を固定し内部の警告・通知シンボルが明快にパルス点滅する',
    clickLabelJa: '不適切投稿を通報のアラート確認',
    hoverId: 'pulse',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'social-i4-unlink-bio': new SvgAnimationProfile({
    hoverLabelJa: 'SNS連携リンク解除を構成する各パーツが順にしなやかに弾んで躍動する',
    clickLabelJa: 'SNS連携リンク解除のポップアクション',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'social-i4-community-alert': new SvgAnimationProfile({
    hoverLabelJa: 'コミュニティ規約警告の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: 'コミュニティ規約警告の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'social-i4-react-wink': new SvgAnimationProfile({
    hoverLabelJa: 'ウインク好意スタンプの顔の表情を崩さずアイコン全体が軽やかに弾んでリアクションする',
    clickLabelJa: 'ウインク好意スタンプスタンプ送信',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'social-i4-react-love': new SvgAnimationProfile({
    hoverLabelJa: 'ハート目メロメロ反応の顔の表情を崩さずアイコン全体が軽やかに弾んでリアクションする',
    clickLabelJa: 'ハート目メロメロ反応スタンプ送信',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'social-i4-react-excited': new SvgAnimationProfile({
    hoverLabelJa: 'テンション最高リアクションの顔の表情を崩さずアイコン全体が軽やかに弾んでリアクションする',
    clickLabelJa: 'テンション最高リアクションスタンプ送信',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'social-i4-react-wow': new SvgAnimationProfile({
    hoverLabelJa: 'びっくり驚きリアクションの顔の表情を崩さずアイコン全体が軽やかに弾んでリアクションする',
    clickLabelJa: 'びっくり驚きリアクションスタンプ送信',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'social-i4-react-cry': new SvgAnimationProfile({
    hoverLabelJa: '感動うるうる涙反応の顔の表情を崩さずアイコン全体が軽やかに弾んでリアクションする',
    clickLabelJa: '感動うるうる涙反応スタンプ送信',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'social-i4-react-beam': new SvgAnimationProfile({
    hoverLabelJa: 'ほっこり笑顔リアクションの顔の表情を崩さずアイコン全体が軽やかに弾んでリアクションする',
    clickLabelJa: 'ほっこり笑顔リアクションスタンプ送信',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'social-i4-verified-pro': new SvgAnimationProfile({
    hoverLabelJa: 'プロクリエイター紋章の枠を固定したまま確認チェックが鮮やかな緑色で一筆書きされる',
    clickLabelJa: 'プロクリエイター紋章の認証完了マーク',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M8.46 11.28 l1.88 1.88 l3.76 -3.76', pathLength: 100, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
        motion: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self' },
        strokeScale: 1.15,
      },
    ],
  }),

  'social-i4-viral-stars': new SvgAnimationProfile({
    hoverLabelJa: 'キラキラ注目ハイライトの本体を保ったまま周囲にキラリと光る輝きのみが現れる',
    clickLabelJa: 'キラキラ注目ハイライトのキラリハイライト',
    clickId: 'pop',
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M18.8 3.2 L19.4 4.8 L21 5.4 L19.4 6 L18.8 7.6 L18.2 6 L16.6 5.4 L18.2 4.8 Z' }, 'solidFill'),
        motion: { hover: 'toothGleamStar', click: 'toothGleamStar', origin: 'self', delay: 0 },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M5.2 16.4 L5.6 17.5 L6.7 17.9 L5.6 18.3 L5.2 19.4 L4.8 18.3 L3.7 17.9 L4.8 17.5 Z' }, 'solidFill'),
        motion: { hover: 'toothGleamStar', click: 'toothGleamStar', origin: 'self', delay: 2 },
        strokeScale: 0.72,
      },
    ],
  }),

  'social-i4-anniversary-balloon': new SvgAnimationProfile({
    hoverLabelJa: '記念日お祝いバルーンの本体を保ったまま周囲にキラリと光る輝きのみが現れる',
    clickLabelJa: '記念日お祝いバルーンのキラリハイライト',
    clickId: 'pop',
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M18.8 3.2 L19.4 4.8 L21 5.4 L19.4 6 L18.8 7.6 L18.2 6 L16.6 5.4 L18.2 4.8 Z' }, 'solidFill'),
        motion: { hover: 'toothGleamStar', click: 'toothGleamStar', origin: 'self', delay: 0 },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M5.2 16.4 L5.6 17.5 L6.7 17.9 L5.6 18.3 L5.2 19.4 L4.8 18.3 L3.7 17.9 L4.8 17.5 Z' }, 'solidFill'),
        motion: { hover: 'toothGleamStar', click: 'toothGleamStar', origin: 'self', delay: 2 },
        strokeScale: 0.72,
      },
    ],
  }),

};
