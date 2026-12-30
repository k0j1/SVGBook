/**
 * Google AdSense 広告ユニット（adsbygoogle）の安全な初期化を担うサービスクラス。
 * React の再レンダリングや非表示状態（幅 0px）、広告ブロッカー環境でも
 * 例外や二重初期化が発生しないよう安全に制御する。
 */

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export class AdSenseService {
  /** 初期化済みマークを付与したDOM要素を追跡する WeakSet（メモリリーク防止） */
  private readonly initializedElements = new WeakSet<HTMLElement>();

  /**
   * 対象の <ins class="adsbygoogle"> 要素がDOM接続済みかつ描画可能（表示幅 > 0）であり、
   * 未初期化であれば adsbygoogle.push({}) を1回だけ安全に実行する。
   * 初期化を実行または既に完了している場合は true、幅0や非表示で待機が必要な場合は false を返す。
   */
  public requestAdRender(insElement: HTMLElement | null): boolean {
    if (typeof window === 'undefined' || !insElement || !insElement.isConnected) {
      return true;
    }

    // すでに AdSense 本体または本サービスにより初期化済みの場合は二重実行しない
    if (
      this.initializedElements.has(insElement) ||
      insElement.getAttribute('data-adsbygoogle-status') !== null
    ) {
      return true;
    }

    // 非表示レイアウト（hidden lg:block 等）で幅0の間に push すると TagError となるため待機
    if (!this.isRenderable(insElement)) {
      return false;
    }

    try {
      this.initializedElements.add(insElement);
      const queue = window.adsbygoogle ?? [];
      window.adsbygoogle = queue;
      queue.push({});
    } catch {
      // 広告ブロッカーやオフライン環境等でのスクリプト未読込時はアプリ本体へ影響させない
    }

    return true;
  }

  /**
   * 対象要素が現在ビューポート上で非表示（display: none 等）でなく、
   * 有効な表示幅を持っているかを判定する。
   */
  private isRenderable(element: HTMLElement): boolean {
    try {
      const style = window.getComputedStyle(element);
      if (style.display === 'none' || style.visibility === 'hidden') {
        return false;
      }
      const rect = element.getBoundingClientRect();
      return Math.round(rect.width) > 0 && element.offsetWidth > 0;
    } catch {
      return element.offsetWidth > 0;
    }
  }
}

/** アプリ全体で共有する AdSenseService シングルトンインスタンス */
export const adSenseService = new AdSenseService();
