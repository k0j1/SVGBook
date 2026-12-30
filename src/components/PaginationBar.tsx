import React from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { PageToken } from '../services/PaginationService';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * 100件を超えるアイコン一覧を1行のスマートなバーで快適にページ切り替えするための
 * 再利用可能なページネーションコンポーネント。
 * 広幅時はコンパクトなページ番号ストリップ＋直接ジャンプ、狭幅時は前後ボタン＋セレクターを1行に収める。
 */

export interface PaginationBarProps {
  readonly currentPage: number;
  readonly totalPages: number;
  readonly totalItems: number;
  readonly displayStart: number;
  readonly displayEnd: number;
  readonly pageTokens: readonly PageToken[];
  readonly pageNumbers: readonly number[];
  readonly hasPrev: boolean;
  readonly hasNext: boolean;
  readonly position: 'top' | 'bottom';
  readonly onPageChange: (page: number) => void;
}

export const PaginationBar: React.FC<PaginationBarProps> = ({
  currentPage,
  totalPages,
  totalItems,
  displayStart,
  displayEnd,
  pageTokens,
  pageNumbers,
  hasPrev,
  hasNext,
  position,
  onPageChange,
}) => {
  /** 範囲外のページ番号や現在ページと同一の遷移を安全にガードする */
  const handleSelectPage = (targetPage: number): void => {
    if (
      !Number.isFinite(targetPage) ||
      targetPage < 1 ||
      targetPage > totalPages ||
      targetPage === currentPage
    ) {
      return;
    }
    onPageChange(targetPage);
  };

  /** ドロップダウンからの直接ページジャンプ */
  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
    const parsed = Number.parseInt(event.target.value, 10);
    handleSelectPage(parsed);
  };

  return (
    <nav
      aria-label={
        position === 'top' ? 'アイコン一覧上部ページネーション' : 'アイコン一覧下部ページネーション'
      }
      className={GLOBAL_THEME.pagination.container}
    >
      {/* 表示件数レンジ（1行収まりのコンパクト表記） */}
      <div className={GLOBAL_THEME.pagination.summaryGroup}>
        <span className={GLOBAL_THEME.pagination.summaryRange}>
          {displayStart.toLocaleString('ja-JP')}–{displayEnd.toLocaleString('ja-JP')}
        </span>
        <span aria-hidden="true" className={GLOBAL_THEME.pagination.summaryDivider}>
          /
        </span>
        <span className={GLOBAL_THEME.pagination.summaryTotal}>
          {totalItems.toLocaleString('ja-JP')}
          <span className={GLOBAL_THEME.pagination.summaryUnit}>件</span>
        </span>
      </div>

      {/* 1行ページ操作ストリップ（前へ / 番号列 / 直接ジャンプ / 次へ） */}
      <div className={GLOBAL_THEME.pagination.controlsGroup}>
        <button
          type="button"
          onClick={() => handleSelectPage(currentPage - 1)}
          disabled={!hasPrev}
          aria-label="前のページへ移動"
          title="前のページ"
          className={`${GLOBAL_THEME.pagination.arrowButton} ${GLOBAL_THEME.pagination.prevButtonOrder} ${GLOBAL_THEME.motion.focusRing}`}
        >
          <ChevronLeft size={15} aria-hidden="true" />
        </button>

        {/* ワイド表示用：セグメント枠付きのコンパクトページ番号列 */}
        <div className={GLOBAL_THEME.pagination.pageStrip}>
          {pageTokens.map((token, idx) => {
            if (token === 'ellipsis') {
              return (
                <span
                  key={`ellipsis-${position}-${idx}`}
                  aria-hidden="true"
                  className={GLOBAL_THEME.pagination.ellipsis}
                >
                  …
                </span>
              );
            }

            const isActive = token === currentPage;
            return (
              <button
                key={`page-${position}-${token}`}
                type="button"
                onClick={() => handleSelectPage(token)}
                aria-label={`${token}ページ目へ移動`}
                aria-current={isActive ? 'page' : undefined}
                className={`${GLOBAL_THEME.pagination.pageButtonBase} ${
                  isActive
                    ? GLOBAL_THEME.pagination.pageButtonActive
                    : GLOBAL_THEME.pagination.pageButtonIdle
                } ${GLOBAL_THEME.motion.focusRing}`}
              >
                {token}
              </button>
            );
          })}
        </div>

        {/* 狭幅時メイン切替＆広幅時ワンクリックジャンプ用のページセレクター */}
        <div className={GLOBAL_THEME.pagination.jumpSelectWrapper}>
          <select
            aria-label="ページ番号を選択"
            value={currentPage}
            onChange={handleSelectChange}
            className={`${GLOBAL_THEME.pagination.jumpSelect} ${GLOBAL_THEME.motion.focusRing}`}
          >
            {pageNumbers.map((pageNum) => (
              <option key={`page-opt-${position}-${pageNum}`} value={pageNum}>
                {pageNum} / {totalPages}
              </option>
            ))}
          </select>
          <ChevronDown
            size={13}
            aria-hidden="true"
            className={GLOBAL_THEME.pagination.jumpSelectIcon}
          />
        </div>

        <button
          type="button"
          onClick={() => handleSelectPage(currentPage + 1)}
          disabled={!hasNext}
          aria-label="次のページへ移動"
          title="次のページ"
          className={`${GLOBAL_THEME.pagination.arrowButton} ${GLOBAL_THEME.pagination.nextButtonOrder} ${GLOBAL_THEME.motion.focusRing}`}
        >
          <ChevronRight size={15} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
};
