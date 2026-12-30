/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AdSenseBanner } from './components/AdSenseBanner';
import { BottomNavBar } from './components/BottomNavBar';
import { CategoryCarousel } from './components/CategoryCarousel';
import { ContactPage } from './components/ContactPage';
import {
  DownloadCompleteModal,
  DownloadCompleteNotice,
} from './components/DownloadCompleteModal';
import { EmptyState } from './components/EmptyState';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FeedbackToast, ToastNotice } from './components/FeedbackToast';
import { FilterToolbar } from './components/FilterToolbar';
import { PaginationBar } from './components/PaginationBar';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { SiteFooter } from './components/SiteFooter';
import { SpecimenCard } from './components/SpecimenCard';
import { SpecimenCompactTile } from './components/SpecimenCompactTile';
import { SpecimenDetailRow } from './components/SpecimenDetailRow';
import { SpecimenInspector } from './components/SpecimenInspector';
import { SvgBenefitsPage } from './components/SvgBenefitsPage';
import { TermsOfServicePage } from './components/TermsOfServicePage';
import { TopBar } from './components/TopBar';
import { APP_CONFIG } from './config/appConfig';
import { SVG_CATEGORIES } from './data/categories';
import { SVG_COLLECTION } from './data/svgCollection';
import { AppViewMode, NavGroupId, SvgCategoryId } from './domain/SvgCategory';
import {
  ExportCodeFormat,
  SvgIconAsset,
  SvgRenderOptions,
} from './domain/SvgIconAsset';
import { PaginationService } from './services/PaginationService';
import {
  PreferencesRepository,
  ThemeMode,
} from './services/PreferencesRepository';
import {
  CatalogViewLayout,
  SvgCatalogService,
} from './services/SvgCatalogService';
import { SvgExporterService } from './services/SvgExporterService';
import { ViewRouteService } from './services/ViewRouteService';
import { GLOBAL_THEME } from './theme/theme';

/**
 * SVG図鑑アプリケーションのルートコンポーネント。
 * ドメインサービス（Catalog / Exporter / Preferences）を統合し、
 * 検索・絞り込み・カスタマイズ・コピー・書き出し、およびSVGメリット解説ページの切替を統括する。
 */
