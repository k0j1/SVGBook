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
   * 対象の <ins class="adsbygoogle"> 要素が描画可能（表示幅 > 0）かつ未初期化であれば
   * adsbygoogle.push({}) を1回だけ安全に実行する。
   * 初期化を実行または既に完了している場合は true、幅0等で待機が必要な場合は false を返す。
   */
  public requestAdRender(insElement: HTMLElement | null): boolean {
    if (typeof window === 'undefined' || !insElement) {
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
    if (insElement.offsetWidth <= 0) {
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
}

/** アプリ全体で共有する AdSenseService シングルトンインスタンス */
export const adSenseService = new AdSenseService();
