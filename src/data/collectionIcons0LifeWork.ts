import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev のオープンソースアイコン群を題材に、
 * ビジネス / 医療・ヘルス / 教育・学び / 生活・フード の4カテゴリー各10点（計40点）を
 * 24×24 デュオトーン設計のオリジナルSVGとしてゼロから再構築したコレクション。
 */
export const ICONS0_LIFE_WORK_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // ビジネス (BZ-12 〜 BZ-21)
  // =========================================================================

  // BZ-12 — 参考: icons0.dev (lucide/chart-pie)
  new SvgIconAsset({
    id: 'biz-i0-pie-share',
    specimenCode: 'BZ-12',
    nameJa: '円グラフ構成比',
    nameEn: 'Pie Share Chart',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['円グラフ', 'シェア', '構成比', '分析', 'レポート', 'pie', 'chart', 'analytics'],
    description: '右上セクターを切り離して注目指標を際立たせた経営分析用円グラフSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M13.4 3.8A8 8 0 0 1 20.2 10.6H13.4V3.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.4 3.8A8 8 0 0 1 20.2 10.6H13.4V3.8Z' }),
      new SvgPrimitiveNode('path', { d: 'M18.6 13.4A7.6 7.6 0 1 1 10.6 5.4V13.4H18.6Z' }),
    ],
  }),

  // BZ-13 — 参考: icons0.dev (lucide/calendar-check)
  new SvgIconAsset({
    id: 'biz-i0-schedule-ok',
    specimenCode: 'BZ-13',
    nameJa: 'スケジュール確定',
    nameEn: 'Confirmed Schedule',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['カレンダー', '予定', '予約確定', '日程', '会議', 'calendar', 'schedule', 'booking'],
    description: 'ヘッダー帯付きカレンダー中央に緑の確定チェックを刻んだ日程調整SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.8, y: 5.4, width: 16.4, height: 4.2, rx: 1.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.8, y: 5.4, width: 16.4, height: 14.8, rx: 2.2 }),
      new SvgPrimitiveNode('line', { x1: 8.2, y1: 3.2, x2: 8.2, y2: 6.4 }),
      new SvgPrimitiveNode('line', { x1: 15.8, y1: 3.2, x2: 15.8, y2: 6.4 }),
      new SvgPrimitiveNode('line', { x1: 3.8, y1: 9.8, x2: 20.2, y2: 9.8 }),
      new SvgPrimitiveNode('path', { d: 'M9 14.8L11.2 17L15.4 12.6', stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
    ],
  }),

  // BZ-14 — 参考: icons0.dev (lucide/handshake)
  new SvgIconAsset({
    id: 'biz-i0-partner-deal',
    specimenCode: 'BZ-14',
    nameJa: 'パートナー提携握手',
    nameEn: 'Partnership Handshake',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['握手', '提携', 'パートナー', '合意', '契約成立', 'handshake', 'deal', 'partner'],
    description: '左右から差し出した手が中央で結ばれるBtoB提携・成約シンボルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.4 10.6L11.8 8.2L16.8 11.4L13.8 16.6L8.8 15.4L7.4 10.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.2 10.8L6.6 7.4H11L13.6 10L11.4 12.2' }),
      new SvgPrimitiveNode('path', { d: 'M20.8 10.8L17.4 7.4H13.4L10.6 10.2' }),
      new SvgPrimitiveNode('path', { d: 'M6.8 14.2L11.2 17.6A1.8 1.8 0 0 0 13.8 17.4L18.4 13.4' }),
      new SvgPrimitiveNode('path', { d: 'M3.2 12.4L6.8 15.8' }),
    ],
  }),

  // BZ-15 — 参考: icons0.dev (lucide/building-2)
  new SvgIconAsset({
    id: 'biz-i0-office-hq',
    specimenCode: 'BZ-15',
    nameJa: '本社オフィスビル',
    nameEn: 'Corporate Office HQ',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['会社', 'ビル', 'オフィス', '企業', '本社', 'building', 'office', 'corporate'],
    description: '中央高層棟と両翼ウィングで堅実な企業組織を表現するオフィスビルSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 7.6, y: 3.8, width: 8.8, height: 16.4, rx: 1.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.6 20.2V5A1.2 1.2 0 0 1 8.8 3.8H15.2A1.2 1.2 0 0 1 16.4 5V20.2' }),
      new SvgPrimitiveNode('path', { d: 'M4 20.2V11.6A1 1 0 0 1 5 10.6H7.6M16.4 10.6H19A1 1 0 0 1 20 11.6V20.2' }),
      new SvgPrimitiveNode('line', { x1: 3, y1: 20.2, x2: 21, y2: 20.2 }),
      new SvgPrimitiveNode('path', { d: 'M10.4 7.6H13.6M10.4 11.2H13.6M10.4 14.8H13.6' }),
    ],
  }),

  // BZ-16 — 参考: icons0.dev (lucide/presentation)
  new SvgIconAsset({
    id: 'biz-i0-pitch-screen',
    specimenCode: 'BZ-16',
    nameJa: 'プレゼンスクリーン',
    nameEn: 'Pitch Presentation',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['プレゼン', 'ピッチ', '資料発表', '会議', 'スクリーン', 'presentation', 'pitch', 'slide'],
    description: '三脚スタンド付きワイド画面に上昇グラフを描いた企画発表プレゼンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.8, y: 4.4, width: 16.4, height: 10.4, rx: 1.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 2.8, y1: 4.4, x2: 21.2, y2: 4.4 }),
      new SvgPrimitiveNode('path', { d: 'M4.2 4.4V13.4A1.6 1.6 0 0 0 5.8 15H18.2A1.6 1.6 0 0 0 19.8 13.4V4.4' }),
      new SvgPrimitiveNode('path', { d: 'M12 15V20M8.2 19.8L12 16.2L15.8 19.8' }),
      new SvgPrimitiveNode('path', { d: 'M7.4 11.6L10.4 8.8L12.8 10.8L16.4 7.4' }),
    ],
  }),

  // BZ-17 — 参考: icons0.dev (lucide/clipboard-list)
  new SvgIconAsset({
    id: 'biz-i0-audit-clipboard',
    specimenCode: 'BZ-17',
    nameJa: '業務クリップボード',
    nameEn: 'Audit Clipboard',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['クリップボード', '議事録', '点検', 'リスト', '業務管理', 'clipboard', 'report', 'audit'],
    description: '上部留め具クリップと3段箇条書きで構成した現場点検・議事録ボードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5, y: 5.2, width: 14, height: 15.2, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 8.6, y: 3.2, width: 6.8, height: 3.4, rx: 1.2 }),
      new SvgPrimitiveNode('path', { d: 'M8.6 4.8H6.8A1.8 1.8 0 0 0 5 6.6V18.6A1.8 1.8 0 0 0 6.8 20.4H17.2A1.8 1.8 0 0 0 19 18.6V6.6A1.8 1.8 0 0 0 17.2 4.8H15.4' }),
      new SvgPrimitiveNode('line', { x1: 9.2, y1: 10.6, x2: 15.8, y2: 10.6 }),
      new SvgPrimitiveNode('line', { x1: 9.2, y1: 14, x2: 15.8, y2: 14 }),
      new SvgPrimitiveNode('line', { x1: 9.2, y1: 17.2, x2: 13.6, y2: 17.2 }),
    ],
  }),

  // BZ-18 — 参考: icons0.dev (lucide/coins)
  new SvgIconAsset({
    id: 'biz-i0-revenue-coins',
    specimenCode: 'BZ-18',
    nameJa: '収益コインスタック',
    nameEn: 'Revenue Coin Stack',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['収益', '利益', 'コイン', '資本', '売上', 'coins', 'revenue', 'profit'],
    description: '重なり合う2枚のゴールドメダルコインで安定収益・資産形成を示すコインSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 9.4, r: 5.4, fill: GLOBAL_THEME.svgMotifColors.warningYellowFill, opacity: 0.26 }, 'customFill'),
      new SvgPrimitiveNode('circle', { cx: 14.8, cy: 14.8, r: 5.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 9.4, r: 5.4 }),
      new SvgPrimitiveNode('path', { d: 'M14.6 9.4A5.4 5.4 0 1 1 9.4 14.8' }),
      new SvgPrimitiveNode('line', { x1: 9.2, y1: 7.2, x2: 9.2, y2: 11.6 }),
    ],
  }),

  // BZ-19 — 参考: icons0.dev (lucide/file-spreadsheet)
  new SvgIconAsset({
    id: 'biz-i0-finance-sheet',
    specimenCode: 'BZ-19',
    nameJa: '財務スプレッドシート',
    nameEn: 'Finance Spreadsheet',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['表計算', 'スプレッドシート', 'CSV', '財務表', '経理', 'spreadsheet', 'excel', 'table'],
    description: '折れ角ドキュメント内に数値セルグリッドを収めた財務・CSV出力シートSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.6 3.6H14.2L18.4 7.8V19.4A1.2 1.2 0 0 1 17.2 20.6H6.8A1.2 1.2 0 0 1 5.6 19.4V3.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.6 4.8A1.2 1.2 0 0 1 6.8 3.6H14.2L18.4 7.8V19.4A1.2 1.2 0 0 1 17.2 20.6H6.8A1.2 1.2 0 0 1 5.6 19.4V4.8Z' }),
      new SvgPrimitiveNode('path', { d: 'M14 3.6V8H18.4' }),
      new SvgPrimitiveNode('rect', { x: 8.2, y: 11.2, width: 7.6, height: 6.4, rx: 0.8 }),
      new SvgPrimitiveNode('line', { x1: 8.2, y1: 14.4, x2: 15.8, y2: 14.4 }),
      new SvgPrimitiveNode('line', { x1: 11.8, y1: 11.2, x2: 11.8, y2: 17.6 }),
    ],
  }),

  // BZ-20 — 参考: icons0.dev (lucide/kanban)
  new SvgIconAsset({
    id: 'biz-i0-kanban-board',
    specimenCode: 'BZ-20',
    nameJa: 'カンバン進捗ボード',
    nameEn: 'Kanban Board',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['カンバン', 'プロジェクト', 'アジャイル', '進捗管理', 'スプリント', 'kanban', 'agile', 'workflow'],
    description: '高さの異なる3列タスクカードでアジャイル開発・業務フローを可視化するボードSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 4.2, width: 17.2, height: 15.6, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 4.2, width: 17.2, height: 15.6, rx: 2.2 }),
      new SvgPrimitiveNode('rect', { x: 6, y: 7, width: 2.6, height: 9.8, rx: 0.9 }),
      new SvgPrimitiveNode('rect', { x: 10.7, y: 7, width: 2.6, height: 6.2, rx: 0.9 }),
      new SvgPrimitiveNode('rect', { x: 15.4, y: 7, width: 2.6, height: 8.4, rx: 0.9 }),
    ],
  }),

  // BZ-21 — 参考: icons0.dev (lucide/goal)
  new SvgIconAsset({
    id: 'biz-i0-kpi-goal',
    specimenCode: 'BZ-21',
    nameJa: 'KPIゴールフラッグ',
    nameEn: 'KPI Goal Flag',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['ゴール', 'KPI', '達成', '旗', 'マイルストーン', 'goal', 'milestone', 'kpi'],
    description: '同心ターゲットリングの中央に勝利フラッグが立つ目標達成・KPI指標SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 14.2, r: 6.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 13.8V3.6L18.4 6.2L12 8.8' }),
      new SvgPrimitiveNode('path', { d: 'M16.8 10.2A6.4 6.4 0 1 1 8.2 9.2' }),
      new SvgPrimitiveNode('path', { d: 'M14.8 12.6A3.2 3.2 0 1 1 9.8 12' }),
    ],
  }),

  // =========================================================================
  // 医療・ヘルス (HL-10 〜 HL-19)
  // =========================================================================

  // HL-10 — 参考: icons0.dev (lucide/ambulance)
  new SvgIconAsset({
    id: 'med-i0-ambulance-van',
    specimenCode: 'HL-10',
    nameJa: '救急車エマージェンシー',
    nameEn: 'Emergency Ambulance',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['救急車', '緊急搬送', '救命', '医療車', '病院', 'ambulance', 'emergency', 'rescue'],
    description: '側面の赤十字マークと回転警告灯を備えた緊急搬送用アンビュランスSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.4 7.6A1.6 1.6 0 0 1 5 6H14.2V16.8H3.4V7.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.4 16.8V7.6A1.6 1.6 0 0 1 5 6H14.2V16.8M14.2 9.4H17.8L20.6 12.8V16.8H18.8' }),
      new SvgPrimitiveNode('line', { x1: 9.8, y1: 16.8, x2: 14.6, y2: 16.8 }),
      new SvgPrimitiveNode('circle', { cx: 7.4, cy: 17.2, r: 2.2 }),
      new SvgPrimitiveNode('circle', { cx: 16.8, cy: 17.2, r: 2.2 }),
      new SvgPrimitiveNode('path', { d: 'M8.8 9.2V13.6M6.6 11.4H11', stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customStroke'),
      new SvgPrimitiveNode('line', { x1: 10.6, y1: 4.2, x2: 12.6, y2: 4.2, stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customStroke'),
    ],
  }),

  // HL-11 — 参考: icons0.dev (lucide/bandage)
  new SvgIconAsset({
    id: 'med-i0-care-bandage',
    specimenCode: 'HL-11',
    nameJa: 'ばんそうこうケア',
    nameEn: 'Care Bandage',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['絆創膏', 'ばんそうこう', '応急処置', 'ケア', '治癒', 'bandage', 'firstaid', 'care'],
    description: '通気ドット付きガーゼパッドを中央に収めた優しい応急処置バンデージSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 2.8, y: 7.6, width: 18.4, height: 8.8, rx: 4.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 2.8, y: 7.6, width: 18.4, height: 8.8, rx: 4.4 }),
      new SvgPrimitiveNode('line', { x1: 8.4, y1: 7.6, x2: 8.4, y2: 16.4 }),
      new SvgPrimitiveNode('line', { x1: 15.6, y1: 7.6, x2: 15.6, y2: 16.4 }),
      new SvgPrimitiveNode('circle', { cx: 10.8, cy: 10.8, r: 0.7 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 13.2, cy: 10.8, r: 0.7 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 10.8, cy: 13.2, r: 0.7 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 13.2, cy: 13.2, r: 0.7 }, 'solidFill'),
    ],
  }),

  // HL-13 — 参考: icons0.dev (lucide/bone)
  new SvgIconAsset({
    id: 'med-i0-ortho-bone',
    specimenCode: 'HL-13',
    nameJa: '整形骨格ボーン',
    nameEn: 'Orthopedic Bone',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['骨', '整形外科', 'カルシウム', '健康', '関節', 'bone', 'orthopedic', 'calcium'],
    description: '両端の丸い関節ヘッドを滑らかな曲線で繋いだ整形外科・カルシウム指標SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M17.2 9.4A2.5 2.5 0 1 0 14.6 6.8L6.8 14.6A2.5 2.5 0 1 0 9.4 17.2L17.2 9.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.2 9.6A2.4 2.4 0 1 0 18 5.8A2.4 2.4 0 1 0 14.4 6.6L6.8 14.2A2.4 2.4 0 1 0 6 18A2.4 2.4 0 1 0 9.6 17.2L17.2 9.6Z' }),
    ],
  }),

  // HL-14 — 参考: icons0.dev (lucide/hospital)
  new SvgIconAsset({
    id: 'med-i0-clinic-hospital',
    specimenCode: 'HL-14',
    nameJa: '総合病院クリニック',
    nameEn: 'General Hospital',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['病院', 'クリニック', '外来', '医療機関', '診察', 'hospital', 'clinic', 'medical'],
    description: '正面ファサード上部に赤い医療クロスを掲げた安心感のある総合病院SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 6.4, y: 4.2, width: 11.2, height: 16, rx: 1.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.4 20.2V5.4A1.2 1.2 0 0 1 7.6 4.2H16.4A1.2 1.2 0 0 1 17.6 5.4V20.2' }),
      new SvgPrimitiveNode('path', { d: 'M3.4 20.2V12.2H6.4M17.6 12.2H20.6V20.2M2.8 20.2H21.2' }),
      new SvgPrimitiveNode('path', { d: 'M12 7.2V11.2M10 9.2H14', stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customStroke'),
      new SvgPrimitiveNode('path', { d: 'M10.2 20.2V15.6H13.8V20.2' }),
    ],
  }),

  // HL-15 — 参考: icons0.dev (lucide/test-tube-diagonal)
  new SvgIconAsset({
    id: 'med-i0-clinical-tube',
    specimenCode: 'HL-15',
    nameJa: '臨床検査チューブ',
    nameEn: 'Clinical Test Tube',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['試験管', '臨床検査', '血液検査', '分析', 'バイオ', 'test-tube', 'lab', 'sample'],
    description: '斜めに傾けたガラス管内にサンプル液と気泡を描いた臨床検査チューブSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M9.8 11.6L13.4 15.2L9.4 19.2A2.5 2.5 0 0 1 5.8 15.6L9.8 11.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.4 6.2L9.4 16.2A2.8 2.8 0 0 1 5.4 12.2L15.4 2.2' }),
      new SvgPrimitiveNode('line', { x1: 14.2, y1: 1.8, x2: 20.2, y2: 7.8 }),
      new SvgPrimitiveNode('line', { x1: 9.8, y1: 11.4, x2: 14.2, y2: 11.4 }),
    ],
  }),

  // HL-16 — 参考: icons0.dev (lucide/tablets)
  new SvgIconAsset({
    id: 'med-i0-rx-tablets',
    specimenCode: 'HL-16',
    nameJa: '処方錠剤タブレット',
    nameEn: 'Prescription Tablets',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['錠剤', '処方薬', 'サプリ', '服薬管理', '薬局', 'tablets', 'medicine', 'pharma'],
    description: '割線入りの2粒の円形錠剤を立体的に配置した服薬リマインダー用タブレットSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 8.6, cy: 8.6, r: 4.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 15.6, cy: 15.4, r: 4.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 8.6, cy: 8.6, r: 4.4 }),
      new SvgPrimitiveNode('circle', { cx: 15.6, cy: 15.4, r: 4.4 }),
      new SvgPrimitiveNode('line', { x1: 5.6, y1: 5.6, x2: 11.6, y2: 11.6 }),
      new SvgPrimitiveNode('line', { x1: 12.6, y1: 18.4, x2: 18.6, y2: 12.4 }),
    ],
  }),

  // HL-17 — 参考: icons0.dev (lucide/ear)
  new SvgIconAsset({
    id: 'med-i0-hearing-ear',
    specimenCode: 'HL-17',
    nameJa: '耳鼻・聴覚ケア',
    nameEn: 'Hearing Care Ear',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['耳', '聴覚', '耳鼻科', '補聴', 'ヒアリング', 'ear', 'hearing', 'audio-health'],
    description: '滑らかな外耳カーブと内耳の螺旋ラインで聴覚検診・音声配慮を表す耳SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.8 9.2A5.8 5.8 0 0 1 18.2 10.6C18.2 14.2 14.8 14.6 14 17.2A2.8 2.8 0 0 1 8.8 17.8' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.8 9.2A5.8 5.8 0 0 1 18.2 10.6C18.2 14.2 14.8 14.6 14 17.2A2.8 2.8 0 0 1 8.8 17.8' }),
      new SvgPrimitiveNode('path', { d: 'M10.2 9.4A2.6 2.6 0 0 1 14.8 10.8C14.8 12.6 12.4 12.8 12 14.4' }),
    ],
  }),

  // HL-18 — 参考: icons0.dev (lucide/droplet)
  new SvgIconAsset({
    id: 'med-i0-blood-droplet',
    specimenCode: 'HL-18',
    nameJa: '献血・点滴ドロップ',
    nameEn: 'Medical Droplet',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['献血', '点滴', 'しずく', '水分補給', '血液', 'droplet', 'blood', 'hydration'],
    description: '光沢ハイライトを添えた優美な雫フォルムで献血・点滴・水分管理を示すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.4C12 3.4 6 10 6 14.4A6 6 0 0 0 18 14.4C18 10 12 3.4 12 3.4Z', fill: GLOBAL_THEME.svgMotifColors.snsLikeRed, opacity: 0.22 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.4C12 3.4 6 10 6 14.4A6 6 0 0 0 18 14.4C18 10 12 3.4 12 3.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M9.2 14.2A2.8 2.8 0 0 0 11.4 17' }),
    ],
  }),

  // HL-19 — 参考: icons0.dev (lucide/shield-plus)
  new SvgIconAsset({
    id: 'med-i0-health-shield',
    specimenCode: 'HL-19',
    nameJa: '医療保険ガード',
    nameEn: 'Health Insurance Shield',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['医療保険', '予防', '免疫', '安心', 'ヘルスガード', 'insurance', 'immunity', 'health'],
    description: '堅牢な盾の中央に緑色のヘルスクロスを配した健康保険・免疫予防SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 3.4L19.4 6.4V12.2C19.4 16.4 16.2 19.6 12 21C7.8 19.6 4.6 16.4 4.6 12.2V6.4L12 3.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 3.4L19.4 6.4V12.2C19.4 16.4 16.2 19.6 12 21C7.8 19.6 4.6 16.4 4.6 12.2V6.4L12 3.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 8.6V15.4M8.6 12H15.4', stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen }, 'customStroke'),
    ],
  }),

  // =========================================================================
  // 教育・学び (ED-10 〜 ED-19)
  // =========================================================================

  // ED-10 — 参考: icons0.dev (lucide/school)
  new SvgIconAsset({
    id: 'edu-i0-campus-school',
    specimenCode: 'ED-10',
    nameJa: '学び舎キャンパス',
    nameEn: 'Campus Schoolhouse',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['学校', '校舎', 'キャンパス', '通学', '教育機関', 'school', 'campus', 'academy'],
    description: '時計窓のある三角屋根と左右の校舎ウィングで親しみある学び舎を描くSVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '12,4.4 17.8,8.6 17.8,20 6.2,20 6.2,8.6' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 4.4L17.8 8.6V20H6.2V8.6L12 4.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M3.2 20V11.8L6.2 10.6M17.8 10.6L20.8 11.8V20M2.6 20H21.4' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 10.2, r: 1.5 }),
      new SvgPrimitiveNode('path', { d: 'M10.2 20V15.8A1.8 1.8 0 0 1 13.8 15.8V20' }),
    ],
  }),

  // ED-11 — 参考: icons0.dev (lucide/library)
  new SvgIconAsset({
    id: 'edu-i0-book-library',
    specimenCode: 'ED-11',
    nameJa: '図書館ブックシェルフ',
    nameEn: 'Book Library',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['図書館', '本棚', '蔵書', '資料室', '読書', 'library', 'bookshelf', 'archive'],
    description: '直立する3冊の専門書と斜めに立て掛けた1冊で構成した図書館アーカイブSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.4, y: 4.4, width: 3.2, height: 15.6, rx: 0.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.4, y: 4.4, width: 3.2, height: 15.6, rx: 0.8 }),
      new SvgPrimitiveNode('line', { x1: 10.2, y1: 4.8, x2: 10.2, y2: 20 }),
      new SvgPrimitiveNode('line', { x1: 13.4, y1: 5.8, x2: 13.4, y2: 20 }),
      new SvgPrimitiveNode('line', { x1: 16.4, y1: 5.4, x2: 19.6, y2: 19.8 }),
    ],
  }),

  // ED-12 — 参考: icons0.dev (lucide/notebook-pen)
  new SvgIconAsset({
    id: 'edu-i0-study-notebook',
    specimenCode: 'ED-12',
    nameJa: '学習リングノート',
    nameEn: 'Study Notebook',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['ノート', '筆記', '勉強', 'メモ帳', '学習記録', 'notebook', 'study', 'notes'],
    description: '左リング綴じノートと斜めに構えたペンで要点メモの記録を表す学習ノートSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5.2, y: 4, width: 12.6, height: 16.4, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.8 9.2V6A2 2 0 0 0 15.8 4H7.2A2 2 0 0 0 5.2 6V18.4A2 2 0 0 0 7.2 20.4H15.8A2 2 0 0 0 17.8 18.4V15.4' }),
      new SvgPrimitiveNode('path', { d: 'M3.6 7.8H6.6M3.6 12H6.6M3.6 16.2H6.6' }),
      new SvgPrimitiveNode('path', { d: 'M19.8 7.8L13.8 13.8L12.6 16.6L15.4 15.4L21.4 9.4L19.8 7.8Z' }),
    ],
  }),

  // ED-13 — 参考: icons0.dev (lucide/drafting-compass)
  new SvgIconAsset({
    id: 'edu-i0-draft-compass',
    specimenCode: 'ED-13',
    nameJa: '幾何製図コンパス',
    nameEn: 'Drafting Compass',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['コンパス', '製図', '幾何学', '算数', '作図', 'compass', 'geometry', 'drafting'],
    description: '円弧定規をまたぐ2本の金属脚で幾何学作図・建築設計を表す製図コンパスSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 6.4, r: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 6.4, r: 2.2 }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 2.8, x2: 12, y2: 4.2 }),
      new SvgPrimitiveNode('line', { x1: 10.8, y1: 8.4, x2: 5.8, y2: 20.4 }),
      new SvgPrimitiveNode('line', { x1: 13.2, y1: 8.4, x2: 18.2, y2: 20.4 }),
      new SvgPrimitiveNode('path', { d: 'M6 15.2A10.2 10.2 0 0 0 18 15.2' }),
    ],
  }),

  // ED-15 — 参考: icons0.dev (lucide/scroll-text)
  new SvgIconAsset({
    id: 'edu-i0-history-scroll',
    specimenCode: 'ED-15',
    nameJa: '歴史文献スクロール',
    nameEn: 'History Scroll',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['歴史', '古文書', '巻物', '文献', '古典', 'scroll', 'history', 'literature'],
    description: '上下がくるりと巻かれた羊皮紙に記述行を刻んだ歴史・古典学習スクロールSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 6.4, y: 4, width: 12.4, height: 14.8, rx: 1.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8 20H16.8A2.2 2.2 0 0 0 19 17.8V6.2A2.2 2.2 0 0 0 16.8 4H6.4A2 2 0 0 0 4.4 6V7.6H8V17.8A2.2 2.2 0 0 1 5.8 20A2.2 2.2 0 0 1 3.6 17.8V16.4H8' }),
      new SvgPrimitiveNode('line', { x1: 11, y1: 8.6, x2: 16, y2: 8.6 }),
      new SvgPrimitiveNode('line', { x1: 11, y1: 12, x2: 16, y2: 12 }),
      new SvgPrimitiveNode('line', { x1: 11, y1: 15.4, x2: 14.2, y2: 15.4 }),
    ],
  }),

  // ED-16 — 参考: icons0.dev (lucide/glasses)
  new SvgIconAsset({
    id: 'edu-i0-reading-glasses',
    specimenCode: 'ED-16',
    nameJa: 'リーディング眼鏡',
    nameEn: 'Reading Glasses',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['眼鏡', 'メガネ', '読書', '研究', '知性', 'glasses', 'reading', 'study'],
    description: 'クラシックな丸フレームとアーチブリッジで知的な読書時間を表す眼鏡SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 6.8, cy: 14.6, r: 3.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 17.2, cy: 14.6, r: 3.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 6.8, cy: 14.6, r: 3.4 }),
      new SvgPrimitiveNode('circle', { cx: 17.2, cy: 14.6, r: 3.4 }),
      new SvgPrimitiveNode('path', { d: 'M10.2 14.2A2.2 2.2 0 0 1 13.8 14.2' }),
      new SvgPrimitiveNode('path', { d: 'M3.6 13.6L5.6 7.4A1.6 1.6 0 0 1 7.2 6.2M20.4 13.6L18.4 7.4A1.6 1.6 0 0 0 16.8 6.2' }),
    ],
  }),

  // ED-17 — 参考: icons0.dev (lucide/sigma)
  new SvgIconAsset({
    id: 'edu-i0-math-sigma',
    specimenCode: 'ED-17',
    nameJa: '数学シグマ総和',
    nameEn: 'Math Sigma Sum',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['数学', 'シグマ', '総和', '統計', '数式', 'sigma', 'math', 'statistics'],
    description: 'シャープな折り返しと端部のセリフ飾りで高等数学・統計学を示すΣ記号SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 4, width: 15.6, height: 16, rx: 3 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M17.4 7.2V5.2H6.4L12.6 12L6.4 18.8H17.4V16.8' }),
    ],
  }),

  // ED-18 — 参考: icons0.dev (lucide/blocks)
  new SvgIconAsset({
    id: 'edu-i0-learning-blocks',
    specimenCode: 'ED-18',
    nameJa: '知育積み木ブロック',
    nameEn: 'Learning Blocks',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['積み木', 'ブロック', 'モジュール', '知育', '構成', 'blocks', 'modular', 'kids'],
    description: 'L字ベースへ右上ブロックがカチリと組み合わさるモジュール学習・知育SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 13.4, y: 3.6, width: 6.8, height: 6.8, rx: 1.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 13.4, y: 3.6, width: 6.8, height: 6.8, rx: 1.4 }),
      new SvgPrimitiveNode('path', { d: 'M10.8 7.2H5.2A1.4 1.4 0 0 0 3.8 8.6V18.8A1.4 1.4 0 0 0 5.2 20.2H15.4A1.4 1.4 0 0 0 16.8 18.8V13.2H10.8V7.2Z' }),
      new SvgPrimitiveNode('line', { x1: 3.8, y1: 13.6, x2: 10.8, y2: 13.6 }),
      new SvgPrimitiveNode('line', { x1: 10.8, y1: 13.6, x2: 10.8, y2: 20.2 }),
    ],
  }),

  // ED-19 — 参考: icons0.dev (lucide/book-marked)
  new SvgIconAsset({
    id: 'edu-i0-marked-textbook',
    specimenCode: 'ED-19',
    nameJa: '栞付きハードカバー',
    nameEn: 'Bookmarked Textbook',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['教科書', '参考書', 'しおり', '専門書', '辞書', 'book', 'textbook', 'bookmark'],
    description: '厚手の装丁カバー上部から赤いリボン栞が覗く専門書・教科書SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.2 5.4A2.2 2.2 0 0 1 7.4 3.2H18.8V16.8H7.4A2.2 2.2 0 0 0 5.2 19V5.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.2 18.6V5.4A2.2 2.2 0 0 1 7.4 3.2H18.8V20.6H7.4A2.2 2.2 0 0 1 5.2 18.6ZM5.2 18.6A2.2 2.2 0 0 1 7.4 16.6H18.8' }),
      new SvgPrimitiveNode('path', { d: 'M10.4 3.2V10.6L12.6 8.8L14.8 10.6V3.2', stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customStroke'),
    ],
  }),

  // =========================================================================
  // 生活・フード (LF-10 〜 LF-19)
  // =========================================================================

  // LF-10 — 参考: icons0.dev (lucide/utensils)
  new SvgIconAsset({
    id: 'life-i0-dining-cutlery',
    specimenCode: 'LF-10',
    nameJa: 'ダイニングカトラリー',
    nameEn: 'Dining Cutlery',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['食事', 'レストラン', 'フォーク', 'ナイフ', 'グルメ', 'utensils', 'dining', 'food'],
    description: '3本爪フォークと曲線ブレードナイフを並べて食卓・グルメを表すカトラリーSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M15.8 3.6C18.6 5.2 19.6 9.8 18.6 13.6H15.8V3.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.8 3.6V9.2A2.8 2.8 0 0 0 11.4 9.2V3.6M8.6 3.6V20.4' }),
      new SvgPrimitiveNode('path', { d: 'M15.8 20.4V3.6C18.6 5.2 19.6 9.8 18.6 13.6H15.8' }),
    ],
  }),

  // LF-11 — 参考: icons0.dev (lucide/cake)
  new SvgIconAsset({
    id: 'life-i0-birthday-cake',
    specimenCode: 'LF-11',
    nameJa: 'バースデーケーキ',
    nameEn: 'Birthday Cake',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ケーキ', '誕生日', 'お祝い', 'スイーツ', 'キャンドル', 'cake', 'birthday', 'dessert'],
    description: '波打つ生クリームデコレーションと灯るキャンドルを描いたお祝いケーキSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.2, y: 12.2, width: 15.6, height: 8, rx: 1.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.2, y: 12.2, width: 15.6, height: 8, rx: 1.8 }),
      new SvgPrimitiveNode('path', { d: 'M4.2 15.4C5.8 16.8 7.6 16.8 9.2 15.4C10.8 16.8 13.2 16.8 14.8 15.4C16.4 16.8 18.2 16.8 19.8 15.4' }),
      new SvgPrimitiveNode('line', { x1: 8.6, y1: 9.2, x2: 8.6, y2: 12.2 }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 8.8, x2: 12, y2: 12.2 }),
      new SvgPrimitiveNode('line', { x1: 15.4, y1: 9.2, x2: 15.4, y2: 12.2 }),
      new SvgPrimitiveNode('path', { d: 'M12 4.2C13 5.4 13.2 6.8 12 7.2C10.8 6.8 11 5.4 12 4.2Z', fill: GLOBAL_THEME.svgMotifColors.flameOrange }, 'customFill'),
    ],
  }),

  // LF-12 — 参考: icons0.dev (lucide/pizza)
  new SvgIconAsset({
    id: 'life-i0-fresh-pizza',
    specimenCode: 'LF-12',
    nameJa: '焼きたてピザスライス',
    nameEn: 'Pizza Slice',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ピザ', 'イタリアン', 'デリバリー', 'パーティー', 'グルメ', 'pizza', 'slice', 'food'],
    description: 'こんがり耳アーチとペパロニトッピングが食欲をそそるピザスライスSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.6 19.6L9.4 6.2A13.6 13.6 0 0 1 18.4 15.2L4.6 19.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.6 19.6L10.4 4.2A15.4 15.4 0 0 1 20.2 14L4.6 19.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M9.2 7.4A12 12 0 0 1 17 15.2' }),
      new SvgPrimitiveNode('circle', { cx: 11.4, cy: 12.4, r: 1, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customFill'),
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 15.8, r: 0.9, fill: GLOBAL_THEME.svgMotifColors.snsLikeRed }, 'customFill'),
    ],
  }),

  // LF-13 — 参考: icons0.dev (lucide/wine)
  new SvgIconAsset({
    id: 'life-i0-wine-glass',
    specimenCode: 'LF-13',
    nameJa: '乾杯ワイングラス',
    nameEn: 'Wine Glass',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ワイン', '乾杯', 'ディナー', 'バー', 'ドリンク', 'wine', 'drink', 'dinner'],
    description: '細脚ボウルに揺れるワイン液面を添えたディナー・バー案内用グラスSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.4 9.6H16.6A4.6 4.6 0 0 1 12 13.8A4.6 4.6 0 0 1 7.4 9.6Z', fill: GLOBAL_THEME.svgMotifColors.snsLikeRed, opacity: 0.24 }, 'customFill'),
      new SvgPrimitiveNode('path', { d: 'M8.2 3.8H15.8L16.6 9A4.6 4.6 0 0 1 7.4 9L8.2 3.8Z' }),
      new SvgPrimitiveNode('line', { x1: 7.8, y1: 9.4, x2: 16.2, y2: 9.4 }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 13.8, x2: 12, y2: 20.2 }),
      new SvgPrimitiveNode('line', { x1: 8.4, y1: 20.2, x2: 15.6, y2: 20.2 }),
    ],
  }),

  // LF-14 — 参考: icons0.dev (lucide/sofa)
  new SvgIconAsset({
    id: 'life-i0-lounge-sofa',
    specimenCode: 'LF-14',
    nameJa: 'くつろぎソファ',
    nameEn: 'Lounge Sofa',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ソファ', '家具', 'リビング', 'インテリア', 'くつろぎ', 'sofa', 'furniture', 'living'],
    description: '丸みある肘掛けとふっくら座面クッションで居心地の良さを描くソファSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.6 10.8V7.6A2 2 0 0 1 7.6 5.6H16.4A2 2 0 0 1 18.4 7.6V10.8H5.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.6 10.6V7.6A2 2 0 0 1 7.6 5.6H16.4A2 2 0 0 1 18.4 7.6V10.6' }),
      new SvgPrimitiveNode('path', { d: 'M3.4 12.2A2 2 0 0 1 7 12.2V14H17V12.2A2 2 0 0 1 20.6 12.2V16.6A1.6 1.6 0 0 1 19 18.2H5A1.6 1.6 0 0 1 3.4 16.6V12.2Z' }),
      new SvgPrimitiveNode('line', { x1: 5.8, y1: 18.2, x2: 5.8, y2: 20.2 }),
      new SvgPrimitiveNode('line', { x1: 18.2, y1: 18.2, x2: 18.2, y2: 20.2 }),
    ],
  }),

  // LF-15 — 参考: icons0.dev (lucide/bed-double)
  new SvgIconAsset({
    id: 'life-i0-cozy-bed',
    specimenCode: 'LF-15',
    nameJa: '快眠ダブルベッド',
    nameEn: 'Cozy Double Bed',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ベッド', '睡眠', 'ホテル', '宿泊', '寝室', 'bed', 'sleep', 'hotel'],
    description: '2つの枕と厚手マットレスで快適な睡眠・ホテル宿泊を表すダブルベッドSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 11.4, width: 17.2, height: 6.4, rx: 1.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5 11.4V6.4A1.8 1.8 0 0 1 6.8 4.6H17.2A1.8 1.8 0 0 1 19 6.4V11.4' }),
      new SvgPrimitiveNode('path', { d: 'M3.4 17.8V13.4A2 2 0 0 1 5.4 11.4H18.6A2 2 0 0 1 20.6 13.4V17.8H3.4Z' }),
      new SvgPrimitiveNode('line', { x1: 4.4, y1: 17.8, x2: 4.4, y2: 20 }),
      new SvgPrimitiveNode('line', { x1: 19.6, y1: 17.8, x2: 19.6, y2: 20 }),
      new SvgPrimitiveNode('path', { d: 'M7.4 11.4V9.4A1.2 1.2 0 0 1 8.6 8.2H10.6V11.4M13.4 11.4V8.2H15.4A1.2 1.2 0 0 1 16.6 9.4V11.4' }),
    ],
  }),

  // LF-16 — 参考: icons0.dev (lucide/bath)
  new SvgIconAsset({
    id: 'life-i0-relax-bath',
    specimenCode: 'LF-16',
    nameJa: 'リラックスバスタブ',
    nameEn: 'Relax Bathtub',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['お風呂', 'バスタイム', '温泉', 'スパ', 'リラックス', 'bath', 'spa', 'relax'],
    description: 'シャワーノズルから温かい湯気が立ち上るくつろぎのバスタブSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.2 12H19.8V15.4A3.4 3.4 0 0 1 16.4 18.8H7.6A3.4 3.4 0 0 1 4.2 15.4V12Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.2 12H20.8M4.4 12V15.4A3.4 3.4 0 0 0 7.8 18.8H16.2A3.4 3.4 0 0 0 19.6 15.4V12' }),
      new SvgPrimitiveNode('path', { d: 'M6.4 12V6.2A2 2 0 0 1 10.2 5.4L11.4 6.6' }),
      new SvgPrimitiveNode('line', { x1: 7.4, y1: 18.8, x2: 6.8, y2: 20.6 }),
      new SvgPrimitiveNode('line', { x1: 16.6, y1: 18.8, x2: 17.2, y2: 20.6 }),
    ],
  }),

  // LF-17 — 参考: icons0.dev (lucide/shirt)
  new SvgIconAsset({
    id: 'life-i0-wardrobe-shirt',
    specimenCode: 'LF-17',
    nameJa: 'ワードローブTシャツ',
    nameEn: 'Wardrobe T-Shirt',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['服', 'ファッション', 'Tシャツ', 'アパレル', '洗濯', 'shirt', 'fashion', 'apparel'],
    description: 'クルーネック襟とバランス良い袖シルエットでファッション・洗濯を表すTシャツSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M8.6 4.4A3.4 3.4 0 0 0 15.4 4.4L18.4 5.4L20.8 9.2L17.4 11.4L16.6 9.8V19.6H7.4V9.8L6.6 11.4L3.2 9.2L5.6 5.4L8.6 4.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M8.6 4.4A3.4 3.4 0 0 0 15.4 4.4L18.4 5.4L20.8 9.2L17.4 11.4L16.6 9.8V19.6H7.4V9.8L6.6 11.4L3.2 9.2L5.6 5.4L8.6 4.4Z' }),
    ],
  }),

  // LF-18 — 参考: icons0.dev (lucide/cooking-pot)
  new SvgIconAsset({
    id: 'life-i0-simmer-pot',
    specimenCode: 'LF-18',
    nameJa: 'ことこと煮込み鍋',
    nameEn: 'Simmering Cooking Pot',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['料理', '鍋', 'レシピ', 'キッチン', '煮込み', 'cooking', 'pot', 'recipe'],
    description: '斜めに少し浮かせた蓋から湯気が香るレシピ・クッキング用両手鍋SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.2 11.6H18.8V17.4A2.6 2.6 0 0 1 16.2 20H7.8A2.6 2.6 0 0 1 5.2 17.4V11.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.2 11.6H20.8M5.2 11.6V17.4A2.6 2.6 0 0 0 7.8 20H16.2A2.6 2.6 0 0 0 18.8 17.4V11.6' }),
      new SvgPrimitiveNode('path', { d: 'M4.8 8.8L19.4 6.2M10.4 7.8L10 5.6L13.6 5L14 7.2' }),
    ],
  }),

  // LF-19 — 参考: icons0.dev (lucide/ice-cream-cone)
  new SvgIconAsset({
    id: 'life-i0-soft-icecream',
    specimenCode: 'LF-19',
    nameJa: 'ソフトクリームコーン',
    nameEn: 'Ice Cream Cone',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['アイス', 'ソフトクリーム', 'スイーツ', '夏', 'デザート', 'icecream', 'sweet', 'cone'],
    description: 'ふんわり丸いスクープとワッフル三角コーンで甘いデザート時間を彩るアイスSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.4 10.6A4.6 4.6 0 0 1 16.6 10.6A1.8 1.8 0 0 1 16.6 14H7.4A1.8 1.8 0 0 1 7.4 10.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.4 10.6A4.6 4.6 0 0 1 16.6 10.6A1.8 1.8 0 0 1 16.6 14H7.4A1.8 1.8 0 0 1 7.4 10.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 14L12 21L15.6 14' }),
    ],
  }),
];
