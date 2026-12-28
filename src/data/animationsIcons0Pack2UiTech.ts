import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第2弾キュレーション（UI・ナビゲーション / テクノロジー / 安全・管理 / デザイン：計35点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_PACK2_UI_TECH_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // UI・ナビゲーション (UI-22 〜 UI-30: 9点)
  // =========================================================================

  'ui-i2-minimize-view': new SvgAnimationProfile({
    hoverLabelJa: '対角2方向の矢印が中央へ収束するのに連動して背面の四角が小さく縮小する',
    clickLabelJa: 'ウィンドウ縮小トランジション',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'viewportRectShrink', click: 'viewportRectShrink', origin: 'viewbox' },
      1: { hover: 'minimizeArrowSw', click: 'minimizeArrowSw', origin: 'viewbox' },
      2: { hover: 'minimizeArrowNe', click: 'minimizeArrowNe', origin: 'viewbox' },
    },
  }),

  'ui-i2-external-link': new SvgAnimationProfile({
    hoverLabelJa: '右上へ伸びるリンク矢印がフレームの外へ軽快に飛び出す',
    clickLabelJa: '新規タブへジャンプ起動',
    clickId: 'launch',
    nodeMotions: {
      2: { hover: 'expandArrowNe', click: 'expandArrowNe', origin: 'bottomLeft' },
    },
  }),

  'ui-i2-copy-sheets': new SvgAnimationProfile({
    hoverLabelJa: '前面のシートがふわりと浮き上がり複製レイヤーを強調する',
    clickLabelJa: 'クリップボード複製完了ポップ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self' },
      1: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self' },
    },
  }),

  'ui-i2-undo-step': new SvgAnimationProfile({
    hoverLabelJa: '左向きの巻き戻し矢印がリズミカルに一歩戻りを示す',
    clickLabelJa: '操作アンドゥ巻き戻し',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'slideLeft', click: 'slideLeft', origin: 'right' },
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
    },
  }),

  'ui-i2-redo-step': new SvgAnimationProfile({
    hoverLabelJa: '右向きのやり直し矢印が軽やかに次ステップへ前進する',
    clickLabelJa: '操作リドゥ前進復帰',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'slideRight', click: 'slideRight', origin: 'left' },
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
    },
  }),

  'ui-i2-sort-arrows': new SvgAnimationProfile({
    hoverLabelJa: '昇順と降順の2本の矢印が互いにすれ違いながら入れ替わる',
    clickLabelJa: '並び替えソート反転',
    clickId: 'flip180',
    nodeMotions: {
      1: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self', delay: 0 },
      2: { hover: 'dropDown', click: 'dropDown', origin: 'self', delay: 1 },
    },
  }),

  'ui-i2-zoom-in': new SvgAnimationProfile({
    hoverLabelJa: '虫眼鏡レンズとプラス記号がフォーカス拡大でぐっと強調される',
    clickLabelJa: 'ズームイン拡大ロック',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'self' },
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
  }),

  'ui-i2-zoom-out': new SvgAnimationProfile({
    hoverLabelJa: '虫眼鏡レンズ中央のマイナスバーがリズミカルに点滅する',
    clickLabelJa: 'ズームアウト俯瞰表示',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'ui-i2-pointer-click': new SvgAnimationProfile({
    hoverLabelJa: 'ポインターの先端が軽やかにクリックを押下し波紋が広がる',
    clickLabelJa: 'ターゲットクリック確定',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'topLeft' },
      1: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'topLeft' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 5.2, cy: 4.8, r: 2.2 }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self' },
        strokeScale: 0.72,
      },
    ],
  }),

  // =========================================================================
  // テクノロジー (TC-22 〜 TC-30: 9点)
  // =========================================================================

  'tech-i2-laptop-dev': new SvgAnimationProfile({
    hoverLabelJa: 'ノートPCディスプレイが淡く発光しながら作業中の状態を示す',
    clickLabelJa: 'ワークスペース起動パルス',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'faderSlideA', click: 'faderSlideA', origin: 'self' },
    },
  }),

  'tech-i2-mech-keyboard': new SvgAnimationProfile({
    hoverLabelJa: 'キートップ列が時間差で軽快にタイピング打鍵される',
    clickLabelJa: 'キーボード打鍵フィードバック',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  'tech-i2-data-cable': new SvgAnimationProfile({
    hoverLabelJa: '固定されたS字ケーブルの中を鋭い電気パルスが高速で駆け抜ける',
    clickLabelJa: '高速ケーブル通電リンク',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 0 },
      1: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 2 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'path',
          {
            d: 'M5.6 17.4V18.6A2 2 0 0 0 9.6 18.6V5.4A2 2 0 0 1 13.6 5.4V18.6A2 2 0 0 0 17.6 18.6V11.2',
            pathLength: 100,
            stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke,
          },
          'customStroke',
        ),
        motion: { hover: 'cableElectricFlow', click: 'cableElectricFlow', origin: 'viewbox' },
        strokeScale: 1.08,
      },
    ],
  }),

  'tech-i2-smart-watch': new SvgAnimationProfile({
    hoverLabelJa: '文字盤ディスプレイが淡く灯り針が軽やかに時を刻む',
    clickLabelJa: 'スマートウォッチ通知パルス',
    hoverId: 'float',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      4: { hover: 'swing', click: 'swingOnce', origin: 'viewbox' },
    },
  }),

  'tech-i2-nfc-tap': new SvgAnimationProfile({
    hoverLabelJa: '発信コアから3重の近距離無線ウェーブが順番に広がる',
    clickLabelJa: 'NFC非接触タッチ完了',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      1: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left', delay: 0 },
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left', delay: 1 },
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left', delay: 2 },
    },
  }),

  'tech-i2-responsive-sync': new SvgAnimationProfile({
    hoverLabelJa: '大画面モニターとスマホ端末が息を合わせてデータ同期する',
    clickLabelJa: 'マルチデバイス同期完了',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 0 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'bottom', delay: 1 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'bottom', delay: 1 },
    },
  }),

  'tech-i2-ram-stick': new SvgAnimationProfile({
    hoverLabelJa: '並んだメモリチップが左から順に高速アクセスで点滅する',
    clickLabelJa: 'メモリキャッシュ最適化',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 0 },
      3: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 1 },
      4: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 2 },
    },
  }),

  'tech-i2-power-plug': new SvgAnimationProfile({
    hoverLabelJa: '給電プラグが差し込まれ中央の雷ボルトが力強く閃く',
    clickLabelJa: '急速充電スタート',
    hoverId: 'bounce',
    clickId: 'pulseBurst',
    nodeMotions: {
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'tech-i2-binary-stream': new SvgAnimationProfile({
    hoverLabelJa: '0と1のビット列が交互に点滅しながらデータストリームを刻む',
    clickLabelJa: 'バイナリ解析スキャン',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 0 },
      1: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 2 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      5: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 3 },
    },
  }),

  // =========================================================================
  // 安全・管理 (SC-21 〜 SC-29: 9点)
  // =========================================================================

  'sec-i2-user-lock': new SvgAnimationProfile({
    hoverLabelJa: 'アカウント横の南京錠シャックルがカチッと施錠ロックする',
    clickLabelJa: 'アカウント保護施錠',
    clickId: 'pop',
    nodeMotions: {
      5: { hover: 'shackleLockSnap', click: 'shackleLockSnap', origin: 'bottom' },
      3: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'sec-i2-iris-scanner': new SvgAnimationProfile({
    hoverLabelJa: '瞳の虹彩が対象を捉え認証スキャンビームが縦に走査する',
    clickLabelJa: '虹彩バイオ認証クリア',
    clickId: 'pulseBurst',
    nodeMotions: {
      3: { hover: 'eyeLookAround', click: 'eyeLookAround', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 6.4, y1: 12, x2: 17.6, y2: 12 }),
        motion: { hover: 'scanBeamY', click: 'scanBeamY', origin: 'self' },
        strokeScale: 0.72,
      },
    ],
  }),

  'sec-i2-passkey-box': new SvgAnimationProfile({
    hoverLabelJa: 'パスキー全体が一体となって滑らかにひねり回転し認証ロックを解除する',
    clickLabelJa: 'パスキー認証アンロック',
    clickId: 'pop',
    contentMotion: { hover: 'keyUnlockTurn', click: 'keyUnlockTurn', origin: 'viewbox' },
  }),

  'sec-i2-key-document': new SvgAnimationProfile({
    hoverLabelJa: '書類左下の鍵が持ち手中心を支点に一体となって小気味よく回転する',
    clickLabelJa: '署名鍵ドキュメント復号',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'keyDocTurn', click: 'keyDocTurn' },
      4: { hover: 'keyDocTurn', click: 'keyDocTurn' },
    },
  }),

  'sec-i2-block-shield': new SvgAnimationProfile({
    hoverLabelJa: 'シールド上の遮断スラッシュが閃き不正アクセスをブロックする',
    clickLabelJa: 'アクセス遮断ガード展開',
    hoverId: 'wiggle',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
      0: { hover: 'gameShieldGuard', click: 'gameShieldGuard', origin: 'self' },
    },
  }),

  'sec-i2-ssl-globe': new SvgAnimationProfile({
    hoverLabelJa: 'グローバル通信網に掛けられたSSL南京錠が確実にロックする',
    clickLabelJa: 'SSL暗号化トンネル確立',
    clickId: 'pulseBurst',
    nodeMotions: {
      3: { hover: 'shackleLockSnap', click: 'shackleLockSnap', origin: 'bottom' },
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  'sec-i2-privacy-cookie': new SvgAnimationProfile({
    hoverLabelJa: 'ひと口かじられたクッキーがゆらりと揺れチョコ粒が瞬く',
    clickLabelJa: 'Cookie同意設定ポップ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  'sec-i2-incognito-mask': new SvgAnimationProfile({
    hoverLabelJa: 'シークレット帽とレンズが静かに浮かび匿名保護モードを示す',
    clickLabelJa: 'シークレットモード切替',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'blink', click: 'blink', origin: 'self' },
      3: { hover: 'blink', click: 'blink', origin: 'self', delay: 1 },
    },
  }),

  'sec-i2-mfa-shield': new SvgAnimationProfile({
    hoverLabelJa: '盾の中の3桁パスコードドットが順に認証ランプを点灯する',
    clickLabelJa: '多要素認証パスコード承認',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  // =========================================================================
  // デザイン (CR-21 〜 CR-28: 8点)
  // =========================================================================

  'creative-i2-highlighter': new SvgAnimationProfile({
    hoverLabelJa: '蛍光ペン先が滑らかに動き鮮やかなマーキングラインを引く',
    clickLabelJa: 'ハイライト強調マーキング',
    clickId: 'draw',
    nodeMotions: {
      0: { hover: 'pencilWriteMove', click: 'pencilWriteMove', origin: 'bottomLeft' },
      1: { hover: 'pencilWriteMove', click: 'pencilWriteMove', origin: 'bottomLeft' },
      2: { hover: 'pencilWriteMove', click: 'pencilWriteMove', origin: 'bottomLeft' },
      3: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'left' },
    },
  }),

  'creative-i2-artboard-frame': new SvgAnimationProfile({
    hoverLabelJa: '4辺のトリムガイドが揃ってアートボード領域をロックする',
    clickLabelJa: 'アートボード領域フィット',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'viewportRectExpand', click: 'viewportRectExpand', origin: 'viewbox' },
      1: { hover: 'faderSlideA', click: 'faderSlideA', origin: 'self' },
      2: { hover: 'faderSlideB', click: 'faderSlideB', origin: 'self' },
    },
  }),

  'creative-i2-lasso-select': new SvgAnimationProfile({
    hoverLabelJa: 'なげなわ選択の輪郭パスが滑らかに描き出され領域を囲う',
    clickLabelJa: 'フリーハンド範囲選択確定',
    clickId: 'draw',
    nodeMotions: {
      1: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      3: { hover: 'swing', click: 'swingOnce', origin: 'top' },
    },
  }),

  'creative-i2-spline-path': new SvgAnimationProfile({
    hoverLabelJa: '両端のアンカーノードが脈打ちベジェ曲線が優美に描かれる',
    clickLabelJa: 'スプライン曲線パス生成',
    clickId: 'draw',
    nodeMotions: {
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
      0: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  'creative-i2-paint-bucket': new SvgAnimationProfile({
    hoverLabelJa: 'バケツが傾き注ぎ口からカラーインクの雫がぽたりと滴る',
    clickLabelJa: 'キャンバス一括塗りつぶし',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'dropDown', click: 'dropDown', origin: 'top' },
    },
  }),

  'creative-i2-paint-roller': new SvgAnimationProfile({
    hoverLabelJa: 'ローラー本体と柄が一体になって上下に滑らかストローク塗装を行う',
    clickLabelJa: 'ローラーペイント塗布',
    clickId: 'pop',
    contentMotion: { hover: 'paintRollerStroke', click: 'paintRollerStroke', origin: 'viewbox' },
  }),

  'creative-i2-vector-shapes': new SvgAnimationProfile({
    hoverLabelJa: '三角・四角・丸の基本シェイプが順番に軽快にホップする',
    clickLabelJa: 'シェイプ群整列ポップ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  'creative-i2-peel-sticker': new SvgAnimationProfile({
    hoverLabelJa: '右下の折り返し角がめくれながらスマイルステッカーが弾む',
    clickLabelJa: 'ステッカー貼付ポップ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom' },
      4: { hover: 'blink', click: 'blink', origin: 'self' },
      5: { hover: 'blink', click: 'blink', origin: 'self' },
    },
  }),
};
