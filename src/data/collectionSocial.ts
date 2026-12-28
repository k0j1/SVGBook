import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';

/**
 * SNS・ソーシャルカテゴリー（12点）のSVGコレクション。
 * 主要SNSサービス（X・Instagram・YouTube・LINE・TikTok・Facebook）と、
 * ソーシャルUIで頻出するアクションアイコン（いいね・高評価・リポスト・ハッシュタグ・メンション・フォロー）を収録する。
 */
export const SOCIAL_SVG_COLLECTION: readonly SvgIconAsset[] = [
  new SvgIconAsset({
    id: 'sns-x-post',
    specimenCode: 'SN-01',
    nameJa: 'X（旧Twitter）',
    nameEn: 'X Social',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['x', 'twitter', 'sns', 'ポスト', 'シェア', 'ソーシャル'],
    description: '対角リボンと鋭利なクロスラインで構成したXソーシャル共有ボタン向けシンボル。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.5 4.2H9.2L19.5 19.8H14.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.5 4.2H9.2L19.5 19.8H14.8Z' }),
      new SvgPrimitiveNode('line', { x1: 19.2, y1: 4.2, x2: 13.3, y2: 10.9 }),
      new SvgPrimitiveNode('line', { x1: 10.7, y1: 13.5, x2: 4.8, y2: 19.8 }),
    ],
  }),
  new SvgIconAsset({
    id: 'sns-instagram',
    specimenCode: 'SN-02',
    nameJa: 'Instagram',
    nameEn: 'Instagram',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['instagram', 'インスタ', 'sns', '写真', 'カメラ', 'ストーリー'],
    description: '角丸スクエアと中央レンズ、右上フラッシュ点を端正に収めたInstagramシンボル。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.5, y: 3.5, width: 17, height: 17, rx: 5 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.5, y: 3.5, width: 17, height: 17, rx: 5 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 4 }),
      new SvgPrimitiveNode('circle', { cx: 17.2, cy: 6.8, r: 1.05 }, 'solidFill'),
    ],
  }),
  new SvgIconAsset({
    id: 'sns-youtube',
    specimenCode: 'SN-03',
    nameJa: 'YouTube',
    nameEn: 'YouTube',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['youtube', '動画', '配信', 'チャンネル', 'sns', '再生'],
    description: 'ワイド角丸スクリーンの中央に再生トライアングルを配したYouTubeシンボル。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.5, y: 5.5, width: 19, height: 13, rx: 3.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 2.5, y: 5.5, width: 19, height: 13, rx: 3.8 }),
      new SvgPrimitiveNode('polygon', { points: '10.2,9.2 15.8,12 10.2,14.8' }),
    ],
  }),
  new SvgIconAsset({
    id: 'sns-line-chat',
    specimenCode: 'SN-04',
    nameJa: 'LINE',
    nameEn: 'LINE Messenger',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['line', 'ライン', 'トーク', 'メッセージ', 'sns', '公式アカウント'],
    description: '柔らかな横長吹き出しと3点トークドットで表現したLINEメッセンジャーシンボル。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M12 4.2C6.8 4.2 2.8 7.5 2.8 11.6C2.8 15.1 5.7 18.1 9.8 18.8C10.5 19 10.4 19.8 10.1 20.6C10.1 20.6 13.6 19.2 15.8 17.7C19.1 16.5 21.2 14.2 21.2 11.6C21.2 7.5 17.2 4.2 12 4.2Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M12 4.2C6.8 4.2 2.8 7.5 2.8 11.6C2.8 15.1 5.7 18.1 9.8 18.8C10.5 19 10.4 19.8 10.1 20.6C10.1 20.6 13.6 19.2 15.8 17.7C19.1 16.5 21.2 14.2 21.2 11.6C21.2 7.5 17.2 4.2 12 4.2Z',
      }),
      new SvgPrimitiveNode('circle', { cx: 8.6, cy: 11.6, r: 1.05 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 11.6, r: 1.05 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.4, cy: 11.6, r: 1.05 }, 'solidFill'),
    ],
  }),
  new SvgIconAsset({
    id: 'sns-tiktok',
    specimenCode: 'SN-05',
    nameJa: 'TikTok',
    nameEn: 'TikTok',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['tiktok', 'ショート動画', 'リズム', '音楽', 'sns'],
    description: 'しなやかな旗と円弧の音符フォルムでショート動画文化を象徴するTikTokシンボル。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 9.7, cy: 15.8, r: 3.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.5 4.2V15.8A3.8 3.8 0 1 1 10.2 12.1' }),
      new SvgPrimitiveNode('path', { d: 'M13.5 4.2C14.1 6.7 16.1 8.4 18.8 8.7' }),
      new SvgPrimitiveNode('path', { d: 'M15.6 5.4C16.3 6.5 17.4 7.2 18.8 7.4' }),
    ],
  }),
  new SvgIconAsset({
    id: 'sns-facebook',
    specimenCode: 'SN-06',
    nameJa: 'Facebook',
    nameEn: 'Facebook',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['facebook', 'フェイスブック', 'sns', 'コミュニティ', 'シェア'],
    description: '角丸バッジ内に端正な小文字fの曲線と横棒を収めたFacebookシンボル。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.5, y: 3.5, width: 17, height: 17, rx: 4.5 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.5, y: 3.5, width: 17, height: 17, rx: 4.5 }),
      new SvgPrimitiveNode('path', { d: 'M15.4 7.6H13.8A2.2 2.2 0 0 0 11.6 9.8V20.5' }),
      new SvgPrimitiveNode('line', { x1: 9.4, y1: 12.8, x2: 14.9, y2: 12.8 }),
    ],
  }),
  new SvgIconAsset({
    id: 'sns-like-heart',
    specimenCode: 'SN-07',
    nameJa: 'いいねハート',
    nameEn: 'SNS Like Heart',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['いいね', 'like', 'ハート', 'お気に入り', 'リアクション', 'sns'],
    description: '投稿への共感やリアクションを表すSNS定番のいいねハートアイコン。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M12 19.6C12 19.6 4.4 14.8 4.4 9.5A4.2 4.2 0 0 1 12 7A4.2 4.2 0 0 1 19.6 9.5C19.6 14.8 12 19.6 12 19.6Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M12 19.6C12 19.6 4.4 14.8 4.4 9.5A4.2 4.2 0 0 1 12 7A4.2 4.2 0 0 1 19.6 9.5C19.6 14.8 12 19.6 12 19.6Z',
      }),
    ],
  }),
  new SvgIconAsset({
    id: 'sns-thumbs-up',
    specimenCode: 'SN-08',
    nameJa: 'グッド・高評価',
    nameEn: 'Thumbs Up',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['グッド', '高評価', 'いいね', 'thumbs', 'リアクション', 'sns'],
    description: '動画や記事への高評価・賛同アクションに最適なサムズアップアイコン。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M7.5 11V20H16.6A2.2 2.2 0 0 0 18.8 18.2L19.8 12.7A1.8 1.8 0 0 0 18 10.6H13.8V6.4A2.1 2.1 0 0 0 11.7 4.3L7.5 11Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('rect', { x: 3.5, y: 11, width: 4, height: 9, rx: 1.2 }),
      new SvgPrimitiveNode('path', {
        d: 'M7.5 11L11.7 4.3A2.1 2.1 0 0 1 13.8 6.4V10.6H18A1.8 1.8 0 0 1 19.8 12.7L18.8 18.2A2.2 2.2 0 0 1 16.6 20H7.5',
      }),
    ],
  }),
  new SvgIconAsset({
    id: 'sns-repost',
    specimenCode: 'SN-09',
    nameJa: 'リポスト・拡散',
    nameEn: 'Repost Cycle',
    category: 'social',
    styleVariant: 'line',
    tags: ['リポスト', 'リツイート', '拡散', '共有', 'repost', 'sns'],
    description: '上下の循環矢印で投稿の再共有・拡散アクションを示すリポストアイコン。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M17 3.5L20 6.5L17 9.5' }),
      new SvgPrimitiveNode('path', { d: 'M4.5 11.2V9.5A3 3 0 0 1 7.5 6.5H20' }),
      new SvgPrimitiveNode('path', { d: 'M7 20.5L4 17.5L7 14.5' }),
      new SvgPrimitiveNode('path', { d: 'M19.5 12.8V14.5A3 3 0 0 1 16.5 17.5H4' }),
    ],
  }),
  new SvgIconAsset({
    id: 'sns-hashtag',
    specimenCode: 'SN-10',
    nameJa: 'ハッシュタグ',
    nameEn: 'Hashtag Trend',
    category: 'social',
    styleVariant: 'line',
    tags: ['ハッシュタグ', 'タグ', 'トレンド', '検索', 'hashtag', 'sns'],
    description: '軽快な傾斜角でトレンド検索や話題の分類を表すハッシュタグアイコン。',
    nodes: [
      new SvgPrimitiveNode('line', { x1: 4.5, y1: 9.2, x2: 19.5, y2: 9.2 }),
      new SvgPrimitiveNode('line', { x1: 4.5, y1: 14.8, x2: 19.5, y2: 14.8 }),
      new SvgPrimitiveNode('line', { x1: 10.2, y1: 4, x2: 8.2, y2: 20 }),
      new SvgPrimitiveNode('line', { x1: 15.8, y1: 4, x2: 13.8, y2: 20 }),
    ],
  }),
  new SvgIconAsset({
    id: 'sns-mention-at',
    specimenCode: 'SN-11',
    nameJa: 'メンション＠',
    nameEn: 'Mention At',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['メンション', 'アットマーク', 'リプライ', 'ユーザーid', 'mention', 'sns'],
    description: 'アカウント宛てのメンションや返信リンクを示す幾何学アットマーク。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 3.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 3.6 }),
      new SvgPrimitiveNode('path', {
        d: 'M15.6 8.4V13.2A2.4 2.4 0 0 0 20.4 13.2V12A8.4 8.4 0 1 0 16.4 19.2',
      }),
    ],
  }),
  new SvgIconAsset({
    id: 'sns-follow-user',
    specimenCode: 'SN-12',
    nameJa: 'フォロー追加',
    nameEn: 'Follow User',
    category: 'social',
    styleVariant: 'duotone',
    tags: ['フォロー', '友達追加', 'ユーザー', 'アカウント', 'follow', 'sns'],
    description: 'ユーザーシルエットとプラス記号でフォロー・友だち追加を表すソーシャルアイコン。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 8.2, r: 3.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 8.2, r: 3.4 }),
      new SvgPrimitiveNode('path', { d: 'M3.2 19.2C3.6 15.8 6.1 14 9.2 14C12.3 14 14.8 15.8 15.2 19.2' }),
      new SvgPrimitiveNode('line', { x1: 18.2, y1: 8.5, x2: 18.2, y2: 14.1 }),
      new SvgPrimitiveNode('line', { x1: 15.4, y1: 11.3, x2: 21, y2: 11.3 }),
    ],
  }),
];
