import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 題材コレクション（UI / テクノロジー / 安全・管理 / デザイン：40点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_UI_TECH_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // UI・ナビゲーション (UI-12 〜 UI-21)
  // =========================================================================
  'ui-i0-search-lens': new SvgAnimationProfile({
    hoverLabelJa: '虫眼鏡レンズが対象をロックオンしながら光沢が瞬く',
    clickLabelJa: 'フォーカスズーム検索',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'self' },
      2: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 10.6, cy: 10.6, r: 3.4 }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self' },
        strokeScale: 0.72,
      },
    ],
  }),

  'ui-i0-home-hearth': new SvgAnimationProfile({
    hoverLabelJa: '煙突から温かな白い湯気煙がふわりと立ち上る',
    clickLabelJa: 'ホームベース弾み跳ね',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'lampGlow', click: 'lampGlow', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M17.3 4.2C17.1 3 18.2 2.4 18 1.4' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom' },
        strokeScale: 0.75,
      },
    ],
  }),

  'ui-i0-nav-drawer-menu': new SvgAnimationProfile({
    hoverLabelJa: '3段メニューバーが時間差で軽やかにスライド開閉する',
    clickLabelJa: 'ドロワーメニュー展開バウンス',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'faderSlideA', click: 'faderSlideA', origin: 'left', delay: 0 },
      2: { hover: 'faderSlideB', click: 'faderSlideB', origin: 'left', delay: 1 },
      3: { hover: 'faderSlideA', click: 'faderSlideA', origin: 'left', delay: 2 },
    },
  }),

  'ui-i0-push-pin': new SvgAnimationProfile({
    hoverLabelJa: 'ピンがぐっと押し込まれ固定ポイントに波紋が広がる',
    clickLabelJa: 'ピン留めインパクト固定',
    hoverId: 'bounce',
    clickId: 'pinGuideDrop',
    nodeMotions: {
      0: { hover: 'dropDown', click: 'dropDown', origin: 'bottom' },
      1: { hover: 'dropDown', click: 'dropDown', origin: 'bottom' },
      2: { hover: 'dropDown', click: 'dropDown', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('ellipse', { cx: 12, cy: 20.6, rx: 3.4, ry: 1.1 }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self' },
        strokeScale: 0.7,
      },
    ],
  }),

  'ui-i0-expand-viewport': new SvgAnimationProfile({
    hoverLabelJa: '対角2方向の矢印と背面の枠四角が同期して画面いっぱいに拡大する',
    clickLabelJa: 'フルスクリーン全画面展開',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'viewportRectExpand', click: 'viewportRectExpand', origin: 'viewbox' },
      1: { hover: 'expandArrowNe', click: 'expandArrowNe', origin: 'viewbox' },
      2: { hover: 'expandArrowSw', click: 'expandArrowSw', origin: 'viewbox' },
    },
  }),

  'ui-i0-download-tray': new SvgAnimationProfile({
    hoverLabelJa: 'ダウンロード矢印がトレイへ向かって軽快に降り注ぐ',
    clickLabelJa: 'トレイ着地ダウンロード保存',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dropDown', click: 'dropDown', origin: 'self' },
      0: { hover: 'cartBounceLoad', click: 'cartBounceLoad', origin: 'bottom' },
    },
  }),

  'ui-i0-upload-tray': new SvgAnimationProfile({
    hoverLabelJa: '送信矢印がトレイから上方へ勢いよく立ち上がる',
    clickLabelJa: 'クラウド送信アップロード',
    clickId: 'launch',
    nodeMotions: {
      2: { hover: 'uploadStream', click: 'uploadStream', origin: 'self' },
    },
  }),

  'ui-i0-dashboard-tiles': new SvgAnimationProfile({
    hoverLabelJa: '4枚のウィジェットカードが順番に浮かび上がる',
    clickLabelJa: 'ダッシュボード一斉リフレッシュ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
      5: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 3 },
    },
  }),

  'ui-i0-sidebar-open': new SvgAnimationProfile({
    hoverLabelJa: '展開シェブロンが右方向へ滑らかにガイドスライドする',
    clickLabelJa: 'サイドパネルオープン',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left' },
      3: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
    },
  }),

  'ui-i0-checklist-done': new SvgAnimationProfile({
    hoverLabelJa: '緑の完了チェックが順番に描かれタスク行が弾む',
    clickLabelJa: '全タスク完了チェック',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self', delay: 0 },
      2: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self', delay: 2 },
      3: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 0 },
      4: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
      5: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 2 },
    },
  }),

  // =========================================================================
  // テクノロジー (TC-12 〜 TC-21)
  // =========================================================================
  'tech-i0-wifi-signal': new SvgAnimationProfile({
    hoverLabelJa: '下端ノードから3重のWi-Fi電波が順次広がり発信する',
    clickLabelJa: 'ワイヤレスフル受信パルス',
    clickId: 'pulseBurst',
    nodeMotions: {
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottom', delay: 0 },
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottom', delay: 1 },
      1: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottom', delay: 2 },
      4: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  'tech-i0-bluetooth-pair': new SvgAnimationProfile({
    hoverLabelJa: 'ペアリング記号の左右へ3重の近距離無線ウェーブが順次伝播する',
    clickLabelJa: 'Bluetoothデバイス接続',
    hoverId: 'pulse',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left', delay: 0 },
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left', delay: 1 },
      4: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left', delay: 2 },
      5: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'right', delay: 0 },
      6: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'right', delay: 1 },
      7: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'right', delay: 2 },
    },
  }),

  'tech-i0-usb-bus': new SvgAnimationProfile({
    hoverLabelJa: 'データバス幹線に沿って各端子ノードが順番に活性化する',
    clickLabelJa: 'USBデバイス認識パルス',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'bottomLeft' },
      5: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      7: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
    },
  }),

  'tech-i0-storage-drive': new SvgAnimationProfile({
    hoverLabelJa: '前面アクセスLEDが高速点滅しデータ読み書きを示す',
    clickLabelJa: 'ディスク書き込みアクセス',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self', delay: 0 },
      4: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self', delay: 2 },
      5: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left' },
    },
  }),

  'tech-i0-server-rack': new SvgAnimationProfile({
    hoverLabelJa: '上下ブレードの稼働LEDが交互点滅し負荷バーが脈打つ',
    clickLabelJa: 'サーバークラスター同期',
    clickId: 'pulseBurst',
    nodeMotions: {
      4: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self', delay: 0 },
      5: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self', delay: 2 },
      6: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'left', delay: 0 },
      7: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'left', delay: 1 },
    },
  }),

  'tech-i0-network-router': new SvgAnimationProfile({
    hoverLabelJa: 'アンテナ先端から無線電波が広がりステータスLEDが瞬く',
    clickLabelJa: '高速パケット送受信',
    clickId: 'pulseBurst',
    nodeMotions: {
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottom', delay: 0 },
      4: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottom', delay: 1 },
      5: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self', delay: 0 },
      6: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self', delay: 2 },
    },
  }),

  'tech-i0-code-brackets': new SvgAnimationProfile({
    hoverLabelJa: '左右のコードタグが開き中央スラッシュが軽やかに傾く',
    clickLabelJa: 'コードビルド実行ポップ',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
      2: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
      3: { hover: 'swing', click: 'swingOnce', origin: 'self' },
    },
  }),

  'tech-i0-git-branch': new SvgAnimationProfile({
    hoverLabelJa: 'Git分岐ラインが滑らかにトレースされ各ブランチノードが順に脈打つ',
    clickLabelJa: 'Gitブランチ分岐完了',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
      3: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
      4: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self', delay: 1 },
      5: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      6: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      7: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
    },
  }),

  'tech-i0-qr-matrix': new SvgAnimationProfile({
    hoverLabelJa: 'レーザー走査ラインがQRマトリクスを上下スキャンする',
    clickLabelJa: 'QR即時デコード完了',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'self' },
      1: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'self', delay: 1 },
      2: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'self', delay: 2 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 3.4, y1: 12, x2: 20.6, y2: 12, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
        motion: { hover: 'scanBeamY', click: 'scanBeamY', origin: 'viewbox' },
        strokeScale: 0.85,
      },
    ],
  }),

  'tech-i0-smart-printer': new SvgAnimationProfile({
    hoverLabelJa: '排紙トレイの印刷用紙が下方向へ滑らかにプリントされる',
    clickLabelJa: 'ドキュメント印刷出力',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'receiptPrintLine', click: 'receiptPrintLine', origin: 'top' },
      4: { hover: 'receiptPrintLine', click: 'receiptPrintLine', origin: 'top' },
      5: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self' },
    },
  }),

  // =========================================================================
  // 安全・管理 (SC-11 〜 SC-20)
  // =========================================================================
  'sec-i0-fingerprint-auth': new SvgAnimationProfile({
    hoverLabelJa: '生体スキャン光が指紋の隆線を上下走査し本人照合する',
    clickLabelJa: '指紋パスキー認証完了',
    clickId: 'pulseBurst',
    nodeMotions: {
      1: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 0 },
      2: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 1 },
      3: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 2 },
      4: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 4.4, y1: 12, x2: 19.6, y2: 12, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
        motion: { hover: 'scanBeamY', click: 'scanBeamY', origin: 'viewbox' },
        strokeScale: 0.85,
      },
    ],
  }),

  'sec-i0-shield-alert': new SvgAnimationProfile({
    hoverLabelJa: '警告マークが脈打ち盾が力強くガード姿勢をとる',
    clickLabelJa: 'セキュリティ警報発報',
    hoverId: 'wiggle',
    clickId: 'ring',
    nodeMotions: {
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
    },
  }),

  'sec-i0-encrypted-file': new SvgAnimationProfile({
    hoverLabelJa: '保護パドロックのシャックルがカチッと施錠される',
    clickLabelJa: '機密ファイル暗号化ロック',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'shackleLockSnap', click: 'shackleLockSnap', origin: 'bottom' },
      3: { hover: 'gameShieldGuard', click: 'gameShieldGuard', origin: 'self' },
    },
  }),

  'sec-i0-cctv-cam': new SvgAnimationProfile({
    hoverLabelJa: '監視カメラ本体・レンズフード・録画LEDが支柱ヒンジを支点に一体で首振り監視する',
    clickLabelJa: 'セキュリティ録画アラート',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'cctvHeadPan', click: 'cctvHeadPan', origin: 'viewbox' },
      1: { hover: 'cctvHeadPan', click: 'cctvHeadPan', origin: 'viewbox' },
      2: { hover: 'cctvHeadPan', click: 'cctvHeadPan', origin: 'viewbox' },
      4: { hover: 'cctvLedPanBlink', click: 'cctvLedPanBlink', origin: 'viewbox' },
    },
  }),

  'sec-i0-safe-vault': new SvgAnimationProfile({
    hoverLabelJa: '中央ダイヤルハンドルが精密に回転して金庫扉を施錠する',
    clickLabelJa: 'ダイヤルロック完全回転',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'keyTurn', click: 'spinCwOnce', origin: 'self' },
      3: { hover: 'keyTurn', click: 'spinCwOnce', origin: 'self' },
    },
  }),

  'sec-i0-bug-shield': new SvgAnimationProfile({
    hoverLabelJa: '赤い遮断ラインが走査されマルウェアの侵入を完全に防ぐ',
    clickLabelJa: '脅威ブロック遮断',
    hoverId: 'wiggle',
    clickId: 'pulseBurst',
    nodeMotions: {
      4: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
    },
  }),

  'sec-i0-master-key': new SvgAnimationProfile({
    hoverLabelJa: 'マスターキーが鍵穴を回すように軽やかにターンする',
    clickLabelJa: 'API認証キー解錠',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'keyUnlockTurn', click: 'keyUnlockTurn', origin: 'viewbox' },
      1: { hover: 'keyUnlockTurn', click: 'keyUnlockTurn', origin: 'viewbox' },
      2: { hover: 'keyUnlockTurn', click: 'keyUnlockTurn', origin: 'viewbox' },
      3: { hover: 'keyUnlockTurn', click: 'keyUnlockTurn', origin: 'viewbox' },
    },
  }),

  'sec-i0-threat-radar': new SvgAnimationProfile({
    hoverLabelJa: 'レーダースイープ針が360度回転し異常ターゲットが明滅する',
    clickLabelJa: '全周囲スキャン捕捉',
    clickId: 'pulseBurst',
    nodeMotions: {
      3: { hover: 'spinCw', click: 'spinCwOnce', origin: 'viewbox' },
      5: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self' },
    },
  }),

  'sec-i0-emergency-siren': new SvgAnimationProfile({
    hoverLabelJa: '赤色警告灯が明滅し周囲へ閃光ラインが放たれる',
    clickLabelJa: '緊急サイレン警報点滅',
    clickId: 'ring',
    nodeMotions: {
      0: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'bottom' },
      3: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'viewbox' },
    },
  }),

  'sec-i0-keyhole-guard': new SvgAnimationProfile({
    hoverLabelJa: 'シャックルがしっかり噛み合い強固な鍵穴保護を示す',
    clickLabelJa: 'ガードロック施錠完了',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'shackleLockSnap', click: 'shackleLockSnap', origin: 'bottom' },
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  // =========================================================================
  // デザイン・クリエイティブ (CR-11 〜 CR-20)
  // =========================================================================
  'creative-i0-artist-palette': new SvgAnimationProfile({
    hoverLabelJa: 'パレット上の4色の絵具ドットが順番に弾んで彩る',
    clickLabelJa: 'カラーミックスパレット回転',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
      5: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 3 },
    },
  }),

  'creative-i0-eyedropper': new SvgAnimationProfile({
    hoverLabelJa: 'スポイト先端から鮮やかなカラーインク滴がぽとりと落ちる',
    clickLabelJa: 'ピクセルカラー抽出',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'syringePlunge', click: 'syringePlunge', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 4.8, cy: 20.2, r: 1, fill: GLOBAL_THEME.svgMotifColors.manaBlueFill }, 'customFill'),
        motion: { hover: 'syringeDrop', click: 'syringeDrop', origin: 'self' },
      },
    ],
  }),

  'creative-i0-crop-frame': new SvgAnimationProfile({
    hoverLabelJa: '直交する2本のトリミング枠が構図をカチッと収束させる',
    clickLabelJa: 'トリミング確定スナップ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'self' },
      1: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
      2: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
    },
  }),

  'creative-i0-magic-wand': new SvgAnimationProfile({
    hoverLabelJa: 'マジックワンドがひと振りされ周囲の星々が華やかに瞬く',
    clickLabelJa: 'ワンクリック自動補正閃光',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'swing', click: 'swingOnce', origin: 'bottomLeft' },
      1: { hover: 'swing', click: 'swingOnce', origin: 'bottomLeft' },
      2: { hover: 'swing', click: 'swingOnce', origin: 'bottomLeft' },
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 0 },
      4: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 2 },
    },
  }),

  'creative-i0-block-eraser': new SvgAnimationProfile({
    hoverLabelJa: '消しゴムブロックが左右へ小気味よく往復して線を消す',
    clickLabelJa: 'ストローク一掃クリア',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'brushSweep', click: 'brushSweep', origin: 'bottom' },
      1: { hover: 'brushSweep', click: 'brushSweep', origin: 'bottom' },
      2: { hover: 'brushSweep', click: 'brushSweep', origin: 'bottom' },
      3: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left' },
    },
  }),

  'creative-i0-precision-ruler': new SvgAnimationProfile({
    hoverLabelJa: 'スケール定規が水平を合わせるように微動し目盛りを測る',
    clickLabelJa: 'ピクセル精密計測',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  'creative-i0-craft-stamp': new SvgAnimationProfile({
    hoverLabelJa: 'スタンプ本体が紙面へ向かってポンッと力強く捺印する',
    clickLabelJa: '承認スタンプ押印',
    hoverId: 'pawStamp',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'dropDown', click: 'dropDown', origin: 'bottom' },
      1: { hover: 'dropDown', click: 'dropDown', origin: 'bottom' },
      2: { hover: 'dropDown', click: 'dropDown', origin: 'bottom' },
      3: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'self' },
    },
  }),

  'creative-i0-origami-crane': new SvgAnimationProfile({
    hoverLabelJa: '折り紙鶴の翼が軽やかに羽ばたき紙細工が舞い上がる',
    clickLabelJa: '折り鶴ふわり滑空',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'flapRight', click: 'flapRight', origin: 'bottomLeft' },
      1: { hover: 'flapLeft', click: 'flapLeft', origin: 'right' },
      2: { hover: 'flapRight', click: 'flapRight', origin: 'bottomLeft' },
    },
  }),

  'creative-i0-blend-circles': new SvgAnimationProfile({
    hoverLabelJa: '2つのカラー円が互いに寄り添い重なり合って合成される',
    clickLabelJa: 'ブレンドモード切替',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
      2: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
      1: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
      3: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
    },
  }),

  'creative-i0-spray-can': new SvgAnimationProfile({
    hoverLabelJa: 'スプレー缶を軽く振りノズルからカラーミストが噴霧される',
    clickLabelJa: 'ペイントスプレー噴射',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'right', delay: 0 },
      5: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'right', delay: 1 },
      6: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'right', delay: 2 },
    },
  }),
};
