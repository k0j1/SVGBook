import React, { useEffect, useRef } from 'react';
import { APP_CONFIG } from '../config/appConfig';
import { adSenseService } from '../services/AdSenseService';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * Google AdSense レスポンシブ広告ユニット（SVGBook）を描画する再利用可能コンポーネント。
 * カタログ一覧の開始・終了位置およびアイコンプレビュー画面に配置する。
 */

export type AdSensePlacement = 'catalogTop' | 'catalogBottom' | 'inspector';

export interface AdSenseBannerProps {
  /** 広告の配置位置に応じたレイアウトトークン切替 */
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
  const insRef = useRef<HTMLModElement | null>(null);

  useEffect(() => {
    const target = insRef.current;
    if (!target) {
      return undefined;
    }

    // 表示幅が確定していれば即座に広告リクエストを実行
    if (adSenseService.requestAdRender(target)) {
      return undefined;
    }

    // レスポンシブ切替等で現在非表示（幅 0）の場合は、表示幅が確保された時点で1回だけ初期化
    if (typeof ResizeObserver === 'undefined') {
      return undefined;
    }

    let observer: ResizeObserver | null = null;
    try {
      observer = new ResizeObserver(() => {
        if (adSenseService.requestAdRender(target) && observer) {
          observer.disconnect();
        }
      });
      observer.observe(target);
    } catch {
      return undefined;
    }

    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, [adClient, adSlot, placement]);

  const wrapperClass =
    placement === 'catalogTop'
      ? GLOBAL_THEME.adSlot.catalogTopWrapper
      : placement === 'catalogBottom'
        ? GLOBAL_THEME.adSlot.catalogBottomWrapper
        : GLOBAL_THEME.adSlot.inspectorWrapper;

  return (
    <div
      aria-label="スポンサー広告"
      data-ad-placement={placement}
      className={wrapperClass}
    >
      {/* SVGBook */}
      <ins
        ref={insRef}
        className={GLOBAL_THEME.adSlot.insElement}
        data-ad-client={adClient}
        data-ad-slot={adSlot}
        data-ad-format={APP_CONFIG.adsense.format}
        data-full-width-responsive={String(APP_CONFIG.adsense.fullWidthResponsive)}
      />
    </div>
  );
};
