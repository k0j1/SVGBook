import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第4弾キュレーション（ビジネス・分析 / 医療・ヘルスケア / 教育・学習 / 生活・グルメ：計100点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_PACK4_LIFE_WORK_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // ビジネス・分析 (BZ-37 〜 BZ-61: 25点)
  // =========================================================================

  'biz-i4-exec-briefcase': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'biz-i4-office-tower': new SvgAnimationProfile({
    hoverLabelJa: '建物・構造枠を固定し内部の窓明かりや区画が順番に点灯する',
    clickLabelJa: '都市オフィスビルの稼働チェック',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 1 },
      4: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 1 },
      6: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 2 },
      7: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 3 },
      9: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'biz-i4-bar-decreasing': new SvgAnimationProfile({
    hoverLabelJa: '座標軸を固定したままデータ棒グラフが左から順にぐんと伸び上がる',
    clickLabelJa: 'コスト削減推移棒の数値レポート更新',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom' },
      3: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 1 },
      4: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 2 },
    },
  }),

  'biz-i4-bar-increasing': new SvgAnimationProfile({
    hoverLabelJa: '座標軸を固定したままデータ棒グラフが左から順にぐんと伸び上がる',
    clickLabelJa: '売上拡大ステップ棒の数値レポート更新',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom' },
      3: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 1 },
      4: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 2 },
    },
  }),

  'biz-i4-column-chart': new SvgAnimationProfile({
    hoverLabelJa: '座標軸を固定したままデータ棒グラフが左から順にぐんと伸び上がる',
    clickLabelJa: '縦棒比較アナリティクスの数値レポート更新',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 2 },
      3: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 1 },
      4: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom' },
    },
  }),

  'biz-i4-column-stacked': new SvgAnimationProfile({
    hoverLabelJa: '座標軸を固定したままデータ棒グラフが左から順にぐんと伸び上がる',
    clickLabelJa: '積み上げ縦棒レポートの数値レポート更新',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'self' },
      4: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 1 },
      5: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'self' },
    },
  }),

  'biz-i4-line-analytics': new SvgAnimationProfile({
    hoverLabelJa: '枠・基準軸を固定したままトレンド波形ラインが左から右へ一筆で描画される',
    clickLabelJa: '折れ線KPI推移グラフの波形ライブ計測',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M17.86 8.46 l-4.7 4.7 l-3.76 -3.76 l-2.82 2.82', pathLength: 100 }),
        motion: { hover: 'growthLineDraw', click: 'growthLineDraw', origin: 'self' },
        strokeScale: 1.05,
      },
    ],
  }),

  'biz-i4-combo-chart': new SvgAnimationProfile({
    hoverLabelJa: '座標軸を固定したままデータ棒グラフが左から順にぐんと伸び上がる',
    clickLabelJa: '複合コンボ業績グラフの数値レポート更新',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 2 },
      2: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 3 },
      3: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom' },
      5: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom' },
      6: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'bottom', delay: 1 },
    },
  }),

  'biz-i4-gantt-schedule': new SvgAnimationProfile({
    hoverLabelJa: '工程ガントチャートのタスク線が左から右へ順番に伸長する',
    clickLabelJa: '工程ガント進捗更新',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 0 },
      1: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
      3: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 2 },
    },
  }),

  'biz-i4-market-volatility': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'biz-i4-monthly-calendar': new SvgAnimationProfile({
    hoverLabelJa: 'カレンダー枠を固定し内部の日付ドットや期間バーが順に点灯ハイライトする',
    clickLabelJa: '月間予定カレンダーの日程確定',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      5: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      6: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      7: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
      8: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 3 },
      9: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      10: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
    },
  }),

  'biz-i4-date-range': new SvgAnimationProfile({
    hoverLabelJa: 'カレンダー枠を固定し内部の日付ドットや期間バーが順に点灯ハイライトする',
    clickLabelJa: '期間指定カレンダーの日程確定',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      5: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
      6: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 2 },
      7: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      8: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 3 },
    },
  }),

  'biz-i4-schedule-add': new SvgAnimationProfile({
    hoverLabelJa: 'カレンダー本体を固定したまま右下端のプラス追加記号のみが弾む',
    clickLabelJa: '新規予定登録',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'biz-i4-schedule-cancel': new SvgAnimationProfile({
    hoverLabelJa: '予定キャンセル休止の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '予定キャンセル休止の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'biz-i4-audit-approved': new SvgAnimationProfile({
    hoverLabelJa: '承認完了チェックボードの枠を固定したまま確認チェックが鮮やかな緑色で一筆書きされる',
    clickLabelJa: '承認完了チェックボードの認証完了マーク',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M8.46 13.16 l1.88 1.88 l3.76 -3.76', pathLength: 100, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
        motion: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self' },
        strokeScale: 1.15,
      },
    ],
  }),

  'biz-i4-contract-draft': new SvgAnimationProfile({
    hoverLabelJa: '議事録・起案ボードの外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '議事録・起案ボードの中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'biz-i4-report-bar': new SvgAnimationProfile({
    hoverLabelJa: '棒グラフ財務レポートの外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '棒グラフ財務レポートの中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'biz-i4-report-trend': new SvgAnimationProfile({
    hoverLabelJa: '推移グラフ分析資料の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '推移グラフ分析資料の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'biz-i4-report-share': new SvgAnimationProfile({
    hoverLabelJa: '報告書本体を固定したまま端の構成比グラフパーツのみが脈打つ',
    clickLabelJa: '構成比シェア報告書確定',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      4: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
    },
  }),

  'biz-i4-business-doc': new SvgAnimationProfile({
    hoverLabelJa: '標準ビジネス文書の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '標準ビジネス文書の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'biz-i4-org-root': new SvgAnimationProfile({
    hoverLabelJa: '組織ルートフォルダの外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '組織ルートフォルダの中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'biz-i4-bullseye-kpi': new SvgAnimationProfile({
    hoverLabelJa: 'KPI必達ブルズアイの線を一切動かさず中面の明滅と光彩アクセントで表現する',
    clickLabelJa: 'KPI必達ブルズアイの光彩ハイライト',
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

  'biz-i4-business-workflow': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'biz-i4-org-chart': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'biz-i4-tax-calc': new SvgAnimationProfile({
    hoverLabelJa: '本体を固定したままキーや珠が順番にパチパチと入力動作する',
    clickLabelJa: '経理・税務電卓の稼働チェック',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'self' },
      4: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'self', delay: 3 },
      5: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'self', delay: 2 },
      6: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'self', delay: 1 },
      7: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'self', delay: 1 },
      8: { hover: 'calcKeyPress', click: 'calcKeyPress', origin: 'self' },
    },
  }),

  // =========================================================================
  // 医療・ヘルスケア (HL-36 〜 HL-60: 25点)
  // =========================================================================

  'med-i4-cold-therapy': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'med-i4-dna-screen': new SvgAnimationProfile({
    hoverLabelJa: '遺伝子異常スクリーニングの赤い禁止斜線のみが明滅して無効・オフ状態を知らせる',
    clickLabelJa: '遺伝子異常スクリーニングのオフ状態確認',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'med-i4-clinic-cross': new SvgAnimationProfile({
    hoverLabelJa: 'クリニック救護十字の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: 'クリニック救護十字の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'med-i4-doctor-bag': new SvgAnimationProfile({
    hoverLabelJa: '往診ドクターズバッグの外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '往診ドクターズバッグの中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'med-i4-pediatrics-baby': new SvgAnimationProfile({
    hoverLabelJa: '小児科・ベビーケアのシンボルが穏やかなリズムで鼓動し安心感あるケアを表現する',
    clickLabelJa: '小児科・ベビーケアのヘルスケアチェック',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      2: { hover: 'heartbeat', click: 'heartbeat', origin: 'self', delay: 1 },
      4: { hover: 'heartbeat', click: 'heartbeat', origin: 'self', delay: 2 },
    },
  }),

  'med-i4-neuro-signal': new SvgAnimationProfile({
    hoverLabelJa: '枠・基準軸を固定したままトレンド波形ラインが左から右へ一筆で描画される',
    clickLabelJa: '神経伝達AI診断の波形ライブ計測',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      7: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
      12: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M12 17.64 h5.64 a1.88 1.88 0 0 1 1.88 1.88 v0.94', pathLength: 100 }),
        motion: { hover: 'growthLineDraw', click: 'growthLineDraw', origin: 'self' },
        strokeScale: 1.05,
      },
    ],
  }),

  'med-i4-cognitive-care': new SvgAnimationProfile({
    hoverLabelJa: '認知リハビリケアのシンボルが穏やかなリズムで鼓動し安心感あるケアを表現する',
    clickLabelJa: '認知リハビリケアのヘルスケアチェック',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      2: { hover: 'heartbeat', click: 'heartbeat', origin: 'self', delay: 1 },
      3: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      4: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      5: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      6: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      13: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      14: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      15: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
    },
  }),

  'med-i4-hearing-support': new SvgAnimationProfile({
    hoverLabelJa: '聴覚バリアフリー支援の送信源から電波・音波アークが外側へ順に放射される',
    clickLabelJa: '聴覚バリアフリー支援の信号パルス発信',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 3 },
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self' },
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self' },
      4: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 2 },
      5: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 1 },
    },
  }),

  'med-i4-posture-check': new SvgAnimationProfile({
    hoverLabelJa: '姿勢・身体バランス診断のシンボルが穏やかなリズムで鼓動し安心感あるケアを表現する',
    clickLabelJa: '姿勢・身体バランス診断のヘルスケアチェック',
    clickId: 'pulseBurst',
    contentMotion: { hover: 'heartbeat', click: 'heartbeat', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'med-i4-health-boost': new SvgAnimationProfile({
    hoverLabelJa: 'ハート本体を固定したまま右下端のプラス増進記号のみが弾む',
    clickLabelJa: '健康増進プラン適用',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'med-i4-stress-relief': new SvgAnimationProfile({
    hoverLabelJa: 'ハート本体を固定したまま右下端のマイナス軽減記号のみが明滅する',
    clickLabelJa: 'ストレス軽減ケア実行',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'med-i4-immunity-shield': new SvgAnimationProfile({
    hoverLabelJa: 'シールド本体を固定したまま右下端のハートのみが力強く鼓動する',
    clickLabelJa: '免疫力ガード確認',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      2: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
    },
  }),

  'med-i4-vaccine-shot': new SvgAnimationProfile({
    hoverLabelJa: '注射器プランジャーがスッと押し出され薬液の雫が滴る',
    clickLabelJa: '予防接種ワクチンの処方投与アクション',
    clickId: 'pop',
    contentMotion: { hover: 'syringePlunge', click: 'syringePlunge', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'med-i4-vaccine-vial': new SvgAnimationProfile({
    hoverLabelJa: 'ワクチン薬液バイアルの容器を保ちつつ内部の薬液・カプセルが穏やかに脈打つ',
    clickLabelJa: 'ワクチン薬液バイアルの処方投与アクション',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'self' },
      3: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'self', delay: 1 },
      4: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'self', delay: 2 },
      5: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'self', delay: 3 },
    },
  }),

  'med-i4-vital-monitor': new SvgAnimationProfile({
    hoverLabelJa: '枠・基準軸を固定したままトレンド波形ラインが左から右へ一筆で描画される',
    clickLabelJa: '集中治療バイタル画面の波形ライブ計測',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M7.3 19.52 h9.4', pathLength: 100 }),
        motion: { hover: 'growthLineDraw', click: 'growthLineDraw', origin: 'self' },
        strokeScale: 1.05,
      },
    ],
  }),

  'med-i4-dual-medicine': new SvgAnimationProfile({
    hoverLabelJa: '処方カプセル＆錠剤の線を一切動かさず中面の明滅と光彩アクセントで表現する',
    clickLabelJa: '処方カプセル＆錠剤の光彩ハイライト',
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

  'med-i4-syrup-bottle': new SvgAnimationProfile({
    hoverLabelJa: '内服シロップ薬瓶の線を一切動かさず中面の明滅と光彩アクセントで表現する',
    clickLabelJa: '内服シロップ薬瓶の光彩ハイライト',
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

  'med-i4-genome-helix': new SvgAnimationProfile({
    hoverLabelJa: 'ゲノム配列解析の分子・螺旋構造がゆったり回転しながら微細に鼓動する',
    clickLabelJa: 'ゲノム配列解析のバイオ解析',
    clickId: 'pulseBurst',
    contentMotion: { hover: 'snowSpin', click: 'spinCwOnce', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'med-i4-virus-cell': new SvgAnimationProfile({
    hoverLabelJa: 'ウイルス病原体顕微の分子・螺旋構造がゆったり回転しながら微細に鼓動する',
    clickLabelJa: 'ウイルス病原体顕微のバイオ解析',
    clickId: 'pulseBurst',
    contentMotion: { hover: 'snowSpin', click: 'spinCwOnce', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'med-i4-antivirus-clean': new SvgAnimationProfile({
    hoverLabelJa: '除菌・ウイルス対策済の枠を固定したまま確認チェックが鮮やかな緑色で一筆書きされる',
    clickLabelJa: '除菌・ウイルス対策済の認証完了マーク',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
      4: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
      5: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
      6: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
      7: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
      8: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
      9: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M16.7 12 h3.76', pathLength: 100, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
        motion: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self' },
        strokeScale: 1.15,
      },
    ],
  }),

  'med-i4-pathogen-test': new SvgAnimationProfile({
    hoverLabelJa: 'PCR病原体検査の本体を固定したまま光学スキャンラインが上下に走査して読み取る',
    clickLabelJa: 'PCR病原体検査のスキャン完了',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
      6: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      7: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      8: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      9: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      14: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      15: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 5.5, y1: 12, x2: 18.5, y2: 12 }),
        motion: { hover: 'scanBeamY', click: 'scanBeamY', origin: 'self' },
        strokeScale: 0.78,
      },
    ],
  }),

  'med-i4-surgical-mask': new SvgAnimationProfile({
    hoverLabelJa: '衛生サージカルマスクの線を一切動かさず中面の明滅と光彩アクセントで表現する',
    clickLabelJa: '衛生サージカルマスクの光彩ハイライト',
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

  'med-i4-physio-massage': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'med-i4-wellness-yoga': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'med-i4-aqua-rehab': new SvgAnimationProfile({
    hoverLabelJa: '水中リハビリ水泳の層になった波・霧ラインが位相差をつけてゆったりと揺らめく',
    clickLabelJa: '水中リハビリ水泳のウェーブフロー',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
      2: { hover: 'waveSway', click: 'waveSway', origin: 'self', delay: 1 },
      3: { hover: 'waveSway', click: 'waveSway', origin: 'self', delay: 2 },
    },
  }),

  // =========================================================================
  // 教育・学習 (ED-36 〜 ED-60: 25点)
  // =========================================================================

  'edu-i4-language-dict': new SvgAnimationProfile({
    hoverLabelJa: '英和・語学辞典の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '英和・語学辞典の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'edu-i4-reference-books': new SvgAnimationProfile({
    hoverLabelJa: '複数参考書セットの外枠を固定し内部のテキスト行・項目バーが上から順に伸びて読み込まれる',
    clickLabelJa: '複数参考書セットの内容スキャン更新',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left' },
      2: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
    },
  }),

  'edu-i4-draft-syllabus': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'edu-i4-download-textbook': new SvgAnimationProfile({
    hoverLabelJa: 'デジタル教科書取得の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: 'デジタル教科書取得の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'edu-i4-favorite-reading': new SvgAnimationProfile({
    hoverLabelJa: 'お気に入り愛読書が主役の輝きを放ち周囲にきらめきスパークルが弾ける',
    clickLabelJa: 'お気に入り愛読書のスパークル演出',
    hoverId: 'float',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M18.8 3.8V6.2M17.6 5H20' }),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M4.8 17.6V19.6M3.8 18.6H5.8' }),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 2 },
        strokeScale: 0.68,
      },
    ],
  }),

  'edu-i4-illustrated-atlas': new SvgAnimationProfile({
    hoverLabelJa: '写真図解ビジュアル図鑑の外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '写真図解ビジュアル図鑑の中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'edu-i4-answer-key': new SvgAnimationProfile({
    hoverLabelJa: 'マニュアル本体を固定したまま端の鍵マークのみが軽やかに弾む',
    clickLabelJa: '解答解説を解錠',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      5: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'edu-i4-exam-sealed': new SvgAnimationProfile({
    hoverLabelJa: '冊子本体を固定したまま右上端の南京錠マークのみがカチリと解錠動作する',
    clickLabelJa: '機密冊子ロック確認',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      1: { hover: 'shackleUnlockOpen', click: 'shackleUnlockOpen', origin: 'bottom' },
      4: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  'edu-i4-lecture-reader': new SvgAnimationProfile({
    hoverLabelJa: '見開き講義テキストの外枠・線を固定したまま中面カラーのみが穏やかに点滅する',
    clickLabelJa: '見開き講義テキストの中面ハイライト点灯',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
    },
  }),

  'edu-i4-add-coursebook': new SvgAnimationProfile({
    hoverLabelJa: 'テキスト外枠を固定したまま中央のプラスアイコンのみが明滅する',
    clickLabelJa: '新規講座テキスト登録確認',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'edu-i4-literature-book': new SvgAnimationProfile({
    hoverLabelJa: 'テキスト外枠を固定したまま中央のタイポグラフィT記号のみが明滅する',
    clickLabelJa: '文学・国語テキスト確認',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      2: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'edu-i4-submit-thesis': new SvgAnimationProfile({
    hoverLabelJa: 'レポート外枠を固定したまま中央の上向き提出矢印のみが明滅する',
    clickLabelJa: '卒業論文レポート提出確認',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'edu-i4-student-handbook': new SvgAnimationProfile({
    hoverLabelJa: '冊子外枠を固定したまま中央の人物シルエットのみが明滅する',
    clickLabelJa: '学生便覧・名簿ブック確認',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'edu-i4-lab-safety-off': new SvgAnimationProfile({
    hoverLabelJa: '実験中止・無添加表示の赤い禁止斜線のみが明滅して無効・オフ状態を知らせる',
    clickLabelJa: '実験中止・無添加表示のオフ状態確認',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'edu-i4-dimension-measure': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'edu-i4-math-divide': new SvgAnimationProfile({
    hoverLabelJa: '背景を固定したまま中央の割り算記号（÷）のみが明滅する',
    clickLabelJa: '算数・割り算記号ハイライト',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      2: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
      3: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'edu-i4-math-infinity': new SvgAnimationProfile({
    hoverLabelJa: '数学・無限大シンボルの記号ラインが鮮やかにトレース描画されて強調表示される',
    clickLabelJa: '数学・無限大シンボルの記号アクション',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
    },
  }),

  'edu-i4-math-pi-pure': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'edu-i4-math-variable': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'edu-i4-math-exponent': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'edu-i4-chem-subscript': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'edu-i4-bulb-off': new SvgAnimationProfile({
    hoverLabelJa: '消灯・省エネ学習電球の赤い禁止斜線のみが明滅して無効・オフ状態を知らせる',
    clickLabelJa: '消灯・省エネ学習電球のオフ状態確認',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'edu-i4-math-abacus': new SvgAnimationProfile({
    hoverLabelJa: 'そろばんの外枠と軸棒を固定したまま計算珠のみがパチパチと左右に弾かれる',
    clickLabelJa: 'そろばん計算完了',
    clickId: 'pop',
    nodeMotions: {
      5: { hover: 'slideRight', click: 'slideRight', origin: 'self', delay: 0 },
      6: { hover: 'slideLeft', click: 'slideLeft', origin: 'self', delay: 1 },
      7: { hover: 'slideRight', click: 'slideRight', origin: 'self', delay: 2 },
      8: { hover: 'slideLeft', click: 'slideLeft', origin: 'self', delay: 0 },
      9: { hover: 'slideRight', click: 'slideRight', origin: 'self', delay: 1 },
      10: { hover: 'slideLeft', click: 'slideLeft', origin: 'self', delay: 2 },
    },
  }),

  'edu-i4-classroom-board': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'edu-i4-math-integral': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  // =========================================================================
  // 生活・グルメ (LF-36 〜 LF-60: 25点)
  // =========================================================================

  'life-i4-cocktail-glass': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'life-i4-fresh-water': new SvgAnimationProfile({
    hoverLabelJa: 'ミネラルウォーターグラスの外枠を保ちつつ内部パーツが順番に軽快なアクセント動作を行う',
    clickLabelJa: 'ミネラルウォーターグラスのアクション再生',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'life-i4-milk-bottle': new SvgAnimationProfile({
    hoverLabelJa: '朝のフレッシュミルク瓶の外枠を保ちつつ内部パーツが順番に軽快なアクセント動作を行う',
    clickLabelJa: '朝のフレッシュミルク瓶のアクション再生',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left' },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
    },
  }),

  'life-i4-bistro-crossed': new SvgAnimationProfile({
    hoverLabelJa: '交差カトラリービストロの線を一切動かさず中面の明滅と光彩アクセントで表現する',
    clickLabelJa: '交差カトラリービストロの光彩ハイライト',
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

  'life-i4-warm-soup': new SvgAnimationProfile({
    hoverLabelJa: 'スープボウルとスプーンを固定したまま立ち上る3本の湯気のみがゆらめく',
    clickLabelJa: '温かスープの湯気ゆらぎ',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'steamRise', click: 'steamRise', origin: 'bottom', delay: 0 },
      5: { hover: 'steamRise', click: 'steamRise', origin: 'bottom', delay: 1 },
      6: { hover: 'steamRise', click: 'steamRise', origin: 'bottom', delay: 2 },
    },
  }),

  'life-i4-club-sandwich': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'life-i4-craft-burger': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'life-i4-french-croissant': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'life-i4-baked-pretzel': new SvgAnimationProfile({
    hoverLabelJa: '焼き立てプレッツェルが生き生きと軽やかに弾みながら輪郭が際立つ',
    clickLabelJa: '焼き立てプレッツェルのポップアクション',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'life-i4-fruit-popsicle': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'life-i4-swirl-lollipop': new SvgAnimationProfile({
    hoverLabelJa: 'うずまきペロペロキャンディの模様がくるりと滑らかに回転して楽しさを演出する',
    clickLabelJa: 'うずまきペロペロキャンディのくるくる回転',
    clickId: 'spinFull',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'self' },
    },
  }),

  'life-i4-sweet-banana': new SvgAnimationProfile({
    hoverLabelJa: '完熟フルーツバナナが根元を支点にそよ風を受けて心地よく揺らめく',
    clickLabelJa: '完熟フルーツバナナのボタニカルスウェイ',
    clickId: 'pop',
    contentMotion: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'life-i4-vineyard-grapes': new SvgAnimationProfile({
    hoverLabelJa: 'たわわな葡萄の房が根元を支点にそよ風を受けて心地よく揺らめく',
    clickLabelJa: 'たわわな葡萄の房のボタニカルスウェイ',
    clickId: 'pop',
    contentMotion: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'life-i4-citrus-slice': new SvgAnimationProfile({
    hoverLabelJa: '外皮と果肉線が崩れないよう輪切り柑橘が一体で瑞々しく揺れる',
    clickLabelJa: 'フレッシュ柑橘の揺れ',
    clickId: 'pop',
    contentMotion: { hover: 'swing', click: 'swingOnce', origin: 'viewbox' },
  }),

  'life-i4-garden-carrot': new SvgAnimationProfile({
    hoverLabelJa: '採れたて葉付きニンジンが根元を支点にそよ風を受けて心地よく揺らめく',
    clickLabelJa: '採れたて葉付きニンジンのボタニカルスウェイ',
    clickId: 'pop',
    contentMotion: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'life-i4-sunny-egg': new SvgAnimationProfile({
    hoverLabelJa: '白身の外枠を固定したまま黄金色の黄身がぷるんと温かく鼓動する',
    clickLabelJa: 'モーニング目玉焼きの黄身バウンス',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      1: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
    },
  }),

  'life-i4-steak-cut': new SvgAnimationProfile({
    hoverLabelJa: '熟成ステーキカットの器を固定したまま熱々の美味しい湯気がふわりと立ち昇る',
    clickLabelJa: '熟成ステーキカットのできたて湯気',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M9 6.6C8.6 5.4 9.6 4.6 9.2 3.6' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom' },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M14.8 6.4C14.4 5.2 15.4 4.4 15 3.4' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom', delay: 2 },
        strokeScale: 0.72,
      },
    ],
  }),

  'life-i4-roast-chicken': new SvgAnimationProfile({
    hoverLabelJa: '香ばしローストチキンの器を固定したまま熱々の美味しい湯気がふわりと立ち昇る',
    clickLabelJa: '香ばしローストチキンのできたて湯気',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M9 6.6C8.6 5.4 9.6 4.6 9.2 3.6' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom' },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M14.8 6.4C14.4 5.2 15.4 4.4 15 3.4' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom', delay: 2 },
        strokeScale: 0.72,
      },
    ],
  }),

  'life-i4-pendant-lamp': new SvgAnimationProfile({
    hoverLabelJa: '北欧ペンダント照明の光源が温かく点灯し光の筋がやわらかく放射される',
    clickLabelJa: '北欧ペンダント照明のライト点灯',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M8.5 19.6L7.5 21.4M12 20V21.8M15.5 19.6L16.5 21.4' }),
        motion: { hover: 'lampBeam', click: 'lampBeam', origin: 'top' },
        strokeScale: 0.72,
      },
    ],
  }),

  'life-i4-wall-sconce': new SvgAnimationProfile({
    hoverLabelJa: '間接照明ウォールランプの光源が温かく点灯し光の筋がやわらかく放射される',
    clickLabelJa: '間接照明ウォールランプのライト点灯',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M8.5 19.6L7.5 21.4M12 20V21.8M15.5 19.6L16.5 21.4' }),
        motion: { hover: 'lampBeam', click: 'lampBeam', origin: 'top' },
        strokeScale: 0.72,
      },
    ],
  }),

  'life-i4-single-bed': new SvgAnimationProfile({
    hoverLabelJa: '常時アニメなし（ホバーで軽やかに揺れる）',
    clickLabelJa: 'クリックで軽快ポップ反応',
    disableAmbient: true,
    hoverId: 'wiggle',
    clickId: 'pop',
  }),

  'life-i4-rocking-chair': new SvgAnimationProfile({
    hoverLabelJa: 'くつろぎロッキングチェアがゆったりとした穏やかなテンポで前後に揺れる',
    clickLabelJa: 'ロッキングチェアのくつろぎ揺れ',
    clickId: 'pop',
    contentMotion: { hover: 'rockingChairSlow', click: 'rockingChairSlow', origin: 'bottom' },
  }),

  'life-i4-open-door': new SvgAnimationProfile({
    hoverLabelJa: 'ドア枠と扉の線を崩さずドア面の中塗りとドアノブのみが穏やかに光る',
    clickLabelJa: 'エントランスドア案内',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'innerFillBlink', click: 'innerFillBlink', origin: 'self' },
      4: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  'life-i4-window-blinds': new SvgAnimationProfile({
    hoverLabelJa: 'レールと昇降紐を固定したまま羽根スラットが崩れず順に調光パルスする',
    clickLabelJa: 'ベネチアンブラインド調光',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      5: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
      4: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 3 },
    },
  }),

  'life-i4-air-conditioner': new SvgAnimationProfile({
    hoverLabelJa: 'エアコン本体を固定したまま吹き出し口の気流ラインのみが滑らかに流れる',
    clickLabelJa: '空調エアコン送風開始',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'breezeFlow', click: 'breezeFlow', origin: 'top', delay: 0 },
      4: { hover: 'breezeFlow', click: 'breezeFlow', origin: 'top', delay: 1 },
    },
  }),

};
