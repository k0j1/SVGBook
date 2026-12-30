/**
 * 一覧データのページネーション計算・境界正規化・ページ番号トークン生成を担う
 * OOPドメインサービスクラス。
 */

/** ページネーションUIに描画するトークン（数値ページまたは省略記号） */
export type PageToken = number | 'ellipsis';

/** 1ページ分の抽出結果およびメタ情報を表す不変データ構造 */
export interface PaginationResult<T> {
  readonly items: readonly T[];
  readonly totalItems: number;
  readonly pageSize: number;
  readonly currentPage: number;
  readonly totalPages: number;
  readonly displayStart: number;
  readonly displayEnd: number;
  readonly hasPagination: boolean;
  readonly hasPrev: boolean;
  readonly hasNext: boolean;
}

export class PaginationService {
  private readonly pageSize: number;

  constructor(pageSize: number) {
    // 異常値（0以下・NaN等）が渡された場合も安全にフォールバックする
    if (!Number.isFinite(pageSize) || pageSize < 1) {
      this.pageSize = 100;
    } else {
      this.pageSize = Math.floor(pageSize);
    }
  }

  /** 1ページあたりの表示上限件数を返す */
  public getPageSize(): number {
    return this.pageSize;
  }

  /**
   * 対象配列を指定ページ番号で安全に切り出し、メタ情報を付与して返す。
   * ページ番号が範囲外の場合も [1, totalPages] へ自動補正する。
   */
  public paginate<T>(items: readonly T[], requestedPage: number): PaginationResult<T> {
    const totalItems = items.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / this.pageSize));
    const safeRequested = Number.isFinite(requestedPage) ? Math.floor(requestedPage) : 1;
    const currentPage = Math.min(Math.max(1, safeRequested), totalPages);

    const startIndex = (currentPage - 1) * this.pageSize;
    const endIndex = Math.min(totalItems, startIndex + this.pageSize);
    const pageItems = items.slice(startIndex, endIndex);

    return {
      items: pageItems,
      totalItems,
      pageSize: this.pageSize,
      currentPage,
      totalPages,
      displayStart: totalItems === 0 ? 0 : startIndex + 1,
      displayEnd: endIndex,
      hasPagination: totalItems > this.pageSize,
      hasPrev: currentPage > 1,
      hasNext: currentPage < totalPages,
    };
  }

  /**
   * ページ総数が多い場合でもモバイル・デスクトップ双方で崩れないよう
   * 省略記号（ellipsis）を適切に挟んだページ番号トークン配列を生成する。
   */
  public buildPageTokens(currentPage: number, totalPages: number): readonly PageToken[] {
    if (!Number.isFinite(totalPages) || totalPages <= 1) {
      return [1];
    }

    const safeTotal = Math.floor(totalPages);
    const safeCurrent = Math.min(Math.max(1, Math.floor(currentPage)), safeTotal);

    // 7ページ以下なら省略せず全ページ番号を表示
    if (safeTotal <= 7) {
      return Array.from({ length: safeTotal }, (_, idx) => idx + 1);
    }

    const tokens: PageToken[] = [1];

    // 先頭寄りのページにいる場合: 1 2 3 4 5 ... N
    if (safeCurrent <= 3) {
      tokens.push(2, 3, 4, 5, 'ellipsis', safeTotal);
      return tokens;
    }

    // 末尾寄りのページにいる場合: 1 ... N-4 N-3 N-2 N-1 N
    if (safeCurrent >= safeTotal - 2) {
      tokens.push(
        'ellipsis',
        safeTotal - 4,
        safeTotal - 3,
        safeTotal - 2,
        safeTotal - 1,
        safeTotal
      );
      return tokens;
    }

    // 中間ページにいる場合: 1 ... C-1 C C+1 ... N
    tokens.push(
      'ellipsis',
      safeCurrent - 1,
      safeCurrent,
      safeCurrent + 1,
      'ellipsis',
      safeTotal
    );
    return tokens;
  }

  /**
   * 1行スマート表示向けに、ページ番号トークンを最小限（最大7要素）に圧縮して生成する。
   * 1ページだけ欠ける箇所には省略記号を使わず数値を直接表示して視認性を高める。
   */
  public buildCompactPageTokens(currentPage: number, totalPages: number): readonly PageToken[] {
    if (!Number.isFinite(totalPages) || totalPages <= 1) {
      return [1];
    }

    const safeTotal = Math.floor(totalPages);
    const safeCurrent = Math.min(Math.max(1, Math.floor(currentPage)), safeTotal);

    // 6ページ以下なら省略記号を挟まずすべて1行で表示
    if (safeTotal <= 6) {
      return Array.from({ length: safeTotal }, (_, idx) => idx + 1);
    }

    // 常に先頭・末尾と現在ページの前後1ページを候補に含める
    const pageSet = new Set<number>([1, safeTotal, safeCurrent]);
    if (safeCurrent - 1 >= 1) {
      pageSet.add(safeCurrent - 1);
    }
    if (safeCurrent + 1 <= safeTotal) {
      pageSet.add(safeCurrent + 1);
    }
    // 先頭・末尾付近はクリックしやすさのため最低3ページを連続確保
    if (safeCurrent <= 2) {
      pageSet.add(2);
      pageSet.add(3);
    }
    if (safeCurrent >= safeTotal - 1) {
      pageSet.add(safeTotal - 2);
      pageSet.add(safeTotal - 1);
    }

    const sortedPages = Array.from(pageSet).sort((a, b) => a - b);
    const tokens: PageToken[] = [];

    for (let i = 0; i < sortedPages.length; i += 1) {
      const page = sortedPages[i];
      const prev = i > 0 ? sortedPages[i - 1] : undefined;
      if (prev !== undefined) {
        const gap = page - prev;
        if (gap === 2) {
          // 1ページだけ離れている場合は省略記号ではなく該当ページ番号をそのまま補完
          tokens.push(prev + 1);
        } else if (gap > 2) {
          tokens.push('ellipsis');
        }
      }
      tokens.push(page);
    }

    return tokens;
  }

  /**
   * クイックジャンプ用セレクター向けの全ページ番号配列 [1..totalPages] を安全に生成する。
   */
  public buildPageNumbers(totalPages: number): readonly number[] {
    if (!Number.isFinite(totalPages) || totalPages <= 1) {
      return [1];
    }
    const safeTotal = Math.floor(totalPages);
    return Array.from({ length: safeTotal }, (_, idx) => idx + 1);
  }
}

