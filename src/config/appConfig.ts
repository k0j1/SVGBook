/**
 * アプリケーション全体の基本設定およびバージョン定数。
 * 修正を行うたびにバージョンの3桁目（パッチ番号）を更新する。
 */
export const APP_CONFIG = {
  /** アプリ名称 */
  appName: 'SVG図鑑',
  /** 英語サブタイトル */
  appSubtitle: 'Vector Specimen Atlas',
  /** タイトル画面に表示するセマンティックバージョン（修正ごとに3桁目を更新） */
  version: 'v1.0.47',
  /** サイト運営者・コピーライト・お問い合わせ窓口情報 */
  site: {
    copyright: '© 2026 k0j1（takahara-booK.com）',
    operatorName: 'k0j1（takahara-booK.com）',
    contactEmail: 'k0j123t@gmail.com',
    contactFormEndpoint: 'https://formsubmit.co/ajax/k0j123t@gmail.com',
    creditSample: 'SVGアイコン提供: SVG図鑑（takahara-booK.com）',
    lastUpdatedJa: '2026年12月29日',
  },
  /** ローカルストレージのキー名 */
  storageKeys: {
    favorites: 'svg_zukan_favorites_v1',
    themeMode: 'svg_zukan_theme_mode_v1',
    catalogViewLayout: 'svg_zukan_view_layout_v1',
    listAutoAnimate: 'svg_zukan_list_auto_animate_v1',
  },
  /** 一覧ページネーション設定（100件を超える場合にページ切替を表示） */
  pagination: {
    pageSize: 100,
  },
  /** Google AdSense 広告ユニット設定（SVGBook） */
  adsense: {
    client: 'ca-pub-2980262928639137',
    slot: '9530722577',
    format: 'auto',
    horizontalFormat: 'horizontal',
    fullWidthResponsive: true,
    horizontalFullWidthResponsive: false,
    unitLabel: 'SVGBook',
  },
  /** デフォルトのSVG描画オプション */
  defaultRenderOptions: {
    size: 48,
    strokeWidth: 1.75,
    color: 'currentColor',
    linecap: 'round' as const,
    linejoin: 'round' as const,
    duotoneEnabled: true,
    duotoneOpacity: 0.16,
  },
} as const;
