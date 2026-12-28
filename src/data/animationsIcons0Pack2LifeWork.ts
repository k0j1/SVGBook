import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第2弾キュレーション（ビジネス・分析 / 医療・ヘルスケア / 教育・学習 / 生活・フード：計35点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_PACK2_LIFE_WORK_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // ビジネス・分析 (BZ-22 〜 BZ-29: 8点)
  // =========================================================================

  'biz-i2-candlestick': new SvgAnimationProfile({
    hoverLabelJa: '2本のローソク足バーが相場の上下に合わせて交互に伸縮する',
    clickLabelJa: 'チャート更新リアルタイム描画',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'barRiseLoop', click: 'growY', origin: 'bottom', delay: 0 },
      4: { hover: 'barRiseLoop', click: 'growY', origin: 'bottom', delay: 0 },
      1: { hover: 'barRiseLoop', click: 'growY', origin: 'bottom', delay: 2 },
      6: { hover: 'barRiseLoop', click: 'growY', origin: 'bottom', delay: 2 },
    },
  }),

  'biz-i2-area-report': new SvgAnimationProfile({
    hoverLabelJa: 'エリアグラフの面積と頂点ポイントが成長曲線を描き出す',
    clickLabelJa: '業績レポート指標更新',
    clickId: 'draw',
    nodeMotions: {
      0: { hover: 'growY', click: 'growY', origin: 'bottom' },
      2: { hover: 'growthLineDraw', click: 'growthLineDraw', origin: 'left' },
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
  }),

  'biz-i2-yen-invoice': new SvgAnimationProfile({
    hoverLabelJa: '領収伝票の中央で日本円シンボルが明瞭に浮かび上がる',
    clickLabelJa: '円建て伝票発行プリント',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
      3: { hover: 'receiptPrintLine', click: 'receiptPrintLine', origin: 'left' },
    },
  }),

  'biz-i2-project-folder': new SvgAnimationProfile({
    hoverLabelJa: 'フォルダ内の3本のカンバン進捗バーが順に伸びてタスク消化を示す',
    clickLabelJa: 'プロジェクト進捗同期',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'barRiseLoop', click: 'growY', origin: 'top', delay: 0 },
      3: { hover: 'barRiseLoop', click: 'growY', origin: 'top', delay: 1 },
      4: { hover: 'barRiseLoop', click: 'growY', origin: 'top', delay: 2 },
    },
  }),

  'biz-i2-spline-metric': new SvgAnimationProfile({
    hoverLabelJa: '成長トレンドと同様に滑らかな曲線グラフと到達点を一筆で描き上げる',
    clickLabelJa: '曲線トレンドライブ描画',
    nodeMotions: {
      0: { hover: 'growthAreaReveal', click: 'growthAreaReveal', origin: 'bottom' },
      2: { hover: 'checkBaseHide', click: 'checkBaseHide' },
      3: { hover: 'checkBaseHide', click: 'checkBaseHide' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', {
          d: 'M6.8 16.2C7.4 13.6 8.6 8.8 11 8.8C13 8.8 13.2 12 15.2 12C17.4 12 19 7.6 19.8 5.2',
          pathLength: 100,
        }),
        motion: { hover: 'growthLineDraw', click: 'growthLineDraw' },
        strokeScale: 1,
      },
      {
        node: new SvgPrimitiveNode('circle', { cx: 19.8, cy: 5.2, r: 1.1, pathLength: 100 }, 'solidFill'),
        motion: { hover: 'growthArrowHead', click: 'growthArrowHead' },
        strokeScale: 1,
      },
    ],
  }),

  'biz-i2-org-network': new SvgAnimationProfile({
    hoverLabelJa: '成長トレンドと同様に相関ネットワークの経路と各ノードを順番に描き上げる',
    clickLabelJa: '相関ネットワークライブ描画',
    nodeMotions: {
      0: { hover: 'growthAreaReveal', click: 'growthAreaReveal', origin: 'bottom' },
      1: { hover: 'growthAreaReveal', click: 'growthAreaReveal', origin: 'bottom' },
      2: { hover: 'growthAreaReveal', click: 'growthAreaReveal', origin: 'bottom' },
      4: { hover: 'checkBaseHide', click: 'checkBaseHide' },
      5: { hover: 'checkBaseHide', click: 'checkBaseHide' },
      6: { hover: 'checkBaseHide', click: 'checkBaseHide' },
      7: { hover: 'checkBaseHide', click: 'checkBaseHide' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', {
          d: 'M11 14.4L14.4 12.8M15 10.4L13.2 7.8M14 5.8L19.8 4.4',
          pathLength: 100,
        }),
        motion: { hover: 'growthLineDraw', click: 'growthLineDraw' },
        strokeScale: 1,
      },
      {
        node: new SvgPrimitiveNode('path', {
          d: 'M9.2 13.2A2 2 0 1 1 9.19 13.2M16.2 10A2 2 0 1 1 16.19 10M12 4.2A2 2 0 1 1 11.99 4.2',
          pathLength: 100,
        }),
        motion: { hover: 'growthArrowHead', click: 'growthArrowHead' },
        strokeScale: 1,
      },
    ],
  }),

  'biz-i2-e-signature': new SvgAnimationProfile({
    hoverLabelJa: '流麗な筆記体サインが左端から右端まで途切れなく一筆書きで描かれる',
    clickLabelJa: '電子契約サイン一筆署名',
    nodeMotions: {
      0: { hover: 'growthAreaReveal', click: 'growthAreaReveal', origin: 'bottom' },
      1: { hover: 'checkBaseHide', click: 'checkBaseHide' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', {
          d: 'M3.4 16.4C5.4 12.2 8.2 5.4 11.4 4.2C13.2 3.6 13.8 5.8 11.8 8.4C9.6 11.2 6.8 14.4 7.6 16.2C8.4 17.6 11.2 13.4 13 13.2C14.2 13 13.8 16.2 15.4 16.2C16.6 16.2 17.4 14.4 18.4 14.6C19.2 14.8 19.8 16.2 20.6 16.2',
          pathLength: 100,
        }),
        motion: { hover: 'growthLineDraw', click: 'growthLineDraw' },
        strokeScale: 1,
      },
    ],
  }),

  'biz-i2-biz-luggage': new SvgAnimationProfile({
    hoverLabelJa: 'ブリーフケースがコンベアの上を軽快にスライド移動する',
    clickLabelJa: '出張手荷物ピックアップ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'slideRight', click: 'slideRight', origin: 'bottom' },
      1: { hover: 'slideRight', click: 'slideRight', origin: 'bottom' },
      2: { hover: 'slideRight', click: 'slideRight', origin: 'bottom' },
    },
  }),

  // =========================================================================
  // 医療・ヘルスケア (HL-20 〜 HL-28: 9点)
  // =========================================================================

  'med-i2-pill-bottle': new SvgAnimationProfile({
    hoverLabelJa: '安全キャップが小気味よく浮き上がり処方ボトルをアピールする',
    clickLabelJa: '処方薬ボトル開封ポップ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'giftLidPop', click: 'giftLidPop', origin: 'bottom' },
      3: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'med-i2-wheelchair-care': new SvgAnimationProfile({
    hoverLabelJa: '大きな主輪と前輪が滑らかに回転しスムーズな移動介助を表す',
    clickLabelJa: '車椅子前進スムーズ移動',
    hoverId: 'cruiseRight',
    clickId: 'driveThroughRight',
    nodeMotions: {
      1: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
      2: { hover: 'wheelRoll', click: 'wheelRoll', origin: 'self' },
    },
  }),

  'med-i2-respiratory-lungs': new SvgAnimationProfile({
    hoverLabelJa: '左右の肺葉が深い呼吸に合わせてゆったりと膨らみ収縮する',
    clickLabelJa: '深呼吸リラックスパルス',
    hoverId: 'pulse',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'heartbeat', origin: 'right' },
      2: { hover: 'heartbeat', click: 'heartbeat', origin: 'right' },
      1: { hover: 'heartbeat', click: 'heartbeat', origin: 'left' },
      3: { hover: 'heartbeat', click: 'heartbeat', origin: 'left' },
    },
  }),

  'med-i2-dental-care': new SvgAnimationProfile({
    hoverLabelJa: '白い歯のエナメル質が艶やかに光り右上で四芒星がキランと輝く',
    clickLabelJa: '白い歯キラン輝きフラッシュ',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'toothEnamelSheen', click: 'toothEnamelSheen', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'path',
          {
            d: 'M17.8 2.4L18.6 4.4L20.6 5.2L18.6 6L17.8 8L17 6L15 5.2L17 4.4Z',
            fill: GLOBAL_THEME.svgMotifColors.warningYellowFill,
          },
          'customFill'
        ),
        motion: { hover: 'toothGleamStar', click: 'toothGleamStar', origin: 'self', delay: 0 },
      },
      {
        node: new SvgPrimitiveNode(
          'path',
          {
            d: 'M6.2 6.2L6.7 7.4L7.9 7.9L6.7 8.4L6.2 9.6L5.7 8.4L4.5 7.9L5.7 7.4Z',
            fill: GLOBAL_THEME.svgMotifColors.warningYellowFill,
          },
          'customFill'
        ),
        motion: { hover: 'toothGleamStar', click: 'toothGleamStar', origin: 'self', delay: 2 },
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M7.2 8.2C7.4 6.8 8.4 6.2 9.8 6.4' }),
        motion: { hover: 'toothEnamelSheen', click: 'toothEnamelSheen', origin: 'self' },
        strokeScale: 0.72,
      },
    ],
  }),

  'med-i2-cardio-heart': new SvgAnimationProfile({
    hoverLabelJa: 'ハートが規則正しく鼓動し赤い心電図パルスラインが走る',
    clickLabelJa: '心拍バイタル測定完了',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      1: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'left' },
    },
  }),

  'med-i2-muscle-fitness': new SvgAnimationProfile({
    hoverLabelJa: '力こぶのラインがきゅっと引き締まりエネルギッシュに弾む',
    clickLabelJa: 'ワークアウト達成ガッツ',
    hoverId: 'bounce',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'bottom' },
      3: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
    },
  }),

  'med-i2-healthy-salad': new SvgAnimationProfile({
    hoverLabelJa: 'ボウルに盛られた新鮮野菜の葉がふわりと弾み瑞々しさを演出する',
    clickLabelJa: 'ヘルシー栄養チャージ',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom' },
      3: { hover: 'leafRustle', click: 'leafRustle', origin: 'bottom', delay: 1 },
    },
  }),

  'med-i2-heart-care': new SvgAnimationProfile({
    hoverLabelJa: 'ハートがやさしく鼓動し心のケアと回復の温もりを伝える',
    clickLabelJa: 'メンタルケア応援パルス',
    hoverId: 'pulse',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'top' },
    },
  }),

  'med-i2-walk-health': new SvgAnimationProfile({
    hoverLabelJa: '左右の足跡がトコトコと交互に踏み出してウォーキングを刻む',
    clickLabelJa: '歩数目標クリアステップ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'pawStepA', click: 'pawStepA', origin: 'self' },
      2: { hover: 'pawStepA', click: 'pawStepA', origin: 'self' },
      1: { hover: 'pawStepB', click: 'pawStepB', origin: 'self' },
      3: { hover: 'pawStepB', click: 'pawStepB', origin: 'self' },
    },
  }),

  // =========================================================================
  // 教育・学習 (ED-20 〜 ED-28: 9点)
  // =========================================================================

  'edu-i2-book-complete': new SvgAnimationProfile({
    hoverLabelJa: '見開きテキストの横で緑の履修チェックマークが鮮やかに描かれる',
    clickLabelJa: '単元学習コンプリート',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self' },
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'edu-i2-university-hall': new SvgAnimationProfile({
    hoverLabelJa: '本館の時計窓とエントランスが凛と輝きキャンパスの威厳を表す',
    clickLabelJa: 'キャンパス案内オープン',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      4: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
  }),

  'edu-i2-math-pi': new SvgAnimationProfile({
    hoverLabelJa: 'スクエア枠の中で円周率πのラインが美しく一筆描画される',
    clickLabelJa: '数式定数フォーカス',
    clickId: 'draw',
    nodeMotions: {
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'edu-i2-spiral-binder': new SvgAnimationProfile({
    hoverLabelJa: 'リング綴じノートの背リングが軽やかに弾みページ開きを誘う',
    clickLabelJa: '学習ノート新規作成',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'faderSlideA', click: 'faderSlideA', origin: 'left' },
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'top' },
    },
  }),

  'edu-i2-audio-book': new SvgAnimationProfile({
    hoverLabelJa: '表紙の3本音声バーが朗読リズムに合わせて生き生きと上下する',
    clickLabelJa: 'オーディオブック再生開始',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'self', delay: 0 },
      3: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'self', delay: 1 },
      4: { hover: 'barRiseLoop', click: 'barRiseLoop', origin: 'self', delay: 2 },
    },
  }),

  'edu-i2-math-root': new SvgAnimationProfile({
    hoverLabelJa: '平方根ルート記号がシャープなストロークで描き上げられる',
    clickLabelJa: '数式ルート計算実行',
    clickId: 'draw',
    nodeMotions: {
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'left' },
      0: { hover: 'calcDisplayFlash', click: 'calcDisplayFlash', origin: 'self' },
    },
  }),

  'edu-i2-school-pack': new SvgAnimationProfile({
    hoverLabelJa: '通学バックパックが登校のリズムで軽やかに弾みポケットが光る',
    clickLabelJa: 'バックパック通学出発',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom' },
    },
  }),

  'edu-i2-headphones-study': new SvgAnimationProfile({
    hoverLabelJa: 'テキスト表紙のヘッドホン左右パッドが英語音声に合わせて弾む',
    clickLabelJa: 'リスニング音声スタート',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'speakerThump', click: 'speakerThump', origin: 'self', delay: 0 },
      4: { hover: 'speakerThump', click: 'speakerThump', origin: 'self', delay: 1 },
      2: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom' },
    },
  }),

  'edu-i2-lecture-board': new SvgAnimationProfile({
    hoverLabelJa: 'プレゼンスクリーン内の折れ線チャートが滑らかに描かれる',
    clickLabelJa: 'スライド講義スタート',
    clickId: 'draw',
    nodeMotions: {
      4: { hover: 'growthLineDraw', click: 'growthLineDraw', origin: 'left' },
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  // =========================================================================
  // 生活・フード (LF-20 〜 LF-28: 9点)
  // =========================================================================

  'life-i2-popcorn-cup': new SvgAnimationProfile({
    hoverLabelJa: 'バケツの上のもこもこポップコーンがポンポン弾けて飛び出す',
    clickLabelJa: 'ポップコーン弾けポップ',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'dotHop', click: 'dotHop', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 10.2, cy: 2.6, r: 0.9 }, 'solidFill'),
        motion: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom', delay: 0 },
      },
      {
        node: new SvgPrimitiveNode('circle', { cx: 14.6, cy: 2.8, r: 0.85 }, 'solidFill'),
        motion: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom', delay: 2 },
      },
    ],
  }),

  'life-i2-iced-soda': new SvgAnimationProfile({
    hoverLabelJa: 'カップ内の炭酸水面がゆらりと波打ちストローが軽やかに揺れる',
    clickLabelJa: 'アイスソーダしゅわっと爽快',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'waveSway', click: 'waveSway', origin: 'self' },
      3: { hover: 'swing', click: 'swingOnce', origin: 'bottom' },
    },
  }),

  'life-i2-craft-beer': new SvgAnimationProfile({
    hoverLabelJa: 'ジョッキが乾杯するように弾みクリーミーな泡がふっくら躍る',
    clickLabelJa: 'クラフトビール乾杯チアーズ',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom' },
      4: { hover: 'steamRise', click: 'steamRise', origin: 'bottom' },
    },
  }),

  'life-i2-sweet-candy': new SvgAnimationProfile({
    hoverLabelJa: 'ラッピングキャンディが左右にころんと揺れ甘く弾む',
    clickLabelJa: 'スイーツキャンディくるり回転',
    hoverId: 'wiggle',
    clickId: 'spinFull',
    nodeMotions: {
      0: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
      3: { hover: 'flapRight', click: 'flapRight', origin: 'bottomLeft' },
      4: { hover: 'flapLeft', click: 'flapLeft', origin: 'top' },
    },
  }),

  'life-i2-fresh-apple': new SvgAnimationProfile({
    hoverLabelJa: 'フレッシュりんごがみずみずしく揺れ表面のツヤがきらめく',
    clickLabelJa: 'もぎたて果実バウンス',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'swing', click: 'swingOnce', origin: 'bottom' },
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
  }),

  'life-i2-twin-cherries': new SvgAnimationProfile({
    hoverLabelJa: '2粒のさくらんぼが茎を支点に仲良くゆらゆら揺れ合う',
    clickLabelJa: '双子チェリー軽快スイング',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'swing', click: 'swingOnce', origin: 'top', delay: 0 },
      2: { hover: 'swing', click: 'swingOnce', origin: 'top', delay: 0 },
      1: { hover: 'swing', click: 'swingOnce', origin: 'top', delay: 1 },
      3: { hover: 'swing', click: 'swingOnce', origin: 'top', delay: 1 },
      5: { hover: 'leafRustle', click: 'leafRustle', origin: 'left' },
    },
  }),

  'life-i2-floor-lamp': new SvgAnimationProfile({
    hoverLabelJa: 'ランプシェードが温かく灯り下方向へ穏やかな光条が広がる',
    clickLabelJa: 'フロアランプ点灯スイッチ',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'top' },
    },
  }),

  'life-i2-reading-chair': new SvgAnimationProfile({
    hoverLabelJa: '座面クッションがふっくら弾みくつろぎの座り心地を表現する',
    clickLabelJa: 'リラックスチェア腰掛け',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'bottom' },
      1: { hover: 'cartBounceLoad', click: 'cartBounceLoad', origin: 'bottom' },
    },
  }),

  'life-i2-washing-drum': new SvgAnimationProfile({
    hoverLabelJa: '丸窓ドラムの中の水流S字ラインがくるくる軽快に回転する',
    clickLabelJa: '洗濯ドラム高速スピン脱水',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'spinCw', click: 'spinCwOnce', origin: 'self' },
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),
};
