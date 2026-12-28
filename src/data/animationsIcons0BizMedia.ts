import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 題材コレクション（EC・決済 / メディア・音声 / コミュニケーション / SNS：40点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_BIZ_MEDIA_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // EC・決済 (EC-11 〜 EC-20)
  // =========================================================================
  'ec-i0-digital-wallet': new SvgAnimationProfile({
    hoverLabelJa: '留め具フラップが軽快にスライドして残高決済を準備する',
    clickLabelJa: 'ウォレット決済タッチ',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'slideLeft', click: 'slideLeft', origin: 'right' },
      4: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  'ec-i0-product-barcode': new SvgAnimationProfile({
    hoverLabelJa: '赤色レーザーラインがバーコード束を滑らかに読み取る',
    clickLabelJa: 'JANコード読取ピッ',
    clickId: 'pop',
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 3.4, y1: 12, x2: 20.6, y2: 12, stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customStroke'),
        motion: { hover: 'scanBeamY', click: 'scanBeamY', origin: 'viewbox' },
        strokeScale: 0.9,
      },
    ],
  }),

  'ec-i0-package-unbox': new SvgAnimationProfile({
    hoverLabelJa: '左右の段ボールフラップがパタッと開いてお楽しみが弾ける',
    clickLabelJa: '宅配ボックス開封ワクワク',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'flapLeft', click: 'flapLeft', origin: 'right' },
      3: { hover: 'flapRight', click: 'flapRight', origin: 'left' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M12 2.2V4.8M10.7 3.5H13.3', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
        strokeScale: 0.85,
      },
    ],
  }),

  'ec-i0-discount-percent': new SvgAnimationProfile({
    hoverLabelJa: '2つのパーセント円が交互に弾みお得な割引率を強調する',
    clickLabelJa: 'ディスカウント適用ポップ',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  'ec-i0-cash-banknote': new SvgAnimationProfile({
    hoverLabelJa: '紙幣がひらりと揺れ中央エンブレムが鮮やかに輝く',
    clickLabelJa: 'キャッシュ支払い完了',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
  }),

  'ec-i0-sale-badge': new SvgAnimationProfile({
    hoverLabelJa: 'スカラップセールシールが軽やかに回転し注目を引く',
    clickLabelJa: 'キャンペーン特価適用',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'viewbox' },
      1: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'viewbox' },
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 0 },
      4: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 2 },
    },
  }),

  'ec-i0-market-basket': new SvgAnimationProfile({
    hoverLabelJa: '買い物かごに商品がポトンと収まりかご全体が弾む',
    clickLabelJa: 'バスケットへ追加',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'cartBounceLoad', click: 'cartBounceLoad', origin: 'bottom' },
      1: { hover: 'cartBounceLoad', click: 'cartBounceLoad', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 12, cy: 6.8, r: 1.4 }),
        motion: { hover: 'cartItemDrop', click: 'cartItemDrop', origin: 'self' },
        strokeScale: 0.85,
      },
    ],
  }),

  'ec-i0-shipping-box': new SvgAnimationProfile({
    hoverLabelJa: '出荷梱包ボックスが軽快に弾み配送準備完了を示す',
    clickLabelJa: '出荷ステータス確定',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
    },
  }),

  'ec-i0-bank-transfer': new SvgAnimationProfile({
    hoverLabelJa: '4本の銀行柱が順に輝き確かな口座振込を表現する',
    clickLabelJa: '銀行振込リクエスト送信',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'growY', click: 'growY', origin: 'bottom', delay: 0 },
      3: { hover: 'growY', click: 'growY', origin: 'bottom', delay: 1 },
      4: { hover: 'growY', click: 'growY', origin: 'bottom', delay: 2 },
      5: { hover: 'growY', click: 'growY', origin: 'bottom', delay: 3 },
    },
  }),

  'ec-i0-barcode-scanner': new SvgAnimationProfile({
    hoverLabelJa: '四隅の読み取り枠が収束しレーザー光が商品をスキャンする',
    clickLabelJa: 'レジチェックアウト読取',
    clickId: 'pulseBurst',
    nodeMotions: {
      1: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'viewbox' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 5.4, y1: 12, x2: 18.6, y2: 12, stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customStroke'),
        motion: { hover: 'scanBeamY', click: 'scanBeamY', origin: 'viewbox' },
        strokeScale: 0.85,
      },
    ],
  }),

  // =========================================================================
  // メディア・音声 (MD-12 〜 MD-21)
  // =========================================================================
  'media-i0-slr-camera': new SvgAnimationProfile({
    hoverLabelJa: 'レンズシャッターがカチッと切れてフラッシュが閃く',
    clickLabelJa: 'シャッター撮影フラッシュ',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'shutter', click: 'shutter', origin: 'self' },
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M17.2 3.2V5.6M16 4.4H18.4', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
        strokeScale: 0.85,
      },
    ],
  }),

  'media-i0-cinema-film': new SvgAnimationProfile({
    hoverLabelJa: '映画フィルムのコマが縦に送られ映写機のリズムを刻む',
    clickLabelJa: 'シネマコマ送り再生',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'scanBeamY', click: 'scanBeamY', origin: 'viewbox' },
      5: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
    },
  }),

  'media-i0-fm-radio': new SvgAnimationProfile({
    hoverLabelJa: 'ロッドアンテナが電波を捉えスピーカーダイヤルが振動する',
    clickLabelJa: 'FMチューニング選局',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'speakerThump', click: 'speakerThump', origin: 'self' },
      4: { hover: 'faderSlideA', click: 'faderSlideA', origin: 'left' },
      5: { hover: 'faderSlideB', click: 'faderSlideB', origin: 'left' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M18 3.2A3.4 3.4 0 0 1 20.6 6' }),
        motion: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottomLeft' },
        strokeScale: 0.72,
      },
    ],
  }),

  'media-i0-retro-tv': new SvgAnimationProfile({
    hoverLabelJa: 'ウサギ耳アンテナが揺れ画面中央の再生マークが弾む',
    clickLabelJa: 'チャンネル切替ポップ',
    clickId: 'pop',
    nodeMotions: {
      1: { hover: 'swing', click: 'swingOnce', origin: 'bottom' },
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  'media-i0-acoustic-guitar': new SvgAnimationProfile({
    hoverLabelJa: 'ギターボディが心地よく鳴り響き音符がふわりと舞う',
    clickLabelJa: 'アコースティックかき鳴らし',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'speakerThump', click: 'speakerThump', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M16.8 14.4V11.2L19.4 10.6V13.8' }),
        motion: { hover: 'steamRise', click: 'steamRise', origin: 'bottom' },
        strokeScale: 0.78,
      },
    ],
  }),

  'media-i0-rhythm-drum': new SvgAnimationProfile({
    hoverLabelJa: '左右のドラムスティックが交互に打ち下ろし胴が共鳴する',
    clickLabelJa: 'ビートロール連打',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'speakerThump', click: 'speakerThump', origin: 'self' },
      3: { hover: 'swing', click: 'swingOnce', origin: 'topLeft', delay: 0 },
      4: { hover: 'swing', click: 'swingOnce', origin: 'top', delay: 2 },
    },
  }),

  'media-i0-cassette-tape': new SvgAnimationProfile({
    hoverLabelJa: '左右のテープリールが同期回転してアナログ音源を再生する',
    clickLabelJa: 'カセット早送り回転',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'spinCw', click: 'spinCwOnce', origin: 'self' },
      3: { hover: 'spinCw', click: 'spinCwOnce', origin: 'self' },
      4: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self' },
    },
  }),

  'media-i0-cinema-projector': new SvgAnimationProfile({
    hoverLabelJa: '投写レンズが回転しながら上方へ映写ビームが放たれる',
    clickLabelJa: 'シアター上映スタート',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'spinCw', click: 'spinCwOnce', origin: 'self' },
      4: { hover: 'ideaRayBurst', click: 'ideaRayBurst', origin: 'bottom' },
    },
  }),

  'media-i0-podcast-cast': new SvgAnimationProfile({
    hoverLabelJa: '配信マイクから同心円の音声ブロードキャスト波が広がる',
    clickLabelJa: 'ポッドキャスト配信開始',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 0 },
      1: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 2 },
      3: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  'media-i0-subtitles-cc': new SvgAnimationProfile({
    hoverLabelJa: '画面下部の字幕テキストバーがセリフに合わせて順番に表示される',
    clickLabelJa: '字幕オンオフ切替',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 0 },
      3: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 1 },
      4: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 2 },
      5: { hover: 'ganttGrowX', click: 'ganttGrowX', origin: 'left', delay: 3 },
    },
  }),

  // =========================================================================
  // コミュニケーション (CM-11 〜 CM-20)
  // =========================================================================
  'comm-i0-inbox-tray': new SvgAnimationProfile({
    hoverLabelJa: '新着メッセージが上方からトレイ中央へすっと収まる',
    clickLabelJa: '受信トレイ新着チェック',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'cartBounceLoad', click: 'cartBounceLoad', origin: 'bottom' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M12 2.4V9.4M9.6 7L12 9.4L14.4 7' }),
        motion: { hover: 'dropDown', click: 'dropDown', origin: 'self' },
        strokeScale: 0.8,
      },
    ],
  }),

  'comm-i0-post-mailbox': new SvgAnimationProfile({
    hoverLabelJa: '赤い着信通知フラッグがぴょんと起き上がり郵便到着を知らせる',
    clickLabelJa: '郵便フラッグアップ',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'liftUpLoop', click: 'liftUp', origin: 'bottom' },
    },
  }),

  'comm-i0-voicemail-reel': new SvgAnimationProfile({
    hoverLabelJa: '左右の留守電リールがくるくる回り録音テープを再生する',
    clickLabelJa: 'ボイスメッセージ再生',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'spinCw', click: 'spinCwOnce', origin: 'self' },
      3: { hover: 'spinCw', click: 'spinCwOnce', origin: 'self' },
      4: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self' },
    },
  }),

  'comm-i0-translate-lang': new SvgAnimationProfile({
    hoverLabelJa: '漢字「文」と英語「A」の位置が滑らかに入れ替わりリアルタイム翻訳を表現する',
    clickLabelJa: '言語ポジションスワップ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'translateSwapA', click: 'translateSwapA', origin: 'self' },
      1: { hover: 'translateSwapA', click: 'translateSwapA', origin: 'self' },
      2: { hover: 'translateSwapB', click: 'translateSwapB', origin: 'self' },
    },
  }),

  'comm-i0-radio-tower': new SvgAnimationProfile({
    hoverLabelJa: '基地局トップから左右対称に電波ウェーブが力強く放射される',
    clickLabelJa: '広域電波ブロードキャスト',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 0 },
      4: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'self', delay: 2 },
    },
  }),

  'comm-i0-heart-message': new SvgAnimationProfile({
    hoverLabelJa: '吹き出し中央の赤いハートがぽんぽんと温かく鼓動する',
    clickLabelJa: '感謝メッセージ送信',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'snsLikePop', click: 'snsLikePop', origin: 'self' },
    },
  }),

  'comm-i0-contact-card': new SvgAnimationProfile({
    hoverLabelJa: '連絡帳カードが軽やかに浮かびプロフィール人物が弾む',
    clickLabelJa: '連絡先カードオープン',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self' },
      5: { hover: 'dotHop', click: 'dotHop', origin: 'bottom', delay: 1 },
    },
  }),

  'comm-i0-satellite-dish': new SvgAnimationProfile({
    hoverLabelJa: 'パラボラ受信皿から宇宙空間へ2重の衛星通信波が放たれる',
    clickLabelJa: '衛星リンク同期',
    clickId: 'pulseBurst',
    nodeMotions: {
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottomLeft', delay: 0 },
      4: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'bottomLeft', delay: 2 },
    },
  }),

  'comm-i0-voice-speech': new SvgAnimationProfile({
    hoverLabelJa: '発話者の口元からクリアな音声ウェーブが前方へ響き渡る',
    clickLabelJa: '音声ガイド読み上げ',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left', delay: 0 },
      3: { hover: 'signalWaveOut', click: 'signalWaveOut', origin: 'left', delay: 2 },
    },
  }),

  // =========================================================================
  // SNS・ソーシャル (SN-14 〜 SN-23)
  // =========================================================================
  'sns-i0-community-users': new SvgAnimationProfile({
    hoverLabelJa: 'コミュニティの仲間シルエットが楽しげに交互に弾む',
    clickLabelJa: 'グループメンバー参加',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'dotHop', click: 'dotHop', origin: 'bottom', delay: 0 },
      1: { hover: 'dotHop', click: 'dotHop', origin: 'bottom', delay: 0 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'bottom', delay: 2 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'bottom', delay: 2 },
    },
  }),

  'sns-i0-viral-sparkles': new SvgAnimationProfile({
    hoverLabelJa: '大小の四芒星が時間差でキラキラと華やかに瞬く',
    clickLabelJa: 'トレンドスパークル閃光',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'self' },
      1: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'self' },
      2: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 1 },
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self', delay: 2 },
    },
  }),

  'sns-i0-fan-comment': new SvgAnimationProfile({
    hoverLabelJa: '応援バブルの中のハートが嬉しそうに大きく弾んで鼓動する',
    clickLabelJa: 'ファンリプライ送信',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'snsLikePop', click: 'snsLikePop', origin: 'self' },
    },
  }),

  'sns-i0-ranking-crown': new SvgAnimationProfile({
    hoverLabelJa: 'ランキング王冠が誇らしく浮揚し中央宝石がキラリと輝く',
    clickLabelJa: '人気1位クラウン戴冠',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M12 1.8V4M10.9 2.9H13.1', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
        motion: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
        strokeScale: 0.82,
      },
    ],
  }),

  'sns-i0-emoji-react': new SvgAnimationProfile({
    hoverLabelJa: 'スマイル絵文字がにっこり揺れ右上の追加＋がポンッと弾む',
    clickLabelJa: '絵文字リアクション追加',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      5: { hover: 'snsFollowPlusPop', click: 'snsFollowPlusPop', origin: 'self' },
    },
  }),

  'sns-i0-save-post': new SvgAnimationProfile({
    hoverLabelJa: '投稿栞がすっと持ち上がり中央の＋記号が弾んで保存する',
    clickLabelJa: 'コレクション保存完了',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'snsFollowPlusPop', click: 'snsFollowPlusPop', origin: 'self' },
    },
  }),

  'sns-i0-notify-subscribe': new SvgAnimationProfile({
    hoverLabelJa: 'ベル本体と舌が軽やかに鳴り右上の＋記号がポンッと点灯する',
    clickLabelJa: '新着通知オン登録',
    clickId: 'ring',
    nodeMotions: {
      0: { hover: 'bellDomeSwing', click: 'bellDomeSwing', origin: 'top' },
      1: { hover: 'bellDomeSwing', click: 'bellDomeSwing', origin: 'top' },
      2: { hover: 'bellClapperSwing', click: 'bellClapperSwing', origin: 'top' },
      3: { hover: 'snsFollowPlusPop', click: 'snsFollowPlusPop', origin: 'self' },
    },
  }),

  'sns-i0-mutual-follow': new SvgAnimationProfile({
    hoverLabelJa: '緑色の承認チェックが滑らかに描かれ相互フォローを祝福する',
    clickLabelJa: '相互フォロー成立',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self' },
    },
  }),

  'sns-i0-support-heart': new SvgAnimationProfile({
    hoverLabelJa: '手のひらの上の赤いハートがふわりと弾んで応援の気持ちを届ける',
    clickLabelJa: '応援ギフト送信',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'snsLikePop', click: 'snsLikePop', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('path', { d: 'M14 2.2V3.8M10.4 3.4L11.4 4.4M17.6 3.4L16.6 4.4', stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customStroke'),
        motion: { hover: 'snsLikeRay', click: 'snsLikeRay', origin: 'bottom' },
        strokeScale: 0.8,
      },
    ],
  }),

  'sns-i0-favorite-star': new SvgAnimationProfile({
    hoverLabelJa: '五芒星が黄金の輝きを放ちながら誇らしく脈打つ',
    clickLabelJa: 'スター評価スパークル',
    clickId: 'spinFull',
    nodeMotions: {
      0: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'self' },
      1: { hover: 'awardStarGleam', click: 'awardStarGleam', origin: 'self' },
    },
  }),
};
