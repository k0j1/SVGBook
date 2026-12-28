import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第4弾キュレーション（UI・ナビゲーション / テクノロジー / 安全・管理 / デザイン：計102点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_PACK4_UI_TECH_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // UI・ナビゲーション (UI-37 〜 UI-62: 26点)
  // =========================================================================

  'ui-i4-panel-top': new SvgAnimationProfile({
    hoverLabelJa: 'ウィンドウ外枠を固定しトップヘッダー仕切りが上部から滑らかに引き出される',
    clickLabelJa: 'トップヘッダー枠のパネル開閉',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'dropDown', click: 'dropDown', origin: 'self' },
    },
  }),

  'ui-i4-panel-right': new SvgAnimationProfile({
    hoverLabelJa: '外枠を保ったまま右サイドバー仕切りと矢印が滑らかに開閉スライドする',
    clickLabelJa: '右サイドバー枠のパネル開閉',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
    },
  }),

  'ui-i4-panel-left-close': new SvgAnimationProfile({
    hoverLabelJa: '外枠を保ったまま左サイドバー仕切りと矢印が左へ軽快に格納される',
    clickLabelJa: '左パネル格納のパネル開閉',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
      3: { hover: 'slideLeft', click: 'slideLeft', origin: 'self', delay: 1 },
    },
  }),

  'ui-i4-panel-right-open': new SvgAnimationProfile({
    hoverLabelJa: '外枠を保ったまま右サイドバー仕切りと矢印が滑らかに開閉スライドする',
    clickLabelJa: '右パネル展開のパネル開閉',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
      3: { hover: 'slideRight', click: 'slideRight', origin: 'self', delay: 1 },
    },
  }),

  'ui-i4-panel-bottom-open': new SvgAnimationProfile({
    hoverLabelJa: '画面外枠を固定し下部ドロワー仕切りと矢印が上方向へスッと開く',
    clickLabelJa: 'ボトムシート展開のパネル開閉',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'drawerPullUp', click: 'drawerPullUp', origin: 'self' },
      3: { hover: 'drawerPullUp', click: 'drawerPullUp', origin: 'self', delay: 1 },
    },
  }),

  'ui-i4-rows-two': new SvgAnimationProfile({
    hoverLabelJa: '外枠を固定し内部の行・セル区切りラインが左から順に鮮やかに展開する',
    clickLabelJa: '上下2段レイアウトのグリッド再配置',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left' },
    },
  }),

  'ui-i4-rows-three': new SvgAnimationProfile({
    hoverLabelJa: '外枠を固定し内部の行・セル区切りラインが左から順に鮮やかに展開する',
    clickLabelJa: '3段リストレイアウトのグリッド再配置',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left' },
      3: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
    },
  }),

  'ui-i4-columns-three': new SvgAnimationProfile({
    hoverLabelJa: '外枠を固定しカラム分割ラインが左右へ呼吸するように整列スライドする',
    clickLabelJa: '3カラムグリッドのグリッド再配置',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
      3: { hover: 'slideRight', click: 'slideRight', origin: 'self', delay: 1 },
    },
  }),

  'ui-i4-layout-grid': new SvgAnimationProfile({
    hoverLabelJa: '4枚のタイルカードが順番に軽快ポップしてグリッド構成を強調する',
    clickLabelJa: '4分割タイルグリッドのアクション展開',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 3 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  'ui-i4-layout-list': new SvgAnimationProfile({
    hoverLabelJa: 'サムネイル付きリストの外枠を固定し内部のテキスト行・項目バーが上から順に伸びて読み込まれる',
    clickLabelJa: 'サムネイル付きリストの内容スキャン更新',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      5: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
      6: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 3 },
    },
  }),

  'ui-i4-data-table': new SvgAnimationProfile({
    hoverLabelJa: '表の外枠・罫線を崩さず固定したまま内部のセル行ハイライトが順に点滅する',
    clickLabelJa: 'データテーブル表の行スキャン強調',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('rect', { x: 10.2, y: 4.8, width: 8.9, height: 3.1, rx: 0.7 }, 'duotoneFill'),
        motion: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self', delay: 1 },
      },
      {
        node: new SvgPrimitiveNode('rect', { x: 10.2, y: 11.1, width: 8.9, height: 3.1, rx: 0.7 }, 'duotoneFill'),
        motion: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self', delay: 2 },
      },
    ],
  }),

  'ui-i4-fullscreen-corners': new SvgAnimationProfile({
    hoverLabelJa: '四隅のコーナー枠が崩れず対角方向へ均等に広がり全画面展開を表す',
    clickLabelJa: 'コーナー全画面枠のビュー展開',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'viewportRectExpand', click: 'viewportRectExpand', origin: 'viewbox' },
      1: { hover: 'cornerExpandTl', click: 'cornerExpandTl', origin: 'self' },
      2: { hover: 'cornerExpandTr', click: 'cornerExpandTr', origin: 'self' },
      3: { hover: 'cornerExpandBl', click: 'cornerExpandBl', origin: 'self' },
      4: { hover: 'cornerExpandBr', click: 'cornerExpandBr', origin: 'self' },
    },
  }),

  'ui-i4-exit-fullscreen': new SvgAnimationProfile({
    hoverLabelJa: '四隅のコーナー枠が崩れず対角方向から中央へ均等に引き締まり全画面解除を示す',
    clickLabelJa: 'コーナー全画面解除のビュー縮小',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'viewportRectShrink', click: 'viewportRectShrink', origin: 'viewbox' },
      1: { hover: 'cornerContractTl', click: 'cornerContractTl', origin: 'self' },
      2: { hover: 'cornerContractTr', click: 'cornerContractTr', origin: 'self' },
      3: { hover: 'cornerContractBl', click: 'cornerContractBl', origin: 'self' },
      4: { hover: 'cornerContractBr', click: 'cornerContractBr', origin: 'self' },
    },
  }),

  'ui-i4-move-fourway': new SvgAnimationProfile({
    hoverLabelJa: '十字の軸線を固定したまま4方向の先端矢印のみが外側へスライドする',
    clickLabelJa: '4方向移動ハンドル操作',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dropDown', click: 'dropDown', origin: 'self', delay: 0 },
      3: { hover: 'slideRight', click: 'slideRight', origin: 'self', delay: 1 },
      5: { hover: 'slideLeft', click: 'slideLeft', origin: 'self', delay: 1 },
      6: { hover: 'liftUpLoop', click: 'liftUpLoop', origin: 'self', delay: 0 },
    },
  }),

  'ui-i4-resize-scale': new SvgAnimationProfile({
    hoverLabelJa: '外枠フレームを固定したまま斜め両方向矢印のみが滑らかに伸縮する',
    clickLabelJa: 'サイズ拡縮リサイズ確定',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'resizeDiagPulse', click: 'resizeDiagPulse', origin: 'viewbox' },
      3: { hover: 'resizeDiagPulse', click: 'resizeDiagPulse', origin: 'viewbox' },
      4: { hover: 'resizeDiagPulse', click: 'resizeDiagPulse', origin: 'viewbox' },
    },
  }),

  'ui-i4-sliders-vertical': new SvgAnimationProfile({
    hoverLabelJa: '3本の縦フェーダーつまみに合わせて上下のガイド線が連動して伸縮する',
    clickLabelJa: '縦型フェーダー調整確定',
    clickId: 'pop',
    nodeMotions: {
      8: { hover: 'faderStemShrinkMid', click: 'faderStemShrinkMid', origin: 'top' },
      7: { hover: 'faderKnobUp', click: 'faderKnobUp', origin: 'self' },
      9: { hover: 'faderStemGrowMid', click: 'faderStemGrowMid', origin: 'bottom' },
      3: { hover: 'faderStemGrowShort', click: 'faderStemGrowShort', origin: 'top' },
      1: { hover: 'faderKnobDown', click: 'faderKnobDown', origin: 'self' },
      2: { hover: 'faderStemShrinkLong', click: 'faderStemShrinkLong', origin: 'bottom' },
      5: { hover: 'faderStemShrinkLong', click: 'faderStemShrinkLong', origin: 'top' },
      4: { hover: 'faderKnobUp', click: 'faderKnobUp', origin: 'self' },
      6: { hover: 'faderStemGrowShort', click: 'faderStemGrowShort', origin: 'bottom' },
    },
  }),

  'ui-i4-toggle-off': new SvgAnimationProfile({
    hoverLabelJa: '外枠トラックを固定したままトグルつまみが左右へ滑らかにスライドする',
    clickLabelJa: 'トグルスイッチ状態切替',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'toggleThumbSlide', click: 'toggleThumbSlide', origin: 'self' },
    },
  }),

  'ui-i4-list-numbered': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'ui-i4-list-filter': new SvgAnimationProfile({
    hoverLabelJa: '段階絞り込みフィルターの外枠を固定し内部のテキスト行・項目バーが上から順に伸びて読み込まれる',
    clickLabelJa: '段階絞り込みフィルターの内容スキャン更新',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  'ui-i4-more-horizontal': new SvgAnimationProfile({
    hoverLabelJa: '3つのメニュードットが左（上）から順番にリズミカルに弾む',
    clickLabelJa: '横三点リーダーメニューのアクション展開',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'typingDotBounce', click: 'typingDotBounce', origin: 'self', delay: 1 },
      2: { hover: 'typingDotBounce', click: 'typingDotBounce', origin: 'self', delay: 2 },
      3: { hover: 'typingDotBounce', click: 'typingDotBounce', origin: 'self' },
    },
  }),

  'ui-i4-more-vertical': new SvgAnimationProfile({
    hoverLabelJa: '3つのメニュードットが左（上）から順番にリズミカルに弾む',
    clickLabelJa: '縦三点ケバブメニューのアクション展開',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'typingDotBounce', click: 'typingDotBounce', origin: 'self', delay: 1 },
      2: { hover: 'typingDotBounce', click: 'typingDotBounce', origin: 'self' },
      3: { hover: 'typingDotBounce', click: 'typingDotBounce', origin: 'self', delay: 2 },
    },
  }),

  'ui-i4-select-chevrons': new SvgAnimationProfile({
    hoverLabelJa: 'セレクト上下開閉の矢印・スライド要素が操作方向へきびきび連動移動する',
    clickLabelJa: 'セレクト上下開閉の方向切替',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'dropDown', click: 'dropDown', origin: 'self', delay: 1 },
      2: { hover: 'liftUpLoop', click: 'liftUpLoop', origin: 'self' },
    },
  }),

  'ui-i4-swap-horizontal': new SvgAnimationProfile({
    hoverLabelJa: '左右スワップ切替の矢印・スライド要素が操作方向へきびきび連動移動する',
    clickLabelJa: '左右スワップ切替の方向切替',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
      2: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
      3: { hover: 'slideLeft', click: 'slideLeft', origin: 'self', delay: 1 },
      4: { hover: 'slideLeft', click: 'slideLeft', origin: 'self', delay: 1 },
    },
  }),

  'ui-i4-indent-return': new SvgAnimationProfile({
    hoverLabelJa: '階層インデント矢印の矢印・スライド要素が操作方向へきびきび連動移動する',
    clickLabelJa: '階層インデント矢印の方向切替',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
    },
  }),

  'ui-i4-carousel-horiz': new SvgAnimationProfile({
    hoverLabelJa: 'カード枠が右から左へ次々と現れては滑らかに消える横カルーセル送り',
    clickLabelJa: '横カルーセル連続スライド',
    clickId: 'pop',
    clipOverflow: true,
    nodeMotions: {
      0: { hover: 'chatStaticHide', click: 'chatStaticHide', origin: 'self' },
      1: { hover: 'chatStaticHide', click: 'chatStaticHide', origin: 'self' },
      2: { hover: 'chatStaticHide', click: 'chatStaticHide', origin: 'self' },
      3: { hover: 'chatStaticHide', click: 'chatStaticHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('rect', { x: 7.7, y: 3.8, width: 8.6, height: 16.4, rx: 1.8 }, 'duotoneFill'),
        motion: { hover: 'carouselStreamX1', click: 'carouselStreamX1', origin: 'self' },
        strokeScale: 1,
      },
      {
        node: new SvgPrimitiveNode('rect', { x: 7.7, y: 3.8, width: 8.6, height: 16.4, rx: 1.8 }),
        motion: { hover: 'carouselStreamX1', click: 'carouselStreamX1', origin: 'self' },
        strokeScale: 1,
      },
      {
        node: new SvgPrimitiveNode('rect', { x: 7.7, y: 3.8, width: 8.6, height: 16.4, rx: 1.8 }, 'duotoneFill'),
        motion: { hover: 'carouselStreamX2', click: 'carouselStreamX2', origin: 'self' },
        strokeScale: 1,
      },
      {
        node: new SvgPrimitiveNode('rect', { x: 7.7, y: 3.8, width: 8.6, height: 16.4, rx: 1.8 }),
        motion: { hover: 'carouselStreamX2', click: 'carouselStreamX2', origin: 'self' },
        strokeScale: 1,
      },
      {
        node: new SvgPrimitiveNode('rect', { x: 7.7, y: 3.8, width: 8.6, height: 16.4, rx: 1.8 }, 'duotoneFill'),
        motion: { hover: 'carouselStreamX3', click: 'carouselStreamX3', origin: 'self' },
        strokeScale: 1,
      },
      {
        node: new SvgPrimitiveNode('rect', { x: 7.7, y: 3.8, width: 8.6, height: 16.4, rx: 1.8 }),
        motion: { hover: 'carouselStreamX3', click: 'carouselStreamX3', origin: 'self' },
        strokeScale: 1,
      },
    ],
  }),

  'ui-i4-carousel-vert': new SvgAnimationProfile({
    hoverLabelJa: 'ストーリー枠が下から上へ次々と現れては滑らかに消える縦ストーリー送り',
    clickLabelJa: '縦ストーリー連続送り',
    clickId: 'pop',
    clipOverflow: true,
    nodeMotions: {
      0: { hover: 'chatStaticHide', click: 'chatStaticHide', origin: 'self' },
      1: { hover: 'chatStaticHide', click: 'chatStaticHide', origin: 'self' },
      2: { hover: 'chatStaticHide', click: 'chatStaticHide', origin: 'self' },
      3: { hover: 'chatStaticHide', click: 'chatStaticHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('rect', { x: 3.8, y: 7.7, width: 16.4, height: 8.6, rx: 1.8 }, 'duotoneFill'),
        motion: { hover: 'carouselStreamY1', click: 'carouselStreamY1', origin: 'self' },
        strokeScale: 1,
      },
      {
        node: new SvgPrimitiveNode('rect', { x: 3.8, y: 7.7, width: 16.4, height: 8.6, rx: 1.8 }),
        motion: { hover: 'carouselStreamY1', click: 'carouselStreamY1', origin: 'self' },
        strokeScale: 1,
      },
      {
        node: new SvgPrimitiveNode('rect', { x: 3.8, y: 7.7, width: 16.4, height: 8.6, rx: 1.8 }, 'duotoneFill'),
        motion: { hover: 'carouselStreamY2', click: 'carouselStreamY2', origin: 'self' },
        strokeScale: 1,
      },
      {
        node: new SvgPrimitiveNode('rect', { x: 3.8, y: 7.7, width: 16.4, height: 8.6, rx: 1.8 }),
        motion: { hover: 'carouselStreamY2', click: 'carouselStreamY2', origin: 'self' },
        strokeScale: 1,
      },
      {
        node: new SvgPrimitiveNode('rect', { x: 3.8, y: 7.7, width: 16.4, height: 8.6, rx: 1.8 }, 'duotoneFill'),
        motion: { hover: 'carouselStreamY3', click: 'carouselStreamY3', origin: 'self' },
        strokeScale: 1,
      },
      {
        node: new SvgPrimitiveNode('rect', { x: 3.8, y: 7.7, width: 16.4, height: 8.6, rx: 1.8 }),
        motion: { hover: 'carouselStreamY3', click: 'carouselStreamY3', origin: 'self' },
        strokeScale: 1,
      },
    ],
  }),

  // =========================================================================
  // テクノロジー・開発 (TC-37 〜 TC-62: 26点)
  // =========================================================================

  'tech-i4-circuit-board': new SvgAnimationProfile({
    hoverLabelJa: 'プリント基板上の回路パターンと接点が順番に電子パルス発光する',
    clickLabelJa: '電子プリント基板の通電ブースト',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self' },
      3: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 1 },
      4: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 2 },
      5: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 3 },
    },
  }),

  'tech-i4-hdd-download': new SvgAnimationProfile({
    hoverLabelJa: 'ローカルドライブ保存の本体を保ちつつ受信矢印が下方向へスッと降りて保存を示す',
    clickLabelJa: 'ローカルドライブ保存の転送実行',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      5: { hover: 'dropDown', click: 'dropDown', origin: 'self' },
    },
  }),

  'tech-i4-hdd-upload': new SvgAnimationProfile({
    hoverLabelJa: 'ドライブデータ転送の本体を保ちつつ送信矢印が上方向へ滑らかに駆け上がる',
    clickLabelJa: 'ドライブデータ転送の転送実行',
    clickId: 'launch',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      5: { hover: 'uploadStream', click: 'uploadStream', origin: 'self' },
    },
  }),

  'tech-i4-db-backup': new SvgAnimationProfile({
    hoverLabelJa: 'データベース本体を固定したまま右端の復元インジケーターのみが脈打つ',
    clickLabelJa: 'データベース復元開始',
    clickId: 'pop',
    nodeMotions: {
      5: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      6: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
    },
  }),

  'tech-i4-db-fast': new SvgAnimationProfile({
    hoverLabelJa: 'データベース本体を固定したまま右端の高速稲妻アイコンのみが鋭く光る',
    clickLabelJa: '高速キャッシュ実行',
    clickId: 'pulseBurst',
    nodeMotions: {
      4: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
    },
  }),

  'tech-i4-cloud-download': new SvgAnimationProfile({
    hoverLabelJa: 'クラウドダウンロードの本体を保ちつつ受信矢印が下方向へスッと降りて保存を示す',
    clickLabelJa: 'クラウドダウンロードの転送実行',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'dropDown', click: 'dropDown', origin: 'self' },
      2: { hover: 'dropDown', click: 'dropDown', origin: 'self' },
    },
  }),

  'tech-i4-cloud-upload': new SvgAnimationProfile({
    hoverLabelJa: 'クラウドバックアップの本体を保ちつつ送信矢印が上方向へ滑らかに駆け上がる',
    clickLabelJa: 'クラウドバックアップの転送実行',
    clickId: 'launch',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'uploadStream', click: 'uploadStream', origin: 'self' },
      3: { hover: 'uploadStream', click: 'uploadStream', origin: 'self' },
    },
  }),

  'tech-i4-cloud-ops': new SvgAnimationProfile({
    hoverLabelJa: 'クラウド本体を固定したまま下部の運用設定歯車のみが滑らかに回転する',
    clickLabelJa: 'クラウド運用設定を適用',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'cloudGearSpin', click: 'cloudGearSpin', origin: 'viewbox' },
      2: { hover: 'cloudGearSpin', click: 'cloudGearSpin', origin: 'viewbox' },
      3: { hover: 'cloudGearSpin', click: 'cloudGearSpin', origin: 'viewbox' },
      4: { hover: 'cloudGearSpin', click: 'cloudGearSpin', origin: 'viewbox' },
      5: { hover: 'cloudGearSpin', click: 'cloudGearSpin', origin: 'viewbox' },
      6: { hover: 'cloudGearSpin', click: 'cloudGearSpin', origin: 'viewbox' },
      8: { hover: 'cloudGearSpin', click: 'cloudGearSpin', origin: 'viewbox' },
      9: { hover: 'cloudGearSpin', click: 'cloudGearSpin', origin: 'viewbox' },
    },
  }),

  'tech-i4-git-commit': new SvgAnimationProfile({
    hoverLabelJa: 'Git接続ラインが滑らかにトレースされコミットノードが脈打つ',
    clickLabelJa: 'Gitコミット確定',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
      3: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self', delay: 1 },
    },
  }),

  'tech-i4-git-pr': new SvgAnimationProfile({
    hoverLabelJa: 'Git接続ラインが滑らかにトレースされ各ブランチノードが順に脈打つ',
    clickLabelJa: 'Gitプルリクエスト作成',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      3: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
      4: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self', delay: 1 },
    },
  }),

  'tech-i4-git-compare': new SvgAnimationProfile({
    hoverLabelJa: 'Git接続ラインが滑らかにトレースされ比較ノードが順に脈打つ',
    clickLabelJa: 'Git差分比較を実行',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      3: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
      4: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self', delay: 1 },
    },
  }),

  'tech-i4-git-fork': new SvgAnimationProfile({
    hoverLabelJa: 'Git分岐ラインが滑らかにトレースされ各リポジトリノードが順に脈打つ',
    clickLabelJa: 'Gitリポジトリフォーク完了',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      4: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
      5: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self', delay: 1 },
    },
  }),

  'tech-i4-json-braces': new SvgAnimationProfile({
    hoverLabelJa: '左右の括弧ペアが外側へ呼吸するように開いてコード構造を強調する',
    clickLabelJa: 'JSONオブジェクト括弧の記号アクション',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
      2: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
    },
  }),

  'tech-i4-array-brackets': new SvgAnimationProfile({
    hoverLabelJa: '左右の括弧ペアが外側へ呼吸するように開いてコード構造を強調する',
    clickLabelJa: '配列角括弧データの記号アクション',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
      2: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
    },
  }),

  'tech-i4-docker-container': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'tech-i4-phone-charging': new SvgAnimationProfile({
    hoverLabelJa: '筐体を固定したまま充電インジケーターが順に点灯してフルチャージを示す',
    clickLabelJa: 'スマホ急速充電の通電ブースト',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
    },
  }),

  'tech-i4-tablet-device': new SvgAnimationProfile({
    hoverLabelJa: 'タブレット端末の外枠を固定したまま内部のステータス要素やシンボルが連動して動く',
    clickLabelJa: 'タブレット端末の操作実行',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  'tech-i4-desktop-monitor': new SvgAnimationProfile({
    hoverLabelJa: 'モニター外枠とスタンドの線を一切動かさずディスプレイ中面のみが穏やかに点滅する',
    clickLabelJa: 'デスクトップモニターの画面点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'tech-i4-battery-full': new SvgAnimationProfile({
    hoverLabelJa: 'バッテリー外枠を固定したまま内部の3本チャージバーのみが順に点灯する',
    clickLabelJa: '満充電ステータス確認',
    clickId: 'pulseBurst',
    nodeMotions: {
      4: { hover: 'batteryChargeBar', click: 'batteryChargeBar', origin: 'self', delay: 0 },
      1: { hover: 'batteryChargeBar', click: 'batteryChargeBar', origin: 'self', delay: 1 },
      2: { hover: 'batteryChargeBar', click: 'batteryChargeBar', origin: 'self', delay: 2 },
    },
  }),

  'tech-i4-power-switch': new SvgAnimationProfile({
    hoverLabelJa: '電源オンオフスイッチの電源コアが鮮やかに点灯して通電アクティブを表す',
    clickLabelJa: '電源オンオフスイッチの通電ブースト',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
    },
  }),

  'tech-i4-ac-plug': new SvgAnimationProfile({
    hoverLabelJa: 'AC電源コネクタの電源コアが鮮やかに点灯して通電アクティブを表す',
    clickLabelJa: 'AC電源コネクタの通電ブースト',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
      2: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self', delay: 1 },
      4: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self', delay: 2 },
    },
  }),

  'tech-i4-signal-antenna': new SvgAnimationProfile({
    hoverLabelJa: '無線通信アンテナの送信源から電波・音波アークが外側へ順に放射される',
    clickLabelJa: '無線通信アンテナの信号パルス発信',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self' },
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 1 },
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 2 },
      4: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 3 },
      5: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self' },
      6: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 1 },
    },
  }),

  'tech-i4-settop-box': new SvgAnimationProfile({
    hoverLabelJa: 'チューナー受信端末の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: 'チューナー受信端末の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'tech-i4-optical-scan': new SvgAnimationProfile({
    hoverLabelJa: '光学ラインスキャナーの本体を固定したまま光学スキャンラインが上下に走査して読み取る',
    clickLabelJa: '光学ラインスキャナーのスキャン完了',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 5.5, y1: 12, x2: 18.5, y2: 12 }),
        motion: { hover: 'scanBeamY', click: 'scanBeamY', origin: 'self' },
        strokeScale: 0.78,
      },
    ],
  }),

  'tech-i4-bt-connected': new SvgAnimationProfile({
    hoverLabelJa: 'Bluetooth接続完了の送信源から電波・音波アークが外側へ順に放射される',
    clickLabelJa: 'Bluetooth接続完了の信号パルス発信',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self' },
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 1 },
    },
  }),

  'tech-i4-wifi-strong': new SvgAnimationProfile({
    hoverLabelJa: '背景を固定したまま中心点とWi-Fi電波アークのみが外側へ放射される',
    clickLabelJa: '強電波Wi-Fi受信確認',
    clickId: 'pulseBurst',
    nodeMotions: {
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottom', delay: 1 },
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottom', delay: 2 },
    },
  }),

  // =========================================================================
  // 安全・管理 (SC-37 〜 SC-61: 25点)
  // =========================================================================

  'sec-i4-keyhole-unlock': new SvgAnimationProfile({
    hoverLabelJa: '鍵穴オープン解錠のロック機構がカチリと解錠モーションを見せて鍵穴が光る',
    clickLabelJa: '鍵穴オープン解錠のロック解錠',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
      3: { hover: 'shackleUnlockOpen', click: 'shackleUnlockOpen', origin: 'bottom' },
    },
  }),

  'sec-i4-shield-reject': new SvgAnimationProfile({
    hoverLabelJa: '不正アクセス拒否盾の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '不正アクセス拒否盾の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'sec-i4-shield-disabled': new SvgAnimationProfile({
    hoverLabelJa: '保護無効化シールドの赤い禁止斜線のみが明滅して無効・オフ状態を知らせる',
    clickLabelJa: '保護無効化シールドのオフ状態確認',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'sec-i4-shield-unknown': new SvgAnimationProfile({
    hoverLabelJa: '未検証セキュリティ盾の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '未検証セキュリティ盾の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'sec-i4-identity-shield': new SvgAnimationProfile({
    hoverLabelJa: '本人保護アイデンティティ盾の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '本人保護アイデンティティ盾の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'sec-i4-partial-shield': new SvgAnimationProfile({
    hoverLabelJa: '部分保護ハイブリッド盾の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '部分保護ハイブリッド盾の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'sec-i4-file-warning': new SvgAnimationProfile({
    hoverLabelJa: '破損・警告ファイルの外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '破損・警告ファイルの中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'sec-i4-file-rejected': new SvgAnimationProfile({
    hoverLabelJa: '文書本体を固定したまま端の×マークのみが明滅する',
    clickLabelJa: '却下ファイル確認',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      4: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'sec-i4-file-remove': new SvgAnimationProfile({
    hoverLabelJa: '文書本体を固定したまま端のマイナス記号のみが明滅する',
    clickLabelJa: 'ファイル除外実行',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'sec-i4-file-create': new SvgAnimationProfile({
    hoverLabelJa: '文書本体を固定したまま端のプラス記号のみが軽快に弾む',
    clickLabelJa: '新規ドキュメント作成',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'sec-i4-file-audit': new SvgAnimationProfile({
    hoverLabelJa: '文書本体を固定したまま端の虫眼鏡アイコンのみが軽快に動く',
    clickLabelJa: '文書スキャン検索実行',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'sec-i4-source-file': new SvgAnimationProfile({
    hoverLabelJa: '文書本体を固定したまま端のコード括弧のみが左右に開閉する',
    clickLabelJa: 'ソースコード文書プレビュー',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
      4: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
    },
  }),

  'sec-i4-config-file': new SvgAnimationProfile({
    hoverLabelJa: '文書本体を固定したまま左下端の歯車アイコンのみが滑らかに回転する',
    clickLabelJa: 'システム設定を適用',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'cornerGearBl', click: 'cornerGearBl', origin: 'viewbox' },
      3: { hover: 'cornerGearBl', click: 'cornerGearBl', origin: 'viewbox' },
      5: { hover: 'cornerGearBl', click: 'cornerGearBl', origin: 'viewbox' },
      6: { hover: 'cornerGearBl', click: 'cornerGearBl', origin: 'viewbox' },
      7: { hover: 'cornerGearBl', click: 'cornerGearBl', origin: 'viewbox' },
      8: { hover: 'cornerGearBl', click: 'cornerGearBl', origin: 'viewbox' },
      9: { hover: 'cornerGearBl', click: 'cornerGearBl', origin: 'viewbox' },
      10: { hover: 'cornerGearBl', click: 'cornerGearBl', origin: 'viewbox' },
      11: { hover: 'cornerGearBl', click: 'cornerGearBl', origin: 'viewbox' },
      12: { hover: 'cornerGearBl', click: 'cornerGearBl', origin: 'viewbox' },
    },
  }),

  'sec-i4-file-diff': new SvgAnimationProfile({
    hoverLabelJa: '改ざん差分検証文書の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '改ざん差分検証文書の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'sec-i4-binary-file': new SvgAnimationProfile({
    hoverLabelJa: '文書本体を固定したまま端のバイナリ記号のみが順に脈打つ',
    clickLabelJa: 'デジタル署名検証',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      4: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      5: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
    },
  }),

  'sec-i4-file-export': new SvgAnimationProfile({
    hoverLabelJa: '暗号化ファイル出力の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '暗号化ファイル出力の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'sec-i4-file-import': new SvgAnimationProfile({
    hoverLabelJa: 'セキュアファイル取込の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: 'セキュアファイル取込の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'sec-i4-file-shortcut': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'sec-i4-folder-verified': new SvgAnimationProfile({
    hoverLabelJa: '監査済み安全フォルダの枠を固定したまま確認チェックが鮮やかな緑色で一筆書きされる',
    clickLabelJa: '監査済み安全フォルダの認証完了マーク',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M8.46 12.22 l1.88 1.88 l3.76 -3.76', pathLength: 100, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
        motion: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self' },
        strokeScale: 1.15,
      },
    ],
  }),

  'sec-i4-folder-history': new SvgAnimationProfile({
    hoverLabelJa: '本体を保ちつつタイムクロック針・復元矢印が滑らかに時を刻む',
    clickLabelJa: '履歴保管タイムフォルダの動作チェック',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'needleSeek', click: 'needleSeek', origin: 'bottom' },
    },
  }),

  'sec-i4-folder-repo': new SvgAnimationProfile({
    hoverLabelJa: 'コードリポジトリフォルダの外枠を固定したまま内部のステータス要素やシンボルが連動して動く',
    clickLabelJa: 'コードリポジトリフォルダの操作実行',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
    },
  }),

  'sec-i4-folder-perms': new SvgAnimationProfile({
    hoverLabelJa: 'フォルダ本体を固定したまま右下端の歯車アイコンのみが滑らかに回転する',
    clickLabelJa: 'フォルダ権限設定適用',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'cornerGearBr', click: 'cornerGearBr', origin: 'viewbox' },
      2: { hover: 'cornerGearBr', click: 'cornerGearBr', origin: 'viewbox' },
      3: { hover: 'cornerGearBr', click: 'cornerGearBr', origin: 'viewbox' },
      4: { hover: 'cornerGearBr', click: 'cornerGearBr', origin: 'viewbox' },
      5: { hover: 'cornerGearBr', click: 'cornerGearBr', origin: 'viewbox' },
      6: { hover: 'cornerGearBr', click: 'cornerGearBr', origin: 'viewbox' },
      7: { hover: 'cornerGearBr', click: 'cornerGearBr', origin: 'viewbox' },
      8: { hover: 'cornerGearBr', click: 'cornerGearBr', origin: 'viewbox' },
      9: { hover: 'cornerGearBr', click: 'cornerGearBr', origin: 'viewbox' },
      10: { hover: 'cornerGearBr', click: 'cornerGearBr', origin: 'viewbox' },
    },
  }),

  'sec-i4-folder-key': new SvgAnimationProfile({
    hoverLabelJa: 'フォルダ本体を固定したまま端の暗号鍵アイコンのみが軽快に弾む',
    clickLabelJa: '暗号鍵フォルダ開錠',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'sec-i4-folder-sync': new SvgAnimationProfile({
    hoverLabelJa: 'フォルダ本体を固定したまま右下端の同期矢印のみが滑らかに回転する',
    clickLabelJa: '暗号化フォルダ同期実行',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'cornerSyncBr', click: 'cornerSyncBr', origin: 'viewbox' },
      3: { hover: 'cornerSyncBr', click: 'cornerSyncBr', origin: 'viewbox' },
      4: { hover: 'cornerSyncBr', click: 'cornerSyncBr', origin: 'viewbox' },
      5: { hover: 'cornerSyncBr', click: 'cornerSyncBr', origin: 'viewbox' },
    },
  }),

  'sec-i4-critical-stop': new SvgAnimationProfile({
    hoverLabelJa: '八角形フレームを固定したまま中央の赤い感嘆符アイコンのみが鮮明にパルス点滅する',
    clickLabelJa: '緊急停止アラート確認',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  // =========================================================================
  // デザイン・表現 (CR-36 〜 CR-60: 25点)
  // =========================================================================

  'creative-i4-pen-sketch': new SvgAnimationProfile({
    hoverLabelJa: 'ラインスケッチペンが紙面やキャンバス上を軽やかに往復ストロークして描き上げる',
    clickLabelJa: 'ラインスケッチペンのワンストローク',
    clickId: 'pop',
    contentMotion: { hover: 'scribble', click: 'brushSweep', origin: 'bottomLeft' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creative-i4-flat-brush': new SvgAnimationProfile({
    hoverLabelJa: '平筆ペイントブラシが紙面やキャンバス上を軽やかに往復ストロークして描き上げる',
    clickLabelJa: '平筆ペイントブラシのワンストローク',
    clickId: 'pop',
    contentMotion: { hover: 'brushSweep', click: 'brushSweep', origin: 'bottomLeft' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creative-i4-clean-brush': new SvgAnimationProfile({
    hoverLabelJa: '仕上げダストブラシが紙面やキャンバス上を軽やかに往復ストロークして描き上げる',
    clickLabelJa: '仕上げダストブラシのワンストローク',
    clickId: 'pop',
    contentMotion: { hover: 'brushSweep', click: 'brushSweep', origin: 'bottomLeft' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creative-i4-dual-layers': new SvgAnimationProfile({
    hoverLabelJa: '重なり合う複数レイヤーが段階的にふわっと浮き上がり奥行きを示す',
    clickLabelJa: '2層レイヤー合成のレイヤー展開',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self' },
      2: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self', delay: 1 },
    },
  }),

  'creative-i4-triple-layers': new SvgAnimationProfile({
    hoverLabelJa: '上段の塗り面と枠線を同期させたまま3層レイヤーが崩れず順に浮かび上がる',
    clickLabelJa: '多層レイヤー展開',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'liftUpLoop', click: 'liftUpLoop', origin: 'self', delay: 0 },
      1: { hover: 'liftUpLoop', click: 'liftUpLoop', origin: 'self', delay: 0 },
      2: { hover: 'liftUpLoop', click: 'liftUpLoop', origin: 'self', delay: 1 },
      3: { hover: 'liftUpLoop', click: 'liftUpLoop', origin: 'self', delay: 2 },
    },
  }),

  'creative-i4-design-component': new SvgAnimationProfile({
    hoverLabelJa: 'デザインシステム部品の構成パーツが基準線に沿ってきびきび整列・連動する',
    clickLabelJa: 'デザインシステム部品の整列確定',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 3 },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  'creative-i4-flip-vertical': new SvgAnimationProfile({
    hoverLabelJa: '中央の対称軸線を固定したまま上下の図形が崩れず対称に脈打つ',
    clickLabelJa: '垂直ミラー反転実行',
    clickId: 'flip180',
    nodeMotions: {
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
    },
  }),

  'creative-i4-rotate-cw': new SvgAnimationProfile({
    hoverLabelJa: 'キャンバスと矢印が90度ずつリズミカルに時計回りへ回転する',
    clickLabelJa: '右90度回転適用',
    clickId: 'spinFull',
    nodeMotions: {
      1: { hover: 'rotateStep90', click: 'rotateStep90', origin: 'viewbox' },
      2: { hover: 'rotateStep90', click: 'rotateStep90', origin: 'viewbox' },
      3: { hover: 'rotateStep90', click: 'rotateStep90', origin: 'viewbox' },
    },
  }),

  'creative-i4-align-v-center': new SvgAnimationProfile({
    hoverLabelJa: '中央の垂直ガイド線を固定したまま上下オブジェクトが中央へピタリと整列する',
    clickLabelJa: '垂直中央整列を適用',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'alignSnapRight', click: 'alignSnapRight', origin: 'self', delay: 0 },
      3: { hover: 'alignSnapRight', click: 'alignSnapRight', origin: 'self', delay: 0 },
      4: { hover: 'alignSnapLeft', click: 'alignSnapLeft', origin: 'self', delay: 1 },
      5: { hover: 'alignSnapLeft', click: 'alignSnapLeft', origin: 'self', delay: 1 },
    },
  }),

  'creative-i4-align-top': new SvgAnimationProfile({
    hoverLabelJa: '上端ガイド線を固定したまま左右のオブジェクトが上端へスッと揃う',
    clickLabelJa: '上端揃えを適用',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'alignSnapUp', click: 'alignSnapUp', origin: 'self', delay: 0 },
      1: { hover: 'alignSnapUp', click: 'alignSnapUp', origin: 'self', delay: 0 },
      2: { hover: 'alignSnapUp', click: 'alignSnapUp', origin: 'self', delay: 1 },
    },
  }),

  'creative-i4-align-bottom': new SvgAnimationProfile({
    hoverLabelJa: '下端ガイド線を固定したまま左右のオブジェクトが下端へスッと揃う',
    clickLabelJa: '下端揃えを適用',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'alignSnapDown', click: 'alignSnapDown', origin: 'self', delay: 0 },
      1: { hover: 'alignSnapDown', click: 'alignSnapDown', origin: 'self', delay: 0 },
      2: { hover: 'alignSnapDown', click: 'alignSnapDown', origin: 'self', delay: 1 },
    },
  }),

  'creative-i4-distribute-even': new SvgAnimationProfile({
    hoverLabelJa: '基準ガイドを固定したまま左右オブジェクトが均等間隔へスッと整列する',
    clickLabelJa: '等間隔配置を適用',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'alignSnapRight', click: 'alignSnapRight', origin: 'self', delay: 0 },
      1: { hover: 'alignSnapRight', click: 'alignSnapRight', origin: 'self', delay: 0 },
      2: { hover: 'alignSnapLeft', click: 'alignSnapLeft', origin: 'self', delay: 0 },
    },
  }),

  'creative-i4-corner-radius': new SvgAnimationProfile({
    hoverLabelJa: '中心点を固定したまま半径アームと外周円弧が回転しながら同じ半径を描き続ける',
    clickLabelJa: '角丸コーナー半径適用',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'gearSpinSlow', click: 'gearSpinSlow', origin: 'viewbox' },
      2: { hover: 'gearSpinSlow', click: 'gearSpinSlow', origin: 'viewbox' },
      3: { hover: 'gearSpinSlow', click: 'gearSpinSlow', origin: 'viewbox' },
    },
  }),

  'creative-i4-squircle-shape': new SvgAnimationProfile({
    hoverLabelJa: 'スーパー楕円スクワークルの幾何学フォルムが立体的な光沢を帯びて優雅に浮遊・フォーカスする',
    clickLabelJa: 'スーパー楕円スクワークルの3Dシェイプ確認',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creative-i4-pentagon': new SvgAnimationProfile({
    hoverLabelJa: '正五角形ペンタゴンの幾何学フォルムが立体的な光沢を帯びて優雅に浮遊・フォーカスする',
    clickLabelJa: '正五角形ペンタゴンの3Dシェイプ確認',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creative-i4-hexagon': new SvgAnimationProfile({
    hoverLabelJa: '正六角形ヘキサゴンの幾何学フォルムが立体的な光沢を帯びて優雅に浮遊・フォーカスする',
    clickLabelJa: '正六角形ヘキサゴンの3Dシェイプ確認',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creative-i4-octagon': new SvgAnimationProfile({
    hoverLabelJa: '正八角形オクタゴンの幾何学フォルムが立体的な光沢を帯びて優雅に浮遊・フォーカスする',
    clickLabelJa: '正八角形オクタゴンの3Dシェイプ確認',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'creative-i4-3d-cylinder': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'creative-i4-3d-cone': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'creative-i4-3d-pyramid': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'creative-i4-3d-torus': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'creative-i4-text-bold': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'creative-i4-text-italic': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'creative-i4-text-underline': new SvgAnimationProfile({
    hoverLabelJa: '下線アンダーラインの記号ラインが鮮やかにトレース描画されて強調表示される',
    clickLabelJa: '下線アンダーラインの記号アクション',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left' },
    },
  }),

  'creative-i4-photo-stack': new SvgAnimationProfile({
    hoverLabelJa: '重なり合う複数レイヤーが段階的にふわっと浮き上がり奥行きを示す',
    clickLabelJa: 'ギャラリー写真スタックのレイヤー展開',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self', delay: 2 },
      2: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self', delay: 3 },
      3: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self' },
      4: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self', delay: 1 },
    },
  }),

};
