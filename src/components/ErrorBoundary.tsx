import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { GLOBAL_THEME } from '../theme/theme';

/**
 * 予期しないレンダリングエラーを捕捉し、アプリ全体のクラッシュを防ぐ
 * オブジェクト指向クラスベースの ErrorBoundary コンポーネント。
 */

interface ErrorBoundaryProps {
  readonly children: React.ReactNode;
}

interface ErrorBoundaryState {
  readonly hasError: boolean;
  readonly errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
    };
  }

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || '予期しない表示エラーが発生しました。',
    };
  }

  public override componentDidCatch(error: Error): void {
    // 開発時の障害切り分け用にエラー内容をコンソールへ記録
    console.error('[SVG図鑑 ErrorBoundary]', error);
  }

  private readonly handleRecover = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  public override render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div
          className={`${GLOBAL_THEME.layout.appShell} ${GLOBAL_THEME.surfaces.canvas} items-center justify-center p-6`}
        >
          <div
            className={`max-w-md w-full ${GLOBAL_THEME.surfaces.panel} border ${GLOBAL_THEME.borders.error} ${GLOBAL_THEME.radii.lg} ${GLOBAL_THEME.spacing.panelPadding} flex flex-col gap-4`}
          >
            <div className={`flex items-center gap-2.5 ${GLOBAL_THEME.text.error}`}>
              <AlertTriangle size={20} aria-hidden="true" />
              <h1 className={GLOBAL_THEME.typography.sectionTitle}>
                画面の描画中にエラーが発生しました
              </h1>
            </div>
            <p className={`${GLOBAL_THEME.typography.bodySmall} ${GLOBAL_THEME.text.secondary}`}>
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={this.handleRecover}
              className={`self-start inline-flex items-center gap-2 ${GLOBAL_THEME.typography.button} ${GLOBAL_THEME.spacing.buttonPrimary} ${GLOBAL_THEME.radii.md} ${GLOBAL_THEME.surfaces.accentBg} ${GLOBAL_THEME.surfaces.accentBgHover} ${GLOBAL_THEME.text.inverse} ${GLOBAL_THEME.sizing.touchTarget} ${GLOBAL_THEME.motion.fast} ${GLOBAL_THEME.motion.focusRing} cursor-pointer`}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>再描画を試す</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
