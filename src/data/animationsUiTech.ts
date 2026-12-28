import { SvgAnimationProfile } from '../domain/SvgAnimation';
import {
  SvgNodeRole,
  SvgPrimitiveAttributes,
  SvgPrimitiveNode,
  SvgPrimitiveTag,
} from '../domain/SvgNode';

/** モーション再生中のみ描画するSVG効果線ノード生成ヘルパー */
const fx = (
  tag: SvgPrimitiveTag,
  attrs: SvgPrimitiveAttributes,
  role: SvgNodeRole = 'stroke'
): SvgPrimitiveNode => new SvgPrimitiveNode(tag, attrs, role);

/**
 * UI・ナビゲーション / デバイス・テック / クリエイティブ・造形 / ビジネス・金融（計39点）
 * 実物の挙動や構造特性に合わせた固有パーツアニメーション定義。
 * 静的な構造物モチーフは不自然な変形を避け、動きの映えるパーツや新アイコンで滑らかな表現を行う。
 */
export const UI_TECH_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // 1. UI・ナビゲーション (interface) — 10点
  // =========================================================================
  'compass-dial': new SvgAnimationProfile({
    hoverLabelJa: '磁針が北を探索して滑らかに揺れる',
    clickLabelJa: '指針が360°回転して再定位',
    nodeMotions: {
      2: { hover: 'needleSeek', click: 'spinCwOnce', origin: 'viewbox' },
    },
  }),
  'stacked-layers': new SvgAnimationProfile({
    hoverLabelJa: '上層レイヤーが立体的に浮上分離',
    clickLabelJa: '階層プレートが弾んで再整列',
    nodeMotions: {
      0: { hover: 'liftUpLoop', click: 'liftUp', delay: 0 },
      1: { hover: 'liftUpLoop', click: 'liftUp', delay: 0 },
      3: { hover: 'dropDown', click: 'dropDown', delay: 1 },
    },
  }),
  'modular-grid': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),
  'focus-reticle': new SvgAnimationProfile({
    hoverLabelJa: '四隅ブラケットが収束ロックしレーザー走査',
    clickLabelJa: '照準ロックオン＆スキャン',
    nodeMotions: {
      0: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'viewbox' },
      1: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'viewbox' },
      2: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'viewbox' },
      3: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'viewbox' },
      4: { hover: 'heartbeat', click: 'sparkle', origin: 'self' },
    },
    overlayNodes: [
      {
        node: fx('line', { x1: 6.2, y1: 12, x2: 17.8, y2: 12 }),
        motion: { hover: 'scanBeamY', click: 'scanBeamY' },
        strokeScale: 0.65,
      },
    ],
  }),
  'precision-sliders': new SvgAnimationProfile({
    hoverLabelJa: '3段のフェーダーノブが独立して左右調整',
    clickLabelJa: '全パラメータを一斉スライド調整',
    nodeMotions: {
      2: { hover: 'faderSlideA', click: 'faderSlideA', delay: 0 },
      5: { hover: 'faderSlideB', click: 'faderSlideB', delay: 1 },
      8: { hover: 'faderSlideA', click: 'faderSlideA', delay: 2 },
    },
  }),
  'ribbon-bookmark': new SvgAnimationProfile({
    hoverLabelJa: '栞が下へすっと引き出され保存の光が煌めく',
    clickLabelJa: 'ブックマーク保存ポップ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'dropDown', click: 'none', origin: 'top' },
      1: { hover: 'dropDown', click: 'none', origin: 'top' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M18.8 3.6v2.4M17.6 4.8h2.4' }),
        motion: { hover: 'sparkle', click: 'sparkle' },
        strokeScale: 0.72,
      },
    ],
  }),
  'command-loop': new SvgAnimationProfile({
    hoverLabelJa: 'コマンドループ沿いに信号パルスが周回',
    clickLabelJa: 'コマンド入力90°回転',
    clickId: 'spinFull',
    overlayNodes: [
      {
        node: fx('path', {
          d: 'M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3Z',
          pathLength: 100,
        }),
        motion: { hover: 'circuitPulse', click: 'circuitPulse' },
        strokeScale: 1.25,
      },
    ],
  }),
  'solid-badge-check': new SvgAnimationProfile({
    hoverLabelJa: '認証チェックを滑らかに筆記し完了波紋が拡大',
    clickLabelJa: '認証シール確定ポップ',
    clickId: 'pop',
    overlayNodes: [
      {
        node: fx('path', { d: 'M8.5 12.2L11 14.7l4.8-5.1', pathLength: 100 }),
        motion: { hover: 'pencilInkTrace', click: 'pencilInkTrace' },
        strokeScale: 1.2,
      },
      {
        node: fx('circle', { cx: 12, cy: 12, r: 9.2 }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'viewbox' },
        strokeScale: 0.65,
      },
    ],
  }),
  'toggle-switch': new SvgAnimationProfile({
    hoverLabelJa: '丸いツマミがON/OFFトラックを滑らかにスライド',
    clickLabelJa: 'スイッチ切替スナップ',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'toggleThumbSlide', click: 'toggleThumbSlide' },
    },
  }),
  'refresh-sync': new SvgAnimationProfile({
    hoverLabelJa: '上下の循環矢印が途切れなく360°回転同期',
    clickLabelJa: 'ワンショット高速リロード回転',
    contentMotion: {
      hover: 'spinCw',
      click: 'spinCwOnce',
      origin: 'viewbox',
    },
  }),

  // =========================================================================
  // 2. デバイス・テック (technology) — 10点
  // =========================================================================
  'quantum-chip': new SvgAnimationProfile({
    hoverLabelJa: '中央コアが演算発光し外周ピンへ順次通電',
    clickLabelJa: 'プロセッサ高速クロックパルス',
    nodeMotions: {
      2: { hover: 'bulbIgnite', click: 'spinCwOnce', origin: 'self' },
      3: { hover: 'signalRipple', click: 'sparkle', delay: 0 },
      4: { hover: 'signalRipple', click: 'sparkle', delay: 1 },
      5: { hover: 'signalRipple', click: 'sparkle', delay: 2 },
      6: { hover: 'signalRipple', click: 'sparkle', delay: 3 },
      7: { hover: 'signalRipple', click: 'sparkle', delay: 0 },
      8: { hover: 'signalRipple', click: 'sparkle', delay: 1 },
      9: { hover: 'signalRipple', click: 'sparkle', delay: 2 },
      10: { hover: 'signalRipple', click: 'sparkle', delay: 3 },
    },
  }),
  'cloud-sync-core': new SvgAnimationProfile({
    hoverLabelJa: '安定した雲の中へアップロード矢印が連続上昇',
    clickLabelJa: 'クラウド転送完了リフト',
    nodeMotions: {
      2: { hover: 'uploadStream', click: 'liftUp', delay: 0 },
      3: { hover: 'uploadStream', click: 'liftUp', delay: 0 },
    },
  }),
  'terminal-frame': new SvgAnimationProfile({
    hoverLabelJa: '実機ターミナル同様にアンダースコアカーソルが点滅',
    clickLabelJa: 'コマンド実行フラッシュ',
    nodeMotions: {
      2: { hover: 'cursorBlink', click: 'cursorBlink' },
    },
  }),
  'orbital-antenna': new SvgAnimationProfile({
    hoverLabelJa: 'パラボラ先端から二重の無線波が外方へ順次放射',
    clickLabelJa: '衛星パルス発信',
    nodeMotions: {
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottomLeft', delay: 0 },
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottomLeft', delay: 2 },
    },
    overlayNodes: [
      {
        node: fx('circle', { cx: 14.6, cy: 9.4, r: 0.9 }, 'solidFill'),
        motion: { hover: 'bulbIgnite', click: 'sparkle' },
      },
    ],
  }),
  'circuit-nodes': new SvgAnimationProfile({
    hoverLabelJa: '基板配線に沿って高輝度パルスが流れ端子が応答',
    clickLabelJa: '回路パス通電トレース',
    nodeMotions: {
      0: { hover: 'bulbIgnite', click: 'sparkle', delay: 0 },
      2: { hover: 'bulbIgnite', click: 'sparkle', delay: 2 },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M8 6h3.5l3 3v6l1.5 1.5', pathLength: 100 }),
        motion: { hover: 'circuitPulse', click: 'circuitPulse' },
        strokeScale: 1.35,
      },
    ],
  }),
  'mobile-slate': new SvgAnimationProfile({
    hoverLabelJa: '着信バイブレーションと上部通知ランプ点滅',
    clickLabelJa: '着信バイブ応答',
    contentMotion: {
      hover: 'phoneRingVib',
      click: 'phoneRingVib',
      origin: 'viewbox',
    },
    nodeMotions: {
      2: { hover: 'recLedBlink', click: 'sparkle' },
    },
  }),
  'biometric-iris': new SvgAnimationProfile({
    hoverLabelJa: '生体紋様の上をレーザー走査バーが上下にスキャン',
    clickLabelJa: '生体認証スキャン完了',
    overlayNodes: [
      {
        node: fx('line', { x1: 4.2, y1: 12, x2: 19.8, y2: 12 }),
        motion: { hover: 'scanBeamY', click: 'scanBeamY' },
        strokeScale: 0.9,
      },
    ],
  }),
  'solid-database-cyl': new SvgAnimationProfile({
    hoverLabelJa: '2段のサーバーアクセスLEDが読み書き交互点滅',
    clickLabelJa: 'ディスク同期パルス',
    nodeMotions: {
      4: { hover: 'recLedBlink', click: 'sparkle', delay: 0 },
      5: { hover: 'recLedBlink', click: 'sparkle', delay: 2 },
    },
  }),
  'mechanical-gear': new SvgAnimationProfile({
    hoverLabelJa: '精密歯車が一定のトルクで滑らかに連続回転',
    clickLabelJa: 'ギア高速一回転',
    contentMotion: {
      hover: 'gearSpinSlow',
      click: 'spinCwOnce',
      origin: 'viewbox',
    },
  }),
  'battery-charging': new SvgAnimationProfile({
    hoverLabelJa: '3段階のセルが左から順に充電点灯していく',
    clickLabelJa: 'バッテリー急速チャージ',
    nodeMotions: {
      3: { hover: 'batteryChargeBar', click: 'batteryChargeBar', origin: 'bottom', delay: 0 },
      4: { hover: 'batteryChargeBar', click: 'batteryChargeBar', origin: 'bottom', delay: 1 },
      5: { hover: 'batteryChargeBar', click: 'batteryChargeBar', origin: 'bottom', delay: 2 },
    },
  }),

  // =========================================================================
  // 3. クリエイティブ・造形 (creative) — 9点
  // =========================================================================
  'bezier-pen-curve': new SvgAnimationProfile({
    hoverLabelJa: '制御ハンドルが傾き滑らかなベジェ曲線を自動トレース',
    clickLabelJa: 'ベジェパス再描画',
    nodeMotions: {
      1: { hover: 'seeSaw', click: 'seeSaw', origin: 'self' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M5 19c0-7.5 3.5-11 7-11s7 3.5 7 11', pathLength: 100 }),
        motion: { hover: 'pencilInkTrace', click: 'pencilInkTrace' },
        strokeScale: 1.2,
      },
    ],
  }),
  'fountain-nib': new SvgAnimationProfile({
    hoverLabelJa: '万年筆の穂先全体が優雅に滑走してカリグラフィのインク線を描く',
    clickLabelJa: '万年筆カリグラフィ筆記ストローク',
    contentMotion: {
      hover: 'fountainNibCalligraphy',
      click: 'fountainNibCalligraphy',
      origin: 'bottom',
    },
    nodeMotions: {
      3: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
    },
    overlayNodes: [
      {
        node: fx('path', {
          d: 'M5.6 3.6Q9.2 1.8 12.2 3.4T18.6 3.2',
          pathLength: 100,
        }),
        motion: { hover: 'fountainInkStroke', click: 'fountainInkStroke' },
        strokeScale: 0.78,
      },
    ],
  }),
  'aperture-iris': new SvgAnimationProfile({
    hoverLabelJa: '6枚の光学絞り羽根が中心軸でシャッター開閉',
    clickLabelJa: 'カメラシャッター回転',
    nodeMotions: {
      1: { hover: 'apertureSnap', click: 'spinCwOnce', origin: 'viewbox' },
      2: { hover: 'apertureSnap', click: 'spinCwOnce', origin: 'viewbox' },
      3: { hover: 'apertureSnap', click: 'spinCwOnce', origin: 'viewbox' },
      4: { hover: 'apertureSnap', click: 'spinCwOnce', origin: 'viewbox' },
      5: { hover: 'apertureSnap', click: 'spinCwOnce', origin: 'viewbox' },
      6: { hover: 'apertureSnap', click: 'spinCwOnce', origin: 'viewbox' },
    },
  }),
  'golden-ratio-spiral': new SvgAnimationProfile({
    hoverLabelJa: 'フィボナッチ螺旋が外側から中心へ優雅に描画',
    clickLabelJa: '黄金比螺旋トレース再生',
    overlayNodes: [
      {
        node: fx('path', {
          d: 'M3 19A11 11 0 0 1 14 8a7 7 0 0 1 7 7 4 4 0 0 1-4 4 2.5 2.5 0 0 1-2.5-2.5',
          pathLength: 100,
        }),
        motion: { hover: 'pencilInkTrace', click: 'pencilInkTrace' },
        strokeScale: 1.22,
      },
    ],
  }),
  'color-swatches': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),
  'isometric-cube': new SvgAnimationProfile({
    hoverLabelJa: '3Dキューブが立体形状を保ったまま穏やかに浮遊',
    clickLabelJa: '立体モデル確定バウンス',
    hoverId: 'float',
    clickId: 'pop',
  }),
  'prism-refract': new SvgAnimationProfile({
    hoverLabelJa: '入射光から3方向の分光ビームが順次射出',
    clickLabelJa: 'プリズム分光フラッシュ',
    overlayNodes: [
      {
        node: fx('path', { d: 'M2 13.5L7.5 12.2', pathLength: 100 }),
        motion: { hover: 'prismRayOut', click: 'prismRayOut', delay: 0 },
        strokeScale: 1.25,
      },
      {
        node: fx('path', { d: 'M15.8 11L21.5 9.2', pathLength: 100 }),
        motion: { hover: 'prismRayOut', click: 'prismRayOut', delay: 1 },
        strokeScale: 1.25,
      },
      {
        node: fx('path', { d: 'M16.7 12.8L22 12.8', pathLength: 100 }),
        motion: { hover: 'prismRayOut', click: 'prismRayOut', delay: 2 },
        strokeScale: 1.25,
      },
      {
        node: fx('path', { d: 'M17.6 14.6L21.5 16.4', pathLength: 100 }),
        motion: { hover: 'prismRayOut', click: 'prismRayOut', delay: 3 },
        strokeScale: 1.25,
      },
    ],
  }),
  'solid-starburst': new SvgAnimationProfile({
    hoverLabelJa: '彫刻的な四芒星が凛と煌めく',
    clickLabelJa: '360°スタースピン',
    nodeMotions: {
      0: { hover: 'awardStarGleam', click: 'spinCwOnce', origin: 'viewbox' },
    },
  }),
  'paint-brush': new SvgAnimationProfile({
    hoverLabelJa: '穂先を支点に絵筆が軽やかに描く',
    clickLabelJa: 'ブラシストローク動作',
    nodeMotions: {
      0: { hover: 'scribble', click: 'scribble', origin: 'bottomLeft' },
      1: { hover: 'scribble', click: 'scribble', origin: 'bottomLeft' },
      2: { hover: 'scribble', click: 'scribble', origin: 'bottomLeft' },
      3: { hover: 'scribble', click: 'scribble', origin: 'bottomLeft' },
    },
  }),

  // =========================================================================
  // 4. ビジネス・金融 (business) — 10点
  // =========================================================================
  'growth-curve': new SvgAnimationProfile({
    hoverLabelJa: '右肩上がりの折れ線と矢印先端を一筆で描き上げる',
    clickLabelJa: '成長トレンド矢印ライブ描画',
    nodeMotions: {
      0: { hover: 'growthAreaReveal', click: 'growthAreaReveal', origin: 'bottom' },
      2: { hover: 'checkBaseHide', click: 'checkBaseHide' },
      3: { hover: 'checkBaseHide', click: 'checkBaseHide' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M6 16.5L9.5 12.5 13 14.5 19 7.5', pathLength: 100 }),
        motion: { hover: 'growthLineDraw', click: 'growthLineDraw' },
        strokeScale: 1,
      },
      {
        node: fx('path', { d: 'M15.5 7.5L19 7.5L19 11', pathLength: 100 }),
        motion: { hover: 'growthArrowHead', click: 'growthArrowHead' },
        strokeScale: 1,
      },
    ],
  }),
  'balance-scale': new SvgAnimationProfile({
    hoverLabelJa: '天秤棒の傾きと左右の吊り皿の上下が物理連動',
    clickLabelJa: '精密計量バランススイング',
    nodeMotions: {
      2: { hover: 'scaleBeamTilt', click: 'scaleBeamTilt', origin: 'self' },
      3: { hover: 'scalePanLeft', click: 'scalePanLeft' },
      4: { hover: 'scalePanRight', click: 'scalePanRight' },
    },
  }),
  'architect-briefcase': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),
  'asset-shield': new SvgAnimationProfile({
    hoverLabelJa: '盾中央の鍵穴が堅牢に発光し保護波紋が広がる',
    clickLabelJa: '信託セキュリティ保護確定',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'bulbIgnite', click: 'sparkle' },
      3: { hover: 'bulbIgnite', click: 'sparkle' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M12 3l7.5 3v5.75c0 4.6-3.1 8.15-7.5 9.25-4.4-1.1-7.5-4.65-7.5-9.25V6L12 3Z' }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'viewbox' },
        strokeScale: 0.6,
      },
    ],
  }),
  'milestone-timeline': new SvgAnimationProfile({
    hoverLabelJa: '3段のガント工程バーが左から右へ順次伸長',
    clickLabelJa: 'ロードマップ進捗展開',
    nodeMotions: {
      1: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 0 },
      2: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
      3: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 2 },
    },
  }),
  'bullseye-goal': new SvgAnimationProfile({
    hoverLabelJa: '矢が右上から飛来して中央へ命中し波紋が広がる',
    clickLabelJa: 'ブルズアイ射抜き達成',
    nodeMotions: {
      3: { hover: 'arrowStrikeIn', click: 'arrowStrikeIn' },
      4: { hover: 'arrowStrikeIn', click: 'arrowStrikeIn' },
    },
    overlayNodes: [
      {
        node: fx('circle', { cx: 12, cy: 12, r: 3.1 }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self', delay: 2 },
        strokeScale: 0.72,
      },
    ],
  }),
  'contract-stamp': new SvgAnimationProfile({
    hoverLabelJa: '契約書の署名ラインがペン先のように滑らかに記入',
    clickLabelJa: '契約署名サイン完了',
    overlayNodes: [
      {
        node: fx('path', { d: 'M8.5 18c1.2-1 2.2 1 3.5 0s1.8-1 3 0', pathLength: 100 }),
        motion: { hover: 'pencilInkTrace', click: 'pencilInkTrace' },
        strokeScale: 1.25,
      },
    ],
  }),
  'diamond-value': new SvgAnimationProfile({
    hoverLabelJa: 'ダイヤのカット面が上品に輝き上部に閃光が煌めく',
    clickLabelJa: 'プレミアム品質ポップ',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'awardStarGleam', click: 'sparkle', delay: 0 },
      4: { hover: 'awardStarGleam', click: 'sparkle', delay: 1 },
      5: { hover: 'awardStarGleam', click: 'sparkle', delay: 2 },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M5.2 2.4v2.2M4.1 3.5h2.2' }),
        motion: { hover: 'sparkle', click: 'sparkle', delay: 0 },
        strokeScale: 0.68,
      },
      {
        node: fx('path', { d: 'M18.8 2.4v2.2M17.7 3.5h2.2' }),
        motion: { hover: 'sparkle', click: 'sparkle', delay: 2 },
        strokeScale: 0.68,
      },
    ],
  }),
  'bar-chart-rise': new SvgAnimationProfile({
    hoverLabelJa: '4本の売上バーが底辺から順にぐっと立ち上がる',
    clickLabelJa: '棒グラフ一斉成長',
    nodeMotions: {
      1: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 0 },
      5: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 0 },
      2: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 1 },
      6: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 1 },
      3: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 2 },
      7: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 2 },
      4: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 3 },
      8: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 3 },
    },
  }),
  'hourglass-timer': new SvgAnimationProfile({
    hoverLabelJa: 'くびれから砂粒が落ち続け一定周期で180°反転',
    clickLabelJa: '砂時計リセット反転',
    contentMotion: {
      hover: 'hourglassFlip',
      click: 'hourglassFlip',
      origin: 'viewbox',
    },
    overlayNodes: [
      {
        node: fx('circle', { cx: 12, cy: 13.8, r: 0.65 }, 'solidFill'),
        motion: { hover: 'sandFall', click: 'sandFall', delay: 0 },
      },
      {
        node: fx('circle', { cx: 12, cy: 15.6, r: 0.55 }, 'solidFill'),
        motion: { hover: 'sandFall', click: 'sandFall', delay: 2 },
      },
    ],
  }),
};
