import React from 'react';
import { IconCrest } from './Icons';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }

  componentDidCatch(error: Error) {
    console.error('[Hall ErrorBoundary]', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="ornate-card mx-auto my-12 max-w-lg p-8 text-center">
          <div className="mb-3 flex justify-center" style={{ color: 'var(--uika-accent)' }}>
            <IconCrest size={36} />
          </div>
          <h2 className="uika-font-display text-lg tracking-[0.2em]" style={{ color: 'var(--uika-accent-strong)' }}>
            EXHIBITION INTERRUPTED
          </h2>
          <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--uika-text-soft)' }}>
            当前展馆加载遇到临时异常，其他展馆不受影响。您可以刷新本区或返回人物志主页。
          </p>
          {this.state.message && (
            <p className="mt-2 font-mono text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
              {this.state.message}
            </p>
          )}
          <div className="mt-5 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="btn-gothic primary text-xs"
            >
              重试加载
            </button>
            <a href="#/" onClick={() => this.setState({ hasError: false, message: '' })} className="btn-gothic secondary text-xs">
              返回人物志
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
