import React from 'react';
import type { Lang } from '../../data/types';
import { UI_MESSAGES } from '../../i18n/messages';
import { IconCrest } from './Icons';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

function getActiveMessages() {
  const docLang = (typeof document !== 'undefined' ? document.documentElement.lang : '') as Lang;
  return UI_MESSAGES[docLang in UI_MESSAGES ? docLang : 'ja'];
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
      const msg = getActiveMessages();
      return (
        <div className="ornate-card mx-auto my-12 max-w-lg p-8 text-center">
          <div className="mb-3 flex justify-center" style={{ color: 'var(--uika-accent)' }}>
            <IconCrest size={36} />
          </div>
          <h2 className="uika-font-display text-lg tracking-[0.2em]" style={{ color: 'var(--uika-accent-strong)' }}>
            EXHIBITION INTERRUPTED
          </h2>
          <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--uika-text-soft)' }}>
            {msg.common.errorFallbackDesc}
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
              {msg.common.retryLoad}
            </button>
            <a href="#/" onClick={() => this.setState({ hasError: false, message: '' })} className="btn-gothic secondary text-xs">
              {msg.common.backHome}
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