function SvgEncyclopediaWorkspace(): React.ReactElement {
  // OOPサービスクラスのシングルトン的インスタンスを保持
  const catalogService = useMemo(
    () => new SvgCatalogService(SVG_COLLECTION, SVG_CATEGORIES),
    []
  );
  const exporterService = useMemo(() => new SvgExporterService(), []);
  const preferencesRepo = useMemo(() => new PreferencesRepository(), []);
  const paginationService = useMemo(
    () => new PaginationService(APP_CONFIG.pagination.pageSize),
    []
  );
  const viewRouteService = useMemo(() => new ViewRouteService(), []);

  // 表示ページ切替状態（図鑑一覧 / SVGメリット解説 / 利用規約 / プライバシーポリシー / お問い合わせ）
  const [viewMode, setViewMode] = useState<AppViewMode>(() =>
    viewRouteService.resolveCurrentViewMode()
  );

  // テーマモード状態（初期化時に保存値を読み込み、<html>へ同期）
  const [themeMode, setThemeMode] = useState<ThemeMode>(() =>
    preferencesRepo.loadThemeMode()
  );

  // 検索・フィルタ・一覧表示形式状態
  const [query, setQuery] = useState<string>('');
  const [activeNavGroup, setActiveNavGroup] = useState<NavGroupId>('all');
  const [selectedCategoryId, setSelectedCategoryId] = useState<SvgCategoryId | 'all'>('all');
  const [viewLayout, setViewLayout] = useState<CatalogViewLayout>(() =>
    preferencesRepo.loadViewLayout()
  );
  // 一覧表示中の常時アニメーション再生状態（既定: 有効）
  const [listAutoAnimate, setListAutoAnimate] = useState<boolean>(() =>
    preferencesRepo.loadListAutoAnimate()
  );
  // 100件超表示時の現在ページ番号（1始まり）および一覧先頭スクロール参照
  const [currentPage, setCurrentPage] = useState<number>(1);
  const catalogSectionRef = useRef<HTMLElement | null>(null);

  // お気に入り管理状態
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(() =>
    preferencesRepo.loadFavorites()
  );

  // インスペクター選択中アイコン・モバイルシート開閉状態
  const [selectedAssetId, setSelectedAssetId] = useState<string>(
    () => catalogService.getDefaultAsset()?.id ?? ''
  );
  const [isMobileInspectorOpen, setIsMobileInspectorOpen] = useState<boolean>(false);

  // SVGカスタマイズ設定状態（一覧カラーとプレビュー専用カラーを分離管理）
  const [renderOptions, setRenderOptions] = useState<SvgRenderOptions>({
    ...APP_CONFIG.defaultRenderOptions,
  });
  // 検索バー付近から指定する一覧全体のアイコンカラー
  const [catalogColor, setCatalogColor] = useState<string>(
    APP_CONFIG.defaultRenderOptions.color
  );
  // プレビュー（インスペクター）内だけで反映される専用カラー上書き（null時は一覧カラーを反映）
  const [previewColorOverride, setPreviewColorOverride] = useState<string | null>(null);

  // カード上の直近コピー済みフィードバックID、保存完了モーダル状態およびトースト通知状態
  const [recentlyCopiedId, setRecentlyCopiedId] = useState<string | null>(null);
  const [downloadNotice, setDownloadNotice] = useState<DownloadCompleteNotice | null>(null);
  const [toastNotice, setToastNotice] = useState<ToastNotice | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  /** <html class="dark">・colorScheme と localStorage をテーマ状態に同期 */
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.colorScheme = themeMode;
    preferencesRepo.saveThemeMode(themeMode);
  }, [themeMode, preferencesRepo]);

  /** URLハッシュと表示ページ状態の同期（直接リンク・戻る操作への対応） */
  useEffect(() => {
    viewRouteService.syncHash(viewMode);
  }, [viewMode, viewRouteService]);

  useEffect(() => {
    const handleHashChange = (): void => {
      setViewMode(viewRouteService.resolveCurrentViewMode());
      setIsMobileInspectorOpen(false);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [viewRouteService]);

  /** トーストタイマーのアンマウント時クリーンアップ */
  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  /** 操作フィードバック用トースト通知を発行する */
  const showToast = useCallback((variant: 'success' | 'error', message: string): void => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastNotice({
      id: Date.now(),
      variant,
      message,
    });
    toastTimerRef.current = window.setTimeout(() => {
      setToastNotice(null);
    }, 3400);
  }, []);

  /** カテゴリー件数マップ（不変カタログ由来のためメモ化） */
  const categoryCounts = useMemo(
    () => catalogService.getCategoryCounts(),
    [catalogService]
  );

  /** 絞り込み済みアイコン一覧 */
  const filteredAssets = useMemo(
    () =>
      catalogService.filterAssets({
        query,
        categoryId: selectedCategoryId,
        navGroup: activeNavGroup,
        favoriteIds,
      }),
    [
      catalogService,
      query,
      selectedCategoryId,
      activeNavGroup,
      favoriteIds,
    ]
  );

  /** 検索条件・カテゴリー・ナビ切替時は先頭ページへ戻す */
  useEffect(() => {
    setCurrentPage(1);
  }, [query, selectedCategoryId, activeNavGroup]);

  /** 100件超の場合にページ単位で切り出した一覧およびページネーション状態 */
  const paginatedCatalog = useMemo(
    () => paginationService.paginate(filteredAssets, currentPage),
    [paginationService, filteredAssets, currentPage]
  );

  /** お気に入り解除等で総ページ数が減った場合に現在ページ番号を安全に同期 */
  useEffect(() => {
    if (paginatedCatalog.currentPage !== currentPage) {
      setCurrentPage(paginatedCatalog.currentPage);
    }
  }, [paginatedCatalog.currentPage, currentPage]);

  /** ページネーションUI用の1行スマート表示向けページ番号トークン配列 */
  const pageTokens = useMemo(
    () =>
      paginationService.buildCompactPageTokens(
        paginatedCatalog.currentPage,
        paginatedCatalog.totalPages
      ),
    [paginationService, paginatedCatalog.currentPage, paginatedCatalog.totalPages]
  );

  /** クイックジャンプ用セレクター向けの全ページ番号配列 */
  const pageNumbers = useMemo(
    () => paginationService.buildPageNumbers(paginatedCatalog.totalPages),
    [paginationService, paginatedCatalog.totalPages]
  );

  /** ページ切替時に現在ページを更新し一覧先頭へスムーズスクロールする */
  const handlePageChange = useCallback((nextPage: number): void => {
    setCurrentPage(nextPage);
    try {
      const target = catalogSectionRef.current;
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch {
      window.scrollTo(0, 0);
    }
  }, []);

  /** 現在選択中のアイコンアセット（常に有効な実体へフォールバック） */
  const selectedAsset = useMemo<SvgIconAsset | undefined>(() => {
    return (
      catalogService.getAssetById(selectedAssetId) ??
      filteredAssets[0] ??
      catalogService.getDefaultAsset()
    );
  }, [catalogService, selectedAssetId, filteredAssets]);

  /** 選択中カテゴリーの見出しおよび説明 */
  const activeCategoryDef = useMemo(() => {
    if (selectedCategoryId === 'all') {
      return undefined;
    }
    return catalogService.getCategoryById(selectedCategoryId);
  }, [catalogService, selectedCategoryId]);

  /** 上部ナビグループの切替（図鑑表示へ戻し、個別カテゴリー絞り込みをクリア） */
  const handleSelectNavGroup = useCallback((group: NavGroupId): void => {
    setViewMode('catalog');
    setActiveNavGroup(group);
    setSelectedCategoryId('all');
  }, []);

  /** 下部タブおよびフッターリンクによる画面切替（HOME / SVG特徴 / 利用規約 / プライバシーポリシー / お問い合わせ） */
  const handleSelectViewMode = useCallback((mode: AppViewMode): void => {
    setViewMode(mode);
    if (mode !== 'catalog') {
      setIsMobileInspectorOpen(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  /** サブページからHOME（図鑑一覧）へ戻る */
  const handleBackToCatalog = useCallback((): void => {
    setViewMode('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  /** ダークモード／ライトモードの切替（背景と同化する極端色選択時は自動継承へ復帰） */
  const handleToggleThemeMode = useCallback((): void => {
    const next: ThemeMode = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(next);
    const shouldResetExtremeColor = (hex: string): boolean => {
      const lower = hex.toLowerCase();
      return (
        (next === 'dark' && lower === '#0f172a') ||
        (next === 'light' && lower === '#f8fafc')
      );
    };
    setCatalogColor((curr) =>
      shouldResetExtremeColor(curr) ? 'currentColor' : curr
    );
    setPreviewColorOverride((curr) =>
      curr !== null && shouldResetExtremeColor(curr) ? 'currentColor' : curr
    );
  }, [themeMode]);

  /** サイドバーからのカテゴリー選択 */
  const handleSelectCategory = useCallback((catId: SvgCategoryId | 'all'): void => {
    setSelectedCategoryId(catId);
    if (catId !== 'all') {
      setActiveNavGroup('all');
    }
  }, []);

  /** 一覧表示形式（グリッド / コンパクト / 詳細）の切替と永続化 */
  const handleViewLayoutChange = useCallback(
    (layout: CatalogViewLayout): void => {
      setViewLayout(layout);
      preferencesRepo.saveViewLayout(layout);
    },
    [preferencesRepo]
  );

  /** 一覧表示中の常時アニメーション再生／一時停止の切替と永続化 */
  const handleToggleListAutoAnimate = useCallback((): void => {
    setListAutoAnimate((prev) => {
      const next = !prev;
      preferencesRepo.saveListAutoAnimate(next);
      return next;
    });
  }, [preferencesRepo]);

  /** 全フィルターを初期状態へ戻してトップ一覧を表示 */
  const handleResetAllFilters = useCallback((): void => {
    setViewMode('catalog');
    setQuery('');
    setActiveNavGroup('all');
    setSelectedCategoryId('all');
  }, []);

  /** カードクリック時の選択処理（モバイル時はインスペクターシートを開く） */
  const handleSelectAsset = useCallback((asset: SvgIconAsset): void => {
    setSelectedAssetId(asset.id);
    if (window.innerWidth < 1024) {
      setIsMobileInspectorOpen(true);
    }
  }, []);

  /** お気に入りトグルおよび永続化 */
  const handleToggleFavorite = useCallback(
    (assetId: string): void => {
      setFavoriteIds((prev) => {
        const next = new Set(prev);
        const added = !next.has(assetId);
        if (added) {
          next.add(assetId);
        } else {
          next.delete(assetId);
        }
        const saved = preferencesRepo.saveFavorites(next);
        if (!saved) {
          showToast('error', 'ブラウザ設定によりお気に入りの永続保存ができませんでした。');
        }
        return next;
      });
    },
    [preferencesRepo, showToast]
  );

  /** 一覧カードのコピー・SVG書き出しに用いる一覧カラー適用済みオプション */
  const catalogExportOptions = useMemo<SvgRenderOptions>(
    () => ({
      ...renderOptions,
      color: catalogColor,
    }),
    [renderOptions, catalogColor]
  );

  /** インスペクター（プレビュー・コード表示・書き出し）専用の描画オプション */
  const inspectorRenderOptions = useMemo<SvgRenderOptions>(
    () => ({
      ...renderOptions,
      color: previewColorOverride ?? catalogColor,
    }),
    [renderOptions, previewColorOverride, catalogColor]
  );

  /** 検索バー付近からの一覧アイコンカラー変更（プレビュー専用色には影響しない） */
  const handleCatalogColorChange = useCallback((nextColor: string): void => {
    setCatalogColor(nextColor);
  }, []);

  /** インスペクター内のカスタマイズ設定の部分更新（カラー指定はプレビュー専用として分離反映） */
  const handleUpdateRenderOptions = useCallback(
    (partial: Partial<SvgRenderOptions>): void => {
      const { color: previewColor, ...rest } = partial;
      if (previewColor !== undefined) {
        setPreviewColorOverride(previewColor);
      }
      if (Object.keys(rest).length > 0) {
        setRenderOptions((prev) => ({ ...prev, ...rest }));
      }
    },
    []
  );

  /** プレビュー専用カラー上書きを解除し、一覧カラーへ同期させる */
  const handleClearPreviewColorOverride = useCallback((): void => {
    setPreviewColorOverride(null);
  }, []);

  /** インスペクターのカスタマイズ設定を初期値へ戻す（一覧カラーは保持） */
  const handleResetRenderOptions = useCallback((): void => {
    setRenderOptions({ ...APP_CONFIG.defaultRenderOptions });
    setPreviewColorOverride(null);
    showToast('success', 'プレビューのカスタマイズ設定を初期値に戻しました。');
  }, [showToast]);

  /** カード上の1クリックSVGコードコピー（一覧カラーを反映） */
  const handleQuickCopySvg = useCallback(
    async (asset: SvgIconAsset): Promise<void> => {
      const result = await exporterService.copyAssetCode(
        asset,
        'svg',
        catalogExportOptions
      );
      showToast(result.ok ? 'success' : 'error', result.message);
      if (result.ok) {
        setRecentlyCopiedId(asset.id);
        window.setTimeout(() => {
          setRecentlyCopiedId((curr) => (curr === asset.id ? null : curr));
        }, 1600);
      }
    },
    [exporterService, catalogExportOptions, showToast]
  );

  /** インスペクター上の選択形式コードコピー（プレビュー専用カラーを反映） */
  const handleInspectorCopyCode = useCallback(
    async (asset: SvgIconAsset, format: ExportCodeFormat): Promise<void> => {
      const result = await exporterService.copyAssetCode(
        asset,
        format,
        inspectorRenderOptions
      );
      showToast(result.ok ? 'success' : 'error', result.message);
    },
    [exporterService, inspectorRenderOptions, showToast]
  );

  /** メリット解説ページ上のサンプルコードコピー */
  const handleCopySampleCode = useCallback(
    async (code: string, label: string): Promise<void> => {
      const result = await exporterService.copyText(code, label);
      showToast(result.ok ? 'success' : 'error', result.message);
    },
    [exporterService, showToast]
  );

  /** 一覧カードからの単一SVGファイルダウンロード（一覧カラーを反映し保存完了＋ディスプレイ広告を表示） */
  const handleCatalogDownloadSvg = useCallback(
    (asset: SvgIconAsset): void => {
      const result = exporterService.downloadSvgFile(asset, catalogExportOptions);
      if (result.ok) {
        setDownloadNotice({
          id: `dl-svg-${asset.id}-${Date.now()}`,
          assetName: asset.nameJa,
          fileName: result.fileName ?? asset.getFileName('svg'),
          format: 'svg',
          formatLabel: 'SVG形式',
          message: result.message,
        });
        return;
      }
      showToast('error', result.message);
    },
    [exporterService, catalogExportOptions, showToast]
  );

  /** インスペクターからの単一SVGファイルダウンロード（プレビュー専用カラーを反映し保存完了＋ディスプレイ広告を表示） */
  const handleInspectorDownloadSvg = useCallback(
    (asset: SvgIconAsset): void => {
      const result = exporterService.downloadSvgFile(
        asset,
        inspectorRenderOptions
      );
      if (result.ok) {
        setDownloadNotice({
          id: `dl-svg-${asset.id}-${Date.now()}`,
          assetName: asset.nameJa,
          fileName: result.fileName ?? asset.getFileName('svg'),
          format: 'svg',
          formatLabel: 'SVG形式',
          message: result.message,
        });
        return;
      }
      showToast('error', result.message);
    },
    [exporterService, inspectorRenderOptions, showToast]
  );

  /** インスペクターからの単一PNGファイルダウンロード（プレビュー専用カラーを反映し保存完了＋ディスプレイ広告を表示） */
  const handleDownloadPng = useCallback(
    async (asset: SvgIconAsset, pixelSize: number): Promise<void> => {
      const result = await exporterService.downloadPngFile(
        asset,
        inspectorRenderOptions,
        pixelSize
      );
      if (result.ok) {
        setDownloadNotice({
          id: `dl-png-${asset.id}-${Date.now()}`,
          assetName: asset.nameJa,
          fileName: result.fileName ?? asset.getFileName('png'),
          format: 'png',
          formatLabel: `PNG形式 (${pixelSize}×${pixelSize}px)`,
          message: result.message,
        });
        return;
      }
      showToast('error', result.message);
    },
    [exporterService, inspectorRenderOptions, showToast]
  );

  /**
   * 一覧カード描画用のテーマ同期オプション。
   * 一覧カラー（catalogColor）のみを参照し、プレビュー専用カラーの変更は一覧へ波及させない。
   * currentColor 指定時は現在の themeMode に対応する明示色へ解決し、
   * テーマ切替時にGPUレイヤーキャッシュ等でアイコン色が取り残される不具合を防ぐ。
   */
  const listRenderOptions = useMemo<SvgRenderOptions>(() => {
    if (catalogColor !== 'currentColor') {
      return {
        ...renderOptions,
        color: catalogColor,
      };
    }
    return {
      ...renderOptions,
      color: GLOBAL_THEME.svgThemeColors[themeMode],
    };
  }, [renderOptions, catalogColor, themeMode]);

  const demoSampleAsset = selectedAsset ?? catalogService.getDefaultAsset();

  return (
    <div
      className={`${GLOBAL_THEME.layout.appShell} ${GLOBAL_THEME.layout.bottomNavOffset} ${GLOBAL_THEME.surfaces.canvas}`}
    >
      {/* トップタイトルバー（ブランド＋バージョン / 大分類ナビ / テーマ切替） */}
      <TopBar
        activeViewMode={viewMode}
        activeNavGroup={activeNavGroup}
        themeMode={themeMode}
        onSelectNavGroup={handleSelectNavGroup}
        onToggleThemeMode={handleToggleThemeMode}
        onResetHome={handleResetAllFilters}
      />

      {viewMode === 'benefits' && demoSampleAsset ? (
        <SvgBenefitsPage
          sampleAsset={demoSampleAsset}
          onBackToCatalog={handleBackToCatalog}
          onCopySampleCode={handleCopySampleCode}
        />
      ) : viewMode === 'terms' ? (
        <TermsOfServicePage
          onBackToCatalog={handleBackToCatalog}
          onOpenContact={() => handleSelectViewMode('contact')}
          onCopyText={handleCopySampleCode}
        />
      ) : viewMode === 'privacy' ? (
        <PrivacyPolicyPage
          onBackToCatalog={handleBackToCatalog}
          onOpenContact={() => handleSelectViewMode('contact')}
        />
      ) : viewMode === 'contact' ? (
        <ContactPage
          onBackToCatalog={handleBackToCatalog}
          onOpenTerms={() => handleSelectViewMode('terms')}
          onOpenPrivacy={() => handleSelectViewMode('privacy')}
          onCopyText={handleCopySampleCode}
        />
      ) : (
        <>
          {/* タイトル・検索・一覧カラー・表示形式切替帯 */}
          <FilterToolbar
            totalCount={catalogService.getTotalCount()}
            filteredCount={filteredAssets.length}
            favoriteCount={favoriteIds.size}
            query={query}
            catalogColor={catalogColor}
            viewLayout={viewLayout}
            activeNavGroup={activeNavGroup}
            listAutoAnimate={listAutoAnimate}
            themeMode={themeMode}
            onQueryChange={setQuery}
            onCatalogColorChange={handleCatalogColorChange}
            onViewLayoutChange={handleViewLayoutChange}
            onSelectNavGroup={handleSelectNavGroup}
            onToggleListAutoAnimate={handleToggleListAutoAnimate}
          />

          {/* カテゴリー上部の横長広告枠（上部専用 horizontal バナー形式） */}
          <div className={GLOBAL_THEME.adSlot.categoryTopSection}>
            <div className={GLOBAL_THEME.spacing.pageContainer}>
              <AdSenseBanner placement="categoryTop" />
            </div>
          </div>

          {/* オリジナルSVG画像付き横スライド式カテゴリーカルーセル */}
          <CategoryCarousel
            categories={catalogService.getCategories()}
            selectedCategoryId={selectedCategoryId}
            categoryCounts={categoryCounts}
            totalCount={catalogService.getTotalCount()}
            themeMode={themeMode}
            onSelectCategory={handleSelectCategory}
          />

          {/* メインワークスペース（カタログ一覧 / 右インスペクター） */}
          <main
            className={`${GLOBAL_THEME.spacing.pageContainer} ${GLOBAL_THEME.layout.mainWorkspace} w-full`}
          >
            {/* 中央カタログ領域 */}
            <section
              ref={catalogSectionRef}
              aria-label="SVGアイコン一覧"
              className="flex-1 min-w-0 w-full flex flex-col gap-4 scroll-mt-20"
            >
              {/* カテゴリー見出し帯（特定カテゴリーまたはお気に入り選択時に表示） */}
              {(activeCategoryDef || activeNavGroup === 'favorites') && (
                <div className="flex flex-col gap-1 pb-1">
                  <h2 className={`${GLOBAL_THEME.typography.sectionTitle} ${GLOBAL_THEME.text.primary}`}>
                    {activeNavGroup === 'favorites'
                      ? 'お気に入りコレクション'
                      : activeCategoryDef?.labelJa}
                  </h2>
                  <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}>
                    {activeNavGroup === 'favorites'
                      ? 'よく使うSVGアイコンをまとめて管理し、すぐにコードコピーやSVG/PNG書き出しができます。'
                      : activeCategoryDef?.description}
                  </p>
                </div>
              )}

              {/* 100件を超える場合の上部ページ切り替えバー */}
              {paginatedCatalog.hasPagination && (
                <PaginationBar
                  currentPage={paginatedCatalog.currentPage}
                  totalPages={paginatedCatalog.totalPages}
                  totalItems={paginatedCatalog.totalItems}
                  displayStart={paginatedCatalog.displayStart}
                  displayEnd={paginatedCatalog.displayEnd}
                  pageTokens={pageTokens}
                  pageNumbers={pageNumbers}
                  hasPrev={paginatedCatalog.hasPrev}
                  hasNext={paginatedCatalog.hasNext}
                  position="top"
                  onPageChange={handlePageChange}
                />
              )}

              {paginatedCatalog.totalItems === 0 ? (
                <EmptyState
                  isFavoritesMode={activeNavGroup === 'favorites'}
                  query={query}
                  onResetFilters={handleResetAllFilters}
                />
              ) : viewLayout === 'compact' ? (
                <div className={GLOBAL_THEME.layout.specimenCompactGrid}>
                  {paginatedCatalog.items.map((asset) => (
                    <SpecimenCompactTile
                      key={asset.id}
                      asset={asset}
                      renderOptions={listRenderOptions}
                      isSelected={selectedAsset?.id === asset.id}
                      isFavorite={favoriteIds.has(asset.id)}
                      autoAnimate={listAutoAnimate}
                      onSelect={handleSelectAsset}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  ))}
                </div>
              ) : viewLayout === 'detail' ? (
                <div className={GLOBAL_THEME.layout.specimenDetailList}>
                  {paginatedCatalog.items.map((asset) => (
                    <SpecimenDetailRow
                      key={asset.id}
                      asset={asset}
                      categoryLabel={
                        catalogService.getCategoryById(asset.category)?.labelJa ?? ''
                      }
                      renderOptions={listRenderOptions}
                      isSelected={selectedAsset?.id === asset.id}
                      isFavorite={favoriteIds.has(asset.id)}
                      isRecentlyCopied={recentlyCopiedId === asset.id}
                      autoAnimate={listAutoAnimate}
                      onSelect={handleSelectAsset}
                      onCopySvg={handleQuickCopySvg}
                      onDownloadSvg={handleCatalogDownloadSvg}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  ))}
                </div>
              ) : (
                <div className={GLOBAL_THEME.layout.specimenGrid}>
                  {paginatedCatalog.items.map((asset) => (
                    <SpecimenCard
                      key={asset.id}
                      asset={asset}
                      renderOptions={listRenderOptions}
                      isSelected={selectedAsset?.id === asset.id}
                      isFavorite={favoriteIds.has(asset.id)}
                      isRecentlyCopied={recentlyCopiedId === asset.id}
                      autoAnimate={listAutoAnimate}
                      onSelect={handleSelectAsset}
                      onCopySvg={handleQuickCopySvg}
                      onDownloadSvg={handleCatalogDownloadSvg}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  ))}
                </div>
              )}

              {/* 100件を超える場合の下部ページ切り替えバー */}
              {paginatedCatalog.hasPagination && (
                <PaginationBar
                  currentPage={paginatedCatalog.currentPage}
                  totalPages={paginatedCatalog.totalPages}
                  totalItems={paginatedCatalog.totalItems}
                  displayStart={paginatedCatalog.displayStart}
                  displayEnd={paginatedCatalog.displayEnd}
                  pageTokens={pageTokens}
                  pageNumbers={pageNumbers}
                  hasPrev={paginatedCatalog.hasPrev}
                  hasNext={paginatedCatalog.hasNext}
                  position="bottom"
                  onPageChange={handlePageChange}
                />
              )}

              {/* カテゴリ下のアイコン一覧 終了広告枠 */}
              <AdSenseBanner placement="catalogBottom" />
            </section>

            {/* 右インスペクター（デスクトップ常時表示・モバイル時はタップでシート展開） */}
            {selectedAsset && (
              <SpecimenInspector
                asset={selectedAsset}
                categoryLabel={
                  catalogService.getCategoryById(selectedAsset.category)?.labelJa ?? ''
                }
                options={inspectorRenderOptions}
                themeMode={themeMode}
                isFavorite={favoriteIds.has(selectedAsset.id)}
                isMobileOpen={isMobileInspectorOpen}
                hasPreviewColorOverride={previewColorOverride !== null}
                onUpdateOptions={handleUpdateRenderOptions}
                onClearPreviewColorOverride={handleClearPreviewColorOverride}
                onResetOptions={handleResetRenderOptions}
                onCopyCode={handleInspectorCopyCode}
                onDownloadSvg={handleInspectorDownloadSvg}
                onDownloadPng={handleDownloadPng}
                onToggleFavorite={handleToggleFavorite}
                onCloseMobile={() => setIsMobileInspectorOpen(false)}
              />
            )}
          </main>
        </>
      )}

      {/* フッター（ブランド・法務／お問い合わせリンク・コピーライト表記） */}
      <SiteFooter
        activeViewMode={viewMode}
        onSelectViewMode={handleSelectViewMode}
      />

      {/* SVG/PNG保存完了メッセージ＋ディスプレイ広告モーダル */}
      <DownloadCompleteModal
        notice={downloadNotice}
        onClose={() => setDownloadNotice(null)}
      />

      {/* 操作完了・エラーフィードバック通知 */}
      <FeedbackToast
        notice={toastNotice}
        onDismiss={() => setToastNotice(null)}
      />

      {/* 画面下部タブナビゲーションメニュー（HOME / SVG特徴） */}
      <BottomNavBar
        activeViewMode={viewMode}
        onSelectViewMode={handleSelectViewMode}
      />
    </div>
  );
}

export default function App(): React.ReactElement {
  return (
    <ErrorBoundary>
      <SvgEncyclopediaWorkspace />
    </ErrorBoundary>
  );
}
