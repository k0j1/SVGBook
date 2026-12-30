import React, { useEffect, useRef } from 'react';
import { APP_CONFIG } from '../config/appConfig';
import { adSenseService } from '../services/AdSenseService';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * Google AdSense 広告ユニット（SVGBook）を描画する再利用可能コンポーネント。
 * カテゴリー上部および詳細プレビュー画面は横長バナー形式（horizontal）、
 * 一覧下部および保存完了モーダルはディスプレイ（自動レスポンシブ）形式で表示する。
 */

export type AdSensePlacement =
  | 'categoryTop'
  | 'catalogTop'
  | 'catalogBottom'
  | 'inspector'
  | 'downloadModal';

export interface AdSenseBannerProps {
  /** 広告の配置位置に応じたレイアウト・サイズ形式の切替 */
  readonly placement: AdSensePlacement;
  /** AdSense クライアントID（既定: APP_CONFIG.adsense.client） */
  readonly adClient?: string;
  /** AdSense スロットID（既定: APP_CONFIG.adsense.slot） */
  readonly adSlot?: string;
}

export const AdSenseBanner: React.FC<AdSenseBannerProps> = ({
  placement,
  adClient = APP_CONFIG.adsense.client,
  adSlot = APP_CONFIG.adsense.slot,
}) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const insRef = useRef<HTMLModElement | null>(null);

  useEffect(() => {
    const target = insRef.current;
    const wrapper = wrapperRef.current;
    if (!target) {
      return undefined;
    }

    let observer: ResizeObserver | null = null;
    let rafId: number | null = null;
    let isDisposed = false;

    const tryInitOrObserve = (): void => {
      if (isDisposed) {
        return;
      }

      // 表示幅が確定していれば即座に広告リクエストを実行
      if (adSenseService.requestAdRender(target)) {
        return;
      }

      // レスポンシブ切替やシート展開直後で幅 0 の場合は、表示幅が確保された時点で1回だけ初期化
      if (typeof ResizeObserver === 'undefined') {
        return;
      }

      try {
        observer = new ResizeObserver(() => {
          if (isDisposed) {
            return;
          }
          if (adSenseService.requestAdRender(target) && observer) {
            observer.disconnect();
            observer = null;
          }
        });
        observer.observe(target);
        if (wrapper) {
          observer.observe(wrapper);
        }
      } catch {
        // ResizeObserver 非対応または例外発生時は安全にスキップ
      }
    };

    // モーダルやモバイルシート展開直後のレイアウト確定を待ってから初期化を実行
    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        tryInitOrObserve();
      });
    } else {
      tryInitOrObserve();
    }

    return () => {
      isDisposed = true;
      if (rafId !== null && typeof window !== 'undefined') {
        window.cancelAnimationFrame(rafId);
      }
      if (observer) {
        observer.disconnect();
      }
    };
  }, [adClient, adSlot, placement]);

  // カテゴリー直上および詳細プレビュー内はスクエア化を抑止し、横長バナー形式（horizontal）を適用する
  const isHorizontalBanner = placement === 'categoryTop' || placement === 'inspector';

  const wrapperClass =
    placement === 'categoryTop'
      ? GLOBAL_THEME.adSlot.categoryTopWrapper
      : placement === 'catalogTop'
        ? GLOBAL_THEME.adSlot.catalogTopWrapper
        : placement === 'catalogBottom'
          ? GLOBAL_THEME.adSlot.catalogBottomWrapper
          : placement === 'downloadModal'
            ? GLOBAL_THEME.adSlot.downloadModalWrapper
            : GLOBAL_THEME.adSlot.inspectorWrapper;

  const insClass =
    placement === 'categoryTop'
      ? GLOBAL_THEME.adSlot.insElementHorizontal
      : placement === 'inspector'
        ? GLOBAL_THEME.adSlot.insElementInspectorHorizontal
        : placement === 'downloadModal'
          ? GLOBAL_THEME.adSlot.insElementDisplay
          : GLOBAL_THEME.adSlot.insElement;

  const adFormat = isHorizontalBanner
    ? APP_CONFIG.adsense.horizontalFormat
    : APP_CONFIG.adsense.format;

  const fullWidthResponsive = isHorizontalBanner
    ? APP_CONFIG.adsense.horizontalFullWidthResponsive
    : APP_CONFIG.adsense.fullWidthResponsive;

  return (
    <div
      ref={wrapperRef}
      aria-label="スポンサー広告"
      data-ad-placement={placement}
      className={wrapperClass}
    >
      {/* SVGBook */}
      <ins
        ref={insRef}
        className={insClass}
        data-ad-client={adClient}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={String(fullWidthResponsive)}
      />
    </div>
  );
};
