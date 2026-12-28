import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第3弾キュレーション（UI・ナビゲーション / テクノロジー / 安全・管理 / デザイン：計26点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_PACK3_UI_TECH_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // UI・ナビゲーション (UI-31 〜 UI-36: 6点)
  // =========================================================================

  'ui-i3-columns-split': new SvgAnimationProfile({
    hoverLabelJa: '左右分割の仕切りバーと左ペインがスムーズにスライド幅調整を行う',
    clickLabelJa: '2カラム比率切替ポップ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left' },
      2: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
    },
  }),

  'ui-i3-panel-bottom': new SvgAnimationProfile({
    hoverLabelJa: '画面下部のドロワーシートがハンドルごと下から滑らかに引っ張り上がる',
    clickLabelJa: 'ボトムドロワー引き上げ展開',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'drawerSheetExpand', click: 'drawerSheetExpand', origin: 'viewbox' },
      2: { hover: 'drawerPullUp', click: 'drawerPullUp', origin: 'self' },
      3: { hover: 'drawerPullUp', click: 'drawerPullUp', origin: 'self' },
    },
  }),

  'ui-i3-grip-handle': new SvgAnimationProfile({
    hoverLabelJa: '6つのグリップドットが順番に弾みドラッグ操作可能を示す',
    clickLabelJa: 'ドラッグ並び替えホールド',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      5: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
      6: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  'ui-i3-mouse-scroll': new SvgAnimationProfile({
    hoverLabelJa: '中央のスクロールホイールが上下へリズミカルにスクロール移動する',
    clickLabelJa: 'スクロールガイド送り',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dropDown', click: 'dropDown', origin: 'self' },
    },
  }),

  'ui-i3-list-tree': new SvgAnimationProfile({
    hoverLabelJa: '階層ツリーの各項目バーが親から子へ順に展開して伸びる',
    clickLabelJa: 'ツリー階層リロード',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 0 },
      4: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
      5: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 2 },
    },
  }),

  'ui-i3-app-window': new SvgAnimationProfile({
    hoverLabelJa: 'タイトルバーの3つの操作ドットのみが順番に点滅する',
    clickLabelJa: 'ウィンドウ操作ドット点滅',
    hoverId: 'none',
    clickId: 'none',
    nodeMotions: {
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self', delay: 0 },
      4: { hover: 'minusBlink', click: 'minusBlink', origin: 'self', delay: 1 },
      5: { hover: 'minusBlink', click: 'minusBlink', origin: 'self', delay: 2 },
    },
  }),

  // =========================================================================
  // テクノロジー (TC-31 〜 TC-36: 6点)
  // =========================================================================

  'tech-i3-microchip': new SvgAnimationProfile({
    hoverLabelJa: '半導体パッケージと左右ピン群へ高速演算パルスが明滅する',
    clickLabelJa: 'ICチップクロック起動',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 0 },
      4: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 1 },
    },
  }),

  'tech-i3-git-merge': new SvgAnimationProfile({
    hoverLabelJa: 'Git合流ラインが滑らかにトレースされ各ブランチノードが順に脈打つ',
    clickLabelJa: 'Gitブランチ統合完了',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      4: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
      5: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self', delay: 1 },
    },
  }),

  'tech-i3-webcam': new SvgAnimationProfile({
    hoverLabelJa: 'Webカメラの中央レンズがオートフォーカスで瞳を捉える',
    clickLabelJa: 'カメラ録画シャッター',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'eyeLookAround', click: 'apertureSnap', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 15.2, cy: 6.4, r: 0.9, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed },
          'customFill'
        ),
        motion: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self' },
      },
    ],
  }),

  'tech-i3-ethernet-port': new SvgAnimationProfile({
    hoverLabelJa: '4本のRJ45コンタクトピンが順番に通電しリンク確立を示す',
    clickLabelJa: '有線LAN高速リンク確認',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
      5: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 3 },
    },
  }),

  'tech-i3-hdmi-port': new SvgAnimationProfile({
    hoverLabelJa: '中央接点バーに沿って映像信号パルスが鮮やかに駆け抜ける',
    clickLabelJa: 'HDMI映像出力同期',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'path',
          {
            d: 'M7.4 12H16.6',
            pathLength: 100,
            stroke: GLOBAL_THEME.svgMotifColors.warningYellowRay,
          },
          'customStroke'
        ),
        motion: { hover: 'cableElectricFlow', click: 'cableElectricFlow', origin: 'self' },
        strokeScale: 1.1,
      },
    ],
  }),

  'tech-i3-drone-uav': new SvgAnimationProfile({
    hoverLabelJa: 'ドローン機体全体がホバリング浮遊しながら4基のローターが脈打つ',
    clickLabelJa: '自律ドローン離陸ホバリング',
    hoverId: 'float',
    clickId: 'launch',
    nodeMotions: {
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      4: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      5: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
      6: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 3 },
    },
  }),

  // =========================================================================
  // セキュリティ・ファイル (SC-30 〜 SC-36: 7点)
  // =========================================================================

  'sec-i3-file-archive': new SvgAnimationProfile({
    hoverLabelJa: 'ジッパースライダーが上下に動いて圧縮アーカイブを密封する',
    clickLabelJa: 'ZIP圧縮パッケージ完了',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self' },
      3: { hover: 'blink', click: 'blink', origin: 'self' },
    },
  }),

  'sec-i3-folder-lock': new SvgAnimationProfile({
    hoverLabelJa: '右下の保護パドロックのシャックルがかちりと施錠される',
    clickLabelJa: '機密フォルダ施錠確定',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'shackleLockSnap', click: 'shackleLockSnap', origin: 'bottom' },
    },
  }),

  'sec-i3-id-card': new SvgAnimationProfile({
    hoverLabelJa: 'IDカードの認証ラインがスキャン光に照らされ本人確認を実行する',
    clickLabelJa: '入館IDカード認証通過',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 0 },
      5: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 4.4, y1: 12, x2: 19.6, y2: 12 }),
        motion: { hover: 'scanBeamY', click: 'scanBeamY', origin: 'self' },
        strokeScale: 0.72,
      },
    ],
  }),

  'sec-i3-file-check': new SvgAnimationProfile({
    hoverLabelJa: '検証済みの緑チェックが一筆書きで鮮やかに刻まれる',
    clickLabelJa: 'ファイル改ざん検証完了',
    clickId: 'pulseBurst',
    nodeMotions: {
      3: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'path',
          {
            d: 'M3.8 17.2L6.2 19.6L10.6 14.8',
            pathLength: 100,
            stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen,
          },
          'customStroke'
        ),
        motion: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self' },
        strokeScale: 1.15,
      },
    ],
  }),

  'sec-i3-eye-hidden': new SvgAnimationProfile({
    hoverLabelJa: '赤い斜めマスクラインが鋭く引かれてパスワード視線を遮断する',
    clickLabelJa: 'パスワード非表示切替',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'path',
          { d: 'M3.6 3.6L20.4 20.4', pathLength: 100, stroke: GLOBAL_THEME.svgMotifColors.rainbowRed },
          'customStroke'
        ),
        motion: { hover: 'growthLineDraw', click: 'growthLineDraw', origin: 'self' },
      },
    ],
  }),

  'sec-i3-firewall-wall': new SvgAnimationProfile({
    hoverLabelJa: '堅牢なレンガ防御壁全体がシールド発光で外部脅威をブロックする',
    clickLabelJa: 'ファイアウォール防御強化',
    clickId: 'pulseBurst',
    contentMotion: { hover: 'gameShieldGuard', click: 'gameShieldGuard', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'sec-i3-shredder-doc': new SvgAnimationProfile({
    hoverLabelJa: '細断スロットから下向きの短冊ラインが次々と連続して流れ落ちる',
    clickLabelJa: '機密書類シュレッド連続細断',
    clickId: 'pop',
    clipRegion: {
      x: 2,
      y: 12.4,
      width: 20,
      height: 10.6,
      targetNodeIndices: [4, 5, 6, 7],
    },
    nodeMotions: {
      4: { hover: 'shredStripFlow', click: 'shredStripFlow', origin: 'top', delay: 0 },
      5: { hover: 'shredStripFlow', click: 'shredStripFlow', origin: 'top', delay: 2 },
      6: { hover: 'shredStripFlow', click: 'shredStripFlow', origin: 'top', delay: 1 },
      7: { hover: 'shredStripFlow', click: 'shredStripFlow', origin: 'top', delay: 3 },
    },
  }),

  // =========================================================================
  // クリエイティブ・造形 (CR-29 〜 CR-35: 7点)
  // =========================================================================

  'creative-i3-pencil-ruler': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'creative-i3-flip-mirror': new SvgAnimationProfile({
    hoverLabelJa: '左の三角形と右の三角形が中央対称軸へ向き合ってリフレクトする',
    clickLabelJa: '水平ミラー反転適用',
    clickId: 'flip180',
    nodeMotions: {
      0: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
      1: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
      2: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
    },
  }),

  'creative-i3-canvas-rotate': new SvgAnimationProfile({
    hoverLabelJa: 'アートボード全体が滑らかに回転してレイアウト角度を調整する',
    clickLabelJa: 'キャンバス90度回転',
    clickId: 'spinFull',
    contentMotion: { hover: 'repeatLoopCycle', click: 'spinCwOnce', origin: 'viewbox' },
  }),

  'creative-i3-center-align': new SvgAnimationProfile({
    hoverLabelJa: '大小2つのブロック要素が水平中央ガイド線へぴたりと整列する',
    clickLabelJa: 'オブジェクト中央整列確定',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self', delay: 0 },
      3: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self', delay: 0 },
      1: { hover: 'dropDown', click: 'dropDown', origin: 'self', delay: 1 },
      4: { hover: 'dropDown', click: 'dropDown', origin: 'self', delay: 1 },
    },
  }),

  'creative-i3-typography': new SvgAnimationProfile({
    hoverLabelJa: 'セリフ体の文字Tがフォーカス拡大してタイポグラフィの美しさを際立たせる',
    clickLabelJa: 'フォントスタイル適用',
    clickId: 'pop',
    contentMotion: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creative-i3-image-plus': new SvgAnimationProfile({
    hoverLabelJa: '右上のプラス記号が弾んで新しい画像レイヤーの追加を促す',
    clickLabelJa: '画像レイヤー追加確定',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      4: { hover: 'snsFollowPlusPop', click: 'snsFollowPlusPop', origin: 'self' },
    },
  }),

  'creative-i3-contrast': new SvgAnimationProfile({
    hoverLabelJa: '明暗二分割サークルが180度反転を繰り返してコントラスト切替を示す',
    clickLabelJa: '明暗コントラスト反転',
    clickId: 'flip180',
    contentMotion: { hover: 'repeatLoopCycle', click: 'spinCwOnce', origin: 'viewbox' },
  }),
};
