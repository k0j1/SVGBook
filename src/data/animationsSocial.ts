import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * SNS・ソーシャルカテゴリー（12点）の固有アニメーション定義。
 * 各SNSサービスの特徴的な操作感や、いいね・高評価・リポスト・フォロー等の
 * リアクション表現をSVGパーツ単位で忠実に演出する。
 */
export const SOCIAL_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  'sns-x-post': new SvgAnimationProfile({
    hoverLabelJa: '交差するXラインへ光線が走る',
    clickLabelJa: 'ポスト発信フラッシュ',
    nodeMotions: {
      0: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M6.8 4.2L17.2 19.8', pathLength: 100 }),
        motion: { hover: 'circuitPulse', click: 'circuitPulse', delay: 0 },
        strokeScale: 0.8,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M19.2 4.2L4.8 19.8', pathLength: 100 }),
        motion: { hover: 'circuitPulse', click: 'circuitPulse', delay: 1 },
        strokeScale: 0.8,
      },
    ],
  }),
  'sns-instagram': new SvgAnimationProfile({
    hoverLabelJa: 'カメラレンズがシャッターを切ってフラッシュ点灯',
    clickLabelJa: 'シャッタースナップ＆閃光',
    nodeMotions: {
      2: { hover: 'apertureSnap', click: 'apertureSnap', origin: 'self' },
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 1 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 17.2, y1: 4.5, x2: 17.2, y2: 5.3 }),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'self', delay: 1 },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('line', { x1: 19.5, y1: 6.8, x2: 18.7, y2: 6.8 }),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'self', delay: 1 },
        strokeScale: 0.72,
      },
    ],
  }),
  'sns-youtube': new SvgAnimationProfile({
    hoverLabelJa: '再生ボタンが脈打って動画ストリーム波紋を放つ',
    clickLabelJa: '動画再生パルス起動',
    nodeMotions: {
      2: { hover: 'heartbeat', click: 'heartbeat', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 4.6 }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self' },
        strokeScale: 0.65,
      },
    ],
  }),
  'sns-line-chat': new SvgAnimationProfile({
    hoverLabelJa: 'トーク内の3ドットが順番に弾んで入力中を表現',
    clickLabelJa: 'トーク返信ウェーブ',
    nodeMotions: {
      2: { hover: 'typingDotBounce', click: 'typingDotBounce', origin: 'self', delay: 0 },
      3: { hover: 'typingDotBounce', click: 'typingDotBounce', origin: 'self', delay: 1 },
      4: { hover: 'typingDotBounce', click: 'typingDotBounce', origin: 'self', delay: 2 },
    },
  }),
  'sns-tiktok': new SvgAnimationProfile({
    hoverLabelJa: 'ビートに合わせて音符が弾みリズム弧が浮かぶ',
    clickLabelJa: 'ショート動画ビートドロップ',
    nodeMotions: {
      0: { hover: 'speakerThump', click: 'speakerThump', origin: 'self' },
      1: { hover: 'speakerThump', click: 'speakerThump', origin: 'bottom' },
      2: { hover: 'swing', click: 'swing', origin: 'left' },
      3: { hover: 'swing', click: 'swing', origin: 'left', delay: 1 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M17.2 12.2A3.2 3.2 0 0 1 19.6 10.8' }),
        motion: { hover: 'motionSplashUp', click: 'motionSplashUp', origin: 'self' },
        strokeScale: 0.72,
      },
    ],
  }),
  'sns-facebook': new SvgAnimationProfile({
    hoverLabelJa: '端正なfエンブレムが穏やかに発光する',
    clickLabelJa: 'フィード更新グロウ',
    nodeMotions: {
      0: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
      2: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
      3: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M6.2 6.2H11.2', pathLength: 100 }),
        motion: { hover: 'circuitPulse', click: 'circuitPulse', delay: 0 },
        strokeScale: 0.65,
      },
    ],
  }),
  'sns-like-heart': new SvgAnimationProfile({
    hoverLabelJa: '紅色のいいねハートが弾けて祝福の光線が広がる',
    clickLabelJa: 'いいねリアクションバースト',
    nodeMotions: {
      0: { hover: 'checkBaseHide', click: 'checkBaseHide' },
      1: { hover: 'checkBaseHide', click: 'checkBaseHide' },
    },
    overlayNodes: [
      // 鮮やかに弾けるローズレッドの塗りハート
      {
        node: new SvgPrimitiveNode(
          'path',
          {
            d: 'M12 19.6C12 19.6 4.4 14.8 4.4 9.5A4.2 4.2 0 0 1 12 7A4.2 4.2 0 0 1 19.6 9.5C19.6 14.8 12 19.6 12 19.6Z',
            fill: GLOBAL_THEME.svgMotifColors.snsLikeRed,
            opacity: 0.92,
          },
          'customFill'
        ),
        motion: { hover: 'snsLikePop', click: 'snsLikePop', origin: 'self' },
      },
      // ローズレッドの輪郭ハート
      {
        node: new SvgPrimitiveNode(
          'path',
          {
            d: 'M12 19.6C12 19.6 4.4 14.8 4.4 9.5A4.2 4.2 0 0 1 12 7A4.2 4.2 0 0 1 19.6 9.5C19.6 14.8 12 19.6 12 19.6Z',
            stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed,
          },
          'customStroke'
        ),
        motion: { hover: 'snsLikePop', click: 'snsLikePop', origin: 'self' },
        strokeScale: 1,
      },
      // 6方向へ弾ける祝福の放射スパーク
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 6.2, y1: 4.8, x2: 4.8, y2: 3.3, stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed },
          'customStroke'
        ),
        motion: { hover: 'snsLikeRay', click: 'snsLikeRay', origin: 'viewbox', delay: 0 },
        strokeScale: 0.85,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 17.8, y1: 4.8, x2: 19.2, y2: 3.3, stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed },
          'customStroke'
        ),
        motion: { hover: 'snsLikeRay', click: 'snsLikeRay', origin: 'viewbox', delay: 0 },
        strokeScale: 0.85,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 3.1, y1: 11.2, x2: 1.5, y2: 11.2, stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed },
          'customStroke'
        ),
        motion: { hover: 'snsLikeRay', click: 'snsLikeRay', origin: 'viewbox', delay: 1 },
        strokeScale: 0.85,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 20.9, y1: 11.2, x2: 22.5, y2: 11.2, stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed },
          'customStroke'
        ),
        motion: { hover: 'snsLikeRay', click: 'snsLikeRay', origin: 'viewbox', delay: 1 },
        strokeScale: 0.85,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 6.2, y1: 17.8, x2: 4.7, y2: 19.1, stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed },
          'customStroke'
        ),
        motion: { hover: 'snsLikeRay', click: 'snsLikeRay', origin: 'viewbox', delay: 1 },
        strokeScale: 0.85,
      },
      {
        node: new SvgPrimitiveNode(
          'line',
          { x1: 17.8, y1: 17.8, x2: 19.3, y2: 19.1, stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed },
          'customStroke'
        ),
        motion: { hover: 'snsLikeRay', click: 'snsLikeRay', origin: 'viewbox', delay: 1 },
        strokeScale: 0.85,
      },
    ],
  }),
  'sns-thumbs-up': new SvgAnimationProfile({
    hoverLabelJa: '親指が軽快に跳ね上がって高評価スパークが光る',
    clickLabelJa: 'グッド高評価ポップ',
    nodeMotions: {
      0: { hover: 'snsThumbPop', click: 'snsThumbPop', origin: 'bottomLeft' },
      2: { hover: 'snsThumbPop', click: 'snsThumbPop', origin: 'bottomLeft' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 11.6, y1: 2.8, x2: 11.6, y2: 1.5 }),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'self', delay: 1 },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('line', { x1: 15.4, y1: 4.2, x2: 16.4, y2: 3.1 }),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'self', delay: 1 },
        strokeScale: 0.72,
      },
      {
        node: new SvgPrimitiveNode('line', { x1: 8.6, y1: 4.4, x2: 7.7, y2: 3.4 }),
        motion: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'self', delay: 1 },
        strokeScale: 0.72,
      },
    ],
  }),
  'sns-repost': new SvgAnimationProfile({
    hoverLabelJa: '循環矢印が180度くるりと回転して拡散を表現',
    clickLabelJa: 'リポスト循環スピン',
    contentMotion: {
      hover: 'snsRepostSpin',
      click: 'snsRepostSpin',
      origin: 'viewbox',
    },
  }),
  'sns-hashtag': new SvgAnimationProfile({
    hoverLabelJa: '4本のラインをトレンド光線が順に走査する',
    clickLabelJa: 'トレンドタグハイライト',
    nodeMotions: {
      0: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self', delay: 0 },
      1: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self', delay: 1 },
      2: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self', delay: 2 },
      3: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self', delay: 3 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M4.5 9.2H19.5', pathLength: 100 }),
        motion: { hover: 'prismRayOut', click: 'prismRayOut', delay: 0 },
        strokeScale: 0.9,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M4.5 14.8H19.5', pathLength: 100 }),
        motion: { hover: 'prismRayOut', click: 'prismRayOut', delay: 1 },
        strokeScale: 0.9,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M10.2 4L8.2 20', pathLength: 100 }),
        motion: { hover: 'prismRayOut', click: 'prismRayOut', delay: 2 },
        strokeScale: 0.9,
      },
      {
        node: new SvgPrimitiveNode('path', { d: 'M15.8 4L13.8 20', pathLength: 100 }),
        motion: { hover: 'prismRayOut', click: 'prismRayOut', delay: 3 },
        strokeScale: 0.9,
      },
    ],
  }),
  'sns-mention-at': new SvgAnimationProfile({
    hoverLabelJa: 'アットマークの外周弧に沿ってメンション通知が走る',
    clickLabelJa: 'メンション軌道トレース',
    nodeMotions: {
      0: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
      1: { hover: 'bulbIgnite', click: 'bulbIgnite', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', {
          d: 'M15.6 8.4V13.2A2.4 2.4 0 0 0 20.4 13.2V12A8.4 8.4 0 1 0 16.4 19.2',
          pathLength: 100,
        }),
        motion: { hover: 'circuitPulse', click: 'circuitPulse', delay: 0 },
        strokeScale: 0.9,
      },
    ],
  }),
  'sns-follow-user': new SvgAnimationProfile({
    hoverLabelJa: 'プラス記号が弾んで回転し緑のフォロー完了波紋が広がる',
    clickLabelJa: 'フォロー追加ポップ＆完了リング',
    nodeMotions: {
      3: { hover: 'snsFollowPlusPop', click: 'snsFollowPlusPop', origin: 'self' },
      4: { hover: 'snsFollowPlusPop', click: 'snsFollowPlusPop', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 18.2, cy: 11.3, r: 3.6, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen },
          'customStroke'
        ),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self', delay: 1 },
        strokeScale: 0.72,
      },
    ],
  }),
};
