import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * ゲーム・エンタメカテゴリー（42点）のSVGコレクション。
 * コントローラー・基本装備・サイコロ（1〜6の目）・
 * キャラクター＆RPG職業（王様・勇者・戦士・魔法使い・僧侶・弓使い・盗賊）・
 * モンスター（スライム・ドラゴン・ゴブリン・スケルトン・コウモリ・ミミック）・
 * 各種ゲームアイテム（爆弾・宝石・巻物・鍵・魔法の杖・バトルアックス・鎧・ブーツ・指輪・MPポーション・回復のお肉・リュック）を収録する。
 */
export const GAMING_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // ゲームデバイス・基本装備・報酬 (GM-01 〜 GM-11)
  // =========================================================================
  new SvgIconAsset({
    id: 'game-controller',
    specimenCode: 'GM-01',
    nameJa: 'ゲームコントローラー',
    nameEn: 'Game Controller',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['ゲーム', 'コントローラー', 'ゲームパッド', '操作', 'gamepad', 'controller', 'play'],
    description: '十字キーとアクションボタンを備えた王道のエルゴノミクスゲームパッドSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M6.5 7.5H17.5A4 4 0 0 1 21.4 12.2L20.5 16.8A2.6 2.6 0 0 1 16 17.8L14.3 15.8H9.7L8 17.8A2.6 2.6 0 0 1 3.5 16.8L2.6 12.2A4 4 0 0 1 6.5 7.5Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M6.5 7.5H17.5A4 4 0 0 1 21.4 12.2L20.5 16.8A2.6 2.6 0 0 1 16 17.8L14.3 15.8H9.7L8 17.8A2.6 2.6 0 0 1 3.5 16.8L2.6 12.2A4 4 0 0 1 6.5 7.5Z',
      }),
      new SvgPrimitiveNode('line', { x1: 7.8, y1: 10, x2: 7.8, y2: 13.4 }),
      new SvgPrimitiveNode('line', { x1: 6.1, y1: 11.7, x2: 9.5, y2: 11.7 }),
      new SvgPrimitiveNode('circle', { cx: 15.2, cy: 12.4, r: 0.95 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 17.4, cy: 10.8, r: 0.95 }, 'solidFill'),
    ],
  }),
  new SvgIconAsset({
    id: 'game-sword',
    specimenCode: 'GM-02',
    nameJa: '勇者の剣',
    nameEn: 'Hero Sword',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['剣', '武器', '攻撃', 'バトル', 'rpg', 'sword', 'attack', 'weapon'],
    description: '攻撃コマンドや装備スロットに最適な対角シルエットのRPGナイトソード。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M19.8 4.2L15.4 5.2L8.4 12.2L11.8 15.6L18.8 8.6L19.8 4.2Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M19.8 4.2L15.4 5.2L8.4 12.2L11.8 15.6L18.8 8.6L19.8 4.2Z',
      }),
      new SvgPrimitiveNode('line', { x1: 16.4, y1: 7.6, x2: 10.6, y2: 13.4 }),
      new SvgPrimitiveNode('line', { x1: 6.6, y1: 10.4, x2: 13.6, y2: 17.4 }),
      new SvgPrimitiveNode('line', { x1: 9.2, y1: 14.8, x2: 5.2, y2: 18.8 }),
      new SvgPrimitiveNode('circle', { cx: 4.6, cy: 19.4, r: 1.1 }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-shield',
    specimenCode: 'GM-03',
    nameJa: 'ナイトシールド',
    nameEn: 'Knight Shield',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['盾', '防御', 'ガード', '防具', 'rpg', 'shield', 'defense', 'guard'],
    description: '防御ステータスやガードコマンドを示す十字紋章入りの騎士シールド。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M12 3L19.2 5.8V11.6C19.2 16 16.1 19.4 12 21C7.9 19.4 4.8 16 4.8 11.6V5.8L12 3Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M12 3L19.2 5.8V11.6C19.2 16 16.1 19.4 12 21C7.9 19.4 4.8 16 4.8 11.6V5.8L12 3Z',
      }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 6.2, x2: 12, y2: 17.2 }),
      new SvgPrimitiveNode('line', { x1: 7.8, y1: 10.5, x2: 16.2, y2: 10.5 }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-hp-heart',
    specimenCode: 'GM-04',
    nameJa: 'ライフハート',
    nameEn: 'HP Heart',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['ライフ', '体力', 'hp', 'ハート', '残機', '回復', 'health', 'heart'],
    description: '体力ゲージや残機表示に視認性高く使える鮮やかな紅色のライフハート。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M12 19.6C12 19.6 4.2 14.7 4.2 9.3A4.3 4.3 0 0 1 12 6.8A4.3 4.3 0 0 1 19.8 9.3C19.8 14.7 12 19.6 12 19.6Z',
          fill: GLOBAL_THEME.svgMotifColors.snsLikeRed,
          opacity: 0.88,
        },
        'customFill'
      ),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M12 19.6C12 19.6 4.2 14.7 4.2 9.3A4.3 4.3 0 0 1 12 6.8A4.3 4.3 0 0 1 19.8 9.3C19.8 14.7 12 19.6 12 19.6Z',
          stroke: GLOBAL_THEME.svgMotifColors.gameHeartBorder,
        },
        'customStroke'
      ),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M7.2 9.4A2.1 2.1 0 0 1 9.2 7.4',
          stroke: GLOBAL_THEME.svgMotifColors.koiWhite,
        },
        'customStroke'
      ),
    ],
  }),
  new SvgIconAsset({
    id: 'game-potion',
    specimenCode: 'GM-05',
    nameJa: '回復ポーション',
    nameEn: 'Health Potion',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['ポーション', '回復薬', 'アイテム', '錬金', 'rpg', 'potion', 'elixir'],
    description: 'コルク栓と揺らぐ回復液・気泡を描いたファンタジー定番の丸瓶ポーション。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M6.6 14.5A5.8 5.8 0 1 0 17.4 14.5C15.5 13.8 13.8 15.2 12 14.5C10.2 13.8 8.5 15.2 6.6 14.5Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('rect', { x: 9.8, y: 3, width: 4.4, height: 2.5, rx: 0.8 }),
      new SvgPrimitiveNode('path', {
        d: 'M10.2 5.5V8.5L6.7 12.2A5.8 5.8 0 1 0 17.3 12.2L13.8 8.5V5.5',
      }),
      new SvgPrimitiveNode('path', {
        d: 'M6.6 14.5C8.5 15.2 10.2 13.8 12 14.5C13.8 15.2 15.5 13.8 17.4 14.5',
      }),
      new SvgPrimitiveNode('circle', { cx: 10.5, cy: 17, r: 0.8 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 13.8, cy: 16.4, r: 0.65 }, 'solidFill'),
    ],
  }),
  new SvgIconAsset({
    id: 'game-trophy',
    specimenCode: 'GM-06',
    nameJa: 'チャンピオントロフィー',
    nameEn: 'Champion Trophy',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['トロフィー', '実績', '優勝', 'ランキング', 'クリア', 'trophy', 'achievement'],
    description: '実績解除・ハイスコア・トーナメント優勝を祝福するトロフィーカップ。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7 4.2H17V9.8A5 5 0 0 1 7 9.8V4.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7 4.2H17V9.8A5 5 0 0 1 7 9.8V4.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M7 5.8H4.5A2 2 0 0 0 4.5 9.8H7.2' }),
      new SvgPrimitiveNode('path', { d: 'M17 5.8H19.5A2 2 0 0 1 19.5 9.8H16.8' }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 14.8, x2: 12, y2: 18.2 }),
      new SvgPrimitiveNode('path', { d: 'M8.2 20.5H15.8L14.8 18.2H9.2L8.2 20.5Z' }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-coin',
    specimenCode: 'GM-07',
    nameJa: 'ゴールドコイン',
    nameEn: 'Game Coin',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['コイン', 'ゴールド', '通貨', 'スコア', '報酬', 'coin', 'gold', 'reward'],
    description: '獲得スコアやゲーム内通貨・報酬表示に映える黄金色のアーケードコイン。',
    nodes: [
      new SvgPrimitiveNode(
        'circle',
        {
          cx: 12,
          cy: 12,
          r: 8.2,
          fill: GLOBAL_THEME.svgMotifColors.warningYellowFill,
          opacity: 0.36,
        },
        'customFill'
      ),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.2 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 5.6 }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 9.2, x2: 12, y2: 14.8 }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-crown',
    specimenCode: 'GM-08',
    nameJa: '王者のクラウン',
    nameEn: 'Royal Crown',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['王冠', 'クラウン', '1位', 'ランキング', 'ボス', 'crown', 'king', 'rank'],
    description: 'リーダーボード首位やVIP・キング称号を華やかに彩る三峰クラウン。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M3.8 17.2L5.2 8.2L9.4 11.8L12 6.4L14.6 11.8L18.8 8.2L20.2 17.2H3.8Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M3.8 17.2L5.2 8.2L9.4 11.8L12 6.4L14.6 11.8L18.8 8.2L20.2 17.2H3.8Z',
      }),
      new SvgPrimitiveNode('rect', { x: 4.2, y: 17.2, width: 15.6, height: 2.4, rx: 0.9 }),
      new SvgPrimitiveNode('circle', { cx: 5.2, cy: 6.2, r: 0.9 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 4.4, r: 1 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 18.8, cy: 6.2, r: 0.9 }, 'solidFill'),
    ],
  }),
  new SvgIconAsset({
    id: 'game-treasure-chest',
    specimenCode: 'GM-09',
    nameJa: '宝箱',
    nameEn: 'Treasure Chest',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['宝箱', '報酬', 'ガチャ', 'ドロップ', 'アイテム', 'chest', 'treasure', 'loot'],
    description: 'デイリーボーナスやダンジョン報酬・ルートボックス演出に使える宝箱SVG。',
    nodes: [
      new SvgPrimitiveNode(
        'rect',
        { x: 3.5, y: 11.5, width: 17, height: 8.5, rx: 1.6 },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('rect', { x: 3.5, y: 11.5, width: 17, height: 8.5, rx: 1.6 }),
      new SvgPrimitiveNode('path', {
        d: 'M3.5 11.5V9.2A4.5 4.5 0 0 1 8 4.8H16A4.5 4.5 0 0 1 20.5 9.2V11.5H3.5Z',
      }),
      new SvgPrimitiveNode('line', { x1: 7.8, y1: 5.1, x2: 7.8, y2: 20 }),
      new SvgPrimitiveNode('line', { x1: 16.2, y1: 5.1, x2: 16.2, y2: 20 }),
      new SvgPrimitiveNode('rect', { x: 10.6, y: 10.4, width: 2.8, height: 3.2, rx: 0.6 }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-joystick',
    specimenCode: 'GM-10',
    nameJa: 'アーケードスティック',
    nameEn: 'Arcade Joystick',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['アーケード', 'ジョイスティック', 'レトロ', '格闘ゲーム', 'joystick', 'arcade'],
    description: '球体レバーとアクションボタンを備えたクラシックなアーケードジョイスティック。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M3.5 16.5L5.2 13.5H18.8L20.5 16.5V19.5A1.2 1.2 0 0 1 19.3 20.7H4.7A1.2 1.2 0 0 1 3.5 19.5V16.5Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M3.5 16.5L5.2 13.5H18.8L20.5 16.5V19.5A1.2 1.2 0 0 1 19.3 20.7H4.7A1.2 1.2 0 0 1 3.5 19.5V16.5Z',
      }),
      new SvgPrimitiveNode('line', { x1: 10.2, y1: 13.5, x2: 10.2, y2: 8.2 }),
      new SvgPrimitiveNode('circle', { cx: 10.2, cy: 6, r: 2.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 10.2, cy: 6, r: 2.6 }),
      new SvgPrimitiveNode('rect', { x: 15.2, y: 11.8, width: 2.8, height: 1.7, rx: 0.6 }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-ghost',
    specimenCode: 'GM-11',
    nameJa: 'レトロゴースト',
    nameEn: 'Arcade Ghost',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['ゴースト', 'モンスター', '敵キャラ', 'レトロゲーム', 'アーケード', 'ghost', 'enemy'],
    description: '波打つ裾ときょろきょろ動く瞳が愛らしいレトロアーケード風ゴースト。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M5 19.5V11A7 7 0 0 1 19 11V19.5L16.7 17.5L14.3 19.5L12 17.5L9.7 19.5L7.3 17.5L5 19.5Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M5 19.5V11A7 7 0 0 1 19 11V19.5L16.7 17.5L14.3 19.5L12 17.5L9.7 19.5L7.3 17.5L5 19.5Z',
      }),
      new SvgPrimitiveNode('circle', { cx: 9.4, cy: 10.6, r: 1.65 }),
      new SvgPrimitiveNode('circle', { cx: 14.6, cy: 10.6, r: 1.65 }),
      new SvgPrimitiveNode('circle', { cx: 9.9, cy: 10.6, r: 0.75 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.1, cy: 10.6, r: 0.75 }, 'solidFill'),
    ],
  }),

  // =========================================================================
  // サイコロ 1〜6の目 (GM-12 〜 GM-17)
  // =========================================================================
  new SvgIconAsset({
    id: 'game-dice-1',
    specimenCode: 'GM-12',
    nameJa: 'サイコロ（1の目）',
    nameEn: 'Dice One',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['サイコロ', 'ダイス', '1', 'ボードゲーム', 'trpg', 'dice', 'one'],
    description: '中央に鮮やかな赤い1の目を配した定番の6面サイコロSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4, y: 4, width: 16, height: 16, rx: 3.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4, y: 4, width: 16, height: 16, rx: 3.2 }),
      new SvgPrimitiveNode(
        'circle',
        { cx: 12, cy: 12, r: 2.15, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed },
        'customFill'
      ),
    ],
  }),
  new SvgIconAsset({
    id: 'game-dice-2',
    specimenCode: 'GM-13',
    nameJa: 'サイコロ（2の目）',
    nameEn: 'Dice Two',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['サイコロ', 'ダイス', '2', 'ボードゲーム', 'trpg', 'dice', 'two'],
    description: '対角線上に2つの目を配したボードゲーム向けサイコロSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4, y: 4, width: 16, height: 16, rx: 3.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4, y: 4, width: 16, height: 16, rx: 3.2 }),
      new SvgPrimitiveNode('circle', { cx: 8.5, cy: 8.5, r: 1.25 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.5, cy: 15.5, r: 1.25 }, 'solidFill'),
    ],
  }),
  new SvgIconAsset({
    id: 'game-dice-3',
    specimenCode: 'GM-14',
    nameJa: 'サイコロ（3の目）',
    nameEn: 'Dice Three',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['サイコロ', 'ダイス', '3', 'ボードゲーム', 'trpg', 'dice', 'three'],
    description: '斜め一列に3つの目を並べたサイコロSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4, y: 4, width: 16, height: 16, rx: 3.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4, y: 4, width: 16, height: 16, rx: 3.2 }),
      new SvgPrimitiveNode('circle', { cx: 8.2, cy: 8.2, r: 1.15 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 1.15 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.8, cy: 15.8, r: 1.15 }, 'solidFill'),
    ],
  }),
  new SvgIconAsset({
    id: 'game-dice-4',
    specimenCode: 'GM-15',
    nameJa: 'サイコロ（4の目）',
    nameEn: 'Dice Four',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['サイコロ', 'ダイス', '4', 'ボードゲーム', 'trpg', 'dice', 'four'],
    description: '四隅に端正な4つの目を配置したサイコロSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4, y: 4, width: 16, height: 16, rx: 3.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4, y: 4, width: 16, height: 16, rx: 3.2 }),
      new SvgPrimitiveNode('circle', { cx: 8.5, cy: 8.5, r: 1.15 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.5, cy: 8.5, r: 1.15 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 8.5, cy: 15.5, r: 1.15 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.5, cy: 15.5, r: 1.15 }, 'solidFill'),
    ],
  }),
  new SvgIconAsset({
    id: 'game-dice-5',
    specimenCode: 'GM-16',
    nameJa: 'サイコロ（5の目）',
    nameEn: 'Dice Five',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['サイコロ', 'ダイス', '5', 'ボードゲーム', 'trpg', 'dice', 'five'],
    description: '四隅と中央に5つの目をバランスよく配した定番のサイコロSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4, y: 4, width: 16, height: 16, rx: 3.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4, y: 4, width: 16, height: 16, rx: 3.2 }),
      new SvgPrimitiveNode('circle', { cx: 8.5, cy: 8.5, r: 1.1 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.5, cy: 8.5, r: 1.1 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 1.1 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 8.5, cy: 15.5, r: 1.1 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.5, cy: 15.5, r: 1.1 }, 'solidFill'),
    ],
  }),
  new SvgIconAsset({
    id: 'game-dice-6',
    specimenCode: 'GM-17',
    nameJa: 'サイコロ（6の目）',
    nameEn: 'Dice Six',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['サイコロ', 'ダイス', '6', 'ボードゲーム', 'trpg', 'dice', 'six'],
    description: '左右2列に6つの目を整然と並べた最大目のサイコロSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4, y: 4, width: 16, height: 16, rx: 3.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4, y: 4, width: 16, height: 16, rx: 3.2 }),
      new SvgPrimitiveNode('circle', { cx: 8.6, cy: 8, r: 1.05 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.4, cy: 8, r: 1.05 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 8.6, cy: 12, r: 1.05 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.4, cy: 12, r: 1.05 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 8.6, cy: 16, r: 1.05 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 15.4, cy: 16, r: 1.05 }, 'solidFill'),
    ],
  }),

  // =========================================================================
  // RPG キャラクター・職業別アイコン (GM-18 〜 GM-24)
  // =========================================================================
  new SvgIconAsset({
    id: 'game-job-king',
    specimenCode: 'GM-18',
    nameJa: '王様',
    nameEn: 'Royal King',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['王様', '国王', '王', 'npc', 'rpg', 'king', 'monarch', 'royal'],
    description: '宝玉付き王冠と威厳あるマントをまとったRPGの王様・国王アイコン。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M4.5 20.5C5.2 16.4 8.1 14.5 12 14.5C15.9 14.5 18.8 16.4 19.5 20.5Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M4.5 20.5C5.2 16.4 8.1 14.5 12 14.5C15.9 14.5 18.8 16.4 19.5 20.5',
      }),
      new SvgPrimitiveNode('path', {
        d: 'M8.2 9.4V10.8A3.8 3.8 0 0 0 15.8 10.8V9.4',
      }),
      new SvgPrimitiveNode('path', {
        d: 'M7.2 9.6L6.4 7L9.2 7.8L12 5.4L14.8 7.8L17.6 7L16.8 9.6H7.2Z',
      }),
      new SvgPrimitiveNode(
        'polygon',
        {
          points: '12,7.3 13.1,8.5 12,9.7 10.9,8.5',
          fill: GLOBAL_THEME.svgMotifColors.warningYellowFill,
        },
        'customFill'
      ),
      new SvgPrimitiveNode('path', { d: 'M10 15L12 17.5L14 15' }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-job-hero',
    specimenCode: 'GM-19',
    nameJa: '勇者',
    nameEn: 'Hero Class',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['勇者', '主人公', '職業', 'ジョブ', '剣と盾', 'rpg', 'hero', 'class'],
    description: '左手に剣を掲げ右手に盾を構えて立ち向かう人型シルエットの勇者アイコン。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M8.6 13.8V10.4A2.2 2.2 0 0 1 10.8 8.4H12.2A2.2 2.2 0 0 1 14.4 10.4V13.8Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('circle', { cx: 11.5, cy: 5.5, r: 2.2 }),
      new SvgPrimitiveNode('path', {
        d: 'M8.6 13.8V10.4A2.2 2.2 0 0 1 10.8 8.4H12.2A2.2 2.2 0 0 1 14.4 10.4V13.8Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M10.2 13.8L8.8 20.4M12.8 13.8L14.2 20.4' }),
      new SvgPrimitiveNode('path', { d: 'M8.6 10.4L5.6 11.4' }),
      new SvgPrimitiveNode('path', { d: 'M5.6 3.2V12.6M4 10.2H7.2' }),
      new SvgPrimitiveNode(
        'path',
        { d: 'M15.2 9.4H20.4V13.1C20.4 15.4 17.8 17 17.8 17C17.8 17 15.2 15.4 15.2 13.1V9.4Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M15.2 9.4H20.4V13.1C20.4 15.4 17.8 17 17.8 17C17.8 17 15.2 15.4 15.2 13.1V9.4Z',
      }),
      new SvgPrimitiveNode('line', { x1: 17.8, y1: 11.2, x2: 17.8, y2: 14.8 }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-job-warrior',
    specimenCode: 'GM-20',
    nameJa: '戦士',
    nameEn: 'Warrior Class',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['戦士', '騎士', '職業', 'ジョブ', '兜', 'rpg', 'warrior', 'knight'],
    description: 'T字バイザーと前立てを備えた重装騎士ヘルムで象徴する戦士クラスアイコン。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M6 12.2A6 6 0 0 1 18 12.2V16.8L12 20.4L6 16.8V12.2Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M6 12.2A6 6 0 0 1 18 12.2V16.8L12 20.4L6 16.8V12.2Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M12 6.2V3.2C14.6 3.2 16.6 4.4 17.4 6.2' }),
      new SvgPrimitiveNode('line', { x1: 8.2, y1: 12.2, x2: 15.8, y2: 12.2 }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 12.2, x2: 12, y2: 17.4 }),
      new SvgPrimitiveNode('path', { d: 'M8.6 15H10.4M13.6 15H15.4' }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-job-mage',
    specimenCode: 'GM-21',
    nameJa: '魔法使い',
    nameEn: 'Mage Class',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['魔法使い', '魔導士', 'ウィザード', '職業', 'ジョブ', 'rpg', 'mage', 'wizard'],
    description: '先端が曲がったとんがり帽子と星紋で魔力を表現する魔法使いアイコン。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M6.6 16.4L10.6 5.2C11.4 3.4 13.8 3.2 15.6 5.4L13.8 7.8L17.4 16.4H6.6Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M6.6 16.4L10.6 5.2C11.4 3.4 13.8 3.2 15.6 5.4L13.8 7.8L17.4 16.4',
      }),
      new SvgPrimitiveNode('path', {
        d: 'M3 17.2C6.8 19.6 17.2 19.6 21 17.2C19.2 15.8 17.8 15.7 17.4 16.4H6.6C6.2 15.7 4.8 15.8 3 17.2Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M7.8 14.2C10.5 14.9 13.5 14.9 16.2 14.2' }),
      new SvgPrimitiveNode(
        'circle',
        { cx: 11.8, cy: 10.8, r: 1.15, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill },
        'customFill'
      ),
    ],
  }),
  new SvgIconAsset({
    id: 'game-job-priest',
    specimenCode: 'GM-22',
    nameJa: '僧侶・ヒーラー',
    nameEn: 'Priest / Healer',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['僧侶', 'ヒーラー', '回復', '職業', 'ジョブ', '杖', 'rpg', 'priest', 'healer'],
    description: '聖なる光輪と回復クロスを掲げる癒やしの杖で表した僧侶・ヒーラーアイコン。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 8.2, r: 4.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 8.2, r: 4.8 }),
      new SvgPrimitiveNode(
        'line',
        { x1: 12, y1: 5.7, x2: 12, y2: 10.7, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen },
        'customStroke'
      ),
      new SvgPrimitiveNode(
        'line',
        { x1: 9.5, y1: 8.2, x2: 14.5, y2: 8.2, stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen },
        'customStroke'
      ),
      new SvgPrimitiveNode('line', { x1: 12, y1: 13, x2: 12, y2: 21 }),
      new SvgPrimitiveNode('path', { d: 'M8.8 14.2L12 13L15.2 14.2' }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-job-archer',
    specimenCode: 'GM-23',
    nameJa: '弓使い・アーチャー',
    nameEn: 'Archer Class',
    category: 'gaming',
    styleVariant: 'line',
    tags: ['弓使い', 'アーチャー', '狩人', 'レンジャー', '職業', 'ジョブ', 'rpg', 'archer', 'bow'],
    description: '張り詰めた弓弦と矢を構えた遠距離攻撃職・弓使いクラスアイコン。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.2 4.8C13.4 4.8 19.2 10.6 19.2 17.8' }),
      new SvgPrimitiveNode('path', { d: 'M6.2 4.8L9.6 14.4L19.2 17.8' }),
      new SvgPrimitiveNode('line', { x1: 5.2, y1: 18.8, x2: 19.6, y2: 4.4 }),
      new SvgPrimitiveNode('path', { d: 'M15.6 4.4H19.6V8.4' }),
      new SvgPrimitiveNode('path', { d: 'M4.4 16.6L6.6 17.4L7.4 19.6' }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-job-rogue',
    specimenCode: 'GM-24',
    nameJa: '盗賊・アサシン',
    nameEn: 'Rogue Class',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['盗賊', 'シーフ', 'アサシン', '忍者', '職業', 'ジョブ', '短剣', 'rpg', 'rogue', 'thief'],
    description: '双剣のダガーを構えスカーフをなびかせて駆ける人型シルエットの盗賊アイコン。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M9.2 13.6L10.2 8.8H13.4L14.4 13.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 11.8, cy: 5.8, r: 2.2 }),
      new SvgPrimitiveNode('path', { d: 'M9.5 5.3L5.2 4.3M9.4 6.5L5.8 6.9' }),
      new SvgPrimitiveNode('path', { d: 'M9.2 13.6L10.2 8.8H13.4L14.4 13.6Z' }),
      new SvgPrimitiveNode('path', {
        d: 'M10 13.6L7.4 17L5.6 20.2M13.4 13.6L15.6 16.8L14.6 20.2',
      }),
      new SvgPrimitiveNode('path', { d: 'M13.6 10L16.8 11.2L20.8 8.2M16.3 10.1L17.5 12.1' }),
      new SvgPrimitiveNode('path', { d: 'M9.8 10.2L6.8 12.2L3.4 14.4' }),
    ],
  }),

  // =========================================================================
  // RPG モンスターアイコン (GM-25 〜 GM-30)
  // =========================================================================
  new SvgIconAsset({
    id: 'game-monster-slime',
    specimenCode: 'GM-25',
    nameJa: 'スライム',
    nameEn: 'Slime Monster',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['スライム', 'モンスター', '敵キャラ', 'rpg', 'slime', 'monster', 'cute'],
    description: 'ぷるんと愛らしい水色のしずくフォルムと笑顔が特徴の王道RPGスライム。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M12 3.8C12.8 6.8 19.8 10.4 19.8 15.2C19.8 18.6 16.5 20.4 12 20.4C7.5 20.4 4.2 18.6 4.2 15.2C4.2 10.4 11.2 6.8 12 3.8Z',
          fill: GLOBAL_THEME.svgMotifColors.slimeBlueFill,
          opacity: 0.86,
        },
        'customFill'
      ),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M12 3.8C12.8 6.8 19.8 10.4 19.8 15.2C19.8 18.6 16.5 20.4 12 20.4C7.5 20.4 4.2 18.6 4.2 15.2C4.2 10.4 11.2 6.8 12 3.8Z',
          stroke: GLOBAL_THEME.svgMotifColors.slimeBlueStroke,
        },
        'customStroke'
      ),
      new SvgPrimitiveNode(
        'circle',
        { cx: 9.3, cy: 13.6, r: 1.55, fill: GLOBAL_THEME.svgMotifColors.koiWhite },
        'customFill'
      ),
      new SvgPrimitiveNode(
        'circle',
        { cx: 14.7, cy: 13.6, r: 1.55, fill: GLOBAL_THEME.svgMotifColors.koiWhite },
        'customFill'
      ),
      new SvgPrimitiveNode(
        'circle',
        { cx: 9.5, cy: 13.6, r: 0.72, fill: GLOBAL_THEME.svgMotifColors.warningInk },
        'customFill'
      ),
      new SvgPrimitiveNode(
        'circle',
        { cx: 14.5, cy: 13.6, r: 0.72, fill: GLOBAL_THEME.svgMotifColors.warningInk },
        'customFill'
      ),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M9.6 16.6C10.9 17.8 13.1 17.8 14.4 16.6',
          stroke: GLOBAL_THEME.svgMotifColors.warningInk,
        },
        'customStroke'
      ),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M7.2 11.4A4.2 4.2 0 0 1 9.5 9.2',
          stroke: GLOBAL_THEME.svgMotifColors.koiWhite,
        },
        'customStroke'
      ),
    ],
  }),
  new SvgIconAsset({
    id: 'game-monster-dragon',
    specimenCode: 'GM-26',
    nameJa: 'ドラゴン',
    nameEn: 'Dragon Monster',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['ドラゴン', '竜', 'ボス', 'モンスター', '翼', '火炎', 'rpg', 'dragon', 'boss'],
    description: '大きく広げた翼・しなやかな首・角のある頭・鋭い尾を備えた全身フォルムのドラゴン。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M12.2 11.2L5.2 4.4C4.2 6.8 3.8 9.2 4.6 11.4C6.2 10.6 7.4 11 8.4 12.2C9.6 11.4 10.8 11.4 12.2 11.2Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M12.2 11.2L5.2 4.4C4.2 6.8 3.8 9.2 4.6 11.4C6.2 10.6 7.4 11 8.4 12.2C9.6 11.4 10.8 11.4 12.2 11.2Z',
      }),
      new SvgPrimitiveNode('line', { x1: 10.2, y1: 9.6, x2: 5.2, y2: 8.2 }),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M16.4 3.8L17.4 5.8L20.8 6.8L20.4 8.6L17.4 8.8C16.2 10.4 16.4 12.8 15 14.8C13.4 16.6 10.6 17 8.4 15.8C9.2 13.8 11.2 12.4 13 11.4C14.4 10.4 14.4 8.4 15.6 6.6L16.4 3.8Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M16.4 3.8L17.4 5.8L20.8 6.8L20.4 8.6L17.4 8.8C16.2 10.4 16.4 12.8 15 14.8C13.4 16.6 10.6 17 8.4 15.8C9.2 13.8 11.2 12.4 13 11.4C14.4 10.4 14.4 8.4 15.6 6.6L16.4 3.8Z',
      }),
      new SvgPrimitiveNode('path', {
        d: 'M8.8 15.6C6.4 15.6 5.2 17.6 3.2 18.2L4.8 16.4M3.2 18.2L5.4 19.2',
      }),
      new SvgPrimitiveNode('path', {
        d: 'M14.4 15.2L15.8 19.6H17.6M10.4 16.2L9.8 19.6H11.6',
      }),
      new SvgPrimitiveNode(
        'circle',
        { cx: 18, cy: 6.9, r: 0.65, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill },
        'customFill'
      ),
    ],
  }),
  new SvgIconAsset({
    id: 'game-monster-goblin',
    specimenCode: 'GM-27',
    nameJa: 'ゴブリン',
    nameEn: 'Goblin Monster',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['ゴブリン', 'モンスター', '敵キャラ', 'ダンジョン', 'rpg', 'goblin', 'monster'],
    description: '大きく尖った耳とニヤリと笑う口元が印象的な緑肌のゴブリンモンスター。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M7.2 10.6L2.4 8.6L6.4 13.6C6.8 17 9 19.4 12 19.4C15 19.4 17.2 17 17.6 13.6L21.6 8.6L16.8 10.6A5.2 5.2 0 0 0 7.2 10.6Z',
          fill: GLOBAL_THEME.svgMotifColors.goblinGreenFill,
          opacity: 0.45,
        },
        'customFill'
      ),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M7.2 10.6L2.4 8.6L6.4 13.6C6.8 17 9 19.4 12 19.4C15 19.4 17.2 17 17.6 13.6L21.6 8.6L16.8 10.6A5.2 5.2 0 0 0 7.2 10.6Z',
          stroke: GLOBAL_THEME.svgMotifColors.goblinGreenStroke,
        },
        'customStroke'
      ),
      new SvgPrimitiveNode('path', { d: 'M8.2 10.6L10.8 11.8M15.8 10.6L13.2 11.8' }),
      new SvgPrimitiveNode(
        'circle',
        { cx: 9.5, cy: 13, r: 0.95, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill },
        'customFill'
      ),
      new SvgPrimitiveNode(
        'circle',
        { cx: 14.5, cy: 13, r: 0.95, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill },
        'customFill'
      ),
      new SvgPrimitiveNode('path', { d: 'M9 16L10.5 17L12 16L13.5 17L15 16' }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-monster-skeleton',
    specimenCode: 'GM-28',
    nameJa: 'スケルトン',
    nameEn: 'Skeleton Monster',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['スケルトン', '骸骨', 'アンデッド', 'モンスター', 'rpg', 'skeleton', 'skull'],
    description: 'ダンジョンに潜むアンデッドの定番敵キャラ・スケルトン頭蓋骨アイコン。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M5.5 11A6.5 6.5 0 1 1 18.5 11C18.5 13.4 17.3 15.2 15.8 16.2V19.2A1.2 1.2 0 0 1 14.6 20.4H9.4A1.2 1.2 0 0 1 8.2 19.2V16.2C6.7 15.2 5.5 13.4 5.5 11Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M5.5 11A6.5 6.5 0 1 1 18.5 11C18.5 13.4 17.3 15.2 15.8 16.2V19.2A1.2 1.2 0 0 1 14.6 20.4H9.4A1.2 1.2 0 0 1 8.2 19.2V16.2C6.7 15.2 5.5 13.4 5.5 11Z',
      }),
      new SvgPrimitiveNode('circle', { cx: 9.3, cy: 11.6, r: 1.6 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 14.7, cy: 11.6, r: 1.6 }, 'solidFill'),
      new SvgPrimitiveNode('path', { d: 'M11.3 14.8L12 13.5L12.7 14.8' }),
      new SvgPrimitiveNode('path', { d: 'M10.4 17.8V20.4M12 17.8V20.4M13.6 17.8V20.4' }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-monster-bat',
    specimenCode: 'GM-29',
    nameJa: 'コウモリモンスター',
    nameEn: 'Dungeon Bat',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['コウモリ', 'モンスター', '洞窟', '飛行', 'rpg', 'bat', 'monster'],
    description: '赤い瞳を光らせて洞窟を羽ばたくRPG定番の飛行モンスター・コウモリ。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M9.5 11.2C7.4 8.2 4.6 7.8 2.4 9.6C3.4 11.8 3.6 14.2 3.2 15.8C5.2 14.8 7 15.2 8.8 16.4' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M9.5 11.2C7.4 8.2 4.6 7.8 2.4 9.6C3.4 11.8 3.6 14.2 3.2 15.8C5.2 14.8 7 15.2 8.8 16.4',
      }),
      new SvgPrimitiveNode(
        'path',
        { d: 'M14.5 11.2C16.6 8.2 19.4 7.8 21.6 9.6C20.6 11.8 20.4 14.2 20.8 15.8C18.8 14.8 17 15.2 15.2 16.4' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M14.5 11.2C16.6 8.2 19.4 7.8 21.6 9.6C20.6 11.8 20.4 14.2 20.8 15.8C18.8 14.8 17 15.2 15.2 16.4',
      }),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M9.2 11.5L9.8 8.2L11.4 9.8H12.6L14.2 8.2L14.8 11.5C15.2 14.4 14 17 12 17.8C10 17 8.8 14.4 9.2 11.5Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M9.2 11.5L9.8 8.2L11.4 9.8H12.6L14.2 8.2L14.8 11.5C15.2 14.4 14 17 12 17.8C10 17 8.8 14.4 9.2 11.5Z',
      }),
      new SvgPrimitiveNode(
        'circle',
        { cx: 10.9, cy: 12.2, r: 0.65, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed },
        'customFill'
      ),
      new SvgPrimitiveNode(
        'circle',
        { cx: 13.1, cy: 12.2, r: 0.65, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed },
        'customFill'
      ),
    ],
  }),
  new SvgIconAsset({
    id: 'game-monster-mimic',
    specimenCode: 'GM-30',
    nameJa: 'ミミック',
    nameEn: 'Mimic Monster',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['ミミック', '宝箱', '罠', 'モンスター', 'rpg', 'mimic', 'trap', 'monster'],
    description: '宝箱に擬態して鋭い牙と赤い瞳を覗かせるダンジョンの罠モンスター・ミミック。',
    nodes: [
      new SvgPrimitiveNode(
        'rect',
        { x: 3.8, y: 13.8, width: 16.4, height: 6.4, rx: 1.4 },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('rect', { x: 3.8, y: 13.8, width: 16.4, height: 6.4, rx: 1.4 }),
      new SvgPrimitiveNode('path', {
        d: 'M3.8 10.2V8A4.2 4.2 0 0 1 8 3.8H16A4.2 4.2 0 0 1 20.2 8V10.2H3.8Z',
      }),
      new SvgPrimitiveNode('path', {
        d: 'M5.4 10.2L6.8 12.2L8.2 10.2M15.8 10.2L17.2 12.2L18.6 10.2',
      }),
      new SvgPrimitiveNode('path', {
        d: 'M6.6 13.8L8 12.2L9.4 13.8M14.6 13.8L16 12.2L17.4 13.8',
      }),
      new SvgPrimitiveNode(
        'circle',
        { cx: 10.3, cy: 12, r: 0.8, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed },
        'customFill'
      ),
      new SvgPrimitiveNode(
        'circle',
        { cx: 13.7, cy: 12, r: 0.8, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed },
        'customFill'
      ),
    ],
  }),

  // =========================================================================
  // 各種ゲームアイテム・装備・消耗品 (GM-31 〜 GM-42)
  // =========================================================================
  new SvgIconAsset({
    id: 'game-item-bomb',
    specimenCode: 'GM-31',
    nameJa: '爆弾',
    nameEn: 'Game Bomb',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['爆弾', 'ボム', 'アイテム', '爆発', 'アクション', 'bomb', 'item'],
    description: '導火線に火花が散るアクション・パズルゲーム定番の丸型爆弾アイテム。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 11, cy: 14, r: 6.5 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 11, cy: 14, r: 6.5 }),
      new SvgPrimitiveNode('path', { d: 'M13.8 8.2L15.2 6.8L17.2 8.8L15.8 10.2' }),
      new SvgPrimitiveNode('path', { d: 'M16.2 7.8C17.4 6.2 19 5.6 20 4.4' }),
      new SvgPrimitiveNode('path', { d: 'M7.8 12.2A3.6 3.6 0 0 1 10.5 10.4' }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-item-gem',
    specimenCode: 'GM-32',
    nameJa: '魔法の宝石',
    nameEn: 'Magic Gem',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['宝石', 'ジェム', 'ダイヤ', '課金石', 'アイテム', 'gem', 'crystal', 'jewel'],
    description: 'ガチャ石やレア鉱石・強化素材として幅広く使える多面カットの魔法宝石。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M7.2 4.5H16.8L20.5 9.6L12 19.8L3.5 9.6L7.2 4.5Z',
          fill: GLOBAL_THEME.svgMotifColors.gemVioletFill,
          opacity: 0.36,
        },
        'customFill'
      ),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M7.2 4.5H16.8L20.5 9.6L12 19.8L3.5 9.6L7.2 4.5Z',
          stroke: GLOBAL_THEME.svgMotifColors.gemVioletStroke,
        },
        'customStroke'
      ),
      new SvgPrimitiveNode(
        'line',
        { x1: 3.5, y1: 9.6, x2: 20.5, y2: 9.6, stroke: GLOBAL_THEME.svgMotifColors.gemVioletStroke },
        'customStroke'
      ),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M7.2 4.5L9.2 9.6L12 19.8L14.8 9.6L16.8 4.5',
          stroke: GLOBAL_THEME.svgMotifColors.gemVioletStroke,
        },
        'customStroke'
      ),
    ],
  }),
  new SvgIconAsset({
    id: 'game-item-scroll',
    specimenCode: 'GM-33',
    nameJa: '魔法の巻物',
    nameEn: 'Magic Scroll',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['巻物', 'スクロール', '魔法', 'スキル書', 'アイテム', 'scroll', 'spell'],
    description: '呪文習得やクエスト依頼書・レシピ表示に使える羊皮紙の魔法スクロール。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 6.2, y: 5.2, width: 11.6, height: 13.6, rx: 1.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.2, y: 3.6, width: 15.6, height: 2.8, rx: 1.4 }),
      new SvgPrimitiveNode('rect', { x: 4.2, y: 17.6, width: 15.6, height: 2.8, rx: 1.4 }),
      new SvgPrimitiveNode('path', { d: 'M6.2 6.4V17.6M17.8 6.4V17.6' }),
      new SvgPrimitiveNode('line', { x1: 8.8, y1: 9.6, x2: 15.2, y2: 9.6 }),
      new SvgPrimitiveNode('line', { x1: 8.8, y1: 12.2, x2: 13.8, y2: 12.2 }),
      new SvgPrimitiveNode('line', { x1: 8.8, y1: 14.8, x2: 14.6, y2: 14.8 }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-item-dungeon-key',
    specimenCode: 'GM-34',
    nameJa: 'ダンジョンの鍵',
    nameEn: 'Dungeon Key',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['鍵', 'キー', 'ボス部屋', '宝箱', 'アイテム', 'key', 'dungeon'],
    description: 'ボス部屋の扉や封印された宝箱を解錠するための装飾付き黄金ダンジョンキー。',
    nodes: [
      new SvgPrimitiveNode(
        'polygon',
        {
          points: '12,3.2 16.5,7.7 12,12.2 7.5,7.7',
          fill: GLOBAL_THEME.svgMotifColors.warningYellowFill,
          opacity: 0.36,
        },
        'customFill'
      ),
      new SvgPrimitiveNode(
        'polygon',
        {
          points: '12,3.2 16.5,7.7 12,12.2 7.5,7.7',
          stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke,
        },
        'customStroke'
      ),
      new SvgPrimitiveNode(
        'circle',
        { cx: 12, cy: 7.7, r: 1.4, stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke },
        'customStroke'
      ),
      new SvgPrimitiveNode(
        'line',
        { x1: 12, y1: 12.2, x2: 12, y2: 20.6, stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke },
        'customStroke'
      ),
      new SvgPrimitiveNode(
        'path',
        { d: 'M12 16.2H15.4M12 19H16.2', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke },
        'customStroke'
      ),
    ],
  }),
  new SvgIconAsset({
    id: 'game-item-magic-wand',
    specimenCode: 'GM-35',
    nameJa: '魔法の杖',
    nameEn: 'Magic Wand',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['杖', 'ワンド', '魔法', '武器', 'アイテム', 'wand', 'staff', 'magic'],
    description: '星型の先端から魔法の粒子を放つ魔導士・エンチャンター向けワンドアイテム。',
    nodes: [
      new SvgPrimitiveNode(
        'polygon',
        {
          points: '16.5,3.5 17.6,6.1 20.4,6.4 18.2,8.2 18.9,11 16.5,9.5 14.1,11 14.8,8.2 12.6,6.4 15.4,6.1',
          fill: GLOBAL_THEME.svgMotifColors.warningYellowFill,
          opacity: 0.65,
        },
        'customFill'
      ),
      new SvgPrimitiveNode('polygon', {
        points: '16.5,3.5 17.6,6.1 20.4,6.4 18.2,8.2 18.9,11 16.5,9.5 14.1,11 14.8,8.2 12.6,6.4 15.4,6.1',
      }),
      new SvgPrimitiveNode('line', { x1: 14.2, y1: 9.8, x2: 4.2, y2: 19.8 }),
      new SvgPrimitiveNode('line', { x1: 6.4, y1: 15.8, x2: 8.2, y2: 17.6 }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-item-battle-axe',
    specimenCode: 'GM-36',
    nameJa: 'バトルアックス',
    nameEn: 'Battle Axe',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['斧', 'アックス', '武器', '重装備', 'アイテム', 'axe', 'weapon'],
    description: '両刃の重厚な刃を備えた戦士・バーサーカー向けバトルアックス武器アイテム。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M12 6.8C9.2 4.6 6.2 4.4 4.2 5.8C5.2 8.8 5.2 11.4 4.2 14.2C6.2 15.6 9.2 15.4 12 13.2C14.8 15.4 17.8 15.6 19.8 14.2C18.8 11.4 18.8 8.8 19.8 5.8C17.8 4.4 14.8 4.6 12 6.8Z',
        },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M12 6.8C9.2 4.6 6.2 4.4 4.2 5.8C5.2 8.8 5.2 11.4 4.2 14.2C6.2 15.6 9.2 15.4 12 13.2C14.8 15.4 17.8 15.6 19.8 14.2C18.8 11.4 18.8 8.8 19.8 5.8C17.8 4.4 14.8 4.6 12 6.8Z',
      }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 3.4, x2: 12, y2: 20.6 }),
      new SvgPrimitiveNode('line', { x1: 10.5, y1: 20.6, x2: 13.5, y2: 20.6 }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-item-armor',
    specimenCode: 'GM-37',
    nameJa: '鉄の鎧',
    nameEn: 'Plate Armor',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['鎧', '防具', '装備', 'アーマー', 'アイテム', 'armor', 'equipment'],
    description: '胴防具スロットや防御力アップ表現に最適なプレートメイル胸当てアイコン。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M6.5 7.4L9.4 5.2H14.6L17.5 7.4L19.8 9.2L18 12.6L16.5 11.6V19.6H7.5V11.6L6 12.6L4.2 9.2L6.5 7.4Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M6.5 7.4L9.4 5.2H14.6L17.5 7.4L19.8 9.2L18 12.6L16.5 11.6V19.6H7.5V11.6L6 12.6L4.2 9.2L6.5 7.4Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M9.4 5.2C10.2 7.2 13.8 7.2 14.6 5.2' }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 7.6, x2: 12, y2: 16.5 }),
      new SvgPrimitiveNode('line', { x1: 7.5, y1: 16.5, x2: 16.5, y2: 16.5 }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-item-boots',
    specimenCode: 'GM-38',
    nameJa: 'はやてのブーツ',
    nameEn: 'Winged Boots',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['ブーツ', '靴', '素早さ', 'スピード', '装備', 'アイテム', 'boots', 'speed'],
    description: '移動速度・素早さステータスアップを象徴する羽根付きスピードブーツ。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M8 5.4H13.4V12.6L18.4 14.2A2.4 2.4 0 0 1 20.2 16.5V18.8H7.2V12.4L8 5.4Z' },
        'duotoneFill'
      ),
      new SvgPrimitiveNode('path', {
        d: 'M8 5.4H13.4V12.6L18.4 14.2A2.4 2.4 0 0 1 20.2 16.5V18.8H7.2V12.4L8 5.4Z',
      }),
      new SvgPrimitiveNode('line', { x1: 7.2, y1: 16.8, x2: 20.2, y2: 16.8 }),
      new SvgPrimitiveNode('path', { d: 'M7.8 9.8L3.8 7.6L5.4 10.6L3.6 11.6L7.6 12.4' }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-item-ring',
    specimenCode: 'GM-39',
    nameJa: '力の指輪',
    nameEn: 'Power Ring',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['指輪', 'リング', 'アクセサリー', '装飾品', '装備', 'アイテム', 'ring', 'accessory'],
    description: 'アクセサリー装備枠やバフ効果を示す魔石付きの黄金リングアイテム。',
    nodes: [
      new SvgPrimitiveNode(
        'polygon',
        {
          points: '12,3.4 14.8,6.2 12,8.8 9.2,6.2',
          fill: GLOBAL_THEME.svgMotifColors.gemVioletFill,
          opacity: 0.72,
        },
        'customFill'
      ),
      new SvgPrimitiveNode(
        'polygon',
        {
          points: '12,3.4 14.8,6.2 12,8.8 9.2,6.2',
          stroke: GLOBAL_THEME.svgMotifColors.gemVioletStroke,
        },
        'customStroke'
      ),
      new SvgPrimitiveNode(
        'circle',
        { cx: 12, cy: 14.2, r: 5.8, stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke },
        'customStroke'
      ),
      new SvgPrimitiveNode(
        'path',
        { d: 'M9.4 14.2A2.6 2.6 0 0 0 14.6 14.2', stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke },
        'customStroke'
      ),
    ],
  }),
  new SvgIconAsset({
    id: 'game-item-mana-bottle',
    specimenCode: 'GM-40',
    nameJa: 'MPポーション',
    nameEn: 'Mana Potion',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['mp', 'マナ', '魔力回復', 'ポーション', 'アイテム', 'mana', 'potion'],
    description: '魔力・MP回復アイテムをひと目で区別できる蒼い菱形ボトルのMPポーション。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M6.4 14.8L12 19.6L17.6 14.8L15.4 12.4H8.6L6.4 14.8Z',
          fill: GLOBAL_THEME.svgMotifColors.manaBlueFill,
          opacity: 0.45,
        },
        'customFill'
      ),
      new SvgPrimitiveNode('rect', { x: 10, y: 3.2, width: 4, height: 2.4, rx: 0.7 }),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M10.4 5.6V8.2L5.6 13.8L12 19.8L18.4 13.8L13.6 8.2V5.6',
          stroke: GLOBAL_THEME.svgMotifColors.manaBlueStroke,
        },
        'customStroke'
      ),
      new SvgPrimitiveNode(
        'line',
        { x1: 7.8, y1: 13.6, x2: 16.2, y2: 13.6, stroke: GLOBAL_THEME.svgMotifColors.manaBlueStroke },
        'customStroke'
      ),
      new SvgPrimitiveNode(
        'circle',
        { cx: 10.8, cy: 15.8, r: 0.75, fill: GLOBAL_THEME.svgMotifColors.manaBlueFill },
        'customFill'
      ),
      new SvgPrimitiveNode(
        'circle',
        { cx: 13.4, cy: 16.6, r: 0.65, fill: GLOBAL_THEME.svgMotifColors.manaBlueFill },
        'customFill'
      ),
    ],
  }),
  new SvgIconAsset({
    id: 'game-item-meat',
    specimenCode: 'GM-41',
    nameJa: '回復のお肉',
    nameEn: 'RPG Roast Meat',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['肉', 'マンガ肉', '食料', 'スタミナ回復', 'アイテム', 'meat', 'food', 'heal'],
    description: 'スタミナやHPを全快させるゲーム定番のこんがり骨付きロースト肉アイテム。',
    nodes: [
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 12.8, rx: 6.1, ry: 4.5 }, 'duotoneFill'),
      new SvgPrimitiveNode('ellipse', { cx: 12, cy: 12.8, rx: 6.1, ry: 4.5 }),
      new SvgPrimitiveNode('path', {
        d: 'M5.9 12.8H3.8A1.2 1.2 0 1 1 3.8 11A1.2 1.2 0 1 1 3.8 14.6',
      }),
      new SvgPrimitiveNode('path', {
        d: 'M18.1 12.8H20.2A1.2 1.2 0 1 0 20.2 11A1.2 1.2 0 1 0 20.2 14.6',
      }),
      new SvgPrimitiveNode('path', {
        d: 'M9.6 10.6C10.2 12.2 10.2 13.4 9.6 15M14.4 10.6C13.8 12.2 13.8 13.4 14.4 15',
      }),
    ],
  }),
  new SvgIconAsset({
    id: 'game-item-backpack',
    specimenCode: 'GM-42',
    nameJa: '冒険者のリュック',
    nameEn: 'Inventory Bag',
    category: 'gaming',
    styleVariant: 'duotone',
    tags: ['リュック', 'カバン', '持ち物', 'インベントリ', 'アイテム', 'bag', 'inventory'],
    description: '所持品一覧・インベントリメニューのボタンに最適な冒険者のバックパック。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5.2, y: 7.6, width: 13.6, height: 12.4, rx: 3 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 5.2, y: 7.6, width: 13.6, height: 12.4, rx: 3 }),
      new SvgPrimitiveNode('path', { d: 'M9.4 7.6V5.6A2.6 2.6 0 0 1 14.6 5.6V7.6' }),
      new SvgPrimitiveNode('path', { d: 'M5.4 11.4H18.6' }),
      new SvgPrimitiveNode('rect', { x: 10.6, y: 10, width: 2.8, height: 3.2, rx: 0.6 }),
      new SvgPrimitiveNode('rect', { x: 7.6, y: 15, width: 8.8, height: 3.2, rx: 1 }),
    ],
  }),
];
