import { SvgAnimationProfile } from '../domain/SvgAnimation';
import {
  SvgNodeRole,
  SvgPrimitiveAttributes,
  SvgPrimitiveNode,
  SvgPrimitiveTag,
} from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/** モーション再生中のみ描画するSVG効果線ノード生成ヘルパー */
const fx = (
  tag: SvgPrimitiveTag,
  attrs: SvgPrimitiveAttributes,
  role: SvgNodeRole = 'stroke'
): SvgPrimitiveNode => new SvgPrimitiveNode(tag, attrs, role);

/** 心電図パルス用のP-QRS-T実測準拠波形パス */
const ECG_WAVEFORM_PATH =
  'M2 13h3.2c.6 0 1-1.6 1.6-1.6s1 1.6 1.6 1.6h.8l1 1.8 1.7-9.4 1.9 13.2 1.4-5.6h1.3c.8 0 1.3-2.3 2.2-2.3s1.4 2.3 2.2 2.3H22';

/**
 * EC・ショッピング / メディア・音響 / 通信・SNS / セキュリティ・ファイル /
 * 医療・ヘルスケア / 教育・サイエンス（計53点）の固有パーツアニメーション定義。
 */
export const WEB_STANDARD_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // 5. EC・ショッピング (ecommerce) — 9点
  // =========================================================================
  'shopping-cart': new SvgAnimationProfile({
    hoverLabelJa: '商品がカゴへ落下投入され車体が弾み車輪が回転',
    clickLabelJa: 'カート投入＆出発バウンス',
    clickId: 'launch',
    nodeMotions: {
      0: { hover: 'cartBounceLoad', click: 'cartBounceLoad' },
      1: { hover: 'cartBounceLoad', click: 'cartBounceLoad' },
      2: { hover: 'wheelRoll', click: 'spinCwOnce', origin: 'self' },
      3: { hover: 'wheelRoll', click: 'spinCwOnce', origin: 'self' },
    },
    overlayNodes: [
      {
        node: fx('rect', { x: 10.6, y: 6.2, width: 4.6, height: 3.8, rx: 0.7 }, 'solidFill'),
        motion: { hover: 'cartItemDrop', click: 'cartItemDrop' },
      },
    ],
  }),
  'shopping-bag': new SvgAnimationProfile({
    hoverLabelJa: '持ち手上部を支点に手提げバッグが自然に揺れる',
    clickLabelJa: '購入バッグが軽快に弾む',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'swing', click: 'none', origin: 'top' },
      1: { hover: 'swing', click: 'none', origin: 'top' },
      2: { hover: 'swing', click: 'liftUp', origin: 'top' },
    },
  }),
  'credit-card': new SvgAnimationProfile({
    hoverLabelJa: 'タッチ決済の読み取りスキャン線がカード面を走査',
    clickLabelJa: '決済認証完了ポップ',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'bulbIgnite', click: 'sparkle' },
    },
    overlayNodes: [
      {
        node: fx('line', { x1: 12, y1: 6.2, x2: 12, y2: 17.8 }),
        motion: { hover: 'cardScanSwipe', click: 'cardScanSwipe' },
        strokeScale: 0.85,
      },
    ],
  }),
  'price-tag': new SvgAnimationProfile({
    hoverLabelJa: '紐穴（左上）を支点に値札タグがリアルにスイング',
    clickLabelJa: '値札スナップ揺れ',
    nodeMotions: {
      0: { hover: 'swing', click: 'swingOnce', origin: 'topLeft' },
      1: { hover: 'swing', click: 'swingOnce', origin: 'topLeft' },
      2: { hover: 'swing', click: 'swingOnce', origin: 'topLeft' },
    },
  }),
  'gift-box': new SvgAnimationProfile({
    hoverLabelJa: '蓋とリボンが一体でポンと開き祝福の閃光が飛び出す',
    clickLabelJa: 'ギフト開封サプライズ',
    nodeMotions: {
      1: { hover: 'giftLidPop', click: 'giftLidPop', origin: 'viewbox' },
      4: { hover: 'giftLidPop', click: 'giftLidPop', origin: 'viewbox' },
      5: { hover: 'giftLidPop', click: 'giftLidPop', origin: 'viewbox' },
    },
    overlayNodes: [
      {
        node: fx('line', { x1: 12, y1: 1.5, x2: 12, y2: 3.1 }),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 0 },
      },
      {
        node: fx('line', { x1: 6.2, y1: 3.2, x2: 7.4, y2: 4.5 }),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 1 },
      },
      {
        node: fx('line', { x1: 17.8, y1: 3.2, x2: 16.6, y2: 4.5 }),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 2 },
      },
    ],
  }),
  'delivery-truck': new SvgAnimationProfile({
    hoverLabelJa: '配送トラックが両輪を回転させ左から右へ画面通過',
    clickLabelJa: '宅配便高速ドライブ通過',
    contentMotion: {
      hover: 'truckDriveThrough',
      click: 'truckDriveThrough',
    },
    nodeMotions: {
      2: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
      3: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
    },
  }),
  'storefront-shop': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),
  'receipt-ticket': new SvgAnimationProfile({
    hoverLabelJa: 'サーマルプリンターのように明細行が上から順に印字',
    clickLabelJa: 'レシート印字出力',
    overlayNodes: [
      {
        node: fx('path', { d: 'M8.5 9.5h7', pathLength: 100 }),
        motion: { hover: 'receiptPrintLine', click: 'receiptPrintLine', delay: 0 },
        strokeScale: 1.25,
      },
      {
        node: fx('path', { d: 'M8.5 13h7', pathLength: 100 }),
        motion: { hover: 'receiptPrintLine', click: 'receiptPrintLine', delay: 1 },
        strokeScale: 1.25,
      },
      {
        node: fx('path', { d: 'M8.5 16h4', pathLength: 100 }),
        motion: { hover: 'receiptPrintLine', click: 'receiptPrintLine', delay: 2 },
        strokeScale: 1.25,
      },
    ],
  }),
  'coin-drop': new SvgAnimationProfile({
    hoverLabelJa: '硬貨が上から投入口へストンと滑り落ち決済完了',
    clickLabelJa: 'コイン投入チャージ',
    clipRegion: {
      x: 0,
      y: 0,
      width: 24,
      height: 15.6,
      targetNodeIndices: [0, 1, 2],
    },
    nodeMotions: {
      0: { hover: 'coinDropSlot', click: 'coinDropSlot' },
      1: { hover: 'coinDropSlot', click: 'coinDropSlot' },
      2: { hover: 'coinDropSlot', click: 'coinDropSlot' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M18.4 12.2v2.2M17.3 13.3h2.2' }),
        motion: { hover: 'sparkle', click: 'sparkle', delay: 2 },
        strokeScale: 0.72,
      },
    ],
  }),

  // =========================================================================
  // 6. メディア・音響 (media) — 10点
  // =========================================================================
  'media-play': new SvgAnimationProfile({
    hoverLabelJa: '再生ボタンが鼓動し外周へ再生ウェーブが広がる',
    clickLabelJa: '再生スタート波紋',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'expandOut', origin: 'self' },
      1: { hover: 'heartbeat', click: 'expandOut', origin: 'self' },
    },
    overlayNodes: [
      {
        node: fx('circle', { cx: 12, cy: 12, r: 8.6 }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'viewbox' },
        strokeScale: 0.65,
      },
    ],
  }),
  'media-pause': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),
  'volume-speaker': new SvgAnimationProfile({
    hoverLabelJa: 'スピーカーコーンが低音振動し2段の音波が外へ放射',
    clickLabelJa: 'サウンド出力パルス',
    nodeMotions: {
      0: { hover: 'speakerThump', click: 'speakerThump', origin: 'self' },
      1: { hover: 'speakerThump', click: 'speakerThump', origin: 'self' },
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left', delay: 0 },
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left', delay: 2 },
    },
  }),
  'studio-microphone': new SvgAnimationProfile({
    hoverLabelJa: '収録音声に合わせてマイク左右の音量レベル波が躍動',
    clickLabelJa: '音声録音スタート',
    clickId: 'pop',
    overlayNodes: [
      {
        node: fx('line', { x1: 3.4, y1: 7.4, x2: 3.4, y2: 11 }),
        motion: { hover: 'eqBarB', click: 'eqBarB', origin: 'self' },
        strokeScale: 0.82,
      },
      {
        node: fx('line', { x1: 5.8, y1: 5.8, x2: 5.8, y2: 12.6 }),
        motion: { hover: 'eqBarA', click: 'eqBarA', origin: 'self' },
        strokeScale: 0.82,
      },
      {
        node: fx('line', { x1: 18.2, y1: 5.8, x2: 18.2, y2: 12.6 }),
        motion: { hover: 'eqBarC', click: 'eqBarC', origin: 'self' },
        strokeScale: 0.82,
      },
      {
        node: fx('line', { x1: 20.6, y1: 7.4, x2: 20.6, y2: 11 }),
        motion: { hover: 'eqBarA', click: 'eqBarA', origin: 'self', delay: 1 },
        strokeScale: 0.82,
      },
    ],
  }),
  'studio-headphones': new SvgAnimationProfile({
    hoverLabelJa: '左右のイヤーカップ外側から音楽の音漏れ波が放射',
    clickLabelJa: '重低音＆左右音漏れバースト',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'speakerThump', click: 'expandOut', delay: 0 },
      3: { hover: 'speakerThump', click: 'expandOut', delay: 0 },
      1: { hover: 'speakerThump', click: 'expandOut', delay: 1 },
      4: { hover: 'speakerThump', click: 'expandOut', delay: 1 },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M2.3 14.4a3.4 3.4 0 0 0 0 3.7' }),
        motion: { hover: 'soundLeakLeft', click: 'soundLeakLeft', origin: 'right', delay: 0 },
        strokeScale: 0.78,
      },
      {
        node: fx('path', { d: 'M1 13.1a5.4 5.4 0 0 0 0 6.3' }),
        motion: { hover: 'soundLeakLeft', click: 'soundLeakLeft', origin: 'right', delay: 2 },
        strokeScale: 0.7,
      },
      {
        node: fx('path', { d: 'M21.7 14.4a3.4 3.4 0 0 1 0 3.7' }),
        motion: { hover: 'soundLeakRight', click: 'soundLeakRight', origin: 'left', delay: 0 },
        strokeScale: 0.78,
      },
      {
        node: fx('path', { d: 'M23 13.1a5.4 5.4 0 0 1 0 6.3' }),
        motion: { hover: 'soundLeakRight', click: 'soundLeakRight', origin: 'left', delay: 2 },
        strokeScale: 0.7,
      },
    ],
  }),
  'video-camera': new SvgAnimationProfile({
    hoverLabelJa: '録画中RECランプが点滅しレンズ部がズーム動作',
    clickLabelJa: '録画REC開始ポップ',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'slideRight', click: 'expandOut', origin: 'left' },
    },
    overlayNodes: [
      {
        node: fx('circle', { cx: 6.2, cy: 9.8, r: 1.05 }, 'solidFill'),
        motion: { hover: 'recLedBlink', click: 'recLedBlink' },
      },
    ],
  }),
  'music-beamed-note': new SvgAnimationProfile({
    hoverLabelJa: '連桁八分音符・八分音符・十六分音符・ト音記号が順に入れ替わり出現',
    clickLabelJa: '音楽記号リレー切替',
    nodeMotions: {
      0: { hover: 'noteCycle1', click: 'noteCycle1', origin: 'viewbox' },
      1: { hover: 'noteCycle1', click: 'noteCycle1', origin: 'viewbox' },
      2: { hover: 'noteCycle1', click: 'noteCycle1', origin: 'viewbox' },
    },
    overlayNodes: [
      // 2番目: 単体の八分音符（♪）
      {
        node: fx('path', { d: 'M12.5 17.5V5.2c2.4.7 4.4 2.2 4.6 4.5-.9-.9-2.2-1.4-4.6-1.4' }),
        motion: { hover: 'noteCycle2', click: 'noteCycle2', origin: 'viewbox' },
        strokeScale: 1,
      },
      {
        node: fx('circle', { cx: 10, cy: 17.5, r: 2.4 }),
        motion: { hover: 'noteCycle2', click: 'noteCycle2', origin: 'viewbox' },
        strokeScale: 1,
      },
      // 3番目: 連桁の十六分音符（♬）
      {
        node: fx('path', { d: 'M8.5 18V6.2l9.5-2V16M8.5 9.3l9.5-2' }),
        motion: { hover: 'noteCycle3', click: 'noteCycle3', origin: 'viewbox' },
        strokeScale: 1,
      },
      {
        node: fx('circle', { cx: 6.5, cy: 18, r: 2.1 }, 'solidFill'),
        motion: { hover: 'noteCycle3', click: 'noteCycle3', origin: 'viewbox' },
      },
      {
        node: fx('circle', { cx: 16, cy: 16, r: 2.1 }, 'solidFill'),
        motion: { hover: 'noteCycle3', click: 'noteCycle3', origin: 'viewbox' },
      },
      // 4番目: ト音記号（𝄞）
      {
        node: fx('path', {
          d: 'M12.6 19.5c-1.8 0-2.6-1.1-2.2-2.2.3-.9 1.5-1.1 2.1-.3M12.6 19.5c1.1 0 1.6-1.1 1.4-2.5L11.2 4.6c-.2-1.1.7-2 1.7-1.6 1.2.5 1.8 2.2.9 3.7-1.3 2.1-4.8 3.6-4.8 6.8 0 2.5 2 4.1 4.4 4.1 2.2 0 3.7-1.6 3.7-3.4 0-1.9-1.4-3.1-3.1-3.1-1.6 0-2.7 1.1-2.7 2.4 0 1.1.7 1.9 1.7 2.1',
        }),
        motion: { hover: 'noteCycle4', click: 'noteCycle4', origin: 'viewbox' },
        strokeScale: 1,
      },
    ],
  }),
  'broadcast-stream': new SvgAnimationProfile({
    hoverLabelJa: '中心送信機が発光し左右のライブ電波が外周へ連続放射',
    clickLabelJa: 'ライブ配信電波バースト',
    nodeMotions: {
      0: { hover: 'bulbIgnite', click: 'sparkle' },
      1: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'viewbox', delay: 0 },
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'viewbox', delay: 0 },
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'viewbox', delay: 2 },
      4: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'viewbox', delay: 2 },
    },
  }),
  'audio-equalizer': new SvgAnimationProfile({
    hoverLabelJa: '5本の音響レベルバーが独立したリズムで上下に踊る',
    clickLabelJa: 'イコライザー波形ブースト',
    nodeMotions: {
      0: { hover: 'eqBarA', click: 'eqBarA', origin: 'bottom', delay: 0 },
      5: { hover: 'eqBarA', click: 'eqBarA', origin: 'bottom', delay: 0 },
      1: { hover: 'eqBarB', click: 'eqBarB', origin: 'bottom', delay: 0 },
      6: { hover: 'eqBarB', click: 'eqBarB', origin: 'bottom', delay: 0 },
      2: { hover: 'eqBarC', click: 'eqBarC', origin: 'bottom', delay: 0 },
      7: { hover: 'eqBarC', click: 'eqBarC', origin: 'bottom', delay: 0 },
      3: { hover: 'eqBarA', click: 'eqBarA', origin: 'bottom', delay: 1 },
      8: { hover: 'eqBarA', click: 'eqBarA', origin: 'bottom', delay: 1 },
      4: { hover: 'eqBarB', click: 'eqBarB', origin: 'bottom', delay: 2 },
      9: { hover: 'eqBarB', click: 'eqBarB', origin: 'bottom', delay: 2 },
    },
  }),
  'vinyl-record': new SvgAnimationProfile({
    hoverLabelJa: '静止したトーンアームの下で音溝ハイライトが定速回転',
    clickLabelJa: 'レコード盤スピン再生',
    nodeMotions: {
      2: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'viewbox' },
      3: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'viewbox' },
    },
  }),

  // =========================================================================
  // 7. 通信・SNS (communication) — 9点
  // =========================================================================
  'mail-envelope': new SvgAnimationProfile({
    hoverLabelJa: '封筒の蓋が上へめくれて開き中から便箋が引き出される',
    clickLabelJa: '封筒開封＆手紙取り出し',
    clipRegion: {
      x: 4,
      y: 0,
      width: 16,
      height: 8.5,
      targetNodeIndices: [],
    },
    nodeMotions: {
      0: { hover: 'envelopeBodySettle', click: 'envelopeBodySettle' },
      1: { hover: 'envelopeBodySettle', click: 'envelopeBodySettle' },
      2: { hover: 'envelopeFlapUnseal', click: 'envelopeFlapUnseal', origin: 'top' },
    },
    overlayNodes: [
      {
        node: fx('rect', { x: 6.4, y: 3.5, width: 11.2, height: 7.2, rx: 0.8 }, 'duotoneFill'),
        motion: { hover: 'envelopeLetterRise', click: 'envelopeLetterRise' },
        clipOverlay: true,
      },
      {
        node: fx('rect', { x: 6.4, y: 3.5, width: 11.2, height: 7.2, rx: 0.8 }),
        motion: { hover: 'envelopeLetterRise', click: 'envelopeLetterRise' },
        strokeScale: 0.88,
        clipOverlay: true,
      },
      {
        node: fx('path', { d: 'M8.6 5.8h6.8M8.6 7.7h4.6' }),
        motion: { hover: 'envelopeLetterRise', click: 'envelopeLetterRise' },
        strokeScale: 0.7,
        clipOverlay: true,
      },
    ],
  }),
  'chat-bubble': new SvgAnimationProfile({
    hoverLabelJa: '右から左から吹き出しが下から現れて上へスクロール',
    clickLabelJa: 'ライブチャット会話上スクロール',
    clipOverflow: true,
    nodeMotions: {
      0: { hover: 'chatStaticHide', click: 'chatStaticHide' },
      1: { hover: 'chatStaticHide', click: 'chatStaticHide' },
      2: { hover: 'chatStaticHide', click: 'chatStaticHide' },
      3: { hover: 'chatStaticHide', click: 'chatStaticHide' },
      4: { hover: 'chatStaticHide', click: 'chatStaticHide' },
    },
    overlayNodes: [
      // 吹き出し1（右から登場して下へスクロール）
      {
        node: fx(
          'path',
          { d: 'M10.4 1.5h9.2a1.6 1.6 0 0 1 1.6 1.6v2a1.6 1.6 0 0 1-1.4 1.6l.4 1.6-2-1.2h-7.8a1.6 1.6 0 0 1-1.6-1.6V3.1a1.6 1.6 0 0 1 1.6-1.6Z' },
          'duotoneFill'
        ),
        motion: { hover: 'chatScrollRightA', click: 'chatScrollRightA' },
      },
      {
        node: fx('path', {
          d: 'M10.4 1.5h9.2a1.6 1.6 0 0 1 1.6 1.6v2a1.6 1.6 0 0 1-1.4 1.6l.4 1.6-2-1.2h-7.8a1.6 1.6 0 0 1-1.6-1.6V3.1a1.6 1.6 0 0 1 1.6-1.6ZM11.5 4.2h6.8',
        }),
        motion: { hover: 'chatScrollRightA', click: 'chatScrollRightA' },
        strokeScale: 0.82,
      },
      // 吹き出し2（左から登場して下へスクロール）
      {
        node: fx(
          'path',
          { d: 'M4.4 1.5h9.2a1.6 1.6 0 0 1 1.6 1.6v2a1.6 1.6 0 0 1-1.6 1.6H5.8l-2 1.2.4-1.6A1.6 1.6 0 0 1 2.8 5.1V3.1a1.6 1.6 0 0 1 1.6-1.6Z' },
          'duotoneFill'
        ),
        motion: { hover: 'chatScrollLeftB', click: 'chatScrollLeftB' },
      },
      {
        node: fx('path', {
          d: 'M4.4 1.5h9.2a1.6 1.6 0 0 1 1.6 1.6v2a1.6 1.6 0 0 1-1.6 1.6H5.8l-2 1.2.4-1.6A1.6 1.6 0 0 1 2.8 5.1V3.1a1.6 1.6 0 0 1 1.6-1.6ZM5.6 4.2h6.8',
        }),
        motion: { hover: 'chatScrollLeftB', click: 'chatScrollLeftB' },
        strokeScale: 0.82,
      },
      // 吹き出し3（右から登場して下へスクロール・短文）
      {
        node: fx(
          'path',
          { d: 'M12.2 1.5h7.4a1.6 1.6 0 0 1 1.6 1.6v2a1.6 1.6 0 0 1-1.4 1.6l.4 1.6-2-1.2h-6a1.6 1.6 0 0 1-1.6-1.6V3.1a1.6 1.6 0 0 1 1.6-1.6Z' },
          'duotoneFill'
        ),
        motion: { hover: 'chatScrollRightC', click: 'chatScrollRightC' },
      },
      {
        node: fx('path', {
          d: 'M12.2 1.5h7.4a1.6 1.6 0 0 1 1.6 1.6v2a1.6 1.6 0 0 1-1.4 1.6l.4 1.6-2-1.2h-6a1.6 1.6 0 0 1-1.6-1.6V3.1a1.6 1.6 0 0 1 1.6-1.6ZM13.4 4.2h4.9',
        }),
        motion: { hover: 'chatScrollRightC', click: 'chatScrollRightC' },
        strokeScale: 0.82,
      },
      // 吹き出し4（左から登場して下へスクロール・短文）
      {
        node: fx(
          'path',
          { d: 'M4.4 1.5h7.4a1.6 1.6 0 0 1 1.6 1.6v2a1.6 1.6 0 0 1-1.6 1.6H5.8l-2 1.2.4-1.6A1.6 1.6 0 0 1 2.8 5.1V3.1a1.6 1.6 0 0 1 1.6-1.6Z' },
          'duotoneFill'
        ),
        motion: { hover: 'chatScrollLeftD', click: 'chatScrollLeftD' },
      },
      {
        node: fx('path', {
          d: 'M4.4 1.5h7.4a1.6 1.6 0 0 1 1.6 1.6v2a1.6 1.6 0 0 1-1.6 1.6H5.8l-2 1.2.4-1.6A1.6 1.6 0 0 1 2.8 5.1V3.1a1.6 1.6 0 0 1 1.6-1.6ZM5.6 4.2h4.9',
        }),
        motion: { hover: 'chatScrollLeftD', click: 'chatScrollLeftD' },
        strokeScale: 0.82,
      },
    ],
  }),
  'phone-handset': new SvgAnimationProfile({
    hoverLabelJa: '受話器が着信バイブ振動し右上へコール音が広がる',
    clickLabelJa: '着信コール応答リンギング',
    clickId: 'ring',
    nodeMotions: {
      0: { hover: 'phoneRingVib', click: 'phoneRingVib', origin: 'viewbox' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M14.4 5.4a5.4 5.4 0 0 1 4.2 4.2' }),
        motion: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottomLeft', delay: 0 },
        strokeScale: 0.78,
      },
      {
        node: fx('path', { d: 'M15.8 3.1a8 8 0 0 1 5.1 5.1' }),
        motion: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottomLeft', delay: 2 },
        strokeScale: 0.72,
      },
    ],
  }),
  'share-network': new SvgAnimationProfile({
    hoverLabelJa: '発信ノードから2方向へ共有データパルスが伝播',
    clickLabelJa: 'ネットワーク拡散パルス',
    nodeMotions: {
      1: { hover: 'bulbIgnite', click: 'expandOut', delay: 0 },
      0: { hover: 'bulbIgnite', click: 'expandOut', delay: 2 },
      2: { hover: 'bulbIgnite', click: 'expandOut', delay: 2 },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M8.5 10.9L15.5 7.1', pathLength: 100 }),
        motion: { hover: 'circuitPulse', click: 'circuitPulse', delay: 0 },
        strokeScale: 1.35,
      },
      {
        node: fx('path', { d: 'M8.5 13.1L15.5 16.9', pathLength: 100 }),
        motion: { hover: 'circuitPulse', click: 'circuitPulse', delay: 1 },
        strokeScale: 1.35,
      },
    ],
  }),
  'global-web': new SvgAnimationProfile({
    hoverLabelJa: '経線楕円が球体の自転のように滑らかに立体伸縮',
    clickLabelJa: 'グローバル360°回転',
    clickId: 'spinFull',
    nodeMotions: {
      1: { hover: 'globeMeridianSpin', click: 'globeMeridianSpin', origin: 'viewbox' },
    },
  }),
  'notification-bell': new SvgAnimationProfile({
    hoverLabelJa: 'ベル本体と下部の振り子が連動スイングし通知音弧が響く',
    clickLabelJa: '通知チャイム強リンギング',
    nodeMotions: {
      0: { hover: 'bellDomeSwing', click: 'bellDomeSwing', origin: 'top' },
      1: { hover: 'bellDomeSwing', click: 'bellDomeSwing', origin: 'top' },
      2: { hover: 'bellClapperSwing', click: 'bellClapperSwing', origin: 'top' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M4.4 8.2a6.4 6.4 0 0 0-1.2 4.6' }),
        motion: { hover: 'motionArcLeft', click: 'motionArcLeft' },
        strokeScale: 0.72,
      },
      {
        node: fx('path', { d: 'M19.6 8.2a6.4 6.4 0 0 1 1.2 4.6' }),
        motion: { hover: 'motionArcRight', click: 'motionArcRight' },
        strokeScale: 0.72,
      },
    ],
  }),
  'user-profile': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),
  'rss-feed-wave': new SvgAnimationProfile({
    hoverLabelJa: '左下の核が発光し2条の配信波が外周へ連続放射',
    clickLabelJa: 'RSSフィード更新パルス',
    nodeMotions: {
      0: { hover: 'bulbIgnite', click: 'sparkle' },
      1: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottomLeft', delay: 1 },
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottomLeft', delay: 2 },
    },
  }),
  'paper-plane-send': new SvgAnimationProfile({
    hoverLabelJa: '紙飛行機が左下から右上へフレームを軽快に飛び抜ける',
    clickLabelJa: 'メッセージ送信テイクオフ',
    contentMotion: {
      hover: 'planeSendThrough',
      click: 'planeSendThrough',
    },
  }),

  // =========================================================================
  // 8. セキュリティ・ファイル (security) — 9点
  // =========================================================================
  'padlock-closed': new SvgAnimationProfile({
    hoverLabelJa: 'シャックルがカチッと施錠スナップし鍵穴が輝く',
    clickLabelJa: 'ロック施錠確認振動',
    clickId: 'ring',
    nodeMotions: {
      2: { hover: 'shackleLockSnap', click: 'shackleLockSnap' },
      3: { hover: 'bulbIgnite', click: 'sparkle' },
    },
  }),
  'padlock-open': new SvgAnimationProfile({
    hoverLabelJa: '解錠されたシャックルが左軸で持ち上がり開く',
    clickLabelJa: 'アンロック解放アクション',
    nodeMotions: {
      1: { hover: 'shackleUnlockOpen', click: 'shackleUnlockOpen', origin: 'left' },
      2: { hover: 'bulbIgnite', click: 'sparkle' },
    },
  }),
  'folder-open': new SvgAnimationProfile({
    hoverLabelJa: 'フォルダの隙間から格納ドキュメントがすっと覗き上がる',
    clickLabelJa: 'ディレクトリ展開バウンス',
    clickId: 'pop',
    overlayNodes: [
      {
        node: fx('path', { d: 'M7.4 10.2V7.2h9.2v3M9.6 8.9h4.8' }),
        motion: { hover: 'folderDocPeek', click: 'folderDocPeek' },
        strokeScale: 0.78,
      },
    ],
  }),
  'paperclip-attach': new SvgAnimationProfile({
    hoverLabelJa: '金属クリップ曲線に沿って光沢トレースが滑らかに走る',
    clickLabelJa: 'ファイル添付スナップ',
    clickId: 'pop',
    overlayNodes: [
      {
        node: fx('path', {
          d: 'M18.8 11.2l-7.6 7.6a4.5 4.5 0 0 1-6.36-6.36l8.3-8.3a3 3 0 0 1 4.24 4.24l-7.9 7.9a1.5 1.5 0 0 1-2.12-2.12l6.9-6.9',
          pathLength: 100,
        }),
        motion: { hover: 'circuitPulse', click: 'circuitPulse' },
        strokeScale: 1.25,
      },
    ],
  }),
  'visibility-eye': new SvgAnimationProfile({
    hoverLabelJa: '瞳が左右をキョロキョロ見渡してから自然にまばたき',
    clickLabelJa: '表示／非表示ウィンク',
    nodeMotions: {
      0: { hover: 'eyeBlinkNatural', click: 'blink', origin: 'self' },
      1: { hover: 'eyeLookAround', click: 'blink', origin: 'self' },
    },
  }),
  'trash-delete': new SvgAnimationProfile({
    hoverLabelJa: '左ヒンジでフタが開き不要ファイルが中へ吸い込まれる',
    clickLabelJa: 'データ削除＆フタ開閉',
    nodeMotions: {
      0: { hover: 'trashLidOpen', click: 'trashLidOpen', origin: 'left' },
    },
    overlayNodes: [
      {
        node: fx('circle', { cx: 12, cy: 8.6, r: 1.15 }, 'solidFill'),
        motion: { hover: 'trashPaperDrop', click: 'trashPaperDrop' },
      },
    ],
  }),
  'alert-triangle': new SvgAnimationProfile({
    hoverLabelJa: '感嘆符が警告灯のように点滅し頂点から黄色の注意線が放射',
    clickLabelJa: 'アラート注意振動',
    clickId: 'ring',
    nodeMotions: {
      2: { hover: 'recLedBlink', click: 'recLedBlink' },
      3: { hover: 'recLedBlink', click: 'recLedBlink' },
    },
    overlayNodes: [
      {
        node: fx(
          'line',
          { x1: 12, y1: 1.4, x2: 12, y2: 2.8, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 0 },
      },
      {
        node: fx(
          'line',
          { x1: 6.8, y1: 3.1, x2: 7.9, y2: 4.2, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 1 },
      },
      {
        node: fx(
          'line',
          { x1: 17.2, y1: 3.1, x2: 16.1, y2: 4.2, stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay },
          'customStroke'
        ),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 2 },
      },
    ],
  }),
  'shield-verified': new SvgAnimationProfile({
    hoverLabelJa: '盾の内側に緑色の認証チェックマークを一筆書きで描画',
    clickLabelJa: '二段階認証グリーンチェック完了',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'checkBaseHide', click: 'checkBaseHide' },
    },
    overlayNodes: [
      {
        node: fx(
          'path',
          {
            d: 'M8.75 12L11 14.25 15.5 9.5',
            pathLength: 100,
            stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen,
          },
          'customStroke'
        ),
        motion: { hover: 'greenCheckDraw', click: 'greenCheckDraw' },
        strokeScale: 1.28,
      },
      {
        node: fx(
          'path',
          {
            d: 'M12 3l7.5 3v5.5c0 4.6-3.1 8.3-7.5 9.5-4.4-1.2-7.5-4.9-7.5-9.5V6L12 3Z',
            stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen,
          },
          'customStroke'
        ),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'viewbox' },
        strokeScale: 0.62,
      },
    ],
  }),
  'key-unlock': new SvgAnimationProfile({
    hoverLabelJa: '鍵穴へ差し込んで回転させるリアルな解錠モーション',
    clickLabelJa: 'キーロック解除ターン',
    contentMotion: {
      hover: 'keyUnlockTurn',
      click: 'keyUnlockTurn',
      origin: 'viewbox',
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M19 6.6v2.2M17.9 7.7h2.2' }),
        motion: { hover: 'sparkle', click: 'sparkle', delay: 2 },
        strokeScale: 0.72,
      },
    ],
  }),

  // =========================================================================
  // 9. 医療・ヘルスケア (medical) — 8点
  // =========================================================================
  'heartbeat-pulse': new SvgAnimationProfile({
    hoverLabelJa: '残光波形の上を実機心電図モニターのように輝点ビームが走査',
    clickLabelJa: '心拍リズムのライブECGパルス走査',
    nodeMotions: {
      0: { hover: 'ecgAfterglow', click: 'ecgAfterglow' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: ECG_WAVEFORM_PATH, pathLength: 100 }),
        motion: { hover: 'ecgSweepBeam', click: 'ecgSweepBeam' },
        strokeScale: 1.15,
      },
      {
        node: fx('path', { d: ECG_WAVEFORM_PATH, pathLength: 100 }),
        motion: { hover: 'ecgSweepDot', click: 'ecgSweepDot' },
        strokeScale: 1.75,
      },
    ],
  }),
  'medical-cross': new SvgAnimationProfile({
    hoverLabelJa: '医療クロスが穏やかに二段脈動',
    clickLabelJa: 'ケア拡張パルス',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'expandOut' },
      1: { hover: 'heartbeat', click: 'expandOut' },
    },
  }),
  'capsule-pill': new SvgAnimationProfile({
    hoverLabelJa: 'カプセルがコロンと傾く',
    clickLabelJa: '180°くるっと反転',
    hoverId: 'wiggle',
    clickId: 'flip180',
  }),
  'doctor-stethoscope': new SvgAnimationProfile({
    hoverLabelJa: 'チェストピースが心音を感知脈動',
    clickLabelJa: '聴診アクティブ反応',
    nodeMotions: {
      4: { hover: 'heartbeat', click: 'sparkle', origin: 'self' },
      0: { hover: 'none', click: 'expandOut' },
    },
  }),
  'thermometer-gauge': new SvgAnimationProfile({
    hoverLabelJa: '水銀柱が下からぐっと上昇',
    clickLabelJa: '検温ゲージ測定完了',
    nodeMotions: {
      2: { hover: 'growY', click: 'growY', origin: 'bottom' },
      0: { hover: 'heartbeat', click: 'sparkle' },
      3: { hover: 'heartbeat', click: 'sparkle' },
    },
  }),
  'first-aid-kit': new SvgAnimationProfile({
    hoverLabelJa: '中央クロスが救急フラッシュ',
    clickLabelJa: '救急箱持ち上げバウンス',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'liftUp', click: 'liftUp' },
      3: { hover: 'sparkle', click: 'sparkle' },
      4: { hover: 'sparkle', click: 'sparkle' },
    },
  }),
  'dna-double-helix': new SvgAnimationProfile({
    hoverLabelJa: '二重らせんが波打ち塩基対が輝く',
    clickLabelJa: 'らせんトレース解析',
    nodeMotions: {
      0: { hover: 'waveSway', click: 'strokeDraw', delay: 0 },
      1: { hover: 'waveSway', click: 'strokeDraw', delay: 2 },
      2: { hover: 'sparkle', click: 'sparkle', delay: 0 },
      3: { hover: 'sparkle', click: 'sparkle', delay: 1 },
    },
  }),
  'lab-microscope': new SvgAnimationProfile({
    hoverLabelJa: '鏡筒が上下にピント微調整',
    clickLabelJa: 'フォーカス確定',
    nodeMotions: {
      2: { hover: 'dropDown', click: 'liftUp' },
      3: { hover: 'none', click: 'sparkle' },
    },
  }),

  // =========================================================================
  // 10. 教育・サイエンス (education) — 8点
  // =========================================================================
  'graduation-cap': new SvgAnimationProfile({
    hoverLabelJa: '卒業帽が祝福のトスを描き房飾りが揺れて紙吹雪が舞う',
    clickLabelJa: '卒業帽トス跳躍と祝福の輝き',
    clickId: 'launch',
    contentMotion: {
      hover: 'gradCapToss',
      click: 'gradCapToss',
      origin: 'viewbox',
    },
    nodeMotions: {
      6: { hover: 'swing', click: 'swingOnce', origin: 'top' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M5.2 4.6l-1.2-1.4' }),
        motion: { hover: 'gradConfetti', click: 'gradConfetti', delay: 0 },
      },
      {
        node: fx('path', { d: 'M12 2.9V1.3' }),
        motion: { hover: 'gradConfetti', click: 'gradConfetti', delay: 1 },
      },
      {
        node: fx('path', { d: 'M18.8 4.6l1.2-1.4' }),
        motion: { hover: 'gradConfetti', click: 'gradConfetti', delay: 2 },
      },
    ],
  }),
  'open-textbook': new SvgAnimationProfile({
    hoverLabelJa: '右ページが背表紙を軸に滑らかにめくれ本文が浮かぶ',
    clickLabelJa: '見開きページめくり展開',
    nodeMotions: {
      4: { hover: 'bookLineRead', click: 'bookLineRead', delay: 0 },
      5: { hover: 'bookLineRead', click: 'bookLineRead', delay: 2 },
      6: { hover: 'swing', click: 'swingOnce', origin: 'top' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M12 6.4c2.2-1.5 5-1.9 8.1-1.4v12.1c-3.1-.5-5.9-.1-8.1 1.4V6.4Z' }),
        motion: { hover: 'bookPageFlip', click: 'bookPageFlip', origin: 'left' },
        strokeScale: 0.85,
      },
    ],
  }),
  'atom-orbit': new SvgAnimationProfile({
    hoverLabelJa: '3重の立体楕円軌道上を電子が高速周回し原子核が脈動',
    clickLabelJa: '原子核パルスと電子周回加速',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'sparkle', origin: 'self' },
      1: { hover: 'heartbeat', click: 'sparkle', origin: 'self' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M2.8 12a9.2 3.5 0 1 0 18.4 0 9.2 3.5 0 1 0-18.4 0Z', pathLength: 100 }),
        motion: { hover: 'atomElectronOrbit', click: 'atomElectronOrbit', delay: 0 },
        strokeScale: 1.75,
      },
      {
        node: fx('path', { d: 'M7.4 4.03a9.2 3.5 60 1 0 9.2 15.94 9.2 3.5 60 1 0-9.2-15.94Z', pathLength: 100 }),
        motion: { hover: 'atomElectronOrbit', click: 'atomElectronOrbit', delay: 1 },
        strokeScale: 1.75,
      },
      {
        node: fx('path', { d: 'M16.6 4.03a9.2 3.5 120 1 0-9.2 15.94 9.2 3.5 120 1 0 9.2-15.94Z', pathLength: 100 }),
        motion: { hover: 'atomElectronOrbit', click: 'atomElectronOrbit', delay: 3 },
        strokeScale: 1.75,
      },
    ],
  }),
  'erlenmeyer-flask': new SvgAnimationProfile({
    hoverLabelJa: 'フラスコ内の薬液が沸騰し反応気泡が口元へ立ち昇る',
    clickLabelJa: '化学反応バブル噴き上がり',
    clickId: 'ring',
    nodeMotions: {
      0: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'bottom' },
      3: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'bottom' },
      5: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', delay: 0 },
      6: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', delay: 2 },
      7: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', delay: 1 },
    },
    overlayNodes: [
      {
        node: fx('circle', { cx: 11.1, cy: 4.1, r: 0.65 }, 'solidFill'),
        motion: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', delay: 1 },
      },
      {
        node: fx('circle', { cx: 13.1, cy: 2.9, r: 0.5 }, 'solidFill'),
        motion: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', delay: 3 },
      },
    ],
  }),
  'idea-lightbulb': new SvgAnimationProfile({
    hoverLabelJa: 'フィラメントと電球が発光し5方向へひらめき光線が放射',
    clickLabelJa: 'アイデア点灯フラッシュバースト',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'bulbIgnite', click: 'bulbIgnite' },
      2: { hover: 'bulbIgnite', click: 'bulbIgnite' },
    },
    overlayNodes: [
      {
        node: fx('line', { x1: 12, y1: 1.8, x2: 12, y2: 3.4 }),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 0 },
      },
      {
        node: fx('line', { x1: 5.5, y1: 4.5, x2: 6.7, y2: 5.7 }),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 1 },
      },
      {
        node: fx('line', { x1: 18.5, y1: 4.5, x2: 17.3, y2: 5.7 }),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 1 },
      },
      {
        node: fx('line', { x1: 3.1, y1: 10.4, x2: 4.7, y2: 10.4 }),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 2 },
      },
      {
        node: fx('line', { x1: 19.3, y1: 10.4, x2: 20.9, y2: 10.4 }),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox', delay: 2 },
      },
    ],
  }),
  'pencil-edit': new SvgAnimationProfile({
    hoverLabelJa: '鉛筆が線に沿って滑らかに走り手書きストロークを綴る',
    clickLabelJa: '筆記ストローク描画',
    nodeMotions: {
      0: { hover: 'pencilWriteMove', click: 'pencilWriteMove', origin: 'viewbox' },
      1: { hover: 'pencilWriteMove', click: 'pencilWriteMove', origin: 'viewbox' },
      2: { hover: 'pencilWriteMove', click: 'pencilWriteMove', origin: 'viewbox' },
      3: { hover: 'pencilWriteMove', click: 'pencilWriteMove', origin: 'viewbox' },
      4: { hover: 'pencilWriteMove', click: 'pencilWriteMove', origin: 'viewbox' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M4.5 18.4q1.1-1 2.1 0t2.1 0 2.1 0 2.1 0', pathLength: 100 }),
        motion: { hover: 'pencilInkTrace', click: 'pencilInkTrace' },
        strokeScale: 0.78,
      },
    ],
  }),
  'award-certificate': new SvgAnimationProfile({
    hoverLabelJa: '星勲章が誇らしく輝き左右のリボンが優美になびく',
    clickLabelJa: '認定メダル輝きポップ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'awardStarGleam', click: 'awardStarGleam' },
      2: { hover: 'awardStarGleam', click: 'awardStarGleam' },
      3: { hover: 'ribbonFlutterL', click: 'ribbonFlutterL', origin: 'top' },
      4: { hover: 'ribbonFlutterR', click: 'ribbonFlutterR', origin: 'top' },
    },
    overlayNodes: [
      {
        node: fx('path', { d: 'M4.6 4.4v2M3.6 5.4h2' }),
        motion: { hover: 'sparkle', click: 'sparkle', delay: 0 },
      },
      {
        node: fx('path', { d: 'M19.4 5v2M18.4 6h2' }),
        motion: { hover: 'sparkle', click: 'sparkle', delay: 2 },
      },
    ],
  }),
  'calculator-grid': new SvgAnimationProfile({
    hoverLabelJa: 'テンキーとイコールキーが順に押下され液晶表示が点灯',
    clickLabelJa: '計算実行＆結果ディスプレイ点灯',
    nodeMotions: {
      3: { hover: 'calcDisplayFlash', click: 'calcDisplayFlash', origin: 'right' },
      4: { hover: 'calcKeyPress', click: 'calcKeyPress', delay: 0 },
      5: { hover: 'calcKeyPress', click: 'calcKeyPress', delay: 1 },
      6: { hover: 'calcKeyPress', click: 'calcKeyPress', delay: 1 },
      7: { hover: 'calcKeyPress', click: 'calcKeyPress', delay: 2 },
      8: { hover: 'calcKeyPress', click: 'calcKeyPress', delay: 2 },
      11: { hover: 'calcKeyPress', click: 'calcKeyPress', delay: 3 },
    },
  }),
};
