import { APP_CONFIG } from '../config/appConfig';
import { CatalogViewLayout } from './SvgCatalogService';

/**
 * ユーザー環境設定（お気に入りアイコンID一覧・表示テーマ・一覧表示形式）を
 * localStorage へ安全に読み書きするリポジトリクラス。
 * プライベートブラウジングや容量超過・JSON破損時にもアプリがクラッシュしないよう防御的に処理する。
 */

export type ThemeMode = 'light' | 'dark';

export class PreferencesRepository {
  private readonly favoritesKey: string;
  private readonly themeKey: string;
  private readonly viewLayoutKey: string;
  private readonly listAutoAnimateKey: string;

  constructor(
    favoritesKey = APP_CONFIG.storageKeys.favorites,
    themeKey = APP_CONFIG.storageKeys.themeMode,
    viewLayoutKey = APP_CONFIG.storageKeys.catalogViewLayout,
    listAutoAnimateKey = APP_CONFIG.storageKeys.listAutoAnimate
  ) {
    this.favoritesKey = favoritesKey;
    this.themeKey = themeKey;
    this.viewLayoutKey = viewLayoutKey;
    this.listAutoAnimateKey = listAutoAnimateKey;
  }

  /**
   * 保存済みのお気に入りアイコンIDセットを読み込む。
   */
  public loadFavorites(): Set<string> {
    try {
      const raw = window.localStorage.getItem(this.favoritesKey);
      if (!raw) {
        return new Set<string>();
      }
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return new Set<string>();
      }
      const validIds = parsed.filter((item): item is string => typeof item === 'string');
      return new Set<string>(validIds);
    } catch {
      return new Set<string>();
    }
  }

  /**
   * お気に入りアイコンIDセットを保存する。失敗時は false を返す。
   */
  public saveFavorites(ids: ReadonlySet<string>): boolean {
    try {
      window.localStorage.setItem(this.favoritesKey, JSON.stringify([...ids]));
      return true;
    } catch {
      return false;
    }
  }

  /**
   * 保存済みのテーマモードを読み込む。未保存時は OS 設定または light を返す。
   */
  public loadThemeMode(): ThemeMode {
    try {
      const raw = window.localStorage.getItem(this.themeKey);
      if (raw === 'dark' || raw === 'light') {
        return raw;
      }
      if (
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-color-scheme: dark)').matches
      ) {
        return 'dark';
      }
      return 'light';
    } catch {
      return 'light';
    }
  }

  /**
   * テーマモードを保存する。
   */
  public saveThemeMode(mode: ThemeMode): boolean {
    try {
      window.localStorage.setItem(this.themeKey, mode);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * 保存済みの一覧表示形式（グリッド／コンパクト／詳細）を読み込む。
   */
  public loadViewLayout(): CatalogViewLayout {
    try {
      const raw = window.localStorage.getItem(this.viewLayoutKey);
      if (raw === 'grid' || raw === 'compact' || raw === 'detail') {
        return raw;
      }
      return 'grid';
    } catch {
      return 'grid';
    }
  }

  /**
   * 一覧表示形式を保存する。
   */
  public saveViewLayout(layout: CatalogViewLayout): boolean {
    try {
      window.localStorage.setItem(this.viewLayoutKey, layout);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * 一覧表示中の常時アニメーション有効状態を読み込む（既定: true）。
   */
  public loadListAutoAnimate(): boolean {
    try {
      const raw = window.localStorage.getItem(this.listAutoAnimateKey);
      if (raw === 'false') {
        return false;
      }
      return true;
    } catch {
      return true;
    }
  }

  /**
   * 一覧表示中の常時アニメーション有効状態を保存する。
   */
  public saveListAutoAnimate(enabled: boolean): boolean {
    try {
      window.localStorage.setItem(this.listAutoAnimateKey, enabled ? 'true' : 'false');
      return true;
    } catch {
      return false;
    }
  }
}
