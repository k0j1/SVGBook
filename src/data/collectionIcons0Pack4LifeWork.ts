import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第4弾キュレーション（ビジネス・分析 / 医療・ヘルスケア / 教育・学習 / 生活・グルメ：計100点）。
 * すべて24×24光学フレーム・パーツ分離済みデュオトーン設計のオリジナルSVGとして再構築。
 */
export const ICONS0_PACK4_LIFE_WORK_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // ビジネス・分析 (BZ-37 〜 BZ-61: 25点)
  // =========================================================================

  // BZ-37 — 参考: icons0.dev (lucide/briefcase-business)
  new SvgIconAsset({
    id: 'biz-i4-exec-briefcase',
    specimenCode: 'BZ-37',
    nameJa: '経営ブリーフケース',
    nameEn: 'Executive Briefcase',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['営業鞄', 'ビジネス', '出張', 'briefcase', 'business'],
    description: '中央留め具を備えたスタイリッシュな経営・営業用ブリーフケースSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.6, y: 6.36, width: 18.8, height: 13.16, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 6.36 V4.48 a1.88 1.88 0 0 0 -1.88 -1.88 h-3.76 a1.88 1.88 0 0 0 -1.88 1.88 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 12.94 a17.06 17.06 0 0 1 -18.8 0' }),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 6.36, width: 18.8, height: 13.16, rx: 1.88 }),
    ],
  }),

  // BZ-38 — 参考: icons0.dev (lucide/building)
  new SvgIconAsset({
    id: 'biz-i4-office-tower',
    specimenCode: 'BZ-38',
    nameJa: '都市オフィスビル',
    nameEn: 'City Office Building',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['オフィスビル', '企業', '不動産', 'building', 'office'],
    description: '整然と窓が並ぶスタイリッシュな高層オフィスビルSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.48, y: 2.6, width: 15.04, height: 18.8, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 10.12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M12 13.88 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M12 6.36 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 10.12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 13.88 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 6.36 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 10.12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 13.88 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 6.36 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 21.4 v-2.82 a0.94 0.94 0 0 1 0.94 -0.94 h3.76 a0.94 0.94 0 0 1 0.94 0.94 v2.82' }),
      new SvgPrimitiveNode('rect', { x: 4.48, y: 2.6, width: 15.04, height: 18.8, rx: 1.88 }),
    ],
  }),

  // BZ-39 — 参考: icons0.dev (lucide/chart-bar-decreasing)
  new SvgIconAsset({
    id: 'biz-i4-bar-decreasing',
    specimenCode: 'BZ-39',
    nameJa: 'コスト削減推移棒',
    nameEn: 'Decreasing Bar Chart',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['削減推移', '横棒グラフ', '改善', 'chart', 'decreasing'],
    description: '上から下へ段階的に数値が減少するコスト改善グラフSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 3.54 v15.04 a1.88 1.88 0 0 0 1.88 1.88 h15.04' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 11.06 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 15.76 h2.82' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 6.36 h11.28' }),
    ],
  }),

  // BZ-40 — 参考: icons0.dev (lucide/chart-bar-increasing)
  new SvgIconAsset({
    id: 'biz-i4-bar-increasing',
    specimenCode: 'BZ-40',
    nameJa: '売上拡大ステップ棒',
    nameEn: 'Increasing Bar Chart',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['成長推移', '横棒グラフ', '売上増', 'chart', 'increasing'],
    description: '段階的にバーが伸びて右肩上がりの実績を示す横棒グラフSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 3.54 v15.04 a1.88 1.88 0 0 0 1.88 1.88 h15.04' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 11.06 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 15.76 h11.28' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 6.36 h2.82' }),
    ],
  }),

  // BZ-41 — 参考: icons0.dev (lucide/chart-column)
  new SvgIconAsset({
    id: 'biz-i4-column-chart',
    specimenCode: 'BZ-41',
    nameJa: '縦棒比較アナリティクス',
    nameEn: 'Vertical Column Chart',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['縦棒グラフ', '比較分析', 'BI', 'column', 'chart'],
    description: '複数指標の高さを比較しやすい定番の縦棒グラフSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 3.54 v15.04 a1.88 1.88 0 0 0 1.88 1.88 h15.04' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 16.7 V9.18' }),
      new SvgPrimitiveNode('path', { d: 'M12.94 16.7 V5.42' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 16.7 v-2.82' }),
    ],
  }),

  // BZ-42 — 参考: icons0.dev (lucide/chart-column-stacked)
  new SvgIconAsset({
    id: 'biz-i4-column-stacked',
    specimenCode: 'BZ-42',
    nameJa: '積み上げ縦棒レポート',
    nameEn: 'Stacked Column Chart',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['積み上げ縦棒', '構成比', '内訳', 'stacked', 'column'],
    description: '各期間の合計とカテゴリ内訳を同時に把握する積み上げ縦棒SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 14.82, y: 5.42, width: 3.76, height: 11.28, rx: 0.94 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11.06 12.94 H7.3' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 9.18 h-3.76' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 3.54 v15.04 a1.88 1.88 0 0 0 1.88 1.88 h15.04' }),
      new SvgPrimitiveNode('rect', { x: 14.82, y: 5.42, width: 3.76, height: 11.28, rx: 0.94 }),
      new SvgPrimitiveNode('rect', { x: 7.3, y: 8.24, width: 3.76, height: 8.46, rx: 0.94 }),
    ],
  }),

  // BZ-43 — 参考: icons0.dev (lucide/chart-line)
  new SvgIconAsset({
    id: 'biz-i4-line-analytics',
    specimenCode: 'BZ-43',
    nameJa: '折れ線KPI推移グラフ',
    nameEn: 'Line Trend Analytics',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['折れ線グラフ', 'KPI推移', '時系列', 'line-chart', 'kpi'],
    description: 'L字軸上で複数点の変動を追跡するKPI折れ線グラフSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 3.54 v15.04 a1.88 1.88 0 0 0 1.88 1.88 h15.04' }),
      new SvgPrimitiveNode('path', { d: 'M17.86 8.46 l-4.7 4.7 l-3.76 -3.76 l-2.82 2.82' }),
    ],
  }),

  // BZ-44 — 参考: icons0.dev (lucide/chart-no-axes-combined)
  new SvgIconAsset({
    id: 'biz-i4-combo-chart',
    specimenCode: 'BZ-44',
    nameJa: '複合コンボ業績グラフ',
    nameEn: 'Combined Trend Chart',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['複合グラフ', '業績', '売上と利益', 'combo', 'chart'],
    description: '棒グラフと上昇折れ線を重ねたエグゼクティブ業績チャートSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 15.76 v4.7' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 14.48 V20.46' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 10.74 V20.46' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 3.54 l-8.13 8.13 a0.47 0.47 0 0 1 -0.67 0 L9.51 8.57 a0.47 0.47 0 0 0 -0.66 0 L2.6 14.82' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 18.08 V20.46' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 14.5 V20.46' }),
    ],
  }),

  // BZ-45 — 参考: icons0.dev (lucide/chart-no-axes-gantt)
  new SvgIconAsset({
    id: 'biz-i4-gantt-schedule',
    specimenCode: 'BZ-45',
    nameJa: '工程ガントチャート',
    nameEn: 'Project Gantt Chart',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['ガントチャート', '工程表', '進捗管理', 'gantt', 'project'],
    description: '横バーの配置でタスク期間と依存関係を示す工程管理SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.36 5.42 h11.28' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 12 h9.4' }),
      new SvgPrimitiveNode('path', { d: 'M12 18.58 h7.52' }),
    ],
  }),

  // BZ-46 — 参考: icons0.dev (lucide/trending-up-down)
  new SvgIconAsset({
    id: 'biz-i4-market-volatility',
    specimenCode: 'BZ-46',
    nameJa: '市場ボラティリティ指標',
    nameEn: 'Market Volatility Trend',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['相場変動', 'ボラティリティ', '金融指標', 'volatility', 'market'],
    description: '上昇と下降の二方向矢印で市場変動・リスク分析を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.66 14.66 L20.46 20.46' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 15.76 v4.7 h-4.7' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 3.54 l-8.46 8.46 l-3.76 -3.76 l-5.64 5.64' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 8.24 V3.54 h-4.7' }),
    ],
  }),

  // BZ-47 — 参考: icons0.dev (lucide/calendar-days)
  new SvgIconAsset({
    id: 'biz-i4-monthly-calendar',
    specimenCode: 'BZ-47',
    nameJa: '月間予定カレンダー',
    nameEn: 'Monthly Schedule Grid',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['月間カレンダー', '営業日', '予定表', 'calendar', 'monthly'],
    description: '日付ドットグリッドを備えた見やすい月間スケジュール表SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.24 2.6 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 2.6 v2.82' }),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M3.54 9.18 h16.92' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 12.94 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M12 12.94 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 12.94 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 16.7 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M12 16.7 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 16.7 h0.01' }),
    ],
  }),

  // BZ-48 — 参考: icons0.dev (lucide/calendar-range)
  new SvgIconAsset({
    id: 'biz-i4-date-range',
    specimenCode: 'BZ-48',
    nameJa: '期間指定カレンダー',
    nameEn: 'Date Range Picker',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['期間指定', 'プロジェクト期間', '予約', 'date-range', 'calendar'],
    description: '開始日から終了日までの連続期間をハイライト表示するカレンダーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M15.76 2.6 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 9.18 h16.92' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 2.6 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 12.94 h-5.64' }),
      new SvgPrimitiveNode('path', { d: 'M12.94 16.7 H7.3' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 12.94 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 16.7 h0.01' }),
    ],
  }),

  // BZ-49 — 参考: icons0.dev (lucide/calendar-plus)
  new SvgIconAsset({
    id: 'biz-i4-schedule-add',
    specimenCode: 'BZ-49',
    nameJa: '新規予定スケジュール登録',
    nameEn: 'Add Calendar Event',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['予定追加', 'ミーティング登録', '予約', 'calendar-plus', 'event'],
    description: '右下にプラス記号を添えた新規アポイント登録カレンダーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.76 17.64 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 2.6 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 14.82 v5.64' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 11.53 V5.42 a1.88 1.88 0 0 0 -1.88 -1.88 H5.42 a1.88 1.88 0 0 0 -1.88 1.88 v13.16 a1.88 1.88 0 0 0 1.88 1.88 h7.8' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 9.18 h16.92' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 2.6 v2.82' }),
    ],
  }),

  // BZ-50 — 参考: icons0.dev (lucide/calendar-x)
  new SvgIconAsset({
    id: 'biz-i4-schedule-cancel',
    specimenCode: 'BZ-50',
    nameJa: '予定キャンセル休止',
    nameEn: 'Cancel Schedule Event',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['予定キャンセル', '休診日', '休業日', 'calendar-x', 'cancel'],
    description: '×印を添えた会議キャンセル・休業日カレンダーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.24 2.6 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 2.6 v2.82' }),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 16.92, height: 16.92, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M3.54 9.18 h16.92' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 12.94 l-3.76 3.76' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 12.94 l3.76 3.76' }),
    ],
  }),

  // BZ-51 — 参考: icons0.dev (lucide/clipboard-check)
  new SvgIconAsset({
    id: 'biz-i4-audit-approved',
    specimenCode: 'BZ-51',
    nameJa: '承認完了チェックボード',
    nameEn: 'Approved Audit Board',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['承認完了', '検収済み', '品質確認', 'clipboard-check', 'approved'],
    description: 'チェックマークを刻んだ検収完了・品質監査クリップボードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 8.24, y: 2.6, width: 7.52, height: 3.76, rx: 0.94 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 8.24, y: 2.6, width: 7.52, height: 3.76, rx: 0.94 }),
      new SvgPrimitiveNode('path', { d: 'M15.76 4.48 h1.88 a1.88 1.88 0 0 1 1.88 1.88 v13.16 a1.88 1.88 0 0 1 -1.88 1.88 H6.36 a1.88 1.88 0 0 1 -1.88 -1.88 V6.36 a1.88 1.88 0 0 1 1.88 -1.88 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M8.46 13.16 l1.88 1.88 l3.76 -3.76' }),
    ],
  }),

  // BZ-52 — 参考: icons0.dev (lucide/clipboard-pen-line)
  new SvgIconAsset({
    id: 'biz-i4-contract-draft',
    specimenCode: 'BZ-52',
    nameJa: '議事録・起案ボード',
    nameEn: 'Drafting Audit Board',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['起案', '議事録記入', '契約作成', 'clipboard-pen', 'draft'],
    description: 'ペンで直接書き込む業務起案・議事録クリップボードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 8.24, y: 2.6, width: 7.52, height: 3.76, rx: 0.94 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 8.24, y: 2.6, width: 7.52, height: 3.76, rx: 0.94 }),
      new SvgPrimitiveNode('path', { d: 'M8.24 4.48 H6.36 a1.88 1.88 0 0 0 -1.88 1.88 v13.16 a1.88 1.88 0 0 0 1.88 1.88 h11.28 a1.88 1.88 0 0 0 1.88 -1.88 v-0.47' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 4.48 h1.88 a1.88 1.88 0 0 1 1.63 0.94' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 17.64 h0.94' }),
      new SvgPrimitiveNode('path', { d: 'M20.82 12.59 a0.94 0.94 0 0 0 -2.82 -2.82 l-3.77 3.77 a1.88 1.88 0 0 0 -0.48 0.8 l-0.79 2.7 a0.47 0.47 0 0 0 0.58 0.58 l2.7 -0.79 a1.88 1.88 0 0 0 0.8 -0.48 z' }),
    ],
  }),

  // BZ-53 — 参考: icons0.dev (lucide/file-chart-column)
  new SvgIconAsset({
    id: 'biz-i4-report-bar',
    specimenCode: 'BZ-53',
    nameJa: '棒グラフ財務レポート',
    nameEn: 'Bar Report Document',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['財務レポート', '決算書', '資料', 'report', 'finance'],
    description: '書類シート内に棒グラフを収めた月次業績レポートSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.36 21.4 a1.88 1.88 0 0 1 -1.88 -1.88 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.36 21.4 a1.88 1.88 0 0 1 -1.88 -1.88 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 z' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v4.7 a0.94 0.94 0 0 0 0.94 0.94 h4.7' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 17.64 v-0.94' }),
      new SvgPrimitiveNode('path', { d: 'M12 17.64 v-5.64' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 17.64 v-2.82' }),
    ],
  }),

  // BZ-54 — 参考: icons0.dev (lucide/file-chart-line)
  new SvgIconAsset({
    id: 'biz-i4-report-trend',
    specimenCode: 'BZ-54',
    nameJa: '推移グラフ分析資料',
    nameEn: 'Trend Report Document',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['分析資料', '推移レポート', '提案書', 'report', 'trend'],
    description: '書類内に折れ線チャートを描いた市場分析レポートSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.36 21.4 a1.88 1.88 0 0 1 -1.88 -1.88 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.36 21.4 a1.88 1.88 0 0 1 -1.88 -1.88 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 z' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v4.7 a0.94 0.94 0 0 0 0.94 0.94 h4.7' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 12.94 l-3.29 3.29 l-1.88 -1.88 L8.24 16.7' }),
    ],
  }),

  // BZ-55 — 参考: icons0.dev (lucide/file-chart-pie)
  new SvgIconAsset({
    id: 'biz-i4-report-share',
    specimenCode: 'BZ-55',
    nameJa: '構成比シェア報告書',
    nameEn: 'Pie Report Document',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['シェア報告書', '構成比資料', '調査', 'report', 'share'],
    description: '円グラフを埋め込んだ市場シェア・予算配分報告書SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M9.18 15.76 a0.94 0.94 0 0 1 -0.94 -0.94 v-3.76 c0 -0.52 0.42 -0.95 0.94 -0.86 a5.64 5.64 0 0 1 4.63 4.63 c0.09 0.51 -0.34 0.94 -0.86 0.94 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.7 21.4 H17.64 a1.88 1.88 0 0 0 1.88 -1.88 V8.24 a2.26 2.26 0 0 0 -0.66 -1.6 l-3.37 -3.37 A2.26 2.26 0 0 0 13.88 2.6 H6.36 a1.88 1.88 0 0 0 -1.88 1.88 v3.3' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v4.7 a0.94 0.94 0 0 0 0.94 0.94 h4.7' }),
      new SvgPrimitiveNode('path', { d: 'M4.5 11.54 a5.64 5.64 0 1 0 7.96 7.97' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 15.76 a0.94 0.94 0 0 1 -0.94 -0.94 v-3.76 c0 -0.52 0.42 -0.95 0.94 -0.86 a5.64 5.64 0 0 1 4.63 4.63 c0.09 0.51 -0.34 0.94 -0.86 0.94 z' }),
    ],
  }),

  // BZ-56 — 参考: icons0.dev (lucide/file-text)
  new SvgIconAsset({
    id: 'biz-i4-business-doc',
    specimenCode: 'BZ-56',
    nameJa: '標準ビジネス文書',
    nameEn: 'Standard Business Doc',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['ビジネス文書', '企画書', '仕様書', 'document', 'proposal'],
    description: '端正な複数テキスト行を備えた企画書・業務仕様書SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.36 21.4 a1.88 1.88 0 0 1 -1.88 -1.88 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.36 21.4 a1.88 1.88 0 0 1 -1.88 -1.88 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h7.52 a2.26 2.26 0 0 1 1.6 0.66 l3.37 3.37 A2.26 2.26 0 0 1 19.52 8.24 v11.28 a1.88 1.88 0 0 1 -1.88 1.88 z' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v4.7 a0.94 0.94 0 0 0 0.94 0.94 h4.7' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 9.18 H8.24' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 12.94 H8.24' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 16.7 H8.24' }),
    ],
  }),

  // BZ-57 — 参考: icons0.dev (lucide/folder-root)
  new SvgIconAsset({
    id: 'biz-i4-org-root',
    specimenCode: 'BZ-57',
    nameJa: '組織ルートフォルダ',
    nameEn: 'Organization Root',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['組織階層', '部署ルート', '管理', 'org', 'root'],
    description: '起点ノードを備えた全社ディレクトリ・ルートプロジェクトフォルダSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.48 19.52 h15.04 a1.88 1.88 0 0 0 1.88 -1.88 V8.24 a1.88 1.88 0 0 0 -1.88 -1.88 h-7.45 a1.88 1.88 0 0 1 -1.56 -0.85 l-0.77 -1.13 A1.88 1.88 0 0 0 8.17 3.54 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v12.22 c0 1.03 0.85 1.88 1.88 1.88' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 19.52 h15.04 a1.88 1.88 0 0 0 1.88 -1.88 V8.24 a1.88 1.88 0 0 0 -1.88 -1.88 h-7.45 a1.88 1.88 0 0 1 -1.56 -0.85 l-0.77 -1.13 A1.88 1.88 0 0 0 8.17 3.54 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v12.22 c0 1.03 0.85 1.88 1.88 1.88' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12.94, r: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M12 14.82 v4.7' }),
    ],
  }),

  // BZ-58 — 参考: icons0.dev (lucide/target)
  new SvgIconAsset({
    id: 'biz-i4-bullseye-kpi',
    specimenCode: 'BZ-58',
    nameJa: 'KPI必達ブルズアイ',
    nameEn: 'KPI Bullseye Target',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['KPI', '目標達成', 'ターゲット', 'target', 'kpi'],
    description: '三重同心円で最重要経営指標の的中を表すターゲットSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 9.4 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 5.64 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 1.88 }),
    ],
  }),

  // BZ-59 — 参考: icons0.dev (lucide/workflow)
  new SvgIconAsset({
    id: 'biz-i4-business-workflow',
    specimenCode: 'BZ-59',
    nameJa: '業務フロー自動化',
    nameEn: 'Business Workflow',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['ワークフロー', '業務プロセス', '自動化', 'workflow', 'process'],
    description: '接続線で結ばれた複数ステップで業務自動化フローを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 7.52, height: 7.52, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.54, y: 3.54, width: 7.52, height: 7.52, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M7.3 11.06 v3.76 a1.88 1.88 0 0 0 1.88 1.88 h3.76' }),
      new SvgPrimitiveNode('rect', { x: 12.94, y: 12.94, width: 7.52, height: 7.52, rx: 1.88 }),
    ],
  }),

  // BZ-60 — 参考: icons0.dev (lucide/network)
  new SvgIconAsset({
    id: 'biz-i4-org-chart',
    specimenCode: 'BZ-60',
    nameJa: '組織ヒエラルキー図',
    nameEn: 'Org Hierarchy Tree',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['組織図', '部門構成', 'ネットワーク', 'org-chart', 'hierarchy'],
    description: '上位ノードから3部門へ展開する企業組織ツリー図SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 15.76, y: 15.76, width: 5.64, height: 5.64, rx: 0.94 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 15.76, y: 15.76, width: 5.64, height: 5.64, rx: 0.94 }),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 15.76, width: 5.64, height: 5.64, rx: 0.94 }),
      new SvgPrimitiveNode('rect', { x: 9.18, y: 2.6, width: 5.64, height: 5.64, rx: 0.94 }),
      new SvgPrimitiveNode('path', { d: 'M5.42 15.76 v-2.82 a0.94 0.94 0 0 1 0.94 -0.94 h11.28 a0.94 0.94 0 0 1 0.94 0.94 v2.82' }),
      new SvgPrimitiveNode('path', { d: 'M12 12 V8.24' }),
    ],
  }),

  // BZ-61 — 参考: icons0.dev (lucide/calculator)
  new SvgIconAsset({
    id: 'biz-i4-tax-calc',
    specimenCode: 'BZ-61',
    nameJa: '経理・税務電卓',
    nameEn: 'Accounting Calculator',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['経理', '見積もり', '会計計算', 'accounting', 'calculator'],
    description: '液晶窓とテンキーを備えた見積・経理計算用電卓SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.48, y: 2.6, width: 15.04, height: 18.8, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.48, y: 2.6, width: 15.04, height: 18.8, rx: 1.88 }),
      new SvgPrimitiveNode('path', { d: 'M8.24 6.36 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 13.88 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 10.12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M12 10.12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 10.12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M12 13.88 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 13.88 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M12 17.64 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 17.64 h0.01' }),
    ],
  }),

  // =========================================================================
  // 医療・ヘルスケア (HL-36 〜 HL-60: 25点)
  // =========================================================================

  // HL-36 — 参考: icons0.dev (lucide/thermometer-snowflake)
  new SvgIconAsset({
    id: 'med-i4-cold-therapy',
    specimenCode: 'HL-36',
    nameJa: '冷却アイシング療法',
    nameEn: 'Cold Compress Therapy',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['冷却', 'アイシング', '解熱', 'cold', 'therapy'],
    description: '温度計と雪結晶で発熱時の冷却ケア・保冷管理を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M19.52 14.39 a3.76 3.76 0 1 1 -3.76 0 V4.48 a1.88 1.88 0 0 1 3.76 0 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9.4 18.8 l-1.17 -2.35 L6.36 17.64' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 4.48 L8.95 6.83 L6.36 6.36' }),
      new SvgPrimitiveNode('path', { d: 'M10.67 14.82 H10.12' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 12 h6.11 L10.12 9.18' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 14.39 a3.76 3.76 0 1 1 -3.76 0 V4.48 a1.88 1.88 0 0 1 3.76 0 z' }),
      new SvgPrimitiveNode('path', { d: 'M3.76 9.4 l1.41 1.88 L4.48 13.88' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 20.46 l2.82 -5.64 l-1.41 -2.82' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 3.54 l2.82 5.64 h1.88' }),
    ],
  }),

  // HL-37 — 参考: icons0.dev (lucide/dna-off)
  new SvgIconAsset({
    id: 'med-i4-dna-screen',
    specimenCode: 'HL-37',
    nameJa: '遺伝子異常スクリーニング',
    nameEn: 'Genetic Screening Off',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['遺伝子検査', 'スクリーニング', '研究', 'dna', 'screening'],
    description: '二重らせんに斜線を重ねた遺伝子リスク除外検査SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.82 2.6 c-1.27 1.41 -1.97 2.82 -2.35 4.23 L13.88 8.24' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 6.36 l-2.72 -2.72' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 14.82 c3.13 -2.82 6.27 -2.82 9.4 -2.82' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 2.6 l18.8 18.8', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M19.52 9.18 l0.84 0.84' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 9.18 c-1.41 1.27 -2.82 1.97 -4.23 2.35 l-0.94 -0.94' }),
      new SvgPrimitiveNode('path', { d: 'M3.64 13.98 L4.48 14.82' }),
      new SvgPrimitiveNode('path', { d: 'M6.83 12.47 l0.94 0.94' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 17.64 l2.72 2.72' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 21.4 c1.27 -1.41 1.97 -2.82 2.35 -4.23 L10.12 15.76' }),
    ],
  }),

  // HL-38 — 参考: icons0.dev (lucide/cross)
  new SvgIconAsset({
    id: 'med-i4-clinic-cross',
    specimenCode: 'HL-38',
    nameJa: 'クリニック救護十字',
    nameEn: 'Clinic Aid Cross',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['救護', '診療所', 'クリニック', 'cross', 'clinic'],
    description: '均整の取れた太十字で総合診療・救護ステーションを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.48 9.18 a1.88 1.88 0 0 0 -1.88 1.88 v1.88 a1.88 1.88 0 0 0 1.88 1.88 h3.76 a0.94 0.94 0 0 1 0.94 0.94 v3.76 a1.88 1.88 0 0 0 1.88 1.88 h1.88 a1.88 1.88 0 0 0 1.88 -1.88 v-3.76 a0.94 0.94 0 0 1 0.94 -0.94 h3.76 a1.88 1.88 0 0 0 1.88 -1.88 v-1.88 a1.88 1.88 0 0 0 -1.88 -1.88 h-3.76 a0.94 0.94 0 0 1 -0.94 -0.94 V4.48 a1.88 1.88 0 0 0 -1.88 -1.88 h-1.88 a1.88 1.88 0 0 0 -1.88 1.88 v3.76 a0.94 0.94 0 0 1 -0.94 0.94 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 9.18 a1.88 1.88 0 0 0 -1.88 1.88 v1.88 a1.88 1.88 0 0 0 1.88 1.88 h3.76 a0.94 0.94 0 0 1 0.94 0.94 v3.76 a1.88 1.88 0 0 0 1.88 1.88 h1.88 a1.88 1.88 0 0 0 1.88 -1.88 v-3.76 a0.94 0.94 0 0 1 0.94 -0.94 h3.76 a1.88 1.88 0 0 0 1.88 -1.88 v-1.88 a1.88 1.88 0 0 0 -1.88 -1.88 h-3.76 a0.94 0.94 0 0 1 -0.94 -0.94 V4.48 a1.88 1.88 0 0 0 -1.88 -1.88 h-1.88 a1.88 1.88 0 0 0 -1.88 1.88 v3.76 a0.94 0.94 0 0 1 -0.94 0.94 z' }),
    ],
  }),

  // HL-39 — 参考: icons0.dev (lucide/briefcase-medical)
  new SvgIconAsset({
    id: 'med-i4-doctor-bag',
    specimenCode: 'HL-39',
    nameJa: '往診ドクターズバッグ',
    nameEn: 'Doctor Medical Bag',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['往診', '医療バッグ', '救急鞄', 'doctor-bag', 'visit'],
    description: '十字マーク入りの訪問診療・救急対応ドクターズバッグSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.6, y: 6.36, width: 18.8, height: 13.16, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 11.06 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 12.94 h-3.76' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 6.36 V4.48 a1.88 1.88 0 0 0 -1.88 -1.88 h-3.76 a1.88 1.88 0 0 0 -1.88 1.88 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 6.36 v13.16' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 6.36 v13.16' }),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 6.36, width: 18.8, height: 13.16, rx: 1.88 }),
    ],
  }),

  // HL-40 — 参考: icons0.dev (lucide/baby)
  new SvgIconAsset({
    id: 'med-i4-pediatrics-baby',
    specimenCode: 'HL-40',
    nameJa: '小児科・ベビーケア',
    nameEn: 'Pediatrics Baby Care',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['小児科', '産婦人科', 'ベビー', 'baby', 'pediatrics'],
    description: '愛らしい赤ちゃんの笑顔で小児医療・子育て支援を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.12 15.76 c0.47 0.28 1.13 0.47 1.88 0.47 s1.41 -0.19 1.88 -0.47' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M18.94 7.12 A8.46 8.46 0 0 1 20.27 10.31 a1.88 1.88 0 0 1 0 3.38 a8.46 8.46 0 0 1 -16.54 0 a1.88 1.88 0 0 1 0 -3.38 A8.46 8.46 0 0 1 12 3.54 c1.88 0 3.29 1.03 3.29 2.35 s-0.85 2.35 -1.88 2.35 c-0.75 0 -1.41 -0.38 -1.41 -0.94' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 12 h0.01' }),
    ],
  }),

  // HL-41 — 参考: icons0.dev (lucide/brain-circuit)
  new SvgIconAsset({
    id: 'med-i4-neuro-signal',
    specimenCode: 'HL-41',
    nameJa: '神経伝達AI診断',
    nameEn: 'Neural Diagnostics',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['神経伝達', '脳波診断', '医療AI', 'neuro', 'diagnostics'],
    description: '大脳半球と回路ノードで精密な神経伝達解析を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 5.42 a2.82 2.82 0 1 0 -5.64 0.12 a3.76 3.76 0 0 0 -2.37 5.42 a3.76 3.76 0 0 0 0.52 6.19 A3.76 3.76 0 1 0 12 17.64 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 5.42 a2.82 2.82 0 1 0 -5.64 0.12 a3.76 3.76 0 0 0 -2.37 5.42 a3.76 3.76 0 0 0 0.52 6.19 A3.76 3.76 0 1 0 12 17.64 Z' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 12.94 a4.23 4.23 0 0 0 2.82 -3.76' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 5.54 A2.82 2.82 0 0 0 6.74 6.83' }),
      new SvgPrimitiveNode('path', { d: 'M3.99 10.96 a3.76 3.76 0 0 1 0.55 -0.37' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 17.64 a3.76 3.76 0 0 1 -1.85 -0.49' }),
      new SvgPrimitiveNode('path', { d: 'M12 12.94 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12 17.64 h5.64 a1.88 1.88 0 0 1 1.88 1.88 v0.94' }),
      new SvgPrimitiveNode('path', { d: 'M12 8.24 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 8.24 V5.42 a1.88 1.88 0 0 1 1.88 -1.88' }),
      new SvgPrimitiveNode('circle', { cx: 15.76, cy: 12.94, r: 0.47 }),
      new SvgPrimitiveNode('circle', { cx: 17.64, cy: 3.54, r: 0.47 }),
      new SvgPrimitiveNode('circle', { cx: 19.52, cy: 20.46, r: 0.47 }),
      new SvgPrimitiveNode('circle', { cx: 19.52, cy: 8.24, r: 0.47 }),
    ],
  }),

  // HL-42 — 参考: icons0.dev (lucide/brain-cog)
  new SvgIconAsset({
    id: 'med-i4-cognitive-care',
    specimenCode: 'HL-42',
    nameJa: '認知リハビリケア',
    nameEn: 'Cognitive Therapy',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['認知ケア', 'メンタル調整', '脳トレ', 'cognitive', 'care'],
    description: '脳と歯車を組み合わせた認知機能リハビリ・思考ケアSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.2 13.89 l-0.36 0.87' }),
      new SvgPrimitiveNode('path', { d: 'M10.2 8.68 l-0.36 -0.87' }),
      new SvgPrimitiveNode('path', { d: 'M12.36 13.89 l0.36 0.87' }),
      new SvgPrimitiveNode('path', { d: 'M12.72 7.81 l-0.36 0.87' }),
      new SvgPrimitiveNode('path', { d: 'M13.89 10.21 l0.87 -0.36' }),
      new SvgPrimitiveNode('path', { d: 'M13.89 12.37 l0.87 0.36' }),
      new SvgPrimitiveNode('path', { d: 'M17.26 6.83 A2.82 2.82 0 1 0 12 5.42 a2.82 2.82 0 0 0 -5.29 -1.36 a2.82 2.82 0 0 0 -0.35 1.48 a3.76 3.76 0 0 0 -2.37 5.42' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 5.54 a3.76 3.76 0 0 1 2.37 5.42' }),
      new SvgPrimitiveNode('path', { d: 'M19.05 10.4 a3.76 3.76 0 0 1 -1.41 7.24' }),
      new SvgPrimitiveNode('path', { d: 'M4.51 17.15 A3.76 3.76 0 0 0 11.5 19.52 c0.17 -0.29 0.84 -0.29 1.01 0 a3.76 3.76 0 0 0 6.99 -2.37' }),
      new SvgPrimitiveNode('path', { d: 'M4.95 10.39 A3.76 3.76 0 0 0 6.36 17.64' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 5.54 a2.82 2.82 0 0 0 0.38 1.29' }),
      new SvgPrimitiveNode('path', { d: 'M9.4 10.92 l-0.87 -0.36' }),
      new SvgPrimitiveNode('path', { d: 'M9.4 13.08 l-0.87 0.36' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 2.82 }),
    ],
  }),

  // HL-43 — 参考: icons0.dev (lucide/ear-off)
  new SvgIconAsset({
    id: 'med-i4-hearing-support',
    specimenCode: 'HL-43',
    nameJa: '聴覚バリアフリー支援',
    nameEn: 'Hearing Accessibility',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['聴覚支援', '難聴ケア', '耳鼻科', 'hearing', 'support'],
    description: '耳アイコンに斜線を添えた聴覚サポート・手話案内SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.36 18.11 a3.29 3.29 0 1 0 6.58 0 c0 -1.48 0.86 -2.37 1.92 -3.25' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 8.71 c0 -0.7 0.12 -1.38 0.34 -2.01' }),
      new SvgPrimitiveNode('path', { d: 'M8.99 3.68 A6.11 6.11 0 0 1 18.58 8.71 c0 1.53 -0.41 2.64 -1.02 3.53' }),
      new SvgPrimitiveNode('path', { d: 'M12.47 6.36 A2.35 2.35 0 0 1 14.82 8.71' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 12.94 a1.88 1.88 0 0 0 1.71 -1.11' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 2.6 l18.8 18.8' }),
    ],
  }),

  // HL-44 — 参考: icons0.dev (lucide/person-standing)
  new SvgIconAsset({
    id: 'med-i4-posture-check',
    specimenCode: 'HL-44',
    nameJa: '姿勢・身体バランス診断',
    nameEn: 'Body Posture Check',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['姿勢診断', '整体', '身体測定', 'posture', 'body'],
    description: '直立人物シルエットで整体・リハビリ姿勢評価を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 5.42, r: 0.94 }),
      new SvgPrimitiveNode('path', { d: 'M8.46 18.8 l2.82 -5.64 l2.82 5.64' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 8.24 l5.64 1.88 l5.64 -1.88' }),
      new SvgPrimitiveNode('path', { d: 'M12 10.12 v3.76' }),
    ],
  }),

  // HL-45 — 参考: icons0.dev (lucide/heart-plus)
  new SvgIconAsset({
    id: 'med-i4-health-boost',
    specimenCode: 'HL-45',
    nameJa: '健康増進プラスハート',
    nameEn: 'Health Boost Heart',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['健康増進', '予防医療', 'ハートプラス', 'health', 'boost'],
    description: 'ハートにプラス記号を添えた健康サポート・予防接種SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.61 18.21 l-0.91 0.88 a1.88 1.88 0 0 1 -2.82 0.02 L5.42 14.82 c-1.41 -1.41 -2.82 -3.01 -2.82 -5.17 a5.17 5.17 0 0 1 9.02 -3.46 a0.53 0.53 0 0 0 0.77 0 A5.16 5.16 0 0 1 21.4 9.65 a4.89 4.89 0 0 1 -0.21 1.4' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 14.82 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 12 v5.64' }),
    ],
  }),

  // HL-46 — 参考: icons0.dev (lucide/heart-minus)
  new SvgIconAsset({
    id: 'med-i4-stress-relief',
    specimenCode: 'HL-46',
    nameJa: 'ストレス軽減ケア',
    nameEn: 'Stress Relief Heart',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['ストレス軽減', '血圧低下', 'リラックス', 'relief', 'heart'],
    description: 'ハートにマイナスを添えた負荷軽減・リラックスケアSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.98 17.85 l-1.29 1.24 a1.88 1.88 0 0 1 -2.82 0.02 L5.42 14.82 c-1.41 -1.41 -2.82 -3.01 -2.82 -5.17 a5.17 5.17 0 0 1 9.02 -3.46 a0.53 0.53 0 0 0 0.77 0 A5.16 5.16 0 0 1 21.4 9.65 a4.89 4.89 0 0 1 -0.23 1.48' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 14.82 h5.64' }),
    ],
  }),

  // HL-47 — 参考: icons0.dev (tabler/shield-heart)
  new SvgIconAsset({
    id: 'med-i4-immunity-shield',
    specimenCode: 'HL-47',
    nameJa: '免疫力ガードシールド',
    nameEn: 'Immunity Heart Shield',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['免疫力', '健康保護', 'シールド', 'immunity', 'health-shield'],
    description: '盾の中央にハートを宿して体の防御力と健康保護を示すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'm16.92 20.68 l3.15 -3.09 a2.01 2.01 0 0 0 0 -2.89 a2.11 2.11 0 0 0 -2.94 -0.01 l-0.21 0.21 l-0.21 -0.21 a2.11 2.11 0 0 0 -2.94 -0.01 a2.01 2.01 0 0 0 -0.01 2.89 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 20.46 A11.28 11.28 0 0 1 4.01 6.36 A11.28 11.28 0 0 0 12 3.54 a11.28 11.28 0 0 0 7.99 2.82 a11.28 11.28 0 0 1 0.36 4.7' }),
      new SvgPrimitiveNode('path', { d: 'M16.92 20.68 l3.15 -3.09 a2.01 2.01 0 0 0 0 -2.89 a2.11 2.11 0 0 0 -2.94 -0.01 l-0.21 0.21 l-0.21 -0.21 a2.11 2.11 0 0 0 -2.94 -0.01 a2.01 2.01 0 0 0 -0.01 2.89 z' }),
    ],
  }),

  // HL-48 — 参考: icons0.dev (tabler/vaccine)
  new SvgIconAsset({
    id: 'med-i4-vaccine-shot',
    specimenCode: 'HL-48',
    nameJa: '予防接種ワクチン',
    nameEn: 'Vaccination Syringe',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['予防接種', 'ワクチン', '免疫', 'vaccine', 'immunization'],
    description: '精密な目盛り付きシリンジで予防接種プログラムを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.98 2.82 l3.76 3.76' }),
      new SvgPrimitiveNode('path', { d: 'M17.86 4.7 l-4.23 4.23' }),
      new SvgPrimitiveNode('path', { d: 'M10.81 6.11 l5.64 5.64' }),
      new SvgPrimitiveNode('path', { d: 'M15.51 10.81 L10.12 17.64 H6.36 v-3.76 l6.11 -6.11' }),
      new SvgPrimitiveNode('path', { d: 'M7.77 12.47 L9.18 13.88' }),
      new SvgPrimitiveNode('path', { d: 'M10.59 9.65 L12 11.06' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 20.46 l2.82 -2.82' }),
    ],
  }),

  // HL-49 — 参考: icons0.dev (tabler/vaccine-bottle)
  new SvgIconAsset({
    id: 'med-i4-vaccine-vial',
    specimenCode: 'HL-49',
    nameJa: 'ワクチン薬液バイアル',
    nameEn: 'Vaccine Glass Vial',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['バイアル', '血清', '薬瓶', 'vial', 'vaccine'],
    description: '密封キャップを備えた医療用ガラスバイアル薬液瓶SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9.18 4.48 a0.94 0.94 0 0 1 0.94 -0.94 h3.76 a0.94 0.94 0 0 1 0.94 0.94 v0.94 a0.94 0.94 0 0 1 -0.94 0.94 h-3.76 a0.94 0.94 0 0 1 -0.94 -0.94 z' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 6.36 v0.92 c0 0.82 -0.6 1.53 -1.41 1.66 S7.3 9.78 7.3 10.61 V18.58 a1.88 1.88 0 0 0 1.88 1.88 h5.64 a1.88 1.88 0 0 0 1.88 -1.88 v-7.97 c0 -0.82 -0.6 -1.53 -1.41 -1.66 A1.69 1.69 0 0 1 13.88 7.28 V6.36' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 12 h9.4' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 17.64 h9.4' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 14.82 h1.88' }),
    ],
  }),

  // HL-50 — 参考: icons0.dev (tabler/heart-rate-monitor)
  new SvgIconAsset({
    id: 'med-i4-vital-monitor',
    specimenCode: 'HL-50',
    nameJa: '集中治療バイタル画面',
    nameEn: 'ICU Vital Monitor',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['バイタルモニター', 'ICU', '心電計', 'vital', 'monitor'],
    description: '画面上に心拍波形を映し出す病院用バイタルモニターSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.54 5.42 a0.94 0.94 0 0 1 0.94 -0.94 h15.04 a0.94 0.94 0 0 1 0.94 0.94 v9.4 a0.94 0.94 0 0 1 -0.94 0.94 H4.48 a0.94 0.94 0 0 1 -0.94 -0.94 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 5.42 a0.94 0.94 0 0 1 0.94 -0.94 h15.04 a0.94 0.94 0 0 1 0.94 0.94 v9.4 a0.94 0.94 0 0 1 -0.94 0.94 H4.48 a0.94 0.94 0 0 1 -0.94 -0.94 z' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 19.52 h9.4' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 15.76 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 15.76 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 10.12 h1.88 l1.88 2.82 l1.88 -5.64 l0.94 2.82 h2.82' }),
    ],
  }),

  // HL-51 — 参考: icons0.dev (tabler/pills)
  new SvgIconAsset({
    id: 'med-i4-dual-medicine',
    specimenCode: 'HL-51',
    nameJa: '処方カプセル＆錠剤',
    nameEn: 'Prescribed Pills Pair',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['処方薬', '服薬管理', '錠剤', 'pills', 'prescription'],
    description: 'カプセルと丸錠剤の組み合わせで服薬スケジュールを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.54 8.24 a4.7 4.7 0 1 0 9.4 0 A4.7 4.7 0 1 0 3.54 8.24' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 8.24 a4.7 4.7 0 1 0 9.4 0 A4.7 4.7 0 1 0 3.54 8.24' }),
      new SvgPrimitiveNode('path', { d: 'M12.94 16.7 a3.76 3.76 0 1 0 7.52 0 a3.76 3.76 0 1 0 -7.52 0' }),
      new SvgPrimitiveNode('path', { d: 'M4.95 4.95 l6.58 6.58' }),
      new SvgPrimitiveNode('path', { d: 'M19.05 14.35 l-4.7 4.7' }),
    ],
  }),

  // HL-52 — 参考: icons0.dev (tabler/medicine-syrup)
  new SvgIconAsset({
    id: 'med-i4-syrup-bottle',
    specimenCode: 'HL-52',
    nameJa: '内服シロップ薬瓶',
    nameEn: 'Liquid Medicine Syrup',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['シロップ薬', '小児薬', '漢方液', 'syrup', 'medicine'],
    description: '計量ボトルと十字ラベルを備えた液体内服薬シロップSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8.24 20.46 h7.52 a0.94 0.94 0 0 0 0.94 -0.94 V10.12 a2.82 2.82 0 0 0 -2.82 -2.82 h-3.76 a2.82 2.82 0 0 0 -2.82 2.82 v9.4 a0.94 0.94 0 0 0 0.94 0.94' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.24 20.46 h7.52 a0.94 0.94 0 0 0 0.94 -0.94 V10.12 a2.82 2.82 0 0 0 -2.82 -2.82 h-3.76 a2.82 2.82 0 0 0 -2.82 2.82 v9.4 a0.94 0.94 0 0 0 0.94 0.94' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 13.88 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12 12 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 7.3 V4.48 a0.94 0.94 0 0 1 0.94 -0.94 h1.88 a0.94 0.94 0 0 1 0.94 0.94 v2.82' }),
    ],
  }),

  // HL-53 — 参考: icons0.dev (tabler/dna-2)
  new SvgIconAsset({
    id: 'med-i4-genome-helix',
    specimenCode: 'HL-53',
    nameJa: 'ゲノム配列解析',
    nameEn: 'Genome Helix Analysis',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['ゲノム', 'DNA解析', 'バイオ', 'genome', 'helix'],
    description: '立体交差する塩基対で精密なゲノム医療研究を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.7 3.54 v0.94 q-0.01 4.73 -4.71 7.53 c-3.13 1.87 3.14 -1.88 0.01 -0.01 c-3.13 1.87 -4.7 4.38 -4.71 7.53 v0.94' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 20.47 v-0.94 q-0.01 -4.73 -4.71 -7.53 c-3.13 -1.87 3.14 1.88 0.01 0.01 C8.87 10.14 7.3 7.63 7.29 4.48 V3.54' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 4.48 h9.4' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 19.52 h9.4' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 8.24 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 15.76 h7.52' }),
    ],
  }),

  // HL-54 — 参考: icons0.dev (tabler/virus)
  new SvgIconAsset({
    id: 'med-i4-virus-cell',
    specimenCode: 'HL-54',
    nameJa: 'ウイルス病原体顕微',
    nameEn: 'Virus Pathogen Cell',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['ウイルス', '感染症', '病理', 'virus', 'pathogen'],
    description: 'スパイク突起を持つ球状ウイルス粒子で感染症対策を示すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.3 12 a4.7 4.7 0 1 0 9.4 0 a4.7 4.7 0 1 0 -9.4 0' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.3 12 a4.7 4.7 0 1 0 9.4 0 a4.7 4.7 0 1 0 -9.4 0' }),
      new SvgPrimitiveNode('path', { d: 'M12 7.3 V3.54' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 3.54 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M15.32 8.68 l2.66 -2.66' }),
      new SvgPrimitiveNode('path', { d: 'M17.32 5.36 l1.33 1.33' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 12 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 11.06 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M15.32 15.32 l2.66 2.66' }),
      new SvgPrimitiveNode('path', { d: 'M18.64 17.32 l-1.33 1.33' }),
      new SvgPrimitiveNode('path', { d: 'M12 16.7 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12.94 20.46 h-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M8.68 15.32 l-2.66 2.66' }),
      new SvgPrimitiveNode('path', { d: 'M6.68 18.64 L5.35 17.32' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 12 H3.54' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 12.94 v-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M8.68 8.68 L6.02 6.02' }),
      new SvgPrimitiveNode('path', { d: 'M5.36 6.68 L6.68 5.35' }),
    ],
  }),

  // HL-55 — 参考: icons0.dev (tabler/virus-off)
  new SvgIconAsset({
    id: 'med-i4-antivirus-clean',
    specimenCode: 'HL-55',
    nameJa: '除菌・ウイルス対策済',
    nameEn: 'Antivirus Sanitized',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['除菌', '抗菌', 'ウイルス対策', 'antivirus', 'sanitized'],
    description: 'ウイルス粒子を斜線で遮断する除菌・衛生完了マークSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.82 2.82 l16.92 16.92' }),
      new SvgPrimitiveNode('path', { d: 'M8.68 8.67 a4.7 4.7 0 0 0 6.63 6.66' }),
      new SvgPrimitiveNode('path', { d: 'M16.61 12.88 a4.7 4.7 0 0 0 -5.48 -5.5' }),
      new SvgPrimitiveNode('path', { d: 'M12 7.3 V3.54' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 3.54 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M15.32 8.68 l2.66 -2.66' }),
      new SvgPrimitiveNode('path', { d: 'M17.32 5.36 l1.33 1.33' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 12 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 11.06 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M17.98 17.98 l-0.66 0.66' }),
      new SvgPrimitiveNode('path', { d: 'M12 16.7 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12.94 20.46 h-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M8.68 15.32 l-2.66 2.66' }),
      new SvgPrimitiveNode('path', { d: 'M6.68 18.64 L5.35 17.32' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 12 H3.54' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 12.94 v-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M6.02 6.02 l-0.66 0.66' }),
    ],
  }),

  // HL-56 — 参考: icons0.dev (tabler/virus-search)
  new SvgIconAsset({
    id: 'med-i4-pathogen-test',
    specimenCode: 'HL-56',
    nameJa: 'PCR病原体検査',
    nameEn: 'Pathogen Lab Test',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['PCR検査', '感染症検査', '顕微検査', 'virus-test', 'lab'],
    description: 'ウイルス粒子を虫眼鏡で検査する臨床検査スクリーニングSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.7 12 a4.7 4.7 0 1 0 -4.7 4.7' }),
      new SvgPrimitiveNode('path', { d: 'M12 7.3 V3.54' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 3.54 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M15.32 8.68 l2.66 -2.66' }),
      new SvgPrimitiveNode('path', { d: 'M17.32 5.36 l1.33 1.33' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 12 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 11.06 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M12 16.7 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12.94 20.46 h-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M8.68 15.32 l-2.66 2.66' }),
      new SvgPrimitiveNode('path', { d: 'M6.68 18.64 L5.35 17.32' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 12 H3.54' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 12.94 v-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M8.68 8.68 L6.02 6.02' }),
      new SvgPrimitiveNode('path', { d: 'M5.36 6.68 L6.68 5.35' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 17.17 a2.35 2.35 0 1 0 4.7 0 a2.35 2.35 0 1 0 -4.7 0' }),
      new SvgPrimitiveNode('path', { d: 'M19.05 19.05 L21.4 21.4' }),
    ],
  }),

  // HL-57 — 参考: icons0.dev (tabler/face-mask)
  new SvgIconAsset({
    id: 'med-i4-surgical-mask',
    specimenCode: 'HL-57',
    nameJa: '衛生サージカルマスク',
    nameEn: 'Surgical Face Mask',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['マスク', '花粉対策', '感染予防', 'mask', 'hygiene'],
    description: '耳掛け紐とプリーツを備えた医療・衛生用サージカルマスクSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.42 14.35 h-0.21 C3.77 14.35 2.6 13.3 2.6 12 s1.17 -2.35 2.61 -2.35 H5.42' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 14.35 h0.21 C20.23 14.35 21.4 13.3 21.4 12 s-1.17 -2.35 -2.61 -2.35 H18.58' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 10.12 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 13.88 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M11.8 17.71 l4.7 -1.34 A1.88 1.88 0 0 0 18.58 15.28 V8.72 a1.88 1.88 0 0 0 -1.36 -1.81 l-4.7 -1.34 a1.88 1.88 0 0 0 -1.03 0 l-4.7 1.34 A1.88 1.88 0 0 0 5.42 8.72 v6.56 a1.88 1.88 0 0 0 1.36 1.81 l4.7 1.34 a1.88 1.88 0 0 0 1.03 0' }),
    ],
  }),

  // HL-58 — 参考: icons0.dev (tabler/massage)
  new SvgIconAsset({
    id: 'med-i4-physio-massage',
    specimenCode: 'HL-58',
    nameJa: '理学療法マッサージ',
    nameEn: 'Physiotherapy Massage',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['マッサージ', '整体', 'リラクゼーション', 'massage', 'physio'],
    description: '施術ベッドでのケアを表す理学療法・ボディメンテナンスSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 16.7 a0.94 0.94 0 1 0 1.88 0 a0.94 0.94 0 1 0 -1.88 0' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 5.42 a0.94 0.94 0 1 0 1.88 0 a0.94 0.94 0 1 0 -1.88 0' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 21.4 l3.76 -1.88 v-2.82 h11.28' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 19.52 h8.46' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 13.88 l2.82 -1.88 l0.94 -3.76 c2.82 0.94 2.82 3.76 2.82 5.64' }),
    ],
  }),

  // HL-59 — 参考: icons0.dev (tabler/yoga)
  new SvgIconAsset({
    id: 'med-i4-wellness-yoga',
    specimenCode: 'HL-59',
    nameJa: 'ウェルネスヨガ瞑想',
    nameEn: 'Wellness Yoga Pose',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['ヨガ', '瞑想', 'マインドフルネス', 'yoga', 'mindfulness'],
    description: '静かな蓮華座ポーズで心身を整えるウェルネスヨガSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 19.52 h3.76 l1.41 -2.82' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 19.52 l-0.94 -4.7 h-4.7 l0.94 -6.58' }),
      new SvgPrimitiveNode('path', { d: 'M3.76 9.4 l3.76 -0.94 l3.76 -0.94 l3.76 1.41 l3.76 1.41' }),
      new SvgPrimitiveNode('path', { d: 'M9.41 4.7 a1.88 1.88 0 1 0 3.76 0 a1.88 1.88 0 1 0 -3.76 0' }),
    ],
  }),

  // HL-60 — 参考: icons0.dev (tabler/swimming)
  new SvgIconAsset({
    id: 'med-i4-aqua-rehab',
    specimenCode: 'HL-60',
    nameJa: '水中リハビリ水泳',
    nameEn: 'Aquatic Swimming Rehab',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['水泳', 'アクアリハビリ', '有酸素', 'swimming', 'aqua'],
    description: '波間を進むスイマーで関節に優しい有酸素運動を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.82 9.18 a0.94 0.94 0 1 0 1.88 0 a0.94 0.94 0 1 0 -1.88 0' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 11.06 l3.76 -1.88 l3.29 2.82 l-1.41 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 16.47 A2.26 2.26 0 0 0 4.48 16.7 a2.26 2.26 0 0 0 1.88 -0.94 a2.26 2.26 0 0 1 1.88 -0.94 a2.26 2.26 0 0 1 1.88 0.94 a2.26 2.26 0 0 0 1.88 0.94 a2.26 2.26 0 0 0 1.88 -0.94 a2.26 2.26 0 0 1 1.88 -0.94 a2.26 2.26 0 0 1 1.88 0.94 a2.26 2.26 0 0 0 1.88 0.94 a2.26 2.26 0 0 0 0.94 -0.23' }),
    ],
  }),

  // =========================================================================
  // 教育・学習 (ED-36 〜 ED-60: 25点)
  // =========================================================================

  // ED-36 — 参考: icons0.dev (lucide/book-a)
  new SvgIconAsset({
    id: 'edu-i4-language-dict',
    specimenCode: 'ED-36',
    nameJa: '英和・語学辞典',
    nameEn: 'Language Dictionary',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['辞書', '語学', '英語学習', 'dictionary', 'language'],
    description: '表紙にアルファベットAを刻んだ語学学習・辞典ブックSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.48 16.7 V4.95 A2.35 2.35 0 0 1 6.83 2.6 H18.58 a0.94 0.94 0 0 1 0.94 0.94 V16.7 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 19.05 v-14.1 A2.35 2.35 0 0 1 6.83 2.6 H18.58 a0.94 0.94 0 0 1 0.94 0.94 v16.92 a0.94 0.94 0 0 1 -0.94 0.94 H6.83 a0.94 0.94 0 0 1 0 -4.7 H19.52' }),
      new SvgPrimitiveNode('path', { d: 'M7.52 12.22 l3.76 -6.58 l3.76 6.58' }),
      new SvgPrimitiveNode('path', { d: 'M8.55 10.34 h5.36' }),
    ],
  }),

  // ED-37 — 参考: icons0.dev (lucide/book-copy)
  new SvgIconAsset({
    id: 'edu-i4-reference-books',
    specimenCode: 'ED-37',
    nameJa: '複数参考書セット',
    nameEn: 'Reference Book Stack',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['参考書', '問題集', '複数冊', 'books', 'reference'],
    description: '2冊が重なる構成で教材セット・参考文献アーカイブを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.42 7.3 a1.88 1.88 0 0 0 -1.88 1.88 v10.34' }),
      new SvgPrimitiveNode('path', { d: 'M6.17 17.64 H5.42 a1.88 1.88 0 0 0 0 3.76 h8.93 a0.47 0.47 0 0 0 0.47 -0.47 V20.46' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 14.82 V4.48 a1.88 1.88 0 0 1 1.88 -1.88 h8.93 a0.47 0.47 0 0 1 0.47 0.47 v13.16 a0.47 0.47 0 0 1 -0.47 0.47 H11.06 a1.88 1.88 0 0 1 0 -3.76 h9.4' }),
    ],
  }),

  // ED-38 — 参考: icons0.dev (lucide/book-dashed)
  new SvgIconAsset({
    id: 'edu-i4-draft-syllabus',
    specimenCode: 'ED-38',
    nameJa: 'シラバス下書き教材',
    nameEn: 'Draft Syllabus Book',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['シラバス', 'カリキュラム', '下書き', 'syllabus', 'draft'],
    description: '点線表紙で作成中カリキュラムや演習テンプレートを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 16.7 h1.41' }),
      new SvgPrimitiveNode('path', { d: 'M12 21.4 h1.41' }),
      new SvgPrimitiveNode('path', { d: 'M12 2.6 h1.41' }),
      new SvgPrimitiveNode('path', { d: 'M17.17 21.4 H18.58 a0.94 0.94 0 0 0 0.94 -0.94' }),
      new SvgPrimitiveNode('path', { d: 'M17.17 2.6 H18.58 a0.94 0.94 0 0 1 0.94 0.94 v1.41' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 13.88 v2.82 h-2.35' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 8.71 V10.12' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 10.12 V8.71' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 19.05 V13.88' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 4.95 A2.35 2.35 0 0 1 6.83 2.6 H8.24' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 21.4 H6.83 a0.94 0.94 0 0 1 0 -4.7 H8.24' }),
    ],
  }),

  // ED-39 — 参考: icons0.dev (lucide/book-down)
  new SvgIconAsset({
    id: 'edu-i4-download-textbook',
    specimenCode: 'ED-39',
    nameJa: 'デジタル教科書取得',
    nameEn: 'Download Textbook',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['電子教材', 'PDF配布', 'ダウンロード', 'ebook', 'download'],
    description: '教材データを端末へ保存するデジタル教科書ダウンロードSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.48 16.7 V4.95 A2.35 2.35 0 0 1 6.83 2.6 H18.58 a0.94 0.94 0 0 1 0.94 0.94 V16.7 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 12.94 V7.3' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 19.05 v-14.1 A2.35 2.35 0 0 1 6.83 2.6 H18.58 a0.94 0.94 0 0 1 0.94 0.94 v16.92 a0.94 0.94 0 0 1 -0.94 0.94 H6.83 a0.94 0.94 0 0 1 0 -4.7 H19.52' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 10.12 l2.82 2.82 l2.82 -2.82' }),
    ],
  }),

  // ED-40 — 参考: icons0.dev (lucide/book-heart)
  new SvgIconAsset({
    id: 'edu-i4-favorite-reading',
    specimenCode: 'ED-40',
    nameJa: 'お気に入り愛読書',
    nameEn: 'Favorite Reading Book',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['愛読書', 'おすすめ本', '読書記録', 'reading', 'favorite'],
    description: '表紙にハートを添えたお気に入り書籍・読書感想リストSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8.82 9.93 A2.11 2.11 0 1 1 12 7.15 a2.11 2.11 0 1 1 3.18 2.79 l-2.47 2.68 a0.94 0.94 0 0 1 -1.42 0 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 19.05 v-14.1 A2.35 2.35 0 0 1 6.83 2.6 H18.58 a0.94 0.94 0 0 1 0.94 0.94 v16.92 a0.94 0.94 0 0 1 -0.94 0.94 H6.83 a0.94 0.94 0 0 1 0 -4.7 H19.52' }),
      new SvgPrimitiveNode('path', { d: 'M8.82 9.93 A2.11 2.11 0 1 1 12 7.15 a2.11 2.11 0 1 1 3.18 2.79 l-2.47 2.68 a0.94 0.94 0 0 1 -1.42 0 z' }),
    ],
  }),

  // ED-41 — 参考: icons0.dev (lucide/book-image)
  new SvgIconAsset({
    id: 'edu-i4-illustrated-atlas',
    specimenCode: 'ED-41',
    nameJa: '写真図解ビジュアル図鑑',
    nameEn: 'Illustrated Visual Atlas',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['図鑑', '画集', 'ビジュアル教材', 'atlas', 'illustrated'],
    description: '表紙に風景フレームを収めた図解百科・ビジュアル図鑑SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.48 16.7 V4.95 A2.35 2.35 0 0 1 6.83 2.6 H18.58 a0.94 0.94 0 0 1 0.94 0.94 V16.7 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M18.8 12.88 l-1.97 -1.97 a1.88 1.88 0 0 0 -2.63 0 L9.84 16.7' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 19.05 v-14.1 A2.35 2.35 0 0 1 6.83 2.6 H18.58 a0.94 0.94 0 0 1 0.94 0.94 v16.92 a0.94 0.94 0 0 1 -0.94 0.94 H6.83 a0.94 0.94 0 0 1 0 -4.7 H19.52' }),
      new SvgPrimitiveNode('circle', { cx: 10.12, cy: 8.24, r: 1.88 }),
    ],
  }),

  // ED-42 — 参考: icons0.dev (lucide/book-key)
  new SvgIconAsset({
    id: 'edu-i4-answer-key',
    specimenCode: 'ED-42',
    nameJa: '解答解説マニュアル',
    nameEn: 'Answer Key Guide',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['解答集', '解説書', 'ヒント', 'answer-key', 'guide'],
    description: '鍵マークを刻んだ試験解答集・重要ポイント解説書SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12.94 2.6 H6.83 A2.35 2.35 0 0 0 4.48 4.95 v14.1' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 2.6 v5.64' }),
      new SvgPrimitiveNode('path', { d: 'M16.7 4.48 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 15.01 V20.46 a0.94 0.94 0 0 1 -0.94 0.94 H6.83 a0.94 0.94 0 0 1 0 -4.7 H19.52' }),
      new SvgPrimitiveNode('circle', { cx: 16.7, cy: 10.12, r: 1.88 }),
    ],
  }),

  // ED-43 — 参考: icons0.dev (lucide/book-lock)
  new SvgIconAsset({
    id: 'edu-i4-exam-sealed',
    specimenCode: 'ED-43',
    nameJa: '試験問題機密冊子',
    nameEn: 'Sealed Exam Booklet',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['試験問題', '限定教材', '会員専用', 'exam', 'sealed'],
    description: '鍵付き表紙で試験問題や限定公開テキストを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 12, y: 6.36, width: 7.52, height: 4.7, rx: 0.94 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.64 6.36 V4.48 a1.88 1.88 0 1 0 -3.76 0 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 14.82 v5.64 a0.94 0.94 0 0 1 -0.94 0.94 H6.83 a0.94 0.94 0 0 1 0 -4.7 H19.52' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 19.05 v-14.1 A2.35 2.35 0 0 1 6.83 2.6 H10.12' }),
      new SvgPrimitiveNode('rect', { x: 12, y: 6.36, width: 7.52, height: 4.7, rx: 0.94 }),
    ],
  }),

  // ED-44 — 参考: icons0.dev (lucide/book-open-text)
  new SvgIconAsset({
    id: 'edu-i4-lecture-reader',
    specimenCode: 'ED-44',
    nameJa: '見開き講義テキスト',
    nameEn: 'Open Lecture Text',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['講義資料', 'テキスト', '読解', 'lecture', 'reader'],
    description: '見開きページに本文ラインが並ぶ標準学習テキストSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M19.52 18.58 A1.88 1.88 0 0 0 21.4 16.7 V5.42 a1.88 1.88 0 0 0 -1.88 -1.88 L15.76 3.54 A4.7 4.7 0 0 0 12 5.42 a4.7 4.7 0 0 0 -3.76 -1.88 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v11.28 a1.88 1.88 0 0 0 1.88 1.88 H8.24 a4.7 4.7 0 0 1 3.76 1.88 a4.7 4.7 0 0 1 3.76 -1.88 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 5.42 v15.04' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 12.94 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 9.18 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 18.58 A1.88 1.88 0 0 0 21.4 16.7 V5.42 a1.88 1.88 0 0 0 -1.88 -1.88 L15.76 3.54 A4.7 4.7 0 0 0 12 5.42 a4.7 4.7 0 0 0 -3.76 -1.88 H4.48 a1.88 1.88 0 0 0 -1.88 1.88 v11.28 a1.88 1.88 0 0 0 1.88 1.88 H8.24 a4.7 4.7 0 0 1 3.76 1.88 a4.7 4.7 0 0 1 3.76 -1.88 z' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 12.94 h1.88' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 9.18 h1.88' }),
    ],
  }),

  // ED-45 — 参考: icons0.dev (lucide/book-plus)
  new SvgIconAsset({
    id: 'edu-i4-add-coursebook',
    specimenCode: 'ED-45',
    nameJa: '新規講座テキスト登録',
    nameEn: 'Add Course Textbook',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['教材追加', '履修登録', '蔵書追加', 'course', 'add'],
    description: 'プラス印を添えた新規コース教材・蔵書追加SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 7.3 v5.64' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 19.05 v-14.1 A2.35 2.35 0 0 1 6.83 2.6 H18.58 a0.94 0.94 0 0 1 0.94 0.94 v16.92 a0.94 0.94 0 0 1 -0.94 0.94 H6.83 a0.94 0.94 0 0 1 0 -4.7 H19.52' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 10.12 h5.64' }),
    ],
  }),

  // ED-46 — 参考: icons0.dev (lucide/book-type)
  new SvgIconAsset({
    id: 'edu-i4-literature-book',
    specimenCode: 'ED-46',
    nameJa: '文学・国語テキスト',
    nameEn: 'Literature & Grammar',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['国語', '文学', '文法', 'literature', 'grammar'],
    description: '表紙にTマークを記した文学・文章表現テキストブックSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.12 12.94 h3.76' }),
      new SvgPrimitiveNode('path', { d: 'M12 6.36 v6.58' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 8.24 V6.36 H8.24 v1.88' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 19.05 v-14.1 A2.35 2.35 0 0 1 6.83 2.6 H18.58 a0.94 0.94 0 0 1 0.94 0.94 v16.92 a0.94 0.94 0 0 1 -0.94 0.94 H6.83 a0.94 0.94 0 0 1 0 -4.7 H19.52' }),
    ],
  }),

  // ED-47 — 参考: icons0.dev (lucide/book-up)
  new SvgIconAsset({
    id: 'edu-i4-submit-thesis',
    specimenCode: 'ED-47',
    nameJa: '卒業論文レポート提出',
    nameEn: 'Submit Thesis Book',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['論文提出', '課題アップロード', '発表', 'thesis', 'submit'],
    description: '上向き矢印でレポート・卒業論文のオンライン提出を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 12.94 V7.3' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 19.05 v-14.1 A2.35 2.35 0 0 1 6.83 2.6 H18.58 a0.94 0.94 0 0 1 0.94 0.94 v16.92 a0.94 0.94 0 0 1 -0.94 0.94 H6.83 a0.94 0.94 0 0 1 0 -4.7 H19.52' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 10.12 l2.82 -2.82 l2.82 2.82' }),
    ],
  }),

  // ED-48 — 参考: icons0.dev (lucide/book-user)
  new SvgIconAsset({
    id: 'edu-i4-student-handbook',
    specimenCode: 'ED-48',
    nameJa: '学生便覧・名簿ブック',
    nameEn: 'Student Handbook',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['学生便覧', 'クラス名簿', 'プロフィール', 'handbook', 'student'],
    description: '人物マーク入りの学生要覧・指導者ガイドブックSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.82 12.94 a2.82 2.82 0 1 0 -5.64 0' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 19.05 v-14.1 A2.35 2.35 0 0 1 6.83 2.6 H18.58 a0.94 0.94 0 0 1 0.94 0.94 v16.92 a0.94 0.94 0 0 1 -0.94 0.94 H6.83 a0.94 0.94 0 0 1 0 -4.7 H19.52' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 8.24, r: 1.88 }),
    ],
  }),

  // ED-49 — 参考: icons0.dev (lucide/flask-conical-off)
  new SvgIconAsset({
    id: 'edu-i4-lab-safety-off',
    specimenCode: 'ED-49',
    nameJa: '実験中止・無添加表示',
    nameEn: 'Lab Free / Stop Test',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['実験停止', '無添加', '安全確認', 'flask-off', 'safety'],
    description: '三角フラスコに斜線を添えた化学添加物なし・実験停止SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.12 2.6 v2.2' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 2.6 v5.96' }),
      new SvgPrimitiveNode('path', { d: 'M4.4 1.74 L21.4 18.74', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M19.52 19.52 a1.88 1.88 0 0 1 -1.88 1.88 H6.36 a1.88 1.88 0 0 1 -1.65 -2.78 l4.91 -8.99' }),
      new SvgPrimitiveNode('path', { d: 'M6.79 14.82 H14.82' }),
      new SvgPrimitiveNode('path', { d: 'M8.71 2.6 h6.58' }),
    ],
  }),

  // ED-50 — 参考: icons0.dev (lucide/ruler-dimension-line)
  new SvgIconAsset({
    id: 'edu-i4-dimension-measure',
    specimenCode: 'ED-50',
    nameJa: '寸法計測スケール',
    nameEn: 'Dimension Measure Line',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['寸法', '計測', '物理測定', 'dimension', 'measure'],
    description: '両端矢印の寸法線と定規で正確な長さ測定を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.6, y: 12, width: 18.8, height: 7.52, rx: 1.88 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.12 14.82 v-2.82' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 14.82 v-2.82' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 14.82 v-2.82' }),
      new SvgPrimitiveNode('path', { d: 'M2.6 8.24 V4.48' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 6.36 H2.6' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 8.24 V4.48' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 14.82 v-2.82' }),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 12, width: 18.8, height: 7.52, rx: 1.88 }),
    ],
  }),

  // ED-51 — 参考: icons0.dev (lucide/divide)
  new SvgIconAsset({
    id: 'edu-i4-math-divide',
    specimenCode: 'ED-51',
    nameJa: '算数・割り算記号',
    nameEn: 'Division Math Symbol',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['割り算', '除算', '算数', 'divide', 'math'],
    description: '端正な横線と上下ドットで四則演算の除算を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 6.36, r: 0.94 }),
      new SvgPrimitiveNode('path', { d: 'M5.42 12 h13.16' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 17.64, r: 0.94 }),
    ],
  }),

  // ED-52 — 参考: icons0.dev (lucide/infinity)
  new SvgIconAsset({
    id: 'edu-i4-math-infinity',
    specimenCode: 'ED-52',
    nameJa: '数学・無限大シンボル',
    nameEn: 'Infinity Math Symbol',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['無限大', '極限', '微積分', 'infinity', 'calculus'],
    description: '途切れないメビウス軌道で数学の無限大・極限を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.36 15.76 c4.7 0 6.58 -7.52 11.28 -7.52 a3.76 3.76 0 0 1 0 7.52 c-4.7 0 -6.58 -7.52 -11.28 -7.52 a3.76 3.76 0 1 0 0 7.52' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.36 15.76 c4.7 0 6.58 -7.52 11.28 -7.52 a3.76 3.76 0 0 1 0 7.52 c-4.7 0 -6.58 -7.52 -11.28 -7.52 a3.76 3.76 0 1 0 0 7.52' }),
    ],
  }),

  // ED-53 — 参考: icons0.dev (lucide/pi)
  new SvgIconAsset({
    id: 'edu-i4-math-pi-pure',
    specimenCode: 'ED-53',
    nameJa: '純粋円周率パイ',
    nameEn: 'Pure Math Pi',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['円周率', 'パイ', '幾何学', 'pi', 'math'],
    description: '枠なしの端正なギリシャ文字πで数学定数・円計算を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9.18 4.48 v15.04' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 7.3 c0 -1.6 1.22 -2.82 2.82 -2.82 h12.22' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 19.52 c-1.6 0 -2.82 -1.22 -2.82 -2.82 V4.48' }),
    ],
  }),

  // ED-54 — 参考: icons0.dev (lucide/variable)
  new SvgIconAsset({
    id: 'edu-i4-math-variable',
    specimenCode: 'ED-54',
    nameJa: '代数・関数変数X',
    nameEn: 'Algebra Variable X',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['関数', '変数', '方程式', 'variable', 'algebra'],
    description: '括弧に包まれた変数Xで代数学やプログラミング関数を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.24 20.46 s-3.76 -2.82 -3.76 -8.46 s3.76 -8.46 3.76 -8.46' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 3.54 s3.76 2.82 3.76 8.46 s-3.76 8.46 -3.76 8.46' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 9.18 l-5.64 5.64' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 9.18 l5.64 5.64' }),
    ],
  }),

  // ED-55 — 参考: icons0.dev (lucide/superscript)
  new SvgIconAsset({
    id: 'edu-i4-math-exponent',
    specimenCode: 'ED-55',
    nameJa: '累乗・指数べき乗',
    nameEn: 'Exponent Superscript',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['指数', 'べき乗', '上付き文字', 'exponent', 'superscript'],
    description: '右肩の指数表記で数学のべき乗・単位表記を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.76 17.86 l7.52 -7.52' }),
      new SvgPrimitiveNode('path', { d: 'M11.28 17.86 l-7.52 -7.52' }),
      new SvgPrimitiveNode('path', { d: 'M18.8 11.28 h-3.76 c0 -1.41 0.42 -1.88 1.41 -2.35 S19.52 8.55 19.52 7.3 c0 -0.44 -0.16 -0.87 -0.45 -1.21 a1.98 1.98 0 0 0 -2.46 -0.41 c-0.39 0.22 -0.69 0.58 -0.85 1' }),
    ],
  }),

  // ED-56 — 参考: icons0.dev (lucide/subscript)
  new SvgIconAsset({
    id: 'edu-i4-chem-subscript',
    specimenCode: 'ED-56',
    nameJa: '化学式・下付き添字',
    nameEn: 'Chemical Subscript',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['化学式', '下付き文字', '添字', 'subscript', 'formula'],
    description: '右下の添字表記でH2Oなどの化学組成式・数列添字を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.76 4.7 l7.52 7.52' }),
      new SvgPrimitiveNode('path', { d: 'M11.28 4.7 l-7.52 7.52' }),
      new SvgPrimitiveNode('path', { d: 'M18.8 17.86 h-3.76 c0 -1.41 0.41 -1.88 1.41 -2.35 S19.52 15.13 19.52 13.88 c0 -0.44 -0.16 -0.87 -0.45 -1.21 a1.98 1.98 0 0 0 -2.46 -0.41 c-0.39 0.23 -0.7 0.58 -0.85 1.01' }),
    ],
  }),

  // ED-57 — 参考: icons0.dev (lucide/lightbulb-off)
  new SvgIconAsset({
    id: 'edu-i4-bulb-off',
    specimenCode: 'ED-57',
    nameJa: '消灯・省エネ学習電球',
    nameEn: 'Lightbulb Off Mode',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['消灯', 'ヒント非表示', '省エネ', 'bulb-off', 'hint'],
    description: '斜線を添えたヒント非表示・電球オフ状態アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.51 11.25 c0.75 -0.85 1.13 -1.88 1.13 -3.01 a5.64 5.64 0 0 0 -8.74 -4.7' }),
      new SvgPrimitiveNode('path', { d: 'M4.4 1.74 L21.4 18.74', stroke: GLOBAL_THEME.svgMotifColors.dangerRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M6.64 6.64 a4.39 4.39 0 0 0 1.13 4.89 c0.66 0.66 1.22 1.41 1.41 2.35' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 17.64 h5.64' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 21.4 h3.76' }),
    ],
  }),

  // ED-58 — 参考: icons0.dev (tabler/abacus)
  new SvgIconAsset({
    id: 'edu-i4-math-abacus',
    specimenCode: 'ED-58',
    nameJa: '知育そろばん計算具',
    nameEn: 'Counting Abacus',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['そろばん', '暗算', '知育', 'abacus', 'counting'],
    description: '枠内に算盤玉が並ぶ伝統的な計算・数覚トレーニングSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.42 3.54 v16.92' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 20.46 V3.54' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 7.3 h13.16' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 14.82 h13.16' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 12.94 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 12.94 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M15.76 12.94 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 5.42 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 5.42 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 5.42 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 20.46 h16.92' }),
    ],
  }),

  // ED-59 — 参考: icons0.dev (tabler/chalkboard)
  new SvgIconAsset({
    id: 'edu-i4-classroom-board',
    specimenCode: 'ED-59',
    nameJa: '教室の黒板ボード',
    nameEn: 'Classroom Chalkboard',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['黒板', '授業', '教室', 'chalkboard', 'classroom'],
    description: 'チョーク受けと講義フレームを備えた学校の黒板アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M11.06 16.7 a0.94 0.94 0 0 1 0.94 -0.94 h3.76 a0.94 0.94 0 0 1 0.94 0.94 v0.94 a0.94 0.94 0 0 1 -0.94 0.94 h-3.76 a0.94 0.94 0 0 1 -0.94 -0.94 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.24 18.58 H5.42 a1.88 1.88 0 0 1 -1.88 -1.88 V7.3 a1.88 1.88 0 0 1 1.88 -1.88 h13.16 a1.88 1.88 0 0 1 1.88 1.88 v10.34 a0.94 0.94 0 0 1 -0.94 0.94' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 16.7 a0.94 0.94 0 0 1 0.94 -0.94 h3.76 a0.94 0.94 0 0 1 0.94 0.94 v0.94 a0.94 0.94 0 0 1 -0.94 0.94 h-3.76 a0.94 0.94 0 0 1 -0.94 -0.94 z' }),
    ],
  }),

  // ED-60 — 参考: icons0.dev (tabler/math-integral-x)
  new SvgIconAsset({
    id: 'edu-i4-math-integral',
    specimenCode: 'ED-60',
    nameJa: '微積分・インテグラル',
    nameEn: 'Calculus Integral',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['積分', '微積分', '高等数学', 'integral', 'calculus'],
    description: '流麗なインテグラル記号∫とxで大学数学・解析学を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 18.58 a1.88 1.88 0 0 0 1.88 1.88 c1.88 0 1.88 -3.76 2.82 -8.46 s0.94 -8.46 2.82 -8.46 a1.88 1.88 0 0 1 1.88 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 12 l5.64 5.64' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 17.64 l5.64 -5.64' }),
    ],
  }),

  // =========================================================================
  // 生活・グルメ (LF-36 〜 LF-60: 25点)
  // =========================================================================

  // LF-36 — 参考: icons0.dev (lucide/martini)
  new SvgIconAsset({
    id: 'life-i4-cocktail-glass',
    specimenCode: 'LF-36',
    nameJa: 'カクテルマティーニグラス',
    nameEn: 'Cocktail Martini Glass',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['カクテル', 'バー', '乾杯', 'martini', 'cocktail'],
    description: '逆三角形の優美なボウルを備えたバー・ラウンジカクテルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 12 L4.67 4.67 A0.66 0.66 0 0 1 5.14 3.54 h13.71 a0.66 0.66 0 0 1 0.47 1.13 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 12 L4.67 4.67 A0.66 0.66 0 0 1 5.14 3.54 h13.71 a0.66 0.66 0 0 1 0.47 1.13 z' }),
      new SvgPrimitiveNode('path', { d: 'M12 12 v9.4' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 21.4 h9.4' }),
    ],
  }),

  // LF-37 — 参考: icons0.dev (lucide/glass-water)
  new SvgIconAsset({
    id: 'life-i4-fresh-water',
    specimenCode: 'LF-37',
    nameJa: 'ミネラルウォーターグラス',
    nameEn: 'Fresh Water Glass',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['水', 'グラス', '水分補給', 'water', 'hydration'],
    description: '清らかな水面ラインが揺らぐ毎日の水分補給グラスSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.53 4.58 A0.94 0.94 0 0 1 6.46 3.54 h11.07 a0.94 0.94 0 0 1 0.93 1.04 L16.88 19.72 A1.88 1.88 0 0 1 15.01 21.4 H8.99 a1.88 1.88 0 0 1 -1.88 -1.68 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.53 4.58 A0.94 0.94 0 0 1 6.46 3.54 h11.07 a0.94 0.94 0 0 1 0.93 1.04 L16.88 19.72 A1.88 1.88 0 0 1 15.01 21.4 H8.99 a1.88 1.88 0 0 1 -1.88 -1.68 z' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 12 a4.7 4.7 0 0 1 5.64 0 a4.7 4.7 0 0 0 5.64 0' }),
    ],
  }),

  // LF-38 — 参考: icons0.dev (lucide/milk)
  new SvgIconAsset({
    id: 'life-i4-milk-bottle',
    specimenCode: 'LF-38',
    nameJa: '朝のフレッシュミルク瓶',
    nameEn: 'Fresh Milk Bottle',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['牛乳', 'ミルク', '朝食', 'milk', 'dairy'],
    description: 'クラシカルなガラス瓶フォルムで朝食ミルクを表すSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.24 2.6 h7.52' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 2.6 v2.62 a3.76 3.76 0 0 1 -0.63 2.09 l-0.62 0.92 A3.76 3.76 0 0 0 7.3 10.32 V19.52 a1.88 1.88 0 0 0 1.88 1.88 h5.64 a1.88 1.88 0 0 0 1.88 -1.88 v-9.2 a3.76 3.76 0 0 0 -0.63 -2.09 l-0.62 -0.92 A3.76 3.76 0 0 1 14.82 5.22 V2.6' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 14.82 a6.08 6.08 0 0 1 4.7 0 a6.08 6.08 0 0 0 4.7 0' }),
    ],
  }),

  // LF-39 — 参考: icons0.dev (lucide/utensils-crossed)
  new SvgIconAsset({
    id: 'life-i4-bistro-crossed',
    specimenCode: 'LF-39',
    nameJa: '交差カトラリービストロ',
    nameEn: 'Crossed Bistro Cutlery',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['レストラン', 'グルメ', 'ビストロ', 'bistro', 'dining'],
    description: 'フォークとナイフが交差するダイニング・グルメ案内SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M14.82 14.82 L3.82 3.82 a3.95 3.95 0 0 0 0 5.64 l6.86 6.86 c0.66 0.66 1.88 0.66 2.63 0 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.04 1.88 l-2.16 2.16 a2.82 2.82 0 0 0 0 3.95 l1.69 1.69 a2.82 2.82 0 0 0 3.95 0 L21.4 8.24' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 14.82 L3.82 3.82 a3.95 3.95 0 0 0 0 5.64 l6.86 6.86 c0.66 0.66 1.88 0.66 2.63 0 z' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 14.82 l6.58 6.58' }),
      new SvgPrimitiveNode('path', { d: 'M2.69 21.21 l6.02 -5.92' }),
      new SvgPrimitiveNode('path', { d: 'M18.58 5.42 l-6.58 6.58' }),
    ],
  }),

  // LF-40 — 参考: icons0.dev (lucide/soup)
  new SvgIconAsset({
    id: 'life-i4-warm-soup',
    specimenCode: 'LF-40',
    nameJa: '湯気立つ温かスープボウル',
    nameEn: 'Warm Steaming Soup',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['スープ', '味噌汁', '温かい料理', 'soup', 'bowl'],
    description: 'お箸と湯気が立ち昇るほっと温まるスープボウルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 20.46 a8.46 8.46 0 0 0 8.46 -8.46 H3.54 a8.46 8.46 0 0 0 8.46 8.46' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 20.46 a8.46 8.46 0 0 0 8.46 -8.46 H3.54 a8.46 8.46 0 0 0 8.46 8.46' }),
      new SvgPrimitiveNode('path', { d: 'M7.3 20.46 h9.4' }),
      new SvgPrimitiveNode('path', { d: 'M19.05 12 L21.4 6.36' }),
      new SvgPrimitiveNode('path', { d: 'M16 3.54 c0.25 0.09 0.75 0.5 0.71 1.28 c-0.06 0.78 -0.87 1.13 -0.94 1.9 c-0.05 0.73 0.32 1.17 0.69 1.52' }),
      new SvgPrimitiveNode('path', { d: 'M11.31 3.54 c0.25 0.09 0.75 0.5 0.7 1.28 c-0.05 0.78 -0.87 1.13 -0.92 1.9 c-0.06 0.73 0.31 1.17 0.68 1.52' }),
      new SvgPrimitiveNode('path', { d: 'M6.6 3.54 c0.25 0.09 0.75 0.5 0.71 1.28 c-0.06 0.78 -0.87 1.13 -0.94 1.9 c-0.05 0.73 0.32 1.17 0.7 1.52' }),
    ],
  }),

  // LF-41 — 参考: icons0.dev (lucide/sandwich)
  new SvgIconAsset({
    id: 'life-i4-club-sandwich',
    specimenCode: 'LF-41',
    nameJa: '具だくさんサンドイッチ',
    nameEn: 'Club Cafe Sandwich',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['サンドイッチ', 'ランチ', 'カフェ', 'sandwich', 'lunch'],
    description: '具材をたっぷり挟んだ三角カットのカフェサンドイッチSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.6, y: 11.06, width: 18.8, height: 3.76, rx: 0.94 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M2.23 10.55 l7.87 -6.37 a1.88 1.88 0 0 1 2.37 0 l7.87 6.37' }),
      new SvgPrimitiveNode('path', { d: 'M20.46 14.82 a0.94 0.94 0 0 1 0.94 0.94 v1.88 a0.94 0.94 0 0 1 -0.94 0.94 h-4.93' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 14.82 a0.94 0.94 0 0 0 -0.94 0.94 v1.88 a0.94 0.94 0 0 0 0.94 0.94 h8.46' }),
      new SvgPrimitiveNode('path', { d: 'M6.27 14.1 l5.76 4.32 a1.88 1.88 0 0 0 2.63 -0.38 l2.96 -3.95' }),
      new SvgPrimitiveNode('rect', { x: 2.6, y: 11.06, width: 18.8, height: 3.76, rx: 0.94 }),
    ],
  }),

  // LF-42 — 参考: icons0.dev (lucide/hamburger)
  new SvgIconAsset({
    id: 'life-i4-craft-burger',
    specimenCode: 'LF-42',
    nameJa: 'クラフトハンバーガー',
    nameEn: 'Craft Beef Burger',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ハンバーガー', 'ファストフード', 'ランチ', 'burger', 'food'],
    description: 'ふっくらバンズとパティを重ねたボリューム満点バーガーSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 15.76 H4.48 a1.88 1.88 0 1 1 0 -3.76 h15.04 a1.88 1.88 0 1 1 0 3.76 h-3.99' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 12 a1.88 1.88 0 0 1 -1.88 -1.88 a8.46 6.58 0 0 1 16.92 0 a1.88 1.88 0 0 1 -1.88 1.88' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 15.76 a1.88 1.88 0 0 0 -1.88 1.88 a2.82 2.82 0 0 0 2.82 2.82 h11.28 a2.82 2.82 0 0 0 2.82 -2.82 a1.88 1.88 0 0 0 -1.88 -1.88 q0 0 0 0' }),
      new SvgPrimitiveNode('path', { d: 'M6.27 11.28 l5.76 4.32 a1.88 1.88 0 0 0 2.63 -0.38 l2.96 -3.95' }),
    ],
  }),

  // LF-43 — 参考: icons0.dev (lucide/croissant)
  new SvgIconAsset({
    id: 'life-i4-french-croissant',
    specimenCode: 'LF-43',
    nameJa: '三日月バタークロワッサン',
    nameEn: 'Butter Croissant',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['クロワッサン', 'パン屋', 'モーニング', 'croissant', 'bakery'],
    description: '幾層にも焼き上げた三日月フォルムのベーカリーパンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8.91 3.12 a9.4 9.4 0 0 0 -5.79 5.79 a1.41 1.41 0 0 0 0.64 1.53 l9.22 5.09 a1.88 1.88 0 0 0 2.55 -2.55 l-5.09 -9.22 a1.41 1.41 0 0 0 -1.53 -0.64' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.31 17.64 H5.21 a1.41 1.41 0 0 1 -1.27 -0.91 a10.34 10.34 0 0 1 0.12 -6.1' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 10.31 V5.21 a1.41 1.41 0 0 0 -0.91 -1.27 a10.34 10.34 0 0 0 -6.1 0.12' }),
      new SvgPrimitiveNode('path', { d: 'M17.64 5.42 a3.76 2.82 0 0 1 3.76 2.82 a1.88 1.88 0 0 1 -1.88 1.88 a9.4 9.4 0 0 0 -4.83 1.33' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 17.64 a2.82 3.76 0 0 0 2.82 3.76 a1.88 1.88 0 0 0 1.88 -1.88 a9.4 9.4 0 0 1 1.33 -4.83' }),
      new SvgPrimitiveNode('path', { d: 'M8.91 3.12 a9.4 9.4 0 0 0 -5.79 5.79 a1.41 1.41 0 0 0 0.64 1.53 l9.22 5.09 a1.88 1.88 0 0 0 2.55 -2.55 l-5.09 -9.22 a1.41 1.41 0 0 0 -1.53 -0.64' }),
    ],
  }),

  // LF-44 — 参考: icons0.dev (lucide-lab/pretzel)
  new SvgIconAsset({
    id: 'life-i4-baked-pretzel',
    specimenCode: 'LF-44',
    nameJa: '焼き立てプレッツェル',
    nameEn: 'Baked German Pretzel',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['プレッツェル', 'パン', 'スナック', 'pretzel', 'snack'],
    description: '独特の結び目フォルムが香ばしい焼き立てプレッツェルSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M18.8 17.86 l-6.11 -6.11 A4.61 4.61 0 0 1 12 9.18 a4.7 4.7 0 0 1 9.4 0 A9.4 9.4 0 0 1 2.6 9.18 a4.7 4.7 0 1 1 9.4 0 c0 1.32 -0.56 2.44 -1.41 3.29 L4.48 18.58' }),
    ],
  }),

  // LF-45 — 参考: icons0.dev (lucide/popsicle)
  new SvgIconAsset({
    id: 'life-i4-fruit-popsicle',
    specimenCode: 'LF-45',
    nameJa: 'ひんやりアイスキャンディ',
    nameEn: 'Chilled Fruit Popsicle',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['アイスキャンディ', '夏スイーツ', '冷菓', 'popsicle', 'summer'],
    description: '木製スティック付きの涼やかなフルーツアイスキャンディSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M18.2 14.26 c0.75 -0.75 0.75 -1.88 0 -2.63 l-7.61 -7.61 a4.65 4.65 0 1 0 -6.67 6.67 l7.61 7.61 c0.85 0.66 1.97 0.66 2.73 -0.09 Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M18.2 14.26 c0.75 -0.75 0.75 -1.88 0 -2.63 l-7.61 -7.61 a4.65 4.65 0 1 0 -6.67 6.67 l7.61 7.61 c0.85 0.66 1.97 0.66 2.73 -0.09 Z' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 21.4 l-5.17 -5.17' }),
    ],
  }),

  // LF-46 — 参考: icons0.dev (lucide/lollipop)
  new SvgIconAsset({
    id: 'life-i4-swirl-lollipop',
    specimenCode: 'LF-46',
    nameJa: 'うずまきペロペロキャンディ',
    nameEn: 'Swirl Candy Lollipop',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ロリポップ', '飴', 'スイーツ', 'lollipop', 'candy'],
    description: '渦巻き模様がポップで楽しいスティック付きキャンディSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 11.06, cy: 11.06, r: 7.52 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 11.06, cy: 11.06, r: 7.52 }),
      new SvgPrimitiveNode('path', { d: 'M19.74 19.74 l-4.04 -4.04' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 11.06 a1.88 1.88 0 0 0 3.76 0 a3.76 3.76 0 0 0 -7.52 0 a5.64 5.64 0 0 0 11.28 0' }),
    ],
  }),

  // LF-47 — 参考: icons0.dev (lucide/banana)
  new SvgIconAsset({
    id: 'life-i4-sweet-banana',
    specimenCode: 'LF-47',
    nameJa: '完熟フルーツバナナ',
    nameEn: 'Ripe Yellow Banana',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['バナナ', 'フルーツ', '朝食', 'banana', 'fruit'],
    description: '柔らかな三日月カーブを描く栄養満点のフルーツバナナSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.56 17.54 c5.19 -1.43 8.13 -6.48 6.58 -11.28 C11.58 4.48 11.53 2.6 12.94 2.6 c3.03 0 4.7 5.17 4.7 7.52 c0 6.11 -3.95 11.28 -9.86 11.28 C5.52 21.4 2.6 21.4 2.6 19.52 c0 -1.41 1.07 -1.46 2.96 -1.98' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.48 12.94 c3.29 -1.88 7.52 -1.88 9.4 1.88 a5.17 5.17 0 0 1 7.52 4.7' }),
      new SvgPrimitiveNode('path', { d: 'M5.56 17.54 c5.19 -1.43 8.13 -6.48 6.58 -11.28 C11.58 4.48 11.53 2.6 12.94 2.6 c3.03 0 4.7 5.17 4.7 7.52 c0 6.11 -3.95 11.28 -9.86 11.28 C5.52 21.4 2.6 21.4 2.6 19.52 c0 -1.41 1.07 -1.46 2.96 -1.98' }),
    ],
  }),

  // LF-48 — 参考: icons0.dev (lucide/grape)
  new SvgIconAsset({
    id: 'life-i4-vineyard-grapes',
    specimenCode: 'LF-48',
    nameJa: 'たわわな葡萄の房',
    nameEn: 'Vineyard Grape Bunch',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ぶどう', '葡萄', 'フルーツ', 'grapes', 'fruit'],
    description: '丸い果実が房状に実る芳醇なぶどうシルエットSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 16.32, cy: 15.66, r: 2.82 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M21.4 5.42 V2.6 l-5.54 5.54' }),
      new SvgPrimitiveNode('circle', { cx: 16.32, cy: 15.66, r: 2.82 }),
      new SvgPrimitiveNode('circle', { cx: 8.34, cy: 7.68, r: 2.82 }),
      new SvgPrimitiveNode('circle', { cx: 12.33, cy: 11.67, r: 2.82 }),
      new SvgPrimitiveNode('circle', { cx: 13.8, cy: 6.22, r: 2.82 }),
      new SvgPrimitiveNode('circle', { cx: 17.78, cy: 10.2, r: 2.82 }),
      new SvgPrimitiveNode('circle', { cx: 6.89, cy: 13.13, r: 2.82 }),
      new SvgPrimitiveNode('circle', { cx: 10.87, cy: 17.11, r: 2.82 }),
      new SvgPrimitiveNode('circle', { cx: 5.42, cy: 18.58, r: 2.82 }),
    ],
  }),

  // LF-49 — 参考: icons0.dev (lucide/citrus)
  new SvgIconAsset({
    id: 'life-i4-citrus-slice',
    specimenCode: 'LF-49',
    nameJa: '輪切りフレッシュ柑橘',
    nameEn: 'Fresh Citrus Slice',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['レモン', 'オレンジ', 'ビタミン', 'citrus', 'lemon'],
    description: '瑞々しい果肉セクションが放射状に並ぶカット柑橘SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M21.08 17.33 a1.02 1.02 0 0 1 -0.04 1.5 A11.28 11.28 0 0 1 5.17 2.96 a1.03 1.03 0 0 1 1.51 -0.04 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M21.08 17.33 a1.02 1.02 0 0 1 -0.04 1.5 A11.28 11.28 0 0 1 5.17 2.96 a1.03 1.03 0 0 1 1.51 -0.04 z' }),
      new SvgPrimitiveNode('path', { d: 'M19.19 15.44 A7.52 7.52 0 0 1 8.57 4.8' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 10.12 l-5.17 5.17' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 17.5 V10.12 H6.5' }),
    ],
  }),

  // LF-50 — 参考: icons0.dev (lucide/carrot)
  new SvgIconAsset({
    id: 'life-i4-garden-carrot',
    specimenCode: 'LF-50',
    nameJa: '採れたて葉付きニンジン',
    nameEn: 'Fresh Garden Carrot',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['にんじん', '野菜', 'ベジタブル', 'carrot', 'vegetable'],
    description: '緑の葉を冠したシャキッと新鮮な採れたてニンジンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M14.82 9.18 q3.76 3.76 6.58 0 q-2.82 -3.76 -6.58 0 q3.76 -3.76 0 -6.58 q-3.76 2.82 0 6.58' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.82 15.76 a0.94 0.94 0 0 0 -6.58 -6.58 q-3.76 3.76 -5.63 11.64 a0.47 0.47 0 0 0 0.57 0.57 Q11.06 19.52 14.82 15.76 l-2.82 -2.82' }),
      new SvgPrimitiveNode('path', { d: 'M14.82 9.18 q3.76 3.76 6.58 0 q-2.82 -3.76 -6.58 0 q3.76 -3.76 0 -6.58 q-3.76 2.82 0 6.58' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 14.82 l-2.43 -2.43' }),
    ],
  }),

  // LF-51 — 参考: icons0.dev (lucide/egg-fried)
  new SvgIconAsset({
    id: 'life-i4-sunny-egg',
    specimenCode: 'LF-51',
    nameJa: 'モーニング目玉焼き',
    nameEn: 'Sunny-Side Fried Egg',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['目玉焼き', '朝食', 'クッキング', 'fried-egg', 'breakfast'],
    description: 'ふっくら白身の中央に丸い黄身が輝く朝の目玉焼きSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 11.53, cy: 12.47, r: 3.29, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill, opacity: 0.85 }, 'customFill'),
      new SvgPrimitiveNode('circle', { cx: 11.53, cy: 12.47, r: 3.29, stroke: GLOBAL_THEME.svgMotifColors.warningYellowStroke }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M3.54 8.24 c0 -3.29 2.35 -5.64 6.11 -5.64 c4.7 0 4.54 2.82 7.05 4.7 s4.7 1.88 4.7 5.64 c0 4.23 -2.35 6.11 -6.58 6.11 c-2.35 0 -2.35 2.35 -5.64 2.35 s-6.58 -1.88 -6.58 -5.17 c0 -2.82 1.41 -2.82 1.41 -4.7 C4.01 10.12 3.54 9.18 3.54 8.24' }),
    ],
  }),

  // LF-52 — 参考: icons0.dev (lucide/beef)
  new SvgIconAsset({
    id: 'life-i4-steak-cut',
    specimenCode: 'LF-52',
    nameJa: '熟成ステーキカット',
    nameEn: 'Prime Steak Cut',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ステーキ', '牛肉', 'グリル', 'steak', 'meat'],
    description: 'ジューシーな霜降り模様を添えたグリルステーキ肉SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M16.14 13.6 A6.11 6.11 0 1 0 6.62 6.92 c-1.03 2.94 -0.73 3.67 -2.99 5.72 A2.82 2.82 0 0 0 5.42 17.64 c3.76 0 7.9 -1.69 10.72 -4.04' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.14 13.6 A6.11 6.11 0 1 0 6.62 6.92 c-1.03 2.94 -0.73 3.67 -2.99 5.72 A2.82 2.82 0 0 0 5.42 17.64 c3.76 0 7.9 -1.69 10.72 -4.04' }),
      new SvgPrimitiveNode('path', { d: 'M17.39 5.64 l2.06 4.23 a6.09 6.09 0 0 1 -2.15 6.77 C15.2 19.71 11.06 21.4 7.3 21.4 a2.82 2.82 0 0 1 -2.52 -1.56 L2.98 16.23' }),
      new SvgPrimitiveNode('circle', { cx: 12.47, cy: 8.71, r: 2.35 }),
    ],
  }),

  // LF-53 — 参考: icons0.dev (lucide/drumstick)
  new SvgIconAsset({
    id: 'life-i4-roast-chicken',
    specimenCode: 'LF-53',
    nameJa: '香ばしローストチキン',
    nameEn: 'Roast Chicken Drumstick',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['チキン', '骨付き肉', 'パーティー', 'chicken', 'roast'],
    description: 'こんがり焼き上げたパーティー定番の骨付きローストチキンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M15.2 15.41 a7.4 5.64 135 1 1 5.86 -5.86 a4.23 3.22 135 0 0 -5.86 5.86' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M15.2 15.41 a7.4 5.64 135 1 1 5.86 -5.86 a4.23 3.22 135 0 0 -5.86 5.86' }),
      new SvgPrimitiveNode('path', { d: 'M7.79 11.95 l-2.44 2.44 a2.35 2.35 0 1 0 -1.55 4.37 A2.35 2.35 0 1 0 8.9 17.92 l2.43 -2.43' }),
    ],
  }),

  // LF-54 — 参考: icons0.dev (lucide/lamp-ceiling)
  new SvgIconAsset({
    id: 'life-i4-pendant-lamp',
    specimenCode: 'LF-54',
    nameJa: '北欧ペンダント照明',
    nameEn: 'Nordic Pendant Lamp',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ペンダントライト', '照明', 'インテリア', 'pendant', 'lamp'],
    description: '天井コードから吊り下がるモダンな北欧ペンダントライトSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M20.38 14.45 A0.94 0.94 0 0 1 19.52 15.76 H4.48 a0.94 0.94 0 0 1 -0.86 -1.31 l2.82 -6.58 A0.94 0.94 0 0 1 7.3 7.3 h9.4 a0.94 0.94 0 0 1 0.86 0.57 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 2.6 v4.7' }),
      new SvgPrimitiveNode('path', { d: 'M14.66 15.76 a2.82 2.82 0 1 1 -5.32 0' }),
      new SvgPrimitiveNode('path', { d: 'M20.38 14.45 A0.94 0.94 0 0 1 19.52 15.76 H4.48 a0.94 0.94 0 0 1 -0.86 -1.31 l2.82 -6.58 A0.94 0.94 0 0 1 7.3 7.3 h9.4 a0.94 0.94 0 0 1 0.86 0.57 z' }),
    ],
  }),

  // LF-55 — 参考: icons0.dev (lucide/lamp-wall-up)
  new SvgIconAsset({
    id: 'life-i4-wall-sconce',
    specimenCode: 'LF-55',
    nameJa: '間接照明ウォールランプ',
    nameEn: 'Indirect Wall Lamp',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['間接照明', '壁掛けランプ', '部屋', 'wall-lamp', 'interior'],
    description: '壁面を優しく照らし上げる上向きブラケット間接照明SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M19.45 9.77 A0.94 0.94 0 0 1 18.58 11.06 H9.18 a0.94 0.94 0 0 1 -0.87 -1.29 l1.88 -4.7 A0.94 0.94 0 0 1 11.06 4.48 h5.64 a0.94 0.94 0 0 1 0.87 0.59 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.45 9.77 A0.94 0.94 0 0 1 18.58 11.06 H9.18 a0.94 0.94 0 0 1 -0.87 -1.29 l1.88 -4.7 A0.94 0.94 0 0 1 11.06 4.48 h5.64 a0.94 0.94 0 0 1 0.87 0.59 z' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 14.82 a1.88 1.88 0 0 1 1.88 1.88 v1.88 a1.88 1.88 0 0 1 -1.88 1.88 H5.42 a0.94 0.94 0 0 1 -0.94 -0.94 v-3.76 a0.94 0.94 0 0 1 0.94 -0.94 z' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 17.64 h3.76 a1.88 1.88 0 0 0 1.88 -1.88 v-4.7' }),
    ],
  }),

  // LF-56 — 参考: icons0.dev (lucide/bed-single)
  new SvgIconAsset({
    id: 'life-i4-single-bed',
    specimenCode: 'LF-56',
    nameJa: 'リラックスシングルベッド',
    nameEn: 'Cozy Single Bed',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['シングルベッド', '寝室', 'ホテル', 'bed', 'hotel'],
    description: '枕と掛け布団を整えた清潔なホテルシングルベッドSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 19.52 v-7.52 a1.88 1.88 0 0 1 1.88 -1.88 h13.16 a1.88 1.88 0 0 1 1.88 1.88 v7.52' }),
      new SvgPrimitiveNode('path', { d: 'M5.42 10.12 V6.36 a1.88 1.88 0 0 1 1.88 -1.88 h9.4 a1.88 1.88 0 0 1 1.88 1.88 v3.76' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 17.64 h16.92' }),
    ],
  }),

  // LF-57 — 参考: icons0.dev (lucide/rocking-chair)
  new SvgIconAsset({
    id: 'life-i4-rocking-chair',
    specimenCode: 'LF-57',
    nameJa: 'くつろぎロッキングチェア',
    nameEn: 'Cozy Rocking Chair',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ロッキングチェア', '椅子', 'リラックス', 'chair', 'relax'],
    description: '弧を描く脚でゆったり前後に揺れる読書用ロッキングチェアSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.1 12.22 l3.49 6.97' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 18.58 a14.1 14.1 0 0 0 16.92 0' }),
      new SvgPrimitiveNode('path', { d: 'M3.54 2.6 l3.02 9.06 A1.88 1.88 0 0 0 8.34 12.94 H17.64' }),
      new SvgPrimitiveNode('path', { d: 'M9.18 12.94 l-3.49 6.97' }),
    ],
  }),

  // LF-58 — 参考: icons0.dev (lucide/door-open)
  new SvgIconAsset({
    id: 'life-i4-open-door',
    specimenCode: 'LF-58',
    nameJa: '開放エントランスドア',
    nameEn: 'Open Entrance Door',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ドア開く', '入口', 'ウェルカム', 'door-open', 'entrance'],
    description: '奥行きある開き戸で出入りやルーム入室を表すドアSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M11.06 5.01 v15.19 a0.94 0.94 0 0 0 1.17 0.91 L18.58 19.52 V5.95 a1.88 1.88 0 0 0 -1.42 -1.82 l-3.76 -0.94 A1.88 1.88 0 0 0 11.06 5.01 z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11.06 19.52 H2.6' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 5.01 v15.19 a0.94 0.94 0 0 0 1.17 0.91 L18.58 19.52 V5.95 a1.88 1.88 0 0 0 -1.42 -1.82 l-3.76 -0.94 A1.88 1.88 0 0 0 11.06 5.01 z' }),
      new SvgPrimitiveNode('path', { d: 'M11.06 4.48 H8.24 a1.88 1.88 0 0 0 -1.88 1.88 v13.16' }),
      new SvgPrimitiveNode('path', { d: 'M13.88 12 h0.01' }),
      new SvgPrimitiveNode('path', { d: 'M21.4 19.52 h-2.82' }),
    ],
  }),

  // LF-59 — 参考: icons0.dev (lucide/blinds)
  new SvgIconAsset({
    id: 'life-i4-window-blinds',
    specimenCode: 'LF-59',
    nameJa: '窓辺のベネチアンブラインド',
    nameEn: 'Window Slatted Blinds',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ブラインド', 'カーテン', '窓', 'blinds', 'window'],
    description: '水平スラットと操作コードで室内の採光を調整するブラインドSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.54 3.54 h16.92' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 7.3 H8.24' }),
      new SvgPrimitiveNode('path', { d: 'M19.52 11.06 H8.24' }),
      new SvgPrimitiveNode('path', { d: 'M10.12 18.58 h9.4' }),
      new SvgPrimitiveNode('path', { d: 'M8.24 14.82 h11.28' }),
      new SvgPrimitiveNode('path', { d: 'M4.48 3.54 v13.16' }),
      new SvgPrimitiveNode('circle', { cx: 4.48, cy: 18.58, r: 1.88 }),
    ],
  }),

  // LF-60 — 参考: icons0.dev (lucide/air-vent)
  new SvgIconAsset({
    id: 'life-i4-air-conditioner',
    specimenCode: 'LF-60',
    nameJa: '空調エアコンルーバー',
    nameEn: 'Air Conditioner Vent',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['エアコン', '空調', '冷暖房', 'ac', 'air-vent'],
    description: '吹き出し口から心地よい気流が届く室内エアコンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4.2, width: 15.6, height: 15.6, rx: 3.6, opacity: 0.12 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.64 17.17 a2.35 2.35 0 1 1 -3.76 1.91 V12' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 12 H4.48 a1.88 1.88 0 0 1 -1.88 -1.88 V5.42 a1.88 1.88 0 0 1 1.88 -1.88 h15.04 a1.88 1.88 0 0 1 1.88 1.88 v4.7 a1.88 1.88 0 0 1 -1.88 1.88 h-1.88' }),
      new SvgPrimitiveNode('path', { d: 'M6.36 8.24 h11.28' }),
      new SvgPrimitiveNode('path', { d: 'M6.92 15.36 A1.88 1.88 0 1 0 10.12 16.7 v-4.7' }),
    ],
  }),

];
