import { SvgAnimationProfile } from '../domain/SvgAnimation';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第2弾キュレーション（EC・決済 / メディア・音声 / コミュニケーション / SNS・リアクション：計35点）の
 * 各パーツ構造に合わせた固有アニメーション定義。
 */
export const ICONS0_PACK2_BIZ_MEDIA_ANIMATIONS: Readonly<Record<string, SvgAnimationProfile>> = {
  // =========================================================================
  // EC・決済 (EC-21 〜 EC-29: 9点)
  // =========================================================================

  'ec-i2-multi-tags': new SvgAnimationProfile({
    hoverLabelJa: '重なったプライスタグが紐穴を支点に軽やかに揺れる',
    clickLabelJa: 'まとめ割タグ適用ポップ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'swing', click: 'swingOnce', origin: 'topLeft' },
      1: { hover: 'swing', click: 'swingOnce', origin: 'topLeft' },
      2: { hover: 'slideRight', click: 'slideRight', origin: 'self' },
    },
  }),

  'ec-i2-discount-ticket': new SvgAnimationProfile({
    hoverLabelJa: 'パーセント記号がきらりと弾み割引クーポンをアピールする',
    clickLabelJa: 'クーポン獲得バウンス',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
    },
  }),

  'ec-i2-card-wallet': new SvgAnimationProfile({
    hoverLabelJa: 'カード収納ポケットがふわりと浮かびキャッシュレス決済を促す',
    clickLabelJa: 'カードケース開閉タップ',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'slideRight', click: 'slideRight', origin: 'left' },
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'ec-i2-piggy-bank': new SvgAnimationProfile({
    hoverLabelJa: 'ゴールドコインが投入口へ落ちるたび貯金箱が嬉しそうに弾む',
    clickLabelJa: '貯金箱コイン投入バウンス',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'cartBounceLoad', click: 'cartBounceLoad', origin: 'bottom' },
      1: { hover: 'cartBounceLoad', click: 'cartBounceLoad', origin: 'bottom' },
      2: { hover: 'blink', click: 'blink', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode(
          'circle',
          { cx: 12.2, cy: 3.2, r: 1.5, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill },
          'customFill',
        ),
        motion: { hover: 'dropDown', click: 'dropDown', origin: 'self' },
      },
    ],
  }),

  'ec-i2-parcel-delivered': new SvgAnimationProfile({
    hoverLabelJa: '配達ボックスが軽やかに弾み完了チェックが鮮やかに描かれる',
    clickLabelJa: '荷物受け取り完了スタンプ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'cartBounceLoad', click: 'cartBounceLoad', origin: 'bottom' },
      3: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self' },
    },
  }),

  'ec-i2-yen-badge': new SvgAnimationProfile({
    hoverLabelJa: '波型バッジの中で円シンボルがきらりと引き立つ',
    clickLabelJa: '円価格プレミアム確定',
    hoverId: 'pulse',
    clickId: 'spinFull',
    nodeMotions: {
      1: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'self' },
      2: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
  }),

  'ec-i2-qr-checkout': new SvgAnimationProfile({
    hoverLabelJa: 'QR決済フレーム内をスキャンレーザーが上下に読み取る',
    clickLabelJa: 'QRコード決済完了',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 0 },
      1: { hover: 'circuitPulse', click: 'circuitPulse', origin: 'self', delay: 1 },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('line', { x1: 5.4, y1: 12, x2: 18.6, y2: 12 }),
        motion: { hover: 'scanBeamY', click: 'scanBeamY', origin: 'self' },
        strokeScale: 0.72,
      },
    ],
  }),

  'ec-i2-cashback-note': new SvgAnimationProfile({
    hoverLabelJa: '紙幣の右上から伸びる上昇矢印がキャッシュバック増額を描く',
    clickLabelJa: 'キャッシュバック還元ポップ',
    clickId: 'launch',
    nodeMotions: {
      3: { hover: 'expandArrowNe', click: 'expandArrowNe', origin: 'bottomLeft' },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  'ec-i2-itemized-receipt': new SvgAnimationProfile({
    hoverLabelJa: '明細レシートの各行がサーマル印字のように順番に浮かび上がる',
    clickLabelJa: '明細レシート発行',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'receiptPrintLine', click: 'receiptPrintLine', origin: 'left', delay: 0 },
      3: { hover: 'receiptPrintLine', click: 'receiptPrintLine', origin: 'left', delay: 1 },
      4: { hover: 'receiptPrintLine', click: 'receiptPrintLine', origin: 'left', delay: 2 },
    },
  }),

  // =========================================================================
  // メディア・音声 (MD-22 〜 MD-30: 9点)
  // =========================================================================

  'media-i2-spinning-disc': new SvgAnimationProfile({
    hoverLabelJa: '音楽CDディスクが光沢アークをきらめかせながら滑らかに回転する',
    clickLabelJa: 'ディスク高速スピン再生',
    clickId: 'spinFull',
    nodeMotions: {
      0: { hover: 'spinCw', click: 'spinCwOnce', origin: 'self' },
      3: { hover: 'spinCw', click: 'spinCwOnce', origin: 'viewbox' },
      4: { hover: 'spinCw', click: 'spinCwOnce', origin: 'viewbox' },
    },
  }),

  'media-i2-hi-fi-speaker': new SvgAnimationProfile({
    hoverLabelJa: '大型ウーファーコーンが重低音のリズムで力強く鼓動する',
    clickLabelJa: '重低音ベースヒット',
    clickId: 'pulseBurst',
    nodeMotions: {
      3: { hover: 'speakerThump', click: 'speakerThump', origin: 'self' },
      4: { hover: 'speakerThump', click: 'speakerThump', origin: 'self' },
      2: { hover: 'beaconPulse', click: 'beaconPulse', origin: 'self' },
    },
  }),

  'media-i2-vocal-mic': new SvgAnimationProfile({
    hoverLabelJa: 'マイクヘッドがライブの熱気を拾い音波リングが広がる',
    clickLabelJa: 'マイクオン・ステージ発声',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'speakerThump', click: 'speakerThump', origin: 'self' },
    },
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('circle', { cx: 12, cy: 7.4, r: 5.4 }),
        motion: { hover: 'motionRippleOut', click: 'motionRippleOut', origin: 'self' },
        strokeScale: 0.68,
      },
    ],
  }),

  'media-i2-rewind-back': new SvgAnimationProfile({
    hoverLabelJa: '2枚の左向き再生三角が連動して素早く左へ巻き戻る',
    clickLabelJa: 'トラック巻き戻しジャンプ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'slideLeft', click: 'slideLeft', origin: 'self', delay: 1 },
      2: { hover: 'slideLeft', click: 'slideLeft', origin: 'self', delay: 1 },
      1: { hover: 'slideLeft', click: 'slideLeft', origin: 'self', delay: 0 },
      3: { hover: 'slideLeft', click: 'slideLeft', origin: 'self', delay: 0 },
    },
  }),

  'media-i2-fast-forward': new SvgAnimationProfile({
    hoverLabelJa: '2枚の右向き再生三角がリズムよく前方へ早送りスライドする',
    clickLabelJa: 'トラック早送りスキップ',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'slideRight', click: 'slideRight', origin: 'self', delay: 0 },
      2: { hover: 'slideRight', click: 'slideRight', origin: 'self', delay: 0 },
      1: { hover: 'slideRight', click: 'slideRight', origin: 'self', delay: 1 },
      3: { hover: 'slideRight', click: 'slideRight', origin: 'self', delay: 1 },
    },
  }),

  'media-i2-shuffle-play': new SvgAnimationProfile({
    hoverLabelJa: '交差する2本のルート矢印が時間差でシャッフル描画される',
    clickLabelJa: 'プレイリストシャッフル切替',
    clickId: 'draw',
    nodeMotions: {
      0: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self', delay: 0 },
      1: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self', delay: 1 },
    },
  }),

  'media-i2-repeat-loop': new SvgAnimationProfile({
    hoverLabelJa: '上下2本の循環矢印が中心を軸に途切れなく反転周回しリピート再生を描く',
    clickLabelJa: 'リピート再生ループ反転',
    clickId: 'spinFull',
    nodeMotions: {
      1: { hover: 'repeatLoopCycle', click: 'repeatLoopCycle' },
      2: { hover: 'repeatLoopCycle', click: 'repeatLoopCycle' },
    },
  }),

  'media-i2-piano-keys': new SvgAnimationProfile({
    hoverLabelJa: 'ピアノ鍵盤の4本のラインが旋律を奏でるように順番に弾む',
    clickLabelJa: 'ピアノコード演奏タッチ',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dotHop', click: 'dotHop', origin: 'top', delay: 0 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'top', delay: 1 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'top', delay: 2 },
      5: { hover: 'dotHop', click: 'dotHop', origin: 'top', delay: 3 },
    },
  }),

  'media-i2-video-gallery': new SvgAnimationProfile({
    hoverLabelJa: 'ギャラリー内の中央再生ボタンが鼓動し動画再生を誘う',
    clickLabelJa: '動画サムネイル再生スタート',
    clickId: 'pop',
    nodeMotions: {
      4: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'self' },
      2: { hover: 'sparkle', click: 'sparkle', origin: 'self' },
    },
  }),

  // =========================================================================
  // コミュニケーション (CM-21 〜 CM-29: 9点)
  // =========================================================================

  'comm-i2-mail-verified': new SvgAnimationProfile({
    hoverLabelJa: '封筒フラップが落ち着き右下の緑チェックが鮮やかに描かれる',
    clickLabelJa: 'メール送信完了確認',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'greenCheckDraw', click: 'greenCheckDraw', origin: 'self' },
      0: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'comm-i2-typing-bubble': new SvgAnimationProfile({
    hoverLabelJa: '吹き出し内の3つの入力ドットが左から順にぽんぽんと跳ねる',
    clickLabelJa: 'チャット返信バウンス',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 2 },
    },
  }),

  'comm-i2-unread-bell': new SvgAnimationProfile({
    hoverLabelJa: 'ベル本体が軽やかに揺れ右上の未読ドットが赤く脈打つ',
    clickLabelJa: '新着通知ベル鳴動',
    clickId: 'ring',
    nodeMotions: {
      0: { hover: 'bellDomeSwing', click: 'bellDomeSwing', origin: 'top' },
      1: { hover: 'bellDomeSwing', click: 'bellDomeSwing', origin: 'top' },
      2: { hover: 'bellClapperSwing', click: 'bellClapperSwing', origin: 'top' },
      3: { hover: 'recLedBlink', click: 'recLedBlink', origin: 'self' },
    },
  }),

  'comm-i2-call-forward': new SvgAnimationProfile({
    hoverLabelJa: '受話器から右方向へ伸びる転送矢印がスムーズにスライドする',
    clickLabelJa: '通話転送ルーティング',
    clickId: 'ring',
    nodeMotions: {
      2: { hover: 'slideRight', click: 'slideRight', origin: 'left' },
    },
  }),

  'comm-i2-daily-news': new SvgAnimationProfile({
    hoverLabelJa: 'ニュース配信紙の記事見出し行が順に軽快に読み込まれる',
    clickLabelJa: '最新ヘッドライン更新',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'bookLineRead', click: 'bookLineRead', origin: 'left', delay: 0 },
      4: { hover: 'bookLineRead', click: 'bookLineRead', origin: 'left', delay: 1 },
      2: { hover: 'lampGlow', click: 'lampGlow', origin: 'self' },
    },
  }),

  'comm-i2-index-book': new SvgAnimationProfile({
    hoverLabelJa: '右端の見出しインデックスが上から順に切り替わり連絡先リストをめくり表示する',
    clickLabelJa: 'インデックス電話帳検索',
    clickId: 'pop',
    overlayNodes: [
      {
        node: new SvgPrimitiveNode('rect', { x: 15.5, y: 5, width: 2.5, height: 3.2, rx: 0.6 }, 'solidFill'),
        motion: { hover: 'indexTabPulse', click: 'indexTabPulse', origin: 'self', delay: 0 },
      },
      {
        node: new SvgPrimitiveNode('rect', { x: 15.5, y: 10.4, width: 2.5, height: 3.2, rx: 0.6 }, 'solidFill'),
        motion: { hover: 'indexTabPulse', click: 'indexTabPulse', origin: 'self', delay: 2 },
      },
      {
        node: new SvgPrimitiveNode('rect', { x: 15.5, y: 15.8, width: 2.5, height: 3.2, rx: 0.6 }, 'solidFill'),
        motion: { hover: 'indexTabPulse', click: 'indexTabPulse', origin: 'self', delay: 3 },
      },
      {
        node: new SvgPrimitiveNode('line', { x1: 8.2, y1: 9.4, x2: 12.8, y2: 9.4 }),
        motion: { hover: 'bookLineRead', click: 'bookLineRead', origin: 'left', delay: 0 },
        strokeScale: 0.78,
      },
      {
        node: new SvgPrimitiveNode('line', { x1: 8.2, y1: 13.6, x2: 12.2, y2: 13.6 }),
        motion: { hover: 'bookLineRead', click: 'bookLineRead', origin: 'left', delay: 2 },
        strokeScale: 0.78,
      },
    ],
  }),

  'comm-i2-support-headset': new SvgAnimationProfile({
    hoverLabelJa: '左右のイヤーカップが音声に合わせてやさしく脈打つ',
    clickLabelJa: 'サポート窓口接続',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'speakerThump', click: 'speakerThump', origin: 'self' },
      1: { hover: 'speakerThump', click: 'speakerThump', origin: 'self', delay: 1 },
      5: { hover: 'swing', click: 'swingOnce', origin: 'right' },
    },
  }),

  'comm-i2-mute-announce': new SvgAnimationProfile({
    hoverLabelJa: '拡声器の斜線ミュートラインが鋭く描かれ消音状態を明示する',
    clickLabelJa: 'アナウンス消音トグル',
    hoverId: 'wiggle',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'strokeDraw', click: 'strokeDraw', origin: 'self' },
    },
  }),

  'comm-i2-mail-search': new SvgAnimationProfile({
    hoverLabelJa: '右下の検索ルーペが封筒上をロックオンしてメール履歴を探す',
    clickLabelJa: 'メール履歴検索実行',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'self' },
      4: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'self' },
    },
  }),

  // =========================================================================
  // SNS・リアクション (SN-24 〜 SN-31: 8点)
  // =========================================================================

  'sns-i2-collab-heart': new SvgAnimationProfile({
    hoverLabelJa: 'ハート型の握手が心を通わせるように温かく脈打つ',
    clickLabelJa: '共感コラボハート成立',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'snsLikePop', origin: 'self' },
      1: { hover: 'heartbeat', click: 'snsLikePop', origin: 'self' },
      2: { hover: 'handshakePump', click: 'handshakePump', origin: 'self' },
    },
  }),

  'sns-i2-thumbs-down': new SvgAnimationProfile({
    hoverLabelJa: '下向きのサムズダウンがこくんと押し下がり意思表示する',
    clickLabelJa: '見送りフィードバック確定',
    clickId: 'pop',
    nodeMotions: {
      0: { hover: 'dropDown', click: 'dropDown', origin: 'left' },
      1: { hover: 'dropDown', click: 'dropDown', origin: 'left' },
    },
  }),

  'sns-i2-quote-repost': new SvgAnimationProfile({
    hoverLabelJa: '引用吹き出し内でダブルクォートが軽やかに弾みコメントを強調する',
    clickLabelJa: '引用リポスト投稿',
    hoverId: 'float',
    clickId: 'pop',
    nodeMotions: {
      2: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
    },
  }),

  'sns-i2-find-friends': new SvgAnimationProfile({
    hoverLabelJa: 'プロフィール横の検索ルーペがフレンド候補をフォーカスする',
    clickLabelJa: 'フレンド検索ヒット',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'self' },
      4: { hover: 'focusLockIn', click: 'focusLockIn', origin: 'self' },
    },
  }),

  'sns-i2-badge-join': new SvgAnimationProfile({
    hoverLabelJa: '認証スカロップバッジと中央のプラス記号が弾んで参加を祝う',
    clickLabelJa: 'メンバーシップ加入完了',
    clickId: 'pulseBurst',
    nodeMotions: {
      1: { hover: 'gearSpinSlow', click: 'spinCwOnce', origin: 'self' },
      2: { hover: 'snsFollowPlusPop', click: 'snsFollowPlusPop', origin: 'self' },
    },
  }),

  'sns-i2-happy-smile': new SvgAnimationProfile({
    hoverLabelJa: 'にっこり笑顔の瞳が可愛らしくまばたきして好意を伝える',
    clickLabelJa: 'スマイルリアクション弾み',
    hoverId: 'bounce',
    clickId: 'pop',
    nodeMotions: {
      3: { hover: 'blink', click: 'blink', origin: 'self' },
      4: { hover: 'blink', click: 'blink', origin: 'self' },
      2: { hover: 'heartbeat', click: 'snsLikePop', origin: 'self' },
    },
  }),

  'sns-i2-laugh-react': new SvgAnimationProfile({
    hoverLabelJa: '大きく口を開けた笑顔が愉快に弾み笑い声を表現する',
    clickLabelJa: '大笑いリアクション爆発',
    hoverId: 'bounce',
    clickId: 'pulseBurst',
    nodeMotions: {
      2: { hover: 'snsLikePop', click: 'snsLikePop', origin: 'self' },
      3: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 0 },
      4: { hover: 'dotHop', click: 'dotHop', origin: 'self', delay: 1 },
    },
  }),

  'sns-i2-support-ribbon': new SvgAnimationProfile({
    hoverLabelJa: '応援チャリティリボンが優美に揺らめき連帯の想いを届ける',
    clickLabelJa: '応援リボン賛同パルス',
    hoverId: 'float',
    clickId: 'pulseBurst',
    nodeMotions: {
      0: { hover: 'heartbeat', click: 'snsLikePop', origin: 'self' },
      2: { hover: 'ribbonFlutterR', click: 'ribbonFlutterR', origin: 'top' },
    },
  }),
};
