import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第3弾キュレーション（ビジネス・金融 / 医療・ヘルスケア / 教育・サイエンス / 生活・フード：計28点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_PACK3_LIFE_WORK_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // ビジネス・金融 (BZ-30 〜 BZ-36: 7点)
  // =========================================================================

  'biz-i3-legal-gavel': new SvgAnimationProfile({
    hoverLabelJa: '台座を固定したまま木槌が法廷でカンカンと2回リズミカルに打ち下ろされる',
    clickLabelJa: '法廷木槌ダブル打鍵',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'gavelStrike', click: 'gavelStrike', origin: 'viewbox' },
      1: { hover: 'gavelStrike', click: 'gavelStrike', origin: 'viewbox' },
      2: { hover: 'gavelStrike', click: 'gavelStrike', origin: 'viewbox' },
      3: { hover: 'gavelStrike', click: 'gavelStrike', origin: 'viewbox' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M4.4 17.6L3 16.4M7.4 17V15.4M10.4 17.6L11.8 16.4' }),
        motion: { hover: 'gavelImpactRay', click: 'gavelImpactRay', origin: 'viewbox' },
        strokeScale: 0.78,
      },
    ],
  }),

  'biz-i3-stacked-bars': new SvgAnimationProfile({
    hoverLabelJa: '上下の積み上げ横棒グラフが左軸から右へ滑らかに伸びて構成比を示す',
    clickLabelJa: '積み上げレポート更新',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 0 },
      3: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 0 },
      1: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
      5: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
    },
  }),

  'biz-i3-scatter-plot': new SvgAnimationProfile({
    hoverLabelJa: '5つのデータポイントが左下から右上へ1点ずつ順番に打たれていく',
    clickLabelJa: '散布図プロット順次描画',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'scatterDot1', click: 'scatterDot1', origin: 'self' },
      3: { hover: 'scatterDot2', click: 'scatterDot2', origin: 'self' },
      4: { hover: 'scatterDot3', click: 'scatterDot3', origin: 'self' },
      5: { hover: 'scatterDot4', click: 'scatterDot4', origin: 'self' },
      6: { hover: 'scatterDot5', click: 'scatterDot5', origin: 'self' },
    },
  }),

  'biz-i3-factory-plant': new SvgAnimationProfile({
    hoverLabelJa: '工場の煙突から生産稼働を示す蒸気が立ち昇り窓明かりが灯る',
    clickLabelJa: '製造ライン稼働チェック',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 0 },
      3: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 1 },
      4: { hover: 'lampGlow', click: 'lampGlow', origin: 'self', delay: 2 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M5.6 3.6C5.2 2.6 6.2 2 5.8 1.2' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom' },
        strokeScale: 0.78,
      },
    ],
  }),

  'biz-i3-deadline-clock': new SvgAnimationProfile({
    hoverLabelJa: '右下の時計針が時を刻み納期・締切スケジュールを通知する',
    clickLabelJa: '納期リマインダー設定',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      4: { hover: 'swing', click: 'swingOnce', origin: 'self' },
    },
  }),

  'biz-i3-audit-list': new SvgAnimationProfile({
    hoverLabelJa: 'クリップボードの監査タスク行が上から順にスキャン確認される',
    clickLabelJa: '業務監査リスト完了',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 0 },
      4: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
      5: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 2 },
    },
  }),

  'biz-i3-risk-downtrend': new SvgAnimationProfile({
    hoverLabelJa: '左上から右下へ下降トレンド線がリアルタイムに描画され矢じりが確定する',
    clickLabelJa: '下落リスク指標更新',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'growthAreaReveal', click: 'growthAreaReveal', origin: 'left' },
      1: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
      2: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'path',
          { d: 'M3.2 7.2L9 13L13 9L20.4 16.4', pathLength: 100 },
          'stroke'
        ),
        motion: { hover: 'growthLineDraw', click: 'growthLineDraw', origin: 'self' },
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M15.2 16.4H20.4V11.2' }, 'stroke'),
        motion: { hover: 'growthArrowHead', click: 'growthArrowHead', origin: 'self' },
      },
    ],
  }),

  // =========================================================================
  // 医療・ヘルスケア (HL-29 〜 HL-35: 7点)
  // =========================================================================

  'med-i3-brain-health': new SvgAnimationProfile({
    hoverLabelJa: '左右の大脳半球と神経溝が穏やかに呼吸パルスして健やかな認知活動を表す',
    clickLabelJa: '脳神経ヘルスチェック',
    hoverId: 'pulse',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self' },
    },
  }),

  'med-i3-heart-scan': new SvgAnimationProfile({
    hoverLabelJa: 'スキャンフレーム内で心臓が力強く鼓動しバイタル診断を行う',
    clickLabelJa: '循環器スキャン完了',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      2: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      1: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'viewbox' },
    },
  }),

  'med-i3-medical-chart': new SvgAnimationProfile({
    hoverLabelJa: '電子カルテ中央のメディカルクロスが優しく脈打って診療開始を示す',
    clickLabelJa: '電子カルテ診療録を開く',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
    },
  }),

  'med-i3-care-hands': new SvgAnimationProfile({
    hoverLabelJa: '手のひらの上のハートが温かく鼓動しながら浮き上がる',
    clickLabelJa: '介護ケアサポート送信',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      1: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
    },
  }),

  'med-i3-rehab-dumbbell': new SvgAnimationProfile({
    hoverLabelJa: 'ダンベル全体が一体で力強くリフトアップして筋力リハビリを表す',
    clickLabelJa: 'トレーニングレップ完了',
    clickId: 'pop',
    contentMotion: { hover: 'liftUpLoop', click: 'liftUp', origin: 'viewbox' },
  }),

  'med-i3-sleep-care': new SvgAnimationProfile({
    hoverLabelJa: '三日月がゆったり揺らぎ一等星が穏やかに瞬いて快眠へと誘う',
    clickLabelJa: 'スリープケアモード開始',
    hoverId: 'float',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
  }),

  'med-i3-pharmacy-flask': new SvgAnimationProfile({
    hoverLabelJa: '丸底フラスコ内の薬液が揺らぎ気泡がふわりと立ち昇る',
    clickLabelJa: '調剤・薬液攪拌テスト',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'bottom' },
      3: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 11.2, cy: 13.2, r: 0.75 }, 'solidFill'),
        motion: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', origin: 'self', delay: 0 },
      },
      {
        node: new SvgPrimitiveNode('circle', { cx: 13.4, cy: 14, r: 0.65 }, 'solidFill'),
        motion: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', origin: 'self', delay: 1 },
      },
    ],
  }),

  // =========================================================================
  // 教育・サイエンス (ED-29 〜 ED-35: 7点)
  // =========================================================================

  'edu-i3-math-omega': new SvgAnimationProfile({
    hoverLabelJa: 'オメガ記号が一筆書きの軌跡を描きながら物理定数の美しさを示す',
    clickLabelJa: '電気抵抗オメガ演算',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      1: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'path',
          {
            d: 'M4.2 19.6H9.2L7.8 17.4A7.4 7.4 0 1 1 16.2 17.4L14.8 19.6H19.8',
            pathLength: 100,
          },
          'stroke'
        ),
        motion: { hover: 'growthLineDraw', click: 'growthLineDraw', origin: 'self' },
      },
    ],
  }),

  'edu-i3-geo-earth': new SvgAnimationProfile({
    hoverLabelJa: '台座とアームを固定したまま地球儀の経線が立体的に滑らか自転する',
    clickLabelJa: '地球儀スピン回転',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'viewbox' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M12.4 3.4A6.2 6.2 0 0 1 12.4 15.8' }),
        motion: { hover: 'globeSpinMeridian1', click: 'globeSpinMeridian1', origin: 'viewbox' },
        strokeScale: 0.9,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M12.4 3.4A6.2 6.2 0 0 1 12.4 15.8' }),
        motion: { hover: 'globeSpinMeridian2', click: 'globeSpinMeridian2', origin: 'viewbox' },
        strokeScale: 0.9,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M12.4 3.4A6.2 6.2 0 0 1 12.4 15.8' }),
        motion: { hover: 'globeSpinMeridian3', click: 'globeSpinMeridian3', origin: 'viewbox' },
        strokeScale: 0.9,
      },
    ],
  }),

  'edu-i3-study-notebook': new SvgAnimationProfile({
    hoverLabelJa: '右上のペン先が滑らかに筆記モーションを描いて演習記録を進める',
    clickLabelJa: '学習ノート追記完了',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'pencilWriteMove', click: 'pencilWriteMove', origin: 'bottomLeft' },
    },
  }),

  'edu-i3-twin-tubes': new SvgAnimationProfile({
    hoverLabelJa: '2本のガラス試験管の試薬が交互に泡立ち化学反応を示す',
    clickLabelJa: '比較化学反応テスト',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'bottom', delay: 0 },
      1: { hover: 'flaskLiquidBoil', click: 'flaskLiquidBoil', origin: 'bottom', delay: 1 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 8, cy: 11.4, r: 0.65 }, 'solidFill'),
        motion: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', origin: 'self', delay: 0 },
      },
      {
        node: new SvgPrimitiveNode('circle', { cx: 16, cy: 9.8, r: 0.65 }, 'solidFill'),
        motion: { hover: 'flaskBubbleRise', click: 'flaskBubbleRise', origin: 'self', delay: 1 },
      },
    ],
  }),

  'edu-i3-set-square': new SvgAnimationProfile({
    hoverLabelJa: '直角三角定規全体が一体で精密に位置合わせの揺らぎを見せる',
    clickLabelJa: '幾何学作図スナップ',
    clickId: 'pop',
    contentMotion: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'bottomLeft' },
  }),

  'edu-i3-diploma-cert': new SvgAnimationProfile({
    hoverLabelJa: '資格ディプロマ証書の認定メダルが輝きリボンが軽やかに揺れる',
    clickLabelJa: '学位・資格認定証発行',
    clickId: 'pulseBurst',
    nodeMotions: {
      3: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'self' },
      4: { hover: 'ribbonFlutterL', click: 'ribbonFlutterL', origin: 'top' },
    },
  }),

  'edu-i3-planet-orbit': new SvgAnimationProfile({
    hoverLabelJa: '2つの惑星と公転軌道が中心恒星の周囲を滑らかに周回する',
    clickLabelJa: '惑星公転シミュレーション',
    clickId: 'spinFull',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'viewbox' },
      2: { hover: 'spinCw', click: 'spinCwOnce', origin: 'viewbox' },
      3: { hover: 'spinCw', click: 'spinCwOnce', origin: 'viewbox' },
      4: { hover: 'spinCw', click: 'spinCwOnce', origin: 'viewbox' },
      5: { hover: 'spinCw', click: 'spinCwOnce', origin: 'viewbox' },
    },
  }),

  // =========================================================================
  // 生活・フード (LF-29 〜 LF-35: 7点)
  // =========================================================================

  'life-i3-chef-hat': new SvgAnimationProfile({
    hoverLabelJa: 'コック帽が軽快に弾み美味しい調理の始まりを演出する',
    clickLabelJa: 'おすすめレシピ開始',
    clickId: 'pop',
    contentMotion: { hover: 'gradCapToss', click: 'gradCapToss', origin: 'bottom' },
  }),

  'life-i3-microwave': new SvgAnimationProfile({
    hoverLabelJa: '庫内窓が温かく発光し中央のマイクロ波ラインがゆらゆら加熱する',
    clickLabelJa: 'レンジ温めスタート',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
    },
  }),

  'life-i3-refrigerator': new SvgAnimationProfile({
    hoverLabelJa: '庫内全体がクールに淡く光り冷蔵・冷凍キープ状態を示す',
    clickLabelJa: '冷蔵ドア温度チェック',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self', delay: 0 },
      4: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self', delay: 1 },
    },
  }),

  'life-i3-cooling-fan': new SvgAnimationProfile({
    hoverLabelJa: '4枚の扇風機ブレードが中心軸まわりで滑らかに連続回転する',
    clickLabelJa: 'ターボ送風ブースト回転',
    clickId: 'spinFull',
    nodeMotions: {
      1: { hover: 'spinCw', click: 'spinCwOnce', origin: 'viewbox' },
      2: { hover: 'spinCw', click: 'spinCwOnce', origin: 'viewbox' },
      3: { hover: 'spinCw', click: 'spinCwOnce', origin: 'viewbox' },
      4: { hover: 'spinCw', click: 'spinCwOnce', origin: 'viewbox' },
    },
  }),

  'life-i3-shower-head': new SvgAnimationProfile({
    hoverLabelJa: 'ノズルから4筋の温かいシャワー水滴が時間差で心地よく降り注ぐ',
    clickLabelJa: 'レインシャワー吐水',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'rainFall', click: 'rainFall', origin: 'top', delay: 0 },
      4: { hover: 'rainFall', click: 'rainFall', origin: 'top', delay: 1 },
      5: { hover: 'rainFall', click: 'rainFall', origin: 'top', delay: 2 },
      6: { hover: 'rainFall', click: 'rainFall', origin: 'top', delay: 3 },
    },
  }),

  'life-i3-sweet-donut': new SvgAnimationProfile({
    hoverLabelJa: 'ドーナツ全体がころんと回転しながら楽しげに弾む',
    clickLabelJa: 'カフェスイーツ選択ポップ',
    hoverId: 'bounce',
    clickId: 'spinFull',
    contentMotion: { hover: 'swing', click: 'spinCwOnce', origin: 'viewbox' },
  }),

  'life-i3-cake-slice': new SvgAnimationProfile({
    hoverLabelJa: 'ショートケーキ全体がふわりと弾みトップの苺に甘い輝きが灯る',
    clickLabelJa: 'デザート注文ポップ',
    clickId: 'pop',
    contentMotion: { hover: 'cartBounceLoad', click: 'cartBounceLoad', origin: 'bottom' },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 10.6, cy: 7.4, r: 0.7, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed },
          'customFill'
        ),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
      },
    ],
  }),
};
