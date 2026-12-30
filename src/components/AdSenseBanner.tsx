import React, { useEffect, useRef } from 'react';
import { APP_CONFIG } from '../config/appConfig';
import { adSenseService } from '../services/AdSenseService';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * Google AdSense 広告ユニット（SVGBook）を描画する再利用可能コンポーネント。
 * カテゴリー上部は横長バナー形式（horizontal）、一覧下部およびプレビュー画面は自動レスポンシブ形式で表示する。
 */

export type AdSensePlacement = 'categoryTop' | 'catalogTop' | 'catalogBottom' | 'inspector';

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

  // カテゴリー直上の広告のみスクエア化を抑止し、横長バナーサイズ（horizontal）を適用する
  const isHorizontalTop = placement === 'categoryTop';

  const wrapperClass = isHorizontalTop
    ? GLOBAL_THEME.adSlot.categoryTopWrapper
    : placement === 'catalogTop'
      ? GLOBAL_THEME.adSlot.catalogTopWrapper
      : placement === 'catalogBottom'
        ? GLOBAL_THEME.adSlot.catalogBottomWrapper
        : GLOBAL_THEME.adSlot.inspectorWrapper;

  const insClass = isHorizontalTop
    ? GLOBAL_THEME.adSlot.insElementHorizontal
    : GLOBAL_THEME.adSlot.insElement;

  const adFormat = isHorizontalTop
    ? APP_CONFIG.adsense.horizontalFormat
    : APP_CONFIG.adsense.format;

  const fullWidthResponsive = isHorizontalTop
    ? APP_CONFIG.adsense.horizontalFullWidthResponsive
    : APP_CONFIG.adsense.fullWidthResponsive;

  return (
    <div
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
