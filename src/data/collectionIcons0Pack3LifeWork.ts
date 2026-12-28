import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';

/**
 * icons0.dev 第3弾キュレーション（ビジネス・金融 / 医療・ヘルスケア / 教育・サイエンス / 生活・フード：計28点）。
 * すべて24×24デュオトーン設計のオリジナルSVGとしてゼロから再構築。
 */
export const ICONS0_PACK3_LIFE_WORK_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // ビジネス・金融 (BZ-30 〜 BZ-36: 7点)
  // =========================================================================

  // BZ-30 — 参考: icons0.dev (lucide/gavel)
  new SvgIconAsset({
    id: 'biz-i3-legal-gavel',
    specimenCode: 'BZ-30',
    nameJa: '法務ガバナンス木槌',
    nameEn: 'Legal Governance Gavel',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['法務', 'コンプライアンス', '裁判', 'オークション', '承認', 'gavel', 'legal', 'law'],
    description: '斜め45度に構えた木槌ヘッドと柄で法務審査・コンプライアンス・競売を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M10.4 5.2L15 9.8L11.4 13.4L6.8 8.8Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M10.4 5.2L15 9.8L11.4 13.4L6.8 8.8Z' }),
      new SvgPrimitiveNode('path', { d: 'M9 3.8L16.4 11.2M5.4 7.4L12.8 14.8' }),
      new SvgPrimitiveNode('path', { d: 'M13.2 11.6L19.8 18.2A1.4 1.4 0 0 1 17.8 20.2L11.2 13.6' }),
      new SvgPrimitiveNode('line', { x1: 3.4, y1: 20.4, x2: 11.4, y2: 20.4 }),
    ],
  }),

  // BZ-31 — 参考: icons0.dev (lucide/chart-bar-stacked)
  new SvgIconAsset({
    id: 'biz-i3-stacked-bars',
    specimenCode: 'BZ-31',
    nameJa: '積み上げ横棒グラフ',
    nameEn: 'Stacked Bar Chart',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['積み上げグラフ', '横棒', '内訳', '統計', 'BI', 'stacked', 'bar-chart', 'analytics'],
    description: 'L字座標軸に沿って複数セグメントを横に積み上げた構成比比較グラフSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 6.4, y: 6.4, width: 12.6, height: 4, rx: 1 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 6.4, y: 12.8, width: 9.4, height: 4, rx: 1 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4 3.6V19.6H20.4' }),
      new SvgPrimitiveNode('rect', { x: 6.4, y: 6.4, width: 12.6, height: 4, rx: 1 }),
      new SvgPrimitiveNode('line', { x1: 12.6, y1: 6.4, x2: 12.6, y2: 10.4 }),
      new SvgPrimitiveNode('rect', { x: 6.4, y: 12.8, width: 9.4, height: 4, rx: 1 }),
      new SvgPrimitiveNode('line', { x1: 11.2, y1: 12.8, x2: 11.2, y2: 16.8 }),
    ],
  }),

  // BZ-32 — 参考: icons0.dev (lucide/chart-scatter)
  new SvgIconAsset({
    id: 'biz-i3-scatter-plot',
    specimenCode: 'BZ-32',
    nameJa: '散布図データ相関',
    nameEn: 'Scatter Plot Chart',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['散布図', '相関', 'データ分析', '統計', 'クラスタ', 'scatter', 'plot', 'correlation'],
    description: '直交軸上に分布する5つのデータポイントで相関関係・クラスタ傾向を示す散布図SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.4, y: 4.4, width: 15.6, height: 15.2, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4 3.6V19.8H20.4' }),
      new SvgPrimitiveNode('circle', { cx: 8.4, cy: 15.4, r: 1.25 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 11.2, cy: 11.8, r: 1.25 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 14.6, cy: 14.2, r: 1.25 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 14.2, cy: 7.8, r: 1.25 }, 'solidFill'),
      new SvgPrimitiveNode('circle', { cx: 18.2, cy: 6.6, r: 1.25 }, 'solidFill'),
    ],
  }),

  // BZ-33 — 参考: icons0.dev (lucide/factory)
  new SvgIconAsset({
    id: 'biz-i3-factory-plant',
    specimenCode: 'BZ-33',
    nameJa: '製造プラント工場',
    nameEn: 'Manufacturing Factory',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['工場', '製造業', 'サプライチェーン', '生産', '産業', 'factory', 'plant', 'industry'],
    description: '煙突とノコギリ屋根シルエットで製造ライン・サプライチェーン拠点を表す工場SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.6 20V4.4H7.6V11.2L13.2 8.2V11.4L19.6 8.2V20Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.6 20V4.4H7.6V11.2L13.2 8.2V11.4L19.6 8.2V20Z' }),
      new SvgPrimitiveNode('line', { x1: 7.4, y1: 15.8, x2: 9.6, y2: 15.8 }),
      new SvgPrimitiveNode('line', { x1: 12.2, y1: 15.8, x2: 14.4, y2: 15.8 }),
      new SvgPrimitiveNode('line', { x1: 16.6, y1: 15.8, x2: 17.8, y2: 15.8 }),
    ],
  }),

  // BZ-34 — 参考: icons0.dev (lucide/calendar-clock)
  new SvgIconAsset({
    id: 'biz-i3-deadline-clock',
    specimenCode: 'BZ-34',
    nameJa: '納期スケジュール時計',
    nameEn: 'Deadline Schedule Clock',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['納期', '締切', 'スケジュール', 'カレンダー', '予定', 'deadline', 'calendar', 'clock'],
    description: 'カレンダー枠の右下にアナログ時計を重ねて締切日時・予約管理を表すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.6 7A1.8 1.8 0 0 1 5.4 5.2H17.2A1.8 1.8 0 0 1 19 7V9.4H3.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M11 19.4H5.4A1.8 1.8 0 0 1 3.6 17.6V7A1.8 1.8 0 0 1 5.4 5.2H17.2A1.8 1.8 0 0 1 19 7V10.6' }),
      new SvgPrimitiveNode('path', { d: 'M7.4 3.4V6.4M15.2 3.4V6.4M3.6 9.4H19' }),
      new SvgPrimitiveNode('circle', { cx: 16.4, cy: 16.4, r: 4.2 }),
      new SvgPrimitiveNode('path', { d: 'M16.4 14.4V16.6L18 17.6' }),
    ],
  }),

  // BZ-35 — 参考: icons0.dev (lucide/clipboard-list)
  new SvgIconAsset({
    id: 'biz-i3-audit-list',
    specimenCode: 'BZ-35',
    nameJa: '業務監査チェック表',
    nameEn: 'Audit Task Checklist',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['監査', 'タスクリスト', '点検表', '議事録', 'チェック', 'clipboard', 'audit', 'list'],
    description: 'クリップ留めボードに箇条書きタスク行を並べた業務点検・監査リストSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.8, y: 5, width: 14.4, height: 15.6, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 8.6, y: 3.2, width: 6.8, height: 3.4, rx: 1 }),
      new SvgPrimitiveNode('path', { d: 'M15.4 5H17.2A2 2 0 0 1 19.2 7V18.6A2 2 0 0 1 17.2 20.6H6.8A2 2 0 0 1 4.8 18.6V7A2 2 0 0 1 6.8 5H8.6' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 11H8.6M11.6 11H16' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 14.8H8.6M11.6 14.8H16' }),
      new SvgPrimitiveNode('path', { d: 'M8.4 18H8.6M11.6 18H14.4' }),
    ],
  }),

  // BZ-36 — 参考: icons0.dev (lucide/trending-down)
  new SvgIconAsset({
    id: 'biz-i3-risk-downtrend',
    specimenCode: 'BZ-36',
    nameJa: '下落リスク警告チャート',
    nameEn: 'Risk Downtrend Chart',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['下落', 'コスト削減', 'リスク', '下降トレンド', '指標', 'downtrend', 'risk', 'decline'],
    description: '右肩下がりに推移する折れ線矢印でコスト低減やリスク低下アラートを示すSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.2 7.2L9 13L13 9L20.4 16.4V19.6H3.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.2 7.2L9 13L13 9L20.4 16.4' }),
      new SvgPrimitiveNode('path', { d: 'M15.2 16.4H20.4V11.2' }),
    ],
  }),

  // =========================================================================
  // 医療・ヘルスケア (HL-29 〜 HL-35: 7点)
  // =========================================================================

  // HL-29 — 参考: icons0.dev (lucide/brain)
  new SvgIconAsset({
    id: 'med-i3-brain-health',
    specimenCode: 'HL-29',
    nameJa: '脳神経ヘルスケア',
    nameEn: 'Neurology Brain Health',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['脳神経', 'メンタル', '認知機能', '神経内科', 'ブレイン', 'brain', 'neurology', 'mental'],
    description: '左右大脳半球の有機的な溝をシンメトリックに整えた脳神経ヘルスケアSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 5.2A3.2 3.2 0 0 0 6.2 7A3.2 3.2 0 0 0 4.6 12.6A3.4 3.4 0 0 0 7.4 18.6A2.8 2.8 0 0 0 12 18.6A2.8 2.8 0 0 0 16.6 18.6A3.4 3.4 0 0 0 19.4 12.6A3.2 3.2 0 0 0 17.8 7A3.2 3.2 0 0 0 12 5.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 5.2A3.2 3.2 0 0 0 6.2 7A3.2 3.2 0 0 0 4.6 12.6A3.4 3.4 0 0 0 7.4 18.6A2.8 2.8 0 0 0 12 18.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 5.2A3.2 3.2 0 0 1 17.8 7A3.2 3.2 0 0 1 19.4 12.6A3.4 3.4 0 0 1 16.6 18.6A2.8 2.8 0 0 1 12 18.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M7.4 10.6A2.2 2.2 0 0 1 9.6 12.2M16.6 10.6A2.2 2.2 0 0 0 14.4 12.2' }),
    ],
  }),

  // HL-30 — 参考: icons0.dev (lucide/scan-heart)
  new SvgIconAsset({
    id: 'med-i3-heart-scan',
    specimenCode: 'HL-30',
    nameJa: '心臓スキャン診断',
    nameEn: 'Cardiac Heart Scan',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['心臓検診', '循環器', 'スキャン', '健康診断', 'バイタル', 'cardiac', 'scan', 'heart'],
    description: '4隅のスキャンフレーム中央に健康なハートを捉えた循環器検診スキャンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M12 16.4C12 16.4 7.6 13.6 7.6 10.6A2.4 2.4 0 0 1 12 9.4A2.4 2.4 0 0 1 16.4 10.6C16.4 13.6 12 16.4 12 16.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.8 7.6V5.6A1.8 1.8 0 0 1 5.6 3.8H7.6M16.4 3.8H18.4A1.8 1.8 0 0 1 20.2 5.6V7.6M20.2 16.4V18.4A1.8 1.8 0 0 1 18.4 20.2H16.4M7.6 20.2H5.6A1.8 1.8 0 0 1 3.8 18.4V16.4' }),
      new SvgPrimitiveNode('path', { d: 'M12 16.4C12 16.4 7.6 13.6 7.6 10.6A2.4 2.4 0 0 1 12 9.4A2.4 2.4 0 0 1 16.4 10.6C16.4 13.6 12 16.4 12 16.4Z' }),
    ],
  }),

  // HL-31 — 参考: icons0.dev (lucide/clipboard-plus)
  new SvgIconAsset({
    id: 'med-i3-medical-chart',
    specimenCode: 'HL-31',
    nameJa: '電子カルテ診療録',
    nameEn: 'Electronic Medical Record',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['カルテ', '診療録', '問診票', '医療記録', 'クリニック', 'emr', 'chart', 'clinic'],
    description: '医療用バインダー中央にメディカルクロスを配した電子カルテ・問診票SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.8, y: 5, width: 14.4, height: 15.6, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 8.6, y: 3.2, width: 6.8, height: 3.4, rx: 1 }),
      new SvgPrimitiveNode('path', { d: 'M15.4 5H17.2A2 2 0 0 1 19.2 7V18.6A2 2 0 0 1 17.2 20.6H6.8A2 2 0 0 1 4.8 18.6V7A2 2 0 0 1 6.8 5H8.6' }),
      new SvgPrimitiveNode('path', { d: 'M12 10.4V16.4M9 13.4H15' }),
    ],
  }),

  // HL-32 — 参考: icons0.dev (lucide/hand-heart)
  new SvgIconAsset({
    id: 'med-i3-care-hands',
    specimenCode: 'HL-32',
    nameJa: '介護・福祉ハートケア',
    nameEn: 'Caregiver Support Hands',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['介護', '福祉', '看護', 'ケアサポート', '思いやり', 'care', 'nursing', 'welfare'],
    description: '優しく支える手のひらの上に温かなハートが浮かぶ看護・介護ケアサポートSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M13.6 11.4C13.6 11.4 9.6 8.8 9.6 6.2A2.2 2.2 0 0 1 13.6 5.2A2.2 2.2 0 0 1 17.6 6.2C17.6 8.8 13.6 11.4 13.6 11.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.6 11.4C13.6 11.4 9.6 8.8 9.6 6.2A2.2 2.2 0 0 1 13.6 5.2A2.2 2.2 0 0 1 17.6 6.2C17.6 8.8 13.6 11.4 13.6 11.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M3.4 15.6H8.6L11.8 17.4H17.6A1.6 1.6 0 0 1 17.6 20.4H9.6L6 18.6H3.4' }),
      new SvgPrimitiveNode('line', { x1: 3.4, y1: 14.2, x2: 3.4, y2: 20 }),
    ],
  }),

  // HL-33 — 参考: icons0.dev (lucide/dumbbell)
  new SvgIconAsset({
    id: 'med-i3-rehab-dumbbell',
    specimenCode: 'HL-33',
    nameJa: 'リハビリ筋力ダンベル',
    nameEn: 'Rehab Fitness Dumbbell',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['リハビリ', 'フィットネス', 'ダンベル', '健康増進', '運動', 'dumbbell', 'fitness', 'rehab'],
    description: '斜めに構えた左右デュアルプレートとバーで表すリハビリ・フィットネスダンベルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6 12.8L11.2 18L9.4 19.8L4.2 14.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M14.6 4.2L19.8 9.4L18 11.2L12.8 6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 9.2, y1: 14.8, x2: 14.8, y2: 9.2 }),
      new SvgPrimitiveNode('path', { d: 'M6 12.8L11.2 18L9.4 19.8L4.2 14.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M14.6 4.2L19.8 9.4L18 11.2L12.8 6Z' }),
      new SvgPrimitiveNode('path', { d: 'M4.2 17.8L6.2 19.8M17.8 4.2L19.8 6.2' }),
    ],
  }),

  // HL-34 — 参考: icons0.dev (lucide/moon-star)
  new SvgIconAsset({
    id: 'med-i3-sleep-care',
    specimenCode: 'HL-34',
    nameJa: '快眠スリープケア',
    nameEn: 'Sleep Wellness Moon',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['睡眠', '快眠', '休息', 'ナイトケア', 'リカバリー', 'sleep', 'rest', 'wellness'],
    description: '静かな三日月と瞬く一等星で良質な睡眠・リカバリーケアを表すスリープSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M19.4 14.6A7.6 7.6 0 0 1 9.4 4.6A7.8 7.8 0 1 0 19.4 14.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M19.4 14.6A7.6 7.6 0 0 1 9.4 4.6A7.8 7.8 0 1 0 19.4 14.6Z' }),
      new SvgPrimitiveNode('path', { d: 'M16.8 4.2V8.2M14.8 6.2H18.8' }),
    ],
  }),

  // HL-35 — 参考: icons0.dev (lucide/flask-round)
  new SvgIconAsset({
    id: 'med-i3-pharmacy-flask',
    specimenCode: 'HL-35',
    nameJa: '調剤・丸底フラスコ',
    nameEn: 'Pharmacy Round Flask',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['調剤', '薬学', '製薬', '丸底フラスコ', '研究', 'pharmacy', 'flask', 'medicine'],
    description: '球状ボディに薬液を湛えた調剤・製薬研究用の丸底ガラスフラスコSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6 14.4H18A6.2 6.2 0 1 1 6 14.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M9.6 3.6V8.6A6.4 6.4 0 1 0 14.4 8.6V3.6' }),
      new SvgPrimitiveNode('line', { x1: 8.2, y1: 3.6, x2: 15.8, y2: 3.6 }),
      new SvgPrimitiveNode('path', { d: 'M6.2 14.4C8.4 13.4 10.2 15.4 12.2 14.4C14.2 13.4 16 15.2 17.8 14.4' }),
    ],
  }),

  // =========================================================================
  // 教育・サイエンス (ED-29 〜 ED-35: 7点)
  // =========================================================================

  // ED-29 — 参考: icons0.dev (lucide/omega)
  new SvgIconAsset({
    id: 'edu-i3-math-omega',
    specimenCode: 'ED-29',
    nameJa: '物理学オメガ記号',
    nameEn: 'Physics Omega Symbol',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['オメガ', '物理', '電気抵抗', 'ギリシャ文字', '学術', 'omega', 'physics', 'ohm'],
    description: '優美な馬蹄アーチと左右フットバーで電気抵抗・物理定数を表すオメガ記号SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 11.2, r: 7.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.2 19.6H9.2L7.8 17.4A7.4 7.4 0 1 1 16.2 17.4L14.8 19.6H19.8' }),
    ],
  }),

  // ED-30 — 参考: icons0.dev (lucide/globe)
  new SvgIconAsset({
    id: 'edu-i3-geo-earth',
    specimenCode: 'ED-30',
    nameJa: '地理学・地球儀',
    nameEn: 'Geography Desk Globe',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['地球儀', '地球モデル', '地理学', '世界地図', '教育', 'globe', 'geography', 'earth'],
    description: 'C字アームと台座に支えられた球体に緯線・経線を刻んだ地理学用の卓上地球儀SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12.4, cy: 9.6, r: 6.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12.4, cy: 9.6, r: 6.2 }),
      new SvgPrimitiveNode('path', { d: 'M6.4 9.6Q12.4 11.4 18.4 9.6' }),
      new SvgPrimitiveNode('ellipse', { cx: 12.4, cy: 9.6, rx: 2.8, ry: 6.2 }),
      new SvgPrimitiveNode('path', { d: 'M7.2 3.8A8.4 8.4 0 0 0 18.2 15.6' }),
      new SvgPrimitiveNode('path', { d: 'M12.4 17.8V20.6M8.2 20.6H16.6' }),
    ],
  }),

  // ED-31 — 参考: icons0.dev (lucide/notebook-pen)
  new SvgIconAsset({
    id: 'edu-i3-study-notebook',
    specimenCode: 'ED-31',
    nameJa: '演習ノート＆ペン',
    nameEn: 'Study Notebook & Pen',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['ノート', '筆記', '課題', '演習', 'レポート', 'notebook', 'study', 'pen'],
    description: '左リング綴じノートと斜めペンで学習記録・課題演習を表すノートブックSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5, y: 3.6, width: 13.4, height: 16.8, rx: 1.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.6 3.6H6.8A1.8 1.8 0 0 0 5 5.4V18.6A1.8 1.8 0 0 0 6.8 20.4H16.6A1.8 1.8 0 0 0 18.4 18.6V13.8' }),
      new SvgPrimitiveNode('path', { d: 'M3.4 7.4H6.4M3.4 12H6.4M3.4 16.6H6.4' }),
      new SvgPrimitiveNode('path', { d: 'M19.8 4.4A1.6 1.6 0 0 1 20 6.8L13.4 13.4L10.4 14.2L11.2 11.2L17.8 4.6A1.6 1.6 0 0 1 19.8 4.4Z' }),
    ],
  }),

  // ED-32 — 参考: icons0.dev (lucide/test-tubes)
  new SvgIconAsset({
    id: 'edu-i3-twin-tubes',
    specimenCode: 'ED-32',
    nameJa: '化学ツイン試験管',
    nameEn: 'Twin Chemistry Tubes',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['試験管', '化学実験', '試薬', '理科', 'ラボ', 'test-tubes', 'chemistry', 'lab'],
    description: '2本並んだ細長ガラス試験管に試薬を注いだ化学比較実験アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.6 12.2H10.4V18A2.4 2.4 0 0 1 5.6 18Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M13.6 10.6H18.4V18A2.4 2.4 0 0 1 13.6 18Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.6 4V18A2.4 2.4 0 0 0 10.4 18V4M4.4 4H11.6' }),
      new SvgPrimitiveNode('path', { d: 'M13.6 4V18A2.4 2.4 0 0 0 18.4 18V4M12.4 4H19.6' }),
      new SvgPrimitiveNode('line', { x1: 5.6, y1: 12.2, x2: 10.4, y2: 12.2 }),
      new SvgPrimitiveNode('line', { x1: 13.6, y1: 10.6, x2: 18.4, y2: 10.6 }),
    ],
  }),

  // ED-33 — 参考: icons0.dev (lucide/triangle-right)
  new SvgIconAsset({
    id: 'edu-i3-set-square',
    specimenCode: 'ED-33',
    nameJa: '幾何学・三角定規',
    nameEn: 'Geometry Set Square',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['三角定規', '幾何学', '直角', '数学', '図形', 'geometry', 'triangle', 'math'],
    description: '中抜き三角窓と底辺目盛りを備えた幾何学学習用の直角三角定規SVG。',
    nodes: [
      new SvgPrimitiveNode('polygon', { points: '4,19.6 20,19.6 4,4.4' }, 'duotoneFill'),
      new SvgPrimitiveNode('polygon', { points: '4,19.6 20,19.6 4,4.4' }),
      new SvgPrimitiveNode('polygon', { points: '7.4,16.4 12.6,16.4 7.4,11.4' }),
      new SvgPrimitiveNode('path', { d: 'M8 19.6V18.2M11.6 19.6V18.2M15.2 19.6V18.2' }),
    ],
  }),

  // ED-34 — 参考: icons0.dev (lucide/file-badge)
  new SvgIconAsset({
    id: 'edu-i3-diploma-cert',
    specimenCode: 'ED-34',
    nameJa: '資格認定ディプロマ',
    nameEn: 'Academic Diploma',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['ディプロマ', '卒業証書', '資格認定', '修了証', '証明', 'diploma', 'certificate', 'degree'],
    description: '証書シートの左下に認定メダルリボンを添えた資格・学位ディプロマSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6 3.2H14.2L18.8 7.8V19.2A1.6 1.6 0 0 1 17.2 20.8H6.8A1.6 1.6 0 0 1 5.2 19.2V4.8A1.6 1.6 0 0 1 6.8 3.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.2 11V4.8A1.6 1.6 0 0 1 6.8 3.2H14.2L18.8 7.8V19.2A1.6 1.6 0 0 1 17.2 20.8H12.4' }),
      new SvgPrimitiveNode('path', { d: 'M14 3.2V8H18.8' }),
      new SvgPrimitiveNode('circle', { cx: 7.4, cy: 15.2, r: 2.6 }),
      new SvgPrimitiveNode('path', { d: 'M6 17.6L5.4 21L7.4 19.8L9.4 21L8.8 17.6' }),
    ],
  }),

  // ED-35 — 参考: icons0.dev (lucide/orbit)
  new SvgIconAsset({
    id: 'edu-i3-planet-orbit',
    specimenCode: 'ED-35',
    nameJa: '天文学・惑星軌道',
    nameEn: 'Planetary Orbit Model',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['惑星軌道', '天文学', '宇宙', '公転', '衛星', 'orbit', 'astronomy', 'planet'],
    description: '中心の恒星を囲む軌道リング上を2つの惑星が公転する天文学モデルSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 3 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 3 }),
      new SvgPrimitiveNode('path', { d: 'M7.4 5A8.2 8.2 0 0 1 19.4 8.6' }),
      new SvgPrimitiveNode('path', { d: 'M16.6 19A8.2 8.2 0 0 1 4.6 15.4' }),
      new SvgPrimitiveNode('circle', { cx: 18.8, cy: 14.4, r: 1.8 }),
      new SvgPrimitiveNode('circle', { cx: 5.2, cy: 9.6, r: 1.8 }),
    ],
  }),

  // =========================================================================
  // 生活・フード (LF-29 〜 LF-35: 7点)
  // =========================================================================

  // LF-29 — 参考: icons0.dev (lucide/chef-hat)
  new SvgIconAsset({
    id: 'life-i3-chef-hat',
    specimenCode: 'LF-29',
    nameJa: 'シェフのコック帽',
    nameEn: 'Master Chef Hat',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['シェフ', '料理', 'レシピ', 'キッチン', 'レストラン', 'chef', 'cooking', 'recipe'],
    description: 'ふっくらとした3つの雲形クラウンとバンドを備えた料理人コック帽SVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.4 13.8A3.8 3.8 0 0 1 6.8 6.4A4.4 4.4 0 0 1 17.2 6.4A3.8 3.8 0 0 1 17.6 13.8V19.6H6.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.4 13.8A3.8 3.8 0 0 1 6.8 6.4A4.4 4.4 0 0 1 17.2 6.4A3.8 3.8 0 0 1 17.6 13.8V19.6H6.4Z' }),
      new SvgPrimitiveNode('line', { x1: 6.4, y1: 16.2, x2: 17.6, y2: 16.2 }),
    ],
  }),

  // LF-30 — 参考: icons0.dev (lucide/microwave)
  new SvgIconAsset({
    id: 'life-i3-microwave',
    specimenCode: 'LF-30',
    nameJa: 'キッチン電子レンジ',
    nameEn: 'Kitchen Microwave Oven',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['電子レンジ', 'キッチン家電', '温め', '調理', '生活', 'microwave', 'appliance', 'kitchen'],
    description: '加熱ウェーブが揺らぐ扉窓と右側ダイヤル操作部を備えた電子レンジSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5.8, y: 8, width: 9.2, height: 8, rx: 1.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.2, y: 5.4, width: 17.6, height: 13.2, rx: 2 }),
      new SvgPrimitiveNode('rect', { x: 5.8, y: 8, width: 9.2, height: 8, rx: 1.2 }),
      new SvgPrimitiveNode('path', { d: 'M7.6 12C8.4 10.8 9.6 10.8 10.4 12C11.2 13.2 12.4 13.2 13.2 12' }),
      new SvgPrimitiveNode('line', { x1: 17.8, y1: 8.6, x2: 17.8, y2: 15.4 }),
      new SvgPrimitiveNode('path', { d: 'M6.4 18.6V20.2M17.6 18.6V20.2' }),
    ],
  }),

  // LF-31 — 参考: icons0.dev (lucide/refrigerator)
  new SvgIconAsset({
    id: 'life-i3-refrigerator',
    specimenCode: 'LF-31',
    nameJa: '2ドア冷蔵庫',
    nameEn: 'Two-Door Refrigerator',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['冷蔵庫', '冷凍庫', 'キッチン家電', '食材保存', '暮らし', 'refrigerator', 'fridge', 'cooling'],
    description: '上下2室に分かれたドアとスマートハンドルを備えた家庭用2ドア冷蔵庫SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 5.4, y: 3.4, width: 13.2, height: 17.2, rx: 2.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 5.4, y: 3.4, width: 13.2, height: 17.2, rx: 2.2 }),
      new SvgPrimitiveNode('line', { x1: 5.4, y1: 10.2, x2: 18.6, y2: 10.2 }),
      new SvgPrimitiveNode('line', { x1: 15.2, y1: 6.4, x2: 15.2, y2: 8.2 }),
      new SvgPrimitiveNode('line', { x1: 15.2, y1: 12.6, x2: 15.2, y2: 16.4 }),
    ],
  }),

  // LF-32 — 参考: icons0.dev (lucide/fan)
  new SvgIconAsset({
    id: 'life-i3-cooling-fan',
    specimenCode: 'LF-32',
    nameJa: 'サーキュレーター扇風機',
    nameEn: 'Cooling Fan Blades',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['扇風機', 'ファン', 'サーキュレーター', '換気', '空調', 'fan', 'ventilation', 'cooling'],
    description: '中心ハブから4方向へ風を切る流線ブレードを備えたサーキュレーターファンSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M12 10.2C10.8 6.4 13.4 3.4 16 4.4C17.8 5 17.6 8.2 13.8 11.2' }),
      new SvgPrimitiveNode('path', { d: 'M13.8 12C17.6 10.8 20.6 13.4 19.6 16C19 17.8 15.8 17.6 12.8 13.8' }),
      new SvgPrimitiveNode('path', { d: 'M12 13.8C13.2 17.6 10.6 20.6 8 19.6C6.2 19 6.4 15.8 10.2 12.8' }),
      new SvgPrimitiveNode('path', { d: 'M10.2 12C6.4 13.2 3.4 10.6 4.4 8C5 6.2 8.2 6.4 11.2 10.2' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 1.8 }),
    ],
  }),

  // LF-33 — 参考: icons0.dev (lucide/shower-head)
  new SvgIconAsset({
    id: 'life-i3-shower-head',
    specimenCode: 'LF-33',
    nameJa: 'レインシャワーヘッド',
    nameEn: 'Rainfall Shower Head',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['シャワー', 'バスルーム', '入浴', 'スパ', '温水', 'shower', 'bath', 'spa'],
    description: '斜めノズルから心地よい水滴が降り注ぐバスルーム用シャワーヘッドSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.2 7.2A5.2 5.2 0 0 1 14.6 14.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.2 4.2L7.2 7.2' }),
      new SvgPrimitiveNode('path', { d: 'M7.2 7.2A5.2 5.2 0 0 1 14.6 14.6L6 15.8Z' }),
      new SvgPrimitiveNode('line', { x1: 11.4, y1: 16.4, x2: 12.8, y2: 18.4 }),
      new SvgPrimitiveNode('line', { x1: 14.8, y1: 14.8, x2: 16.4, y2: 16.8 }),
      new SvgPrimitiveNode('line', { x1: 17.4, y1: 12.2, x2: 19.2, y2: 13.8 }),
      new SvgPrimitiveNode('line', { x1: 8.6, y1: 18.2, x2: 9.8, y2: 20 }),
    ],
  }),

  // LF-34 — 参考: icons0.dev (lucide/donut)
  new SvgIconAsset({
    id: 'life-i3-sweet-donut',
    specimenCode: 'LF-34',
    nameJa: 'グレイズドドーナツ',
    nameEn: 'Glazed Sweet Donut',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ドーナツ', 'スイーツ', 'カフェ', 'お菓子', 'ベーカリー', 'donut', 'sweet', 'bakery'],
    description: '波打つアイシンググレーズと中央リング穴が愛らしいカフェドーナツSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 8.6 }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 2.8 }),
      new SvgPrimitiveNode('path', { d: 'M3.8 11.2C5.2 12.8 7 12.6 8.2 11.4M15.8 11.4C17 12.6 18.8 12.8 20.2 11.2' }),
      new SvgPrimitiveNode('path', { d: 'M9 6.6L10 7.2M14.8 6.8L15.8 7.6M11.8 17.6L13 17.2' }),
    ],
  }),

  // LF-35 — 参考: icons0.dev (lucide/cake-slice)
  new SvgIconAsset({
    id: 'life-i3-cake-slice',
    specimenCode: 'LF-35',
    nameJa: '苺ショートケーキ',
    nameEn: 'Strawberry Shortcake',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ショートケーキ', '苺', 'スイーツ', 'デザート', 'カフェ', 'cake', 'dessert', 'strawberry'],
    description: 'クリーム層を挟んだ三角スポンジの上に大粒の苺が乗るショートケーキSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.8 12.2H20.2V19A1.2 1.2 0 0 1 19 20.2H5A1.2 1.2 0 0 1 3.8 19Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 10.6, cy: 7.4, r: 2.2 }),
      new SvgPrimitiveNode('path', { d: 'M3.8 12.2L8.8 8.4M12.6 7.4C16.8 7.8 20.2 9.6 20.2 12.2' }),
      new SvgPrimitiveNode('rect', { x: 3.8, y: 12.2, width: 16.4, height: 8, rx: 1.2 }),
      new SvgPrimitiveNode('line', { x1: 3.8, y1: 16.2, x2: 20.2, y2: 16.2 }),
    ],
  }),
];
