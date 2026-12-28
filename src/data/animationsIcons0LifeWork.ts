import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 題材コレクション（ビジネス / 医療・ヘルス / 教育・学び / 生活・フード：40点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_LIFE_WORK_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // ビジネス (BZ-12 〜 BZ-21)
  // =========================================================================
  'biz-i0-pie-share': new SvgAnimationProfile({
    hoverLabelJa: '右上の注目セクターがふわりと外側へポップして構成比を強調する',
    clickLabelJa: 'シェアデータ強調表示',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottomLeft' },
      1: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottomLeft' },
    },
  }),

  'biz-i0-schedule-ok': new SvgAnimationProfile({
    hoverLabelJa: 'カレンダー中央に緑色の予定確定チェックが鮮やかに描かれる',
    clickLabelJa: '日程予約確定',
    clickId: 'pop',
    nodeMotions: {
      5: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self' },
    },
  }),

  'biz-i0-partner-deal': new SvgAnimationProfile({
    hoverLabelJa: '組み合った両手が一体で上下に力強く握手し成約のきらめきが灯る',
    clickLabelJa: 'パートナー成約成立',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'handshakePump', click: 'handshakePump', origin: 'viewbox' },
      1: { hover: 'handshakePump', click: 'handshakePump', origin: 'viewbox' },
      2: { hover: 'handshakePump', click: 'handshakePump', origin: 'viewbox' },
      3: { hover: 'handshakePump', click: 'handshakePump', origin: 'viewbox' },
      4: { hover: 'handshakePump', click: 'handshakePump', origin: 'viewbox' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'path',
          { d: 'M12 3.2V5.6M10.8 4.4H13.2', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke },
          'customStroke'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
        strokeScale: 0.85,
      },
    ],
  }),

  'biz-i0-office-hq': new SvgAnimationProfile({
    hoverLabelJa: '高層オフィス棟のフロア窓明かりが順に灯り活気を演出する',
    clickLabelJa: '本社拠点フォーカス',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'growY', click: 'growY', origin: 'bottom' },
      4: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  'biz-i0-pitch-screen': new SvgAnimationProfile({
    hoverLabelJa: 'プレゼンスクリーン上に右肩上がりの成長グラフが描かれる',
    clickLabelJa: 'ピッチ資料ハイライト',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'growthLineDraw', click: 'growthLineDraw', origin: 'left' },
    },
  }),

  'biz-i0-audit-clipboard': new SvgAnimationProfile({
    hoverLabelJa: 'クリップボードの点検項目ラインが上から順にチェック表示される',
    clickLabelJa: '業務レポート確認完了',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 0 },
      4: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
      5: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 2 },
    },
  }),

  'biz-i0-revenue-coins': new SvgAnimationProfile({
    hoverLabelJa: '重なり合うゴールドコインが回転しながら収益増を輝かせる',
    clickLabelJa: '売上コイン獲得スピン',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'gameCoinSpin', click: 'gameCoinSpin', origin: 'self' },
      2: { hover: 'gameCoinSpin', click: 'gameCoinSpin', origin: 'self' },
      4: { hover: 'gameCoinSpin', click: 'gameCoinSpin', origin: 'self' },
    },
  }),

  'biz-i0-finance-sheet': new SvgAnimationProfile({
    hoverLabelJa: '財務スプレッドシートの集計セルが脈打ち数値更新を示す',
    clickLabelJa: 'スプレッドシート再計算',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'calcDisplayFlash', click: 'calcDisplayFlash', origin: 'self' },
      4: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left' },
    },
  }),

  'biz-i0-kanban-board': new SvgAnimationProfile({
    hoverLabelJa: '3列のカンバンカードバーがアジャイル進捗に合わせて伸縮する',
    clickLabelJa: 'スプリントボード更新',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'top', delay: 0 },
      3: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'top', delay: 1 },
      4: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'top', delay: 2 },
    },
  }),

  'biz-i0-kpi-goal': new SvgAnimationProfile({
    hoverLabelJa: 'ゴールフラッグが風にはためきターゲットリングが波紋を広げる',
    clickLabelJa: 'KPI目標達成フラッグ',
    clickId: 'pulseBurst',
    nodeMotions: {
      1: { hover: 'swing', click: 'swingOnce', origin: 'bottom' },
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  // =========================================================================
  // 医療・ヘルス (HL-10 〜 HL-19)
  // =========================================================================
  'med-i0-ambulance-van': new SvgAnimationProfile({
    hoverLabelJa: '赤色灯を点滅させながら救急車がタイヤを回して出動走行する',
    clickLabelJa: '緊急救急車スピード出動',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      3: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
      4: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
      6: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self' },
    },
  }),

  'med-i0-care-bandage': new SvgAnimationProfile({
    hoverLabelJa: '絆創膏がやさしく揺れ中央ガーゼパッドが安心感を与える',
    clickLabelJa: '応急ケア完了ポップ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      5: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      6: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
      7: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 3 },
    },
  }),

  'med-i0-ortho-bone': new SvgAnimationProfile({
    hoverLabelJa: '骨格ボーンが軽快に傾き健やかな関節コンディションを表す',
    clickLabelJa: 'ボーンヘルス弾み',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
    },
  }),

  'med-i0-clinic-hospital': new SvgAnimationProfile({
    hoverLabelJa: '病院正面の赤い医療クロスが安心感をもって規則正しく脈打つ',
    clickLabelJa: '総合病院案内フォーカス',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
    },
  }),

  'med-i0-clinical-tube': new SvgAnimationProfile({
    hoverLabelJa: '試験管内のサンプル液が揺れ検査気泡がふわりと立ち上がる',
    clickLabelJa: '臨床検査シェイク',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 12.2, cy: 8.6, r: 0.8 }, 'solidFill'),
        motion: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', origin: 'self' },
      },
    ],
  }),

  'med-i0-rx-tablets': new SvgAnimationProfile({
    hoverLabelJa: '2粒の処方錠剤が交互に軽やかに弾み服薬タイミングを知らせる',
    clickLabelJa: '服薬チェック完了',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
      5: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  'med-i0-hearing-ear': new SvgAnimationProfile({
    hoverLabelJa: '柔らかな音波が外耳へ届きクリアな聴覚ケアを表現する',
    clickLabelJa: '聴覚チェック受信',
    clickId: 'pulseBurst',
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M19.8 8.4A3.8 3.8 0 0 1 19.8 13.6' }),
        motion: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left' },
        strokeScale: 0.72,
      },
    ],
  }),

  'med-i0-blood-droplet': new SvgAnimationProfile({
    hoverLabelJa: '潤いのしずくが優しく鼓動し光沢ハイライトがきらめく',
    clickLabelJa: 'ドロップ補給ポップ',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      2: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
  }),

  'med-i0-health-shield': new SvgAnimationProfile({
    hoverLabelJa: '防御盾中央の緑のヘルスクロスが力強く輝き健康を守る',
    clickLabelJa: 'ヘルスガード起動',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
    },
  }),

  // =========================================================================
  // 教育・学び (ED-10 〜 ED-19)
  // =========================================================================
  'edu-i0-campus-school': new SvgAnimationProfile({
    hoverLabelJa: '校舎の時計窓がチャイムのように脈打ち学びの時間を告げる',
    clickLabelJa: 'キャンパスチャイム鳴動',
    clickId: 'ring',
    nodeMotions: {
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  'edu-i0-book-library': new SvgAnimationProfile({
    hoverLabelJa: '本棚の蔵書が順にぴょこんと引き出され斜めの本が傾く',
    clickLabelJa: '蔵書セレクト抽出',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom', delay: 0 },
      1: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom', delay: 0 },
      2: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom', delay: 1 },
      3: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom', delay: 2 },
      4: { hover: 'swing', click: 'swingOnce', origin: 'bottom' },
    },
  }),

  'edu-i0-study-notebook': new SvgAnimationProfile({
    hoverLabelJa: 'ペンが学習ノート上をさらさらと動いて要点を書き留める',
    clickLabelJa: 'ノート記入完了',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'pencilWriteMove', click: 'pencilWriteMove', origin: 'bottomLeft' },
    },
  }),

  'edu-i0-draft-compass': new SvgAnimationProfile({
    hoverLabelJa: '製図コンパスの脚が円を描くように優雅に旋回する',
    clickLabelJa: '幾何円弧トレース作図',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'swing', click: 'swingOnce', origin: 'top' },
      4: { hover: 'swing', click: 'swingOnce', origin: 'top', delay: 1 },
      5: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
    },
  }),

  'edu-i0-history-scroll': new SvgAnimationProfile({
    hoverLabelJa: '古文書スクロールの記述行が上から順に読み上げられるように伸びる',
    clickLabelJa: '歴史文献展開',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'bookLineRead', click: 'bookLineRead', origin: 'left', delay: 0 },
      3: { hover: 'bookLineRead', click: 'bookLineRead', origin: 'left', delay: 1 },
      4: { hover: 'bookLineRead', click: 'bookLineRead', origin: 'left', delay: 2 },
    },
  }),

  'edu-i0-reading-glasses': new SvgAnimationProfile({
    hoverLabelJa: '左右の丸レンズが交互にきらりと光り知的な集中力を演出する',
    clickLabelJa: 'リーディングフォーカス',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 0 },
      1: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 2 },
    },
  }),

  'edu-i0-math-sigma': new SvgAnimationProfile({
    hoverLabelJa: 'シグマ記号の筆致が一筆でシャープにトレース描画される',
    clickLabelJa: '総和Σ演算実行',
    clickId: 'draw',
    nodeMotions: {
      1: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
    },
  }),

  'edu-i0-learning-blocks': new SvgAnimationProfile({
    hoverLabelJa: '右上の独立ブロックがベースへカチリと組み合わさるように弾む',
    clickLabelJa: 'ブロック結合フィット',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'dropDown', click: 'dropDown', origin: 'bottomLeft' },
      1: { hover: 'dropDown', click: 'dropDown', origin: 'bottomLeft' },
    },
  }),

  'edu-i0-marked-textbook': new SvgAnimationProfile({
    hoverLabelJa: 'ハードカバー上部から赤いリボン栞がひらりと揺れる',
    clickLabelJa: '専門書ブックマーク開く',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'ribbonFlutterL', click: 'ribbonFlutterL', origin: 'top' },
    },
  }),

  // =========================================================================
  // 生活・フード (LF-10 〜 LF-19)
  // =========================================================================
  'life-i0-dining-cutlery': new SvgAnimationProfile({
    hoverLabelJa: 'フォークとナイフが楽しげに交互に揺れて食事の時間を告げる',
    clickLabelJa: 'ディナータイム乾杯ポップ',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'swing', click: 'swingOnce', origin: 'bottom', delay: 0 },
      0: { hover: 'swing', click: 'swingOnce', origin: 'bottom', delay: 2 },
      2: { hover: 'swing', click: 'swingOnce', origin: 'bottom', delay: 2 },
    },
  }),

  'life-i0-birthday-cake': new SvgAnimationProfile({
    hoverLabelJa: 'バースデーキャンドルの炎が温かくゆらめきお祝いを彩る',
    clickLabelJa: 'ハッピーバースデー祝福',
    clickId: 'pulseBurst',
    nodeMotions: {
      6: { hover: 'flameFlicker', click: 'flameFlicker', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M7.4 4.8V6.8M6.4 5.8H8.4', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 0 },
        strokeScale: 0.78,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M16.6 4.8V6.8M15.6 5.8H17.6', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 2 },
        strokeScale: 0.78,
      },
    ],
  }),

  'life-i0-fresh-pizza': new SvgAnimationProfile({
    hoverLabelJa: '焼きたてピザスライスから香ばしい湯気がふわりと立ち上る',
    clickLabelJa: '焼きたてスライス弾み',
    hoverId: 'wiggle',
    clickId: 'pop',
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M13.6 7.4C13.4 6 14.8 5.2 14.6 3.8' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom' },
        strokeScale: 0.72,
      },
    ],
  }),

  'life-i0-wine-glass': new SvgAnimationProfile({
    hoverLabelJa: 'ワイングラスが優雅に傾き中の赤いワイン液面が揺らぐ',
    clickLabelJa: '乾杯チーン揺れ',
    hoverId: 'wiggle',
    clickId: 'ring',
    nodeMotions: {
      0: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
      2: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
    },
  }),

  'life-i0-lounge-sofa': new SvgAnimationProfile({
    hoverLabelJa: 'ふっくら背もたれクッションが心地よく沈み込み弾む',
    clickLabelJa: 'くつろぎソファバウンス',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'pawSquish', click: 'pawSquish', origin: 'bottom' },
    },
  }),

  'life-i0-cozy-bed': new SvgAnimationProfile({
    hoverLabelJa: '快眠ベッドの頭上から穏やかな眠りのZzzマークが浮かび上がる',
    clickLabelJa: 'おやすみリラックス',
    hoverId: 'float',
    clickId: 'pop',
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M15.8 3.6H18.4L15.8 6.4H18.4' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom' },
        strokeScale: 0.78,
      },
    ],
  }),

  'life-i0-relax-bath': new SvgAnimationProfile({
    hoverLabelJa: '温かいバスタブの水面からリラックス湯気がゆったりと立ち上る',
    clickLabelJa: 'バスタイム泡立ち',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M13.6 9.8C13.4 8.2 14.8 7.4 14.6 5.8' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom', delay: 0 },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M17 10.2C16.8 8.8 18.2 8 18 6.4' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom', delay: 2 },
        strokeScale: 0.72,
      },
    ],
  }),

  'life-i0-wardrobe-shirt': new SvgAnimationProfile({
    hoverLabelJa: 'ハンガーに掛かったTシャツがそよ風に吹かれてふわりと揺れる',
    clickLabelJa: 'コーディネート切替ポップ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'swing', click: 'swingOnce', origin: 'top' },
      1: { hover: 'swing', click: 'swingOnce', origin: 'top' },
    },
  }),

  'life-i0-simmer-pot': new SvgAnimationProfile({
    hoverLabelJa: '煮込み鍋の蓋がことこと上下に躍り隙間から湯気が立ち上る',
    clickLabelJa: 'お料理完成湯気アップ',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'giftLidPop', click: 'giftLidPop', origin: 'left' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M16.2 5.4C16 4 17.2 3.4 17 2.2' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom' },
        strokeScale: 0.75,
      },
    ],
  }),

  'life-i0-soft-icecream': new SvgAnimationProfile({
    hoverLabelJa: 'ソフトクリームコーンがご機嫌に揺れてスイーツ感を演出する',
    clickLabelJa: 'ひんやりスイーツ弾み',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'dotHop', click: 'dotHop', origin: 'bottom' },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'bottom' },
    },
  }),
};
