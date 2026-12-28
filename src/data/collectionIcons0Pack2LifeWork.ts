import { SvgIconAsset } from '../domain/SvgIconAsset';
import { SvgPrimitiveNode } from '../domain/SvgNode';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * icons0.dev 第2弾キュレーション（ビジネス・分析 / 医療・ヘルスケア / 教育・学習 / 生活・フード：計35点）。
 * すべて24×24デュオトーン設計のオリジナルSVGとしてゼロから再構築。
 */
export const ICONS0_PACK2_LIFE_WORK_SVG_COLLECTION: readonly SvgIconAsset[] = [
  // =========================================================================
  // ビジネス・分析 (BZ-22 〜 BZ-29: 8点)
  // =========================================================================

  // BZ-22 — 参考: icons0.dev (lucide/chart-candlestick)
  new SvgIconAsset({
    id: 'biz-i2-candlestick',
    specimenCode: 'BZ-22',
    nameJa: 'ローソク足チャート',
    nameEn: 'Candlestick Chart',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['株式', '相場', '投資', 'トレード', 'チャート', 'candlestick', 'stock', 'trading'],
    description: '高値安値のヒゲと実体ボックスで値動きを示すローソク足チャートSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 7.4, y: 8.8, width: 3.8, height: 6.2, rx: 0.9 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 14.8, y: 5.4, width: 3.8, height: 7.6, rx: 0.9 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.2 3.4V18.8A1.8 1.8 0 0 0 5 20.6H20.8' }),
      new SvgPrimitiveNode('path', { d: 'M9.3 5.2V8.8M9.3 15V17.4' }),
      new SvgPrimitiveNode('rect', { x: 7.4, y: 8.8, width: 3.8, height: 6.2, rx: 0.9 }),
      new SvgPrimitiveNode('path', { d: 'M16.7 3.2V5.4M16.7 13V16.4' }),
      new SvgPrimitiveNode('rect', { x: 14.8, y: 5.4, width: 3.8, height: 7.6, rx: 0.9 }),
    ],
  }),

  // BZ-23 — 参考: icons0.dev (lucide/chart-area)
  new SvgIconAsset({
    id: 'biz-i2-area-report',
    specimenCode: 'BZ-23',
    nameJa: 'エリア推移レポート',
    nameEn: 'Area Trend Chart',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['推移', '面積グラフ', '業績', '成長', 'KPI', 'area', 'chart', 'report'],
    description: '山なりの面積塗りつぶしと推移ラインで累積成長を描くエリアグラフSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M6.8 11.4L9.4 8.8L13 12.2L18 7.2V16.6A0.8 0.8 0 0 1 17.2 17.4H7.6A0.8 0.8 0 0 1 6.8 16.6Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', { d: 'M3.2 3.4V18.8A1.8 1.8 0 0 0 5 20.6H20.8' }),
      new SvgPrimitiveNode('path', { d: 'M6.8 11.4L9.4 8.8L13 12.2L18 7.2V16.6A0.8 0.8 0 0 1 17.2 17.4H7.6A0.8 0.8 0 0 1 6.8 16.6Z' }),
      new SvgPrimitiveNode('circle', { cx: 18, cy: 7.2, r: 0.9 }, 'solidFill'),
    ],
  }),

  // BZ-24 — 参考: icons0.dev (lucide/receipt-japanese-yen)
  new SvgIconAsset({
    id: 'biz-i2-yen-invoice',
    specimenCode: 'BZ-24',
    nameJa: '円建て領収伝票',
    nameEn: 'Yen Tax Receipt',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['領収書', '請求書', '日本円', '経理', '精算', 'yen', 'receipt', 'invoice'],
    description: 'ギザギザ縁の伝票用紙に日本円シンボルを刻印した会計領収書SVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M4.6 3.4L6.8 2.4L9.4 3.6L12 2.4L14.6 3.6L17.2 2.4L19.4 3.4V20.6L17.2 21.6L14.6 20.4L12 21.6L9.4 20.4L6.8 21.6L4.6 20.6Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M4.6 3.4L6.8 2.4L9.4 3.6L12 2.4L14.6 3.6L17.2 2.4L19.4 3.4V20.6L17.2 21.6L14.6 20.4L12 21.6L9.4 20.4L6.8 21.6L4.6 20.6Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M9 7.2L12 10.6L15 7.2M12 10.6V17.2' }),
      new SvgPrimitiveNode('path', { d: 'M9.2 11.8H14.8M9.2 14.6H14.8' }),
    ],
  }),

  // BZ-25 — 参考: icons0.dev (lucide/folder-kanban)
  new SvgIconAsset({
    id: 'biz-i2-project-folder',
    specimenCode: 'BZ-25',
    nameJa: 'カンバン案件フォルダ',
    nameEn: 'Kanban Project Folder',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['カンバン', 'タスク管理', 'プロジェクト', '進捗', 'フォルダ', 'kanban', 'folder', 'board'],
    description: '案件フォルダ内に3列の進捗バーを収めたプロジェクト管理カンバンSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M2.8 6A2 2 0 0 1 4.8 4H8.4L10.4 6.6H19.2A2 2 0 0 1 21.2 8.6V18A2 2 0 0 1 19.2 20H4.8A2 2 0 0 1 2.8 18Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M2.8 6A2 2 0 0 1 4.8 4H8.4L10.4 6.6H19.2A2 2 0 0 1 21.2 8.6V18A2 2 0 0 1 19.2 20H4.8A2 2 0 0 1 2.8 18Z',
      }),
      new SvgPrimitiveNode('line', { x1: 8, y1: 10.2, x2: 8, y2: 14.8 }),
      new SvgPrimitiveNode('line', { x1: 12, y1: 10.2, x2: 12, y2: 12.8 }),
      new SvgPrimitiveNode('line', { x1: 16, y1: 10.2, x2: 16, y2: 16.4 }),
    ],
  }),

  // BZ-26 — 参考: icons0.dev (lucide/chart-spline)
  new SvgIconAsset({
    id: 'biz-i2-spline-metric',
    specimenCode: 'BZ-26',
    nameJa: '曲線トレンドグラフ',
    nameEn: 'Spline Trend Chart',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['トレンド', '曲線', 'アナリティクス', '予測', '統計', 'spline', 'curve', 'trend'],
    description: '滑らかなベジェ曲線で季節変動と右肩上がりの指標を示すトレンドグラフSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M6.8 16.2C7.4 13.6 8.6 8.8 11 8.8C13 8.8 13.2 12 15.2 12C17.4 12 19 7.6 19.8 5.2V19H6.8Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', { d: 'M3.2 3.4V18.8A1.8 1.8 0 0 0 5 20.6H20.8' }),
      new SvgPrimitiveNode('path', { d: 'M6.8 16.2C7.4 13.6 8.6 8.8 11 8.8C13 8.8 13.2 12 15.2 12C17.4 12 19 7.6 19.8 5.2' }),
      new SvgPrimitiveNode('circle', { cx: 19.8, cy: 5.2, r: 1.1 }, 'solidFill'),
    ],
  }),

  // BZ-27 — 参考: icons0.dev (lucide/chart-network)
  new SvgIconAsset({
    id: 'biz-i2-org-network',
    specimenCode: 'BZ-27',
    nameJa: '相関ネットワーク図',
    nameEn: 'Network Correlation Chart',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['相関図', 'ネットワーク', 'クラスター', '組織', '分析', 'network', 'graph', 'nodes'],
    description: '座標軸上に点在するノードをエッジで繋いだ相関ネットワーク分析図SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 6.2, r: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 16.2, cy: 12, r: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 15.2, r: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M3.2 3.4V18.8A1.8 1.8 0 0 0 5 20.6H20.8' }),
      new SvgPrimitiveNode('path', { d: 'M13.2 7.8L15 10.4M14.4 12.8L11 14.4M19.8 4.4L14 5.8' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 6.2, r: 2 }),
      new SvgPrimitiveNode('circle', { cx: 16.2, cy: 12, r: 2 }),
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 15.2, r: 2 }),
    ],
  }),

  // BZ-28 — 参考: icons0.dev (lucide/signature)
  new SvgIconAsset({
    id: 'biz-i2-e-signature',
    specimenCode: 'BZ-28',
    nameJa: '電子契約サイン',
    nameEn: 'Digital Signature',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['署名', 'サイン', '電子契約', '承認', '合意', 'signature', 'sign', 'contract'],
    description: '署名ラインの上に流麗な筆記体サインを書き上げる電子契約署名SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3, y: 17.6, width: 18, height: 3, rx: 1.5 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', {
        d: 'M3.4 16.4C5.4 12.2 8.2 5.4 11.4 4.2C13.2 3.6 13.8 5.8 11.8 8.4C9.6 11.2 6.8 14.4 7.6 16.2C8.4 17.6 11.2 13.4 13 13.2C14.2 13 13.8 16.2 15.4 16.2C16.6 16.2 17.4 14.4 18.4 14.6C19.2 14.8 19.8 16.2 20.6 16.2',
      }),
      new SvgPrimitiveNode('line', { x1: 3.2, y1: 20.6, x2: 20.8, y2: 20.6 }),
    ],
  }),

  // BZ-29 — 参考: icons0.dev (lucide/briefcase-conveyor-belt)
  new SvgIconAsset({
    id: 'biz-i2-biz-luggage',
    specimenCode: 'BZ-29',
    nameJa: '出張手荷物コンベア',
    nameEn: 'Business Conveyor',
    category: 'business',
    styleVariant: 'duotone',
    tags: ['出張', 'ブリーフケース', 'コンベア', '手荷物', '空港', 'briefcase', 'conveyor', 'travel'],
    description: '回転ローラーの上を滑らかに運ばれる出張ブリーフケースSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.4, y: 6.2, width: 15.2, height: 9.8, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.4, y: 6.2, width: 15.2, height: 9.8, rx: 2 }),
      new SvgPrimitiveNode('path', { d: 'M8.4 16V4.4A1.6 1.6 0 0 1 10 2.8H14A1.6 1.6 0 0 1 15.6 4.4V16' }),
      new SvgPrimitiveNode('line', { x1: 3, y1: 19.6, x2: 21, y2: 19.6 }),
      new SvgPrimitiveNode('path', { d: 'M6 19.6V21.6M10 19.6V21.6M14 19.6V21.6M18 19.6V21.6' }),
    ],
  }),

  // =========================================================================
  // 医療・ヘルスケア (HL-20 〜 HL-28: 9点)
  // =========================================================================

  // HL-20 — 参考: icons0.dev (lucide/pill-bottle)
  new SvgIconAsset({
    id: 'med-i2-pill-bottle',
    specimenCode: 'HL-20',
    nameJa: '処方薬ボトル',
    nameEn: 'Prescription Bottle',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['薬瓶', '処方薬', 'サプリ', '調剤', '医療', 'pill', 'bottle', 'medicine'],
    description: '安全キャップと処方ラベルを備えた常備薬・処方箋ボトルSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 6.2, y: 7.4, width: 11.6, height: 14, rx: 1.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.4, y: 2.6, width: 15.2, height: 4.6, rx: 1.2 }),
      new SvgPrimitiveNode('path', { d: 'M6.2 7.2V19.6A1.8 1.8 0 0 0 8 21.4H16A1.8 1.8 0 0 0 17.8 19.6V7.2' }),
      new SvgPrimitiveNode('path', { d: 'M17.8 11.2H13.4A1 1 0 0 0 12.4 12.2V16.6A1 1 0 0 0 13.4 17.6H17.8' }),
      new SvgPrimitiveNode('line', { x1: 9.2, y1: 14.4, x2: 9.2, y2: 14.45 }),
    ],
  }),

  // HL-21 — 参考: icons0.dev (tabler/wheelchair)
  new SvgIconAsset({
    id: 'med-i2-wheelchair-care',
    specimenCode: 'HL-21',
    nameJa: '車椅子ケアサポート',
    nameEn: 'Wheelchair Care',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['車椅子', '介護', 'リハビリ', '福祉', '病院', 'wheelchair', 'care', 'mobility'],
    description: '大口径の主輪と前輪キャスターで介助移動を示す車椅子ケアSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 8.2, cy: 16, r: 4.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 8.2, cy: 16, r: 4.8 }),
      new SvgPrimitiveNode('circle', { cx: 18.8, cy: 19, r: 2 }),
      new SvgPrimitiveNode('path', { d: 'M3.2 3.4H4.6A1.8 1.8 0 0 1 6.4 5.2V11.2M6.4 8.4H16.6M14.8 8.4V14.2' }),
      new SvgPrimitiveNode('path', { d: 'M18.8 17A2.8 2.8 0 0 0 16 14.2H12.4' }),
    ],
  }),

  // HL-22 — 参考: icons0.dev (tabler/lungs)
  new SvgIconAsset({
    id: 'med-i2-respiratory-lungs',
    specimenCode: 'HL-22',
    nameJa: '呼吸器・肺ヘルス',
    nameEn: 'Respiratory Lungs',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['肺', '呼吸器', '深呼吸', '内科', '健康', 'lungs', 'breath', 'respiratory'],
    description: '気管支から左右の肺葉へ酸素が広がる呼吸器・肺ヘルスSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M6.2 19.6C7.8 19.6 9.2 18.2 9.2 16.6V7.6C9.2 6.8 8.4 6.2 7.6 6.4C5.6 7.4 4.2 9.8 3.4 13.4C2.8 16.8 4 19.6 6.2 19.6Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode(
        'path',
        { d: 'M17.8 19.6C16.2 19.6 14.8 18.2 14.8 16.6V7.6C14.8 6.8 15.6 6.2 16.4 6.4C18.4 7.4 19.8 9.8 20.6 13.4C21.2 16.8 20 19.6 17.8 19.6Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M6.2 19.6C7.8 19.6 9.2 18.2 9.2 16.6V7.6C9.2 6.8 8.4 6.2 7.6 6.4C5.6 7.4 4.2 9.8 3.4 13.4C2.8 16.8 4 19.6 6.2 19.6Z',
      }),
      new SvgPrimitiveNode('path', {
        d: 'M17.8 19.6C16.2 19.6 14.8 18.2 14.8 16.6V7.6C14.8 6.8 15.6 6.2 16.4 6.4C18.4 7.4 19.8 9.8 20.6 13.4C21.2 16.8 20 19.6 17.8 19.6Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M12 4V9.2M9.2 12.2A3 3 0 0 0 12 9.2A3 3 0 0 0 14.8 12.2' }),
    ],
  }),

  // HL-23 — 参考: icons0.dev (tabler/dental)
  new SvgIconAsset({
    id: 'med-i2-dental-care',
    specimenCode: 'HL-23',
    nameJa: 'デンタル歯科ケア',
    nameEn: 'Dental Tooth Care',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['歯科', '歯医者', 'デンタル', 'オーラルケア', '白い歯', 'dental', 'tooth', 'dentist'],
    description: '清潔で健やかな白い歯のシルエットを描いた歯科・オーラルケアSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M12 5.6C10.8 5 9.4 4.2 8 4.2C5.8 4.2 4.2 5.6 4.2 9.2C4.2 13.8 5.2 17.2 6.8 19.2C7.4 20 8.6 19.8 9.2 19C9.8 18.2 10.4 16.6 10.8 15.6C11.1 14.9 11.5 14.6 12 14.6C12.5 14.6 12.9 14.9 13.2 15.6C13.6 16.6 14.2 18.2 14.8 19C15.4 19.8 16.6 20 17.2 19.2C18.8 17.2 19.8 13.8 19.8 9.2C19.8 5.6 18.2 4.2 16 4.2C14.6 4.2 13.2 5 12 5.6Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M12 5.6C10.8 5 9.4 4.2 8 4.2C5.8 4.2 4.2 5.6 4.2 9.2C4.2 13.8 5.2 17.2 6.8 19.2C7.4 20 8.6 19.8 9.2 19C9.8 18.2 10.4 16.6 10.8 15.6C11.1 14.9 11.5 14.6 12 14.6C12.5 14.6 12.9 14.9 13.2 15.6C13.6 16.6 14.2 18.2 14.8 19C15.4 19.8 16.6 20 17.2 19.2C18.8 17.2 19.8 13.8 19.8 9.2C19.8 5.6 18.2 4.2 16 4.2C14.6 4.2 13.2 5 12 5.6Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M12 5.6L14.8 7.2' }),
    ],
  }),

  // HL-24 — 参考: icons0.dev (lucide/heart-pulse)
  new SvgIconAsset({
    id: 'med-i2-cardio-heart',
    specimenCode: 'HL-24',
    nameJa: '心拍パルスモニター',
    nameEn: 'Cardio Heart Pulse',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['心拍', '鼓動', '循環器', '心電図', 'バイタル', 'heart', 'pulse', 'cardio'],
    description: 'ハートの内側に心電図スパイク波形を重ねた循環器バイタルモニターSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M12 20.2L4.8 13.6C2.6 11.4 2.4 7.8 4.8 5.6A5.2 5.2 0 0 1 12 6.4A5.2 5.2 0 0 1 19.2 5.6C21.6 7.8 21.4 11.4 19.2 13.6Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M12 20.2L4.8 13.6C2.6 11.4 2.4 7.8 4.8 5.6A5.2 5.2 0 0 1 12 6.4A5.2 5.2 0 0 1 19.2 5.6C21.6 7.8 21.4 11.4 19.2 13.6Z',
      }),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M3.6 12.8H8.8L10 10.6L11.8 15.6L14 8.6L15.6 12.8H20.4',
          stroke: GLOBAL_THEME.svgMotifColors.snsLikeRed,
        },
        'customStroke',
      ),
    ],
  }),

  // HL-25 — 参考: icons0.dev (lucide/biceps-flexed)
  new SvgIconAsset({
    id: 'med-i2-muscle-fitness',
    specimenCode: 'HL-25',
    nameJa: '筋力トレーニング',
    nameEn: 'Flexed Biceps',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['筋トレ', 'フィットネス', '体力', 'ワークアウト', '健康', 'fitness', 'muscle', 'biceps'],
    description: '力こぶをぐっと引き締める力強いフォルムのフィットネス・筋トレSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M12.4 13A4.8 4.8 0 0 1 21.6 15C21.6 18.8 17.8 21.4 13 21.4C9 21.4 5.2 20.6 3.2 19A1.6 1.6 0 0 1 2.6 17.6C2.8 12.6 3.4 2.8 10 2.8A2.6 2.6 0 0 1 12.6 5.4A1.8 1.8 0 0 1 10.8 7.2' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M12.4 13A4.8 4.8 0 0 1 21.6 15C21.6 18.8 17.8 21.4 13 21.4C9 21.4 5.2 20.6 3.2 19A1.6 1.6 0 0 1 2.6 17.6C2.8 12.6 3.4 2.8 10 2.8A2.6 2.6 0 0 1 12.6 5.4A1.8 1.8 0 0 1 10.8 7.2C9.8 7.2 9.2 6.8 8.8 6.2',
      }),
      new SvgPrimitiveNode('path', { d: 'M15 14A4.8 4.8 0 0 0 7.8 16' }),
      new SvgPrimitiveNode('path', { d: 'M10 7.2C8.2 8.4 9.6 13 8.2 15' }),
    ],
  }),

  // HL-26 — 参考: icons0.dev (lucide/salad)
  new SvgIconAsset({
    id: 'med-i2-healthy-salad',
    specimenCode: 'HL-26',
    nameJa: 'ヘルシーサラダボウル',
    nameEn: 'Healthy Salad Bowl',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['サラダ', '栄養', '野菜', 'ダイエット', '食生活', 'salad', 'healthy', 'nutrition'],
    description: 'みずみずしい葉野菜をこんもり盛った栄養管理サラダボウルSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M3.4 12.2H20.6A8.6 8.6 0 0 1 12 20.6A8.6 8.6 0 0 1 3.4 12.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M7.4 20.6H16.6M3.4 12.2H20.6A8.6 8.6 0 0 1 12 20.6A8.6 8.6 0 0 1 3.4 12.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M11.4 12.2A2.4 2.4 0 0 1 11 7.6A2.4 2.4 0 0 1 14.2 4.8A2.4 2.4 0 0 1 17.6 4.4A2.4 2.4 0 0 1 20.6 7.8A2.4 2.4 0 0 1 19.6 11.4' }),
      new SvgPrimitiveNode('path', { d: 'M13.2 12.2L17 8.4M10.8 7.4A3.8 3.8 0 0 0 4.4 10.2C4.4 11 4.6 11.6 5 12.2' }),
    ],
  }),

  // HL-27 — 参考: icons0.dev (lucide/heart-crack)
  new SvgIconAsset({
    id: 'med-i2-heart-care',
    specimenCode: 'HL-27',
    nameJa: 'メンタルケアハート',
    nameEn: 'Heart Recovery Care',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['メンタル', 'ストレス', 'ケア', '心の傷', '相談', 'mental', 'heart', 'care'],
    description: '中央に繊細な亀裂を刻み心の不調やケアの必要性を伝えるメンタルハートSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M12 20.2L4.8 13.6C2.6 11.4 2.4 7.8 4.8 5.6A5.2 5.2 0 0 1 12 6.4A5.2 5.2 0 0 1 19.2 5.6C21.6 7.8 21.4 11.4 19.2 13.6Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M12 20.2L4.8 13.6C2.6 11.4 2.4 7.8 4.8 5.6A5.2 5.2 0 0 1 12 6.4A5.2 5.2 0 0 1 19.2 5.6C21.6 7.8 21.4 11.4 19.2 13.6Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M12.2 6.4L10.8 8.6L13.2 10.8L10.8 13.2L12.2 15.2' }),
    ],
  }),

  // HL-28 — 参考: icons0.dev (lucide/footprints)
  new SvgIconAsset({
    id: 'med-i2-walk-health',
    specimenCode: 'HL-28',
    nameJa: 'ウォーキング歩数計',
    nameEn: 'Walking Steps',
    category: 'medical',
    styleVariant: 'duotone',
    tags: ['歩数', 'ウォーキング', '散歩', '活動量', '万歩計', 'footprints', 'walk', 'steps'],
    description: '左右交互に前へ踏み出す足跡ペアで毎日の歩数記録を表すウォーキングSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M4.4 15.6V13.4C4.4 11.4 3.4 10.4 3.4 8C3.4 5.2 4.8 2.4 7.6 2.4C9.4 2.4 10 4 10 5.6C10 8.6 8.2 10.8 8.2 13.8V15.6A1.9 1.9 0 1 1 4.4 15.6Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode(
        'path',
        { d: 'M19.6 19.6V17.4C19.6 15.4 20.6 14.4 20.6 12C20.6 9.2 19.2 6.4 16.4 6.4C14.6 6.4 14 8 14 9.6C14 12.6 15.8 14.8 15.8 17.8V19.6A1.9 1.9 0 1 0 19.6 19.6Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M4.4 15.6V13.4C4.4 11.4 3.4 10.4 3.4 8C3.4 5.2 4.8 2.4 7.6 2.4C9.4 2.4 10 4 10 5.6C10 8.6 8.2 10.8 8.2 13.8V15.6A1.9 1.9 0 1 1 4.4 15.6ZM4.4 12.8H8.2',
      }),
      new SvgPrimitiveNode('path', {
        d: 'M19.6 19.6V17.4C19.6 15.4 20.6 14.4 20.6 12C20.6 9.2 19.2 6.4 16.4 6.4C14.6 6.4 14 8 14 9.6C14 12.6 15.8 14.8 15.8 17.8V19.6A1.9 1.9 0 1 0 19.6 19.6ZM15.8 16.8H19.6',
      }),
    ],
  }),

  // =========================================================================
  // 教育・学習 (ED-20 〜 ED-28: 9点)
  // =========================================================================

  // ED-20 — 参考: icons0.dev (lucide/book-open-check)
  new SvgIconAsset({
    id: 'edu-i2-book-complete',
    specimenCode: 'ED-20',
    nameJa: '履修完了テキスト',
    nameEn: 'Completed Textbook',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['履修', '完了', '教科書', '読了', 'チェック', 'book', 'complete', 'study'],
    description: '見開きテキストに完了チェックマークを添えた学習達成アイコンSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M2.6 5.2A2 2 0 0 1 4.6 3.2H8.4A4.6 4.6 0 0 1 12 5.2A4.6 4.6 0 0 1 15.6 3.2H19.4A2 2 0 0 1 21.4 5.2V17A2 2 0 0 1 19.4 19H15.6A4.6 4.6 0 0 0 12 20.8A4.6 4.6 0 0 0 8.4 19H4.6A2 2 0 0 1 2.6 17Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M12 5.2V20.8M21.4 6.4V5.2A2 2 0 0 0 19.4 3.2H15.6A4.6 4.6 0 0 0 12 5.2A4.6 4.6 0 0 0 8.4 3.2H4.6A2 2 0 0 0 2.6 5.2V17A2 2 0 0 0 4.6 19H8.4A4.6 4.6 0 0 1 12 20.8A4.6 4.6 0 0 1 15.6 19H19.4A2 2 0 0 0 21.4 17V15.4',
      }),
      new SvgPrimitiveNode(
        'path',
        {
          d: 'M15.6 11.4L17.6 13.4L21.4 9.4',
          stroke: GLOBAL_THEME.svgMotifColors.verifiedGreen,
        },
        'customStroke',
      ),
    ],
  }),

  // ED-21 — 参考: icons0.dev (lucide/university)
  new SvgIconAsset({
    id: 'edu-i2-university-hall',
    specimenCode: 'ED-21',
    nameJa: '大学本館キャンパス',
    nameEn: 'University Campus',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['大学', 'キャンパス', '講堂', '学校', '進学', 'university', 'campus', 'college'],
    description: '中央時計窓とアーチ玄関を備えた重厚な大学本館キャンパスSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M2.6 7.4A1 1 0 0 1 3.6 6.4H5.4L11 2.8A1.8 1.8 0 0 1 13 2.8L18.6 6.4H20.4A1 1 0 0 1 21.4 7.4V19.4A1.6 1.6 0 0 1 19.8 21H4.2A1.6 1.6 0 0 1 2.6 19.4Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M2.6 7.4A1 1 0 0 1 3.6 6.4H5.4L11 2.8A1.8 1.8 0 0 1 13 2.8L18.6 6.4H20.4A1 1 0 0 1 21.4 7.4V19.4A1.6 1.6 0 0 1 19.8 21H4.2A1.6 1.6 0 0 1 2.6 19.4Z',
      }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 10.2, r: 2 }),
      new SvgPrimitiveNode('path', { d: 'M10 21V18A2 2 0 0 1 14 18V21' }),
      new SvgPrimitiveNode('path', { d: 'M6.2 12V12.05M6.2 16V16.05M17.8 12V12.05M17.8 16V16.05' }),
    ],
  }),

  // ED-22 — 参考: icons0.dev (lucide/square-pi)
  new SvgIconAsset({
    id: 'edu-i2-math-pi',
    specimenCode: 'ED-22',
    nameJa: '円周率パイ記号',
    nameEn: 'Math Pi Symbol',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['数学', '円周率', 'パイ', '幾何学', '公式', 'pi', 'math', 'geometry'],
    description: '角丸フレームの中央にギリシャ文字πを凛と据えた数学定数SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 3.4, width: 17.2, height: 17.2, rx: 2.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 3.4, width: 17.2, height: 17.2, rx: 2.4 }),
      new SvgPrimitiveNode('path', { d: 'M7.4 8H16.6M10 8V16.6M14.8 8V14.8A1.8 1.8 0 0 0 16.6 16.6' }),
    ],
  }),

  // ED-23 — 参考: icons0.dev (lucide/notebook)
  new SvgIconAsset({
    id: 'edu-i2-spiral-binder',
    specimenCode: 'ED-23',
    nameJa: 'リング綴じ学習ノート',
    nameEn: 'Spiral Study Notebook',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['ノート', 'リングノート', '手帳', '板書', '勉強', 'notebook', 'binder', 'notes'],
    description: '4連スパイラルリングと縦罫線を備えた定番リング学習ノートSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 4.8, y: 2.6, width: 15.4, height: 18.8, rx: 2 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 4.8, y: 2.6, width: 15.4, height: 18.8, rx: 2 }),
      new SvgPrimitiveNode('line', { x1: 15.8, y1: 2.6, x2: 15.8, y2: 21.4 }),
      new SvgPrimitiveNode('path', { d: 'M2.6 6.4H6.4M2.6 10.2H6.4M2.6 14H6.4M2.6 17.8H6.4' }),
    ],
  }),

  // ED-24 — 参考: icons0.dev (lucide/book-audio)
  new SvgIconAsset({
    id: 'edu-i2-audio-book',
    specimenCode: 'ED-24',
    nameJa: 'オーディオブック教材',
    nameEn: 'Audiobook Reader',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['オーディオブック', '朗読', '音声学習', '語学', '耳学習', 'audiobook', 'voice', 'read'],
    description: 'ハードカバー書籍の表紙に3本音声波形を刻んだ朗読オーディオブックSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M4.4 19.2V4.8A2.2 2.2 0 0 1 6.6 2.6H18.8A1 1 0 0 1 19.8 3.6V20.4A1 1 0 0 1 18.8 21.4H6.6A2.2 2.2 0 0 1 4.4 19.2Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M4.4 19.2V4.8A2.2 2.2 0 0 1 6.6 2.6H18.8A1 1 0 0 1 19.8 3.6V20.4A1 1 0 0 1 18.8 21.4H6.6A2.2 2.2 0 0 1 6.6 17H19.8',
      }),
      new SvgPrimitiveNode('line', { x1: 8.8, y1: 8.4, x2: 8.8, y2: 11.4 }),
      new SvgPrimitiveNode('line', { x1: 12.2, y1: 6.4, x2: 12.2, y2: 13.4 }),
      new SvgPrimitiveNode('line', { x1: 15.6, y1: 8.4, x2: 15.6, y2: 11.4 }),
    ],
  }),

  // ED-25 — 参考: icons0.dev (lucide/square-radical)
  new SvgIconAsset({
    id: 'edu-i2-math-root',
    specimenCode: 'ED-25',
    nameJa: '平方根ルート計算',
    nameEn: 'Square Root Symbol',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['ルート', '平方根', '代数', '理系', '数式', 'radical', 'root', 'algebra'],
    description: 'シャープな根号ラインをスクエア枠に収めた理数系ルート記号SVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.4, y: 3.4, width: 17.2, height: 17.2, rx: 2.4 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 3.4, width: 17.2, height: 17.2, rx: 2.4 }),
      new SvgPrimitiveNode('path', { d: 'M7.2 12.4H9L11 16.8L13 7.6H17' }),
    ],
  }),

  // ED-26 — 参考: icons0.dev (lucide/backpack)
  new SvgIconAsset({
    id: 'edu-i2-school-pack',
    specimenCode: 'ED-26',
    nameJa: '通学バックパック',
    nameEn: 'School Backpack',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['リュック', 'バックパック', '通学', '遠足', '学生', 'backpack', 'school', 'bag'],
    description: 'フロントポケットと上部ハンドルを備えた学生向け通学バックパックSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.4 10.2A3.8 3.8 0 0 1 8.2 6.4H15.8A3.8 3.8 0 0 1 19.6 10.2V19.4A1.8 1.8 0 0 1 17.8 21.2H6.2A1.8 1.8 0 0 1 4.4 19.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.4 10.2A3.8 3.8 0 0 1 8.2 6.4H15.8A3.8 3.8 0 0 1 19.6 10.2V19.4A1.8 1.8 0 0 1 17.8 21.2H6.2A1.8 1.8 0 0 1 4.4 19.4Z' }),
      new SvgPrimitiveNode('path', { d: 'M9.2 6.4V4.4A1.8 1.8 0 0 1 11 2.6H13A1.8 1.8 0 0 1 14.8 4.4V6.4' }),
      new SvgPrimitiveNode('path', { d: 'M8.2 21.2V15.4A1.8 1.8 0 0 1 10 13.6H14A1.8 1.8 0 0 1 15.8 15.4V21.2M8.2 10.2H15.8M8.2 17.4H15.8' }),
    ],
  }),

  // ED-27 — 参考: icons0.dev (lucide/book-headphones)
  new SvgIconAsset({
    id: 'edu-i2-headphones-study',
    specimenCode: 'ED-27',
    nameJa: 'リスニング学習書',
    nameEn: 'Listening Study Book',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['リスニング', '英語学習', 'ヘッドホン', '聴解', '教材', 'listening', 'headphones', 'english'],
    description: 'テキストの表紙にヘッドホンアイコンを重ねた語学リスニング教材SVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M4.4 19.2V4.8A2.2 2.2 0 0 1 6.6 2.6H18.8A1 1 0 0 1 19.8 3.6V20.4A1 1 0 0 1 18.8 21.4H6.6A2.2 2.2 0 0 1 4.4 19.2Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M4.4 19.2V4.8A2.2 2.2 0 0 1 6.6 2.6H18.8A1 1 0 0 1 19.8 3.6V20.4A1 1 0 0 1 18.8 21.4H6.6A2.2 2.2 0 0 1 6.6 17H19.8',
      }),
      new SvgPrimitiveNode('path', { d: 'M8.4 11.8V10A3.8 3.8 0 0 1 16 10V11.8' }),
      new SvgPrimitiveNode('circle', { cx: 9.2, cy: 12, r: 1.1 }),
      new SvgPrimitiveNode('circle', { cx: 15.2, cy: 12, r: 1.1 }),
    ],
  }),

  // ED-28 — 参考: icons0.dev (lucide/presentation)
  new SvgIconAsset({
    id: 'edu-i2-lecture-board',
    specimenCode: 'ED-28',
    nameJa: '講義プレゼンボード',
    nameEn: 'Lecture Screen Board',
    category: 'education',
    styleVariant: 'duotone',
    tags: ['講義', 'プレゼン', 'スクリーン', '授業', 'セミナー', 'presentation', 'lecture', 'board'],
    description: '三脚スタンド付きワイドスクリーンで授業・発表を表す講義プレゼンSVG。',
    nodes: [
      new SvgPrimitiveNode('rect', { x: 3.6, y: 3.4, width: 16.8, height: 12.2, rx: 1.6 }, 'duotoneFill'),
      new SvgPrimitiveNode('line', { x1: 2.4, y1: 3.4, x2: 21.6, y2: 3.4 }),
      new SvgPrimitiveNode('path', { d: 'M3.6 3.4V13.8A1.8 1.8 0 0 0 5.4 15.6H18.6A1.8 1.8 0 0 0 20.4 13.8V3.4' }),
      new SvgPrimitiveNode('path', { d: 'M7.4 20.6L12 15.6L16.6 20.6' }),
      new SvgPrimitiveNode('path', { d: 'M7.8 11.4L10.4 8.8L12.8 10.6L16 7.4' }),
    ],
  }),

  // =========================================================================
  // 生活・フード (LF-20 〜 LF-28: 9点)
  // =========================================================================

  // LF-20 — 参考: icons0.dev (lucide/popcorn)
  new SvgIconAsset({
    id: 'life-i2-popcorn-cup',
    specimenCode: 'LF-20',
    nameJa: 'ポップコーンバケツ',
    nameEn: 'Theater Popcorn Bucket',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ポップコーン', '映画館', 'スナック', 'お菓子', 'おやつ', 'popcorn', 'snack', 'cinema'],
    description: '縦ストライプカップの上にもこもこの粒が溢れるシアターポップコーンSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M4.4 8.6H19.6L17.2 20.2A1.2 1.2 0 0 1 16 21.2H8A1.2 1.2 0 0 1 6.8 20.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M4.4 8.6H19.6L17.2 20.2A1.2 1.2 0 0 1 16 21.2H8A1.2 1.2 0 0 1 6.8 20.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M10 21.2L9.2 8.6M14 21.2L14.8 8.6' }),
      new SvgPrimitiveNode('path', { d: 'M17.6 8.6A2 2 0 0 0 17.6 4.8A2 2 0 0 0 13.8 4.8A2 2 0 0 0 10.2 4.8A2 2 0 0 0 6.4 4.8A2 2 0 0 0 6.4 8.6' }),
    ],
  }),

  // LF-21 — 参考: icons0.dev (lucide/cup-soda)
  new SvgIconAsset({
    id: 'life-i2-iced-soda',
    specimenCode: 'LF-21',
    nameJa: 'アイスソーダカップ',
    nameEn: 'Iced Soda Cup',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ドリンク', 'ソーダ', 'ジュース', 'ストロー', 'テイクアウト', 'soda', 'drink', 'cup'],
    description: '斜めストローと波打つ炭酸水面を備えたテイクアウトソーダカップSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M7.2 14.8Q9.6 13.8 12 14.8T16.8 14.8L16.2 19.6A1.8 1.8 0 0 1 14.4 21.2H9.6A1.8 1.8 0 0 1 7.8 19.6Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.2 8.2L7.8 19.6A1.8 1.8 0 0 0 9.6 21.2H14.4A1.8 1.8 0 0 0 16.2 19.6L17.8 8.2M5.2 8.2H18.8' }),
      new SvgPrimitiveNode('path', { d: 'M7.2 14.8Q9.6 13.8 12 14.8T16.8 14.8' }),
      new SvgPrimitiveNode('path', { d: 'M12 8.2L13.2 2.8H15.6' }),
    ],
  }),

  // LF-22 — 参考: icons0.dev (lucide/beer)
  new SvgIconAsset({
    id: 'life-i2-craft-beer',
    specimenCode: 'LF-22',
    nameJa: 'クラフトビールジョッキ',
    nameEn: 'Craft Beer Mug',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ビール', '乾杯', 'お酒', 'ジョッキ', '居酒屋', 'beer', 'mug', 'drink'],
    description: 'もこもこの白い泡と持ち手ハンドルを備えたクラフトビールジョッキSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.4 8.6H16.6V19.4A1.8 1.8 0 0 1 14.8 21.2H7.2A1.8 1.8 0 0 1 5.4 19.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M5.4 8.6V19.4A1.8 1.8 0 0 0 7.2 21.2H14.8A1.8 1.8 0 0 0 16.6 19.4V8.6' }),
      new SvgPrimitiveNode('path', { d: 'M16.6 11.2H18A2.8 2.8 0 0 1 18 16.8H16.6' }),
      new SvgPrimitiveNode('path', {
        d: 'M14.2 8.2C13 8.2 12.6 8.6 11 8.6S9 8.2 7.8 8.2S6 8.6 5.2 8.6A2.4 2.4 0 0 1 5.2 3.8C6 3.8 6.8 4.2 7.8 4.2S9.6 2.6 11 2.6S13 4 14.2 4S15.8 3.6 16.6 3.6A2.4 2.4 0 0 1 16.6 8.4C15.8 8.4 15 8.2 14.2 8.2Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M9 12.2V17.6M13 12.2V17.6' }),
    ],
  }),

  // LF-23 — 参考: icons0.dev (lucide/candy)
  new SvgIconAsset({
    id: 'life-i2-sweet-candy',
    specimenCode: 'LF-23',
    nameJa: 'ラッピングキャンディ',
    nameEn: 'Wrapped Candy',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['キャンディ', '飴', 'お菓子', 'スイーツ', 'ハロウィン', 'candy', 'sweet', 'treat'],
    description: '両端をねじった包装紙に縞模様の丸い飴を包んだキャンディSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 12, r: 5 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M16.2 7.8A4.8 4.8 0 0 0 9.4 7.8L7.8 9.4A4.8 4.8 0 0 0 7.8 16.2A4.8 4.8 0 0 0 14.6 16.2L16.2 14.6A4.8 4.8 0 0 0 16.2 7.8Z' }),
      new SvgPrimitiveNode('path', { d: 'M10.2 7.4V16.6M13.8 7.4V16.6' }),
      new SvgPrimitiveNode('path', { d: 'M15.8 7.4V4.2A1 1 0 0 1 17.5 3.5L20.5 6.5A1 1 0 0 1 19.8 8.2H16.6' }),
      new SvgPrimitiveNode('path', { d: 'M8.2 16.6V19.8A1 1 0 0 1 6.5 20.5L3.5 17.5A1 1 0 0 1 4.2 15.8H7.4' }),
    ],
  }),

  // LF-24 — 参考: icons0.dev (lucide/apple)
  new SvgIconAsset({
    id: 'life-i2-fresh-apple',
    specimenCode: 'LF-24',
    nameJa: 'フレッシュりんご',
    nameEn: 'Fresh Apple',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['りんご', 'フルーツ', '果物', '食材', '健康', 'apple', 'fruit', 'fresh'],
    description: 'ふっくら丸い果実にくびれと軸枝を添えたフレッシュりんごSVG。',
    nodes: [
      new SvgPrimitiveNode(
        'path',
        { d: 'M17.8 20.6A14.4 14.4 0 0 0 21.2 11A5.6 5.6 0 0 0 12 6.8A5.6 5.6 0 0 0 2.8 11A14.4 14.4 0 0 0 6.2 20.6A2.8 2.8 0 0 0 9.6 21.2A5.4 5.4 0 0 1 14.4 21.2A2.8 2.8 0 0 0 17.8 20.6Z' },
        'duotoneFill',
      ),
      new SvgPrimitiveNode('path', {
        d: 'M17.8 20.6A14.4 14.4 0 0 0 21.2 11A5.6 5.6 0 0 0 12 6.8A5.6 5.6 0 0 0 2.8 11A14.4 14.4 0 0 0 6.2 20.6A2.8 2.8 0 0 0 9.6 21.2A5.4 5.4 0 0 1 14.4 21.2A2.8 2.8 0 0 0 17.8 20.6Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M12 6.8V3.4A1.2 1.2 0 0 1 13.4 2.4' }),
      new SvgPrimitiveNode('path', { d: 'M6.8 10.6A2.8 2.8 0 0 1 8.4 9' }),
    ],
  }),

  // LF-25 — 参考: icons0.dev (lucide/cherry)
  new SvgIconAsset({
    id: 'life-i2-twin-cherries',
    specimenCode: 'LF-25',
    nameJa: '双子さくらんぼ',
    nameEn: 'Twin Cherries',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['さくらんぼ', 'チェリー', '果物', 'フルーツ', 'スイーツ', 'cherry', 'fruit', 'sweet'],
    description: 'しなやかな茎と1枚の葉に連なる2粒の双子さくらんぼSVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 7.4, cy: 17.2, r: 4.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 16.6, cy: 17.2, r: 4.2 }, 'duotoneFill'),
      new SvgPrimitiveNode('circle', { cx: 7.4, cy: 17.2, r: 4.2 }),
      new SvgPrimitiveNode('circle', { cx: 16.6, cy: 17.2, r: 4.2 }),
      new SvgPrimitiveNode('path', { d: 'M7.4 13C10.2 10.4 11.4 5.6 12.2 2.6C13.8 5 16.4 10.2 16.6 13' }),
      new SvgPrimitiveNode('path', { d: 'M20.8 8.8C17 8.8 14.6 6.8 12.2 2.6C17.2 2.6 20.8 6.6 20.8 8.8Z' }),
    ],
  }),

  // LF-26 — 参考: icons0.dev (lucide/lamp-floor)
  new SvgIconAsset({
    id: 'life-i2-floor-lamp',
    specimenCode: 'LF-26',
    nameJa: 'スタンドフロアランプ',
    nameEn: 'Standing Floor Lamp',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['照明', 'ランプ', 'インテリア', '間接照明', '部屋', 'lamp', 'floor', 'interior'],
    description: '台形シェードと華奢なポールスタンドがリビングを照らすフロアランプSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M6.4 9.2L8.4 3.2A1 1 0 0 1 9.4 2.6H14.6A1 1 0 0 1 15.6 3.2L17.6 9.2Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M6.4 9.2L8.4 3.2A1 1 0 0 1 9.4 2.6H14.6A1 1 0 0 1 15.6 3.2L17.6 9.2Z' }),
      new SvgPrimitiveNode('path', { d: 'M12 9.2V21.2M8.8 21.2H15.2' }),
      new SvgPrimitiveNode('path', { d: 'M9 11.4L8.2 13M15 11.4L15.8 13' }),
    ],
  }),

  // LF-27 — 参考: icons0.dev (lucide/armchair)
  new SvgIconAsset({
    id: 'life-i2-reading-chair',
    specimenCode: 'LF-27',
    nameJa: '読書アームチェア',
    nameEn: 'Reading Armchair',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['ソファ', '椅子', '家具', 'リビング', 'くつろぎ', 'armchair', 'sofa', 'furniture'],
    description: 'ゆったりした背もたれと左右の肘掛けを備えた一人掛けアームチェアSVG。',
    nodes: [
      new SvgPrimitiveNode('path', { d: 'M5.4 9.2V6.2A2 2 0 0 1 7.4 4.2H16.6A2 2 0 0 1 18.6 6.2V9.2H5.4Z' }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.4, y: 12.2, width: 17.2, height: 5.4, rx: 1.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('path', { d: 'M18.6 9.2V6.2A2 2 0 0 0 16.6 4.2H7.4A2 2 0 0 0 5.4 6.2V9.2' }),
      new SvgPrimitiveNode('path', {
        d: 'M3.4 15.6A2 2 0 0 0 5.4 17.6H18.6A2 2 0 0 0 20.6 15.6V11.2A1.8 1.8 0 0 0 17 11.2V13H7V11.2A1.8 1.8 0 0 0 3.4 11.2Z',
      }),
      new SvgPrimitiveNode('path', { d: 'M5.6 17.6V20.2M18.4 17.6V20.2' }),
    ],
  }),

  // LF-28 — 参考: icons0.dev (lucide/washing-machine)
  new SvgIconAsset({
    id: 'life-i2-washing-drum',
    specimenCode: 'LF-28',
    nameJa: 'ドラム式洗濯機',
    nameEn: 'Drum Washing Machine',
    category: 'lifestyle',
    styleVariant: 'duotone',
    tags: ['洗濯機', '家電', 'ランドリー', '家事', 'ドラム', 'washing', 'laundry', 'appliance'],
    description: '丸窓ドラムの中で水流がくるくる回転するドラム式洗濯機SVG。',
    nodes: [
      new SvgPrimitiveNode('circle', { cx: 12, cy: 13.4, r: 4.8 }, 'duotoneFill'),
      new SvgPrimitiveNode('rect', { x: 3.6, y: 2.6, width: 16.8, height: 18.8, rx: 2 }),
      new SvgPrimitiveNode('path', { d: 'M3.6 6.4H7.2M16.8 6.4H16.85' }),
      new SvgPrimitiveNode('circle', { cx: 12, cy: 13.4, r: 4.8 }),
      new SvgPrimitiveNode('path', { d: 'M12 18.2A2.4 2.4 0 0 0 12 13.4A2.4 2.4 0 0 1 12 8.6' }),
    ],
  }),
];
