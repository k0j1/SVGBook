import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第3弾キュレーション（EC・ショッピング / メディア / 通信 / SNS：計24点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_PACK3_BIZ_MEDIA_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // EC・ショッピング (EC-30 〜 EC-36: 7点)
  // =========================================================================

  'ec-i3-hand-coins': new SvgAnimationProfile({
    hoverLabelJa: '2枚のコインが手のひらへ軽やかに弾みながら手渡し決済を表す',
    clickLabelJa: 'チップ・お釣り決済完了',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
    },
  }),

  'ec-i3-shipping-weight': new SvgAnimationProfile({
    hoverLabelJa: '計量ウェイトがどっしりと着地バウンドして配送重量計測を表す',
    clickLabelJa: '梱包重量スケール確定',
    clickId: 'pop',
    contentMotion: { hover: 'cartBounceLoad', click: 'cartBounceLoad', origin: 'bottom' },
  }),

  'ec-i3-package-plus': new SvgAnimationProfile({
    hoverLabelJa: '右下のプラス記号が弾んで新規在庫パッケージの入庫を示す',
    clickLabelJa: '在庫パッケージ入庫登録',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'snsFollowPlusPop', click: 'snsFollowPlusPop', origin: 'self' },
    },
  }),

  'ec-i3-dollar-badge': new SvgAnimationProfile({
    hoverLabelJa: 'スカロップ紋章全体が光り輝きドル価格バッジを際立たせる',
    clickLabelJa: '外貨プレミアム価格確定',
    clickId: 'pulseBurst',
    contentMotion: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'viewbox' },
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'ec-i3-bank-landmark': new SvgAnimationProfile({
    hoverLabelJa: '4本の列柱が左から順に揺らぎ格式ある金融バンクの信頼感を演出する',
    clickLabelJa: '銀行振込窓口アクセス',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'growY', click: 'growY', origin: 'bottom', delay: 0 },
      3: { hover: 'growY', click: 'growY', origin: 'bottom', delay: 1 },
      4: { hover: 'growY', click: 'growY', origin: 'bottom', delay: 2 },
      5: { hover: 'growY', click: 'growY', origin: 'bottom', delay: 3 },
    },
  }),

  'ec-i3-warehouse': new SvgAnimationProfile({
    hoverLabelJa: '倉庫シャッター内の在庫棚ラインが順に点灯してフルフィルメント稼働を表す',
    clickLabelJa: '物流拠点から出荷手配',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 0 },
      4: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
    },
  }),

  'ec-i3-ticket-check': new SvgAnimationProfile({
    hoverLabelJa: '電子チケット中央の確認チェックが鮮やかな緑色で一筆書きされる',
    clickLabelJa: '入場チケットもぎり認証',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'path',
          {
            d: 'M9 12.2L11.1 14.3L15.4 9.8',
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

  // =========================================================================
  // メディア・音響 (MD-31 〜 MD-36: 6点)
  // =========================================================================

  'media-i3-volume-mute': new SvgAnimationProfile({
    hoverLabelJa: '右側の×マークが点滅してスピーカー消音ミュート状態を強調する',
    clickLabelJa: 'ミュート消音トグル',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'media-i3-skip-next': new SvgAnimationProfile({
    hoverLabelJa: '再生トライアングルが右方向へ滑らかにスライドして次曲へ送る',
    clickLabelJa: '次のトラックへスキップ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
      1: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
    },
  }),

  'media-i3-skip-prev': new SvgAnimationProfile({
    hoverLabelJa: '再生トライアングルが左方向へ滑らかにスライドして前曲へ戻る',
    clickLabelJa: '前のトラックへ頭出し',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
      1: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
    },
  }),

  'media-i3-airplay': new SvgAnimationProfile({
    hoverLabelJa: '下部の投影トライアングルがスクリーンへ上向きに浮かび上がる',
    clickLabelJa: 'ワイヤレス画面キャスト開始',
    clickId: 'launch',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom' },
    },
  }),

  'media-i3-waveform': new SvgAnimationProfile({
    hoverLabelJa: '5本の音声波形バーが声の抑揚のようにリズミカルに伸縮する',
    clickLabelJa: 'ボイス波形収録パルス',
    clickId: 'pulseBurst',
    nodeMotions: {
      1: { hover: 'eqBarA', click: 'eqBarA', origin: 'self', delay: 0 },
      2: { hover: 'eqBarB', click: 'eqBarB', origin: 'self', delay: 1 },
      3: { hover: 'eqBarC', click: 'eqBarC', origin: 'self', delay: 0 },
      4: { hover: 'eqBarB', click: 'eqBarB', origin: 'self', delay: 2 },
      5: { hover: 'eqBarA', click: 'eqBarA', origin: 'self', delay: 1 },
    },
  }),

  'media-i3-boombox': new SvgAnimationProfile({
    hoverLabelJa: '左右のツインウーファーが重低音ビートに合わせて力強く振動する',
    clickLabelJa: 'ステレオ重低音ブースト',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'speakerThump', click: 'speakerThump', origin: 'self', delay: 0 },
      4: { hover: 'speakerThump', click: 'speakerThump', origin: 'self', delay: 1 },
    },
  }),

  // =========================================================================
  // 通信・連絡 (CM-30 〜 CM-35: 6点)
  // =========================================================================

  'comm-i3-phone-missed': new SvgAnimationProfile({
    hoverLabelJa: '受話器が着信振動しながら右上の跳ね返り矢印が点滅通知する',
    clickLabelJa: '不在着信リダイヤル確認',
    clickId: 'ring',
    nodeMotions: {
      0: { hover: 'phoneRingVib', click: 'phoneRingVib', origin: 'self' },
      1: { hover: 'phoneRingVib', click: 'phoneRingVib', origin: 'self' },
      2: { hover: 'minusBlink', click: 'minusBlink', origin: 'self' },
    },
  }),

  'comm-i3-mail-open': new SvgAnimationProfile({
    hoverLabelJa: '開封済み封筒の奥から新着メッセージレターがふわりと顔を出す',
    clickLabelJa: 'メール本文プレビュー',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'envelopeBodySettle', click: 'envelopeBodySettle', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M8.2 9.4H15.8M9.4 12H14.6' }),
        motion: { hover: 'envelopeLetterRise', click: 'envelopeLetterRise', origin: 'bottom' },
        strokeScale: 0.85,
      },
    ],
  }),

  'comm-i3-reply-all': new SvgAnimationProfile({
    hoverLabelJa: '二重の左向き矢じりが時間差で軽やかに左へスライドして全員返信を示す',
    clickLabelJa: '全員へ一斉返信送信',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'slideLeft', click: 'slideLeft', origin: 'self', delay: 0 },
      2: { hover: 'slideLeft', click: 'slideLeft', origin: 'self', delay: 1 },
    },
  }),

  'comm-i3-share-nodes': new SvgAnimationProfile({
    hoverLabelJa: '3つの共有ノードが中央から上下へと波紋のように脈打って拡散を示す',
    clickLabelJa: 'マルチチャネル共有発信',
    clickId: 'pulseBurst',
    nodeMotions: {
      1: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      6: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 0 },
      0: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      5: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 1 },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
      7: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self', delay: 2 },
    },
  }),

  'comm-i3-bell-mute': new SvgAnimationProfile({
    hoverLabelJa: '赤い斜めスラッシュが引かれ通知ベルを静かにサイレント消音する',
    clickLabelJa: '通知ミュート切替',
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

  'comm-i3-contact-card': new SvgAnimationProfile({
    hoverLabelJa: 'プロフィールカード全体が軽やかに浮かびアバターを強調する',
    clickLabelJa: '連絡先詳細カード表示',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      3: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'self' },
    },
  }),

  // =========================================================================
  // SNS・ソーシャル (SN-32 〜 SN-36: 5点)
  // =========================================================================

  'social-i3-verified-badge': new SvgAnimationProfile({
    hoverLabelJa: '公式認証バッジ中央のチェックが鮮やかに描かれ信頼を証明する',
    clickLabelJa: '公式認証バッジ確認',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
      2: { hover: 'checkBaseHide', click: 'checkBaseHide', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'path',
          {
            d: 'M8.6 12.2L11 14.6L15.8 9.6',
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

  'social-i3-trend-flame': new SvgAnimationProfile({
    hoverLabelJa: '二重のバズ炎が勢いよくゆらめき急上昇トレンドの熱気を表す',
    clickLabelJa: '急上昇トレンドヒートアップ',
    clickId: 'pulseBurst',
    contentMotion: { hover: 'flameFlicker', click: 'flameFlicker', origin: 'bottom' },
    nodeMotions: {
      2: { hover: 'lampGlow', click: 'lampGlow', origin: 'bottom' },
    },
  }),

  'social-i3-thread-chat': new SvgAnimationProfile({
    hoverLabelJa: '前面と背面の吹き出しが交互に弾んで活発なスレッド返信を表す',
    clickLabelJa: 'スレッド討論を開く',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self', delay: 0 },
      1: { hover: 'liftUpLoop', click: 'liftUp', origin: 'self', delay: 0 },
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
    },
  }),

  'social-i3-emoji-plus': new SvgAnimationProfile({
    hoverLabelJa: '右上のプラス記号が弾んで新しいリアクション絵文字の追加を誘う',
    clickLabelJa: 'リアクション絵文字追加',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      5: { hover: 'snsFollowPlusPop', click: 'snsFollowPlusPop', origin: 'self' },
    },
  }),

  'social-i3-bio-link': new SvgAnimationProfile({
    hoverLabelJa: '左右のリンク環が中央バーへ引き寄せられURL接続の結束を示す',
    clickLabelJa: 'プロフィールリンク複製',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
      2: { hover: 'slideLeft', click: 'slideLeft', origin: 'self' },
    },
  }),
};
