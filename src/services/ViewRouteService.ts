import { AppViewMode } from '../domain/SvgCategory';

/**
 * URLハッシュ（#benefits / #terms / #privacy / #contact）と
 * アプリ内表示ページ状態（AppViewMode）を相互同期するルーティングサービス。
 * 静的ホスティング（GitHub Pages / FTP配信）環境でもリライト設定不要で直接リンクに対応する。
 */
export class ViewRouteService {
  private static readonly HASH_TO_MODE: Readonly<Record<string, AppViewMode>> = {
    '#benefits': 'benefits',
    '#terms': 'terms',
    '#privacy': 'privacy',
    '#contact': 'contact',
  };

  private static readonly MODE_TO_HASH: Readonly<Record<AppViewMode, string>> = {
    catalog: '',
    benefits: '#benefits',
    terms: '#terms',
    privacy: '#privacy',
    contact: '#contact',
  };

  /**
   * 現在のURLハッシュから対応する AppViewMode を解決する。
   */
  public resolveCurrentViewMode(): AppViewMode {
    if (typeof window === 'undefined') {
      return 'catalog';
    }
    try {
      const normalized = window.location.hash.trim().toLowerCase();
      return ViewRouteService.HASH_TO_MODE[normalized] ?? 'catalog';
    } catch {
      return 'catalog';
    }
  }

  /**
   * 指定された AppViewMode に対応するURLハッシュを安全に反映する。
   */
  public syncHash(mode: AppViewMode): void {
    if (typeof window === 'undefined') {
      return;
    }
    try {
      const nextHash = ViewRouteService.MODE_TO_HASH[mode];
      if (window.location.hash === nextHash) {
        return;
      }
      if (nextHash === '') {
        const cleanUrl = `${window.location.pathname}${window.location.search}`;
        window.history.replaceState(null, '', cleanUrl);
      } else {
        window.history.replaceState(null, '', nextHash);
      }
    } catch {
      // サンドボックス環境等で history API が制限されている場合は無視して続行
    }
  }

  /**
   * 指定ページに対応するリンク用ハッシュ文字列を返す。
   */
  public getHrefForMode(mode: AppViewMode): string {
    const hash = ViewRouteService.MODE_TO_HASH[mode];
    return hash || '#';
  }
}
