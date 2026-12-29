'use client';

import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'Unexpected module loading failure.',
    };
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="container" style={{ paddingBlock: '64px' }}>
        <div className="surface-panel card" role="alert" style={{ maxWidth: 620, marginInline: 'auto' }}>
          <span className="tag" dir="ltr">SYSTEM RECOVERY</span>
          <h1 className="mono" style={{ fontSize: 22 }} dir="ltr">
            SIGNAL INTERRUPTED // MODULE LOAD FAILED
          </h1>
          <p className="muted" style={{ fontSize: 15 }}>
            A cached page module could not be loaded cleanly. Reload to fetch the latest portfolio build.
          </p>
          {this.state.message && (
            <pre className="md-preview" dir="ltr" style={{ fontSize: 12 }}>
              {this.state.message}
            </pre>
          )}
          <div>
            <button
              type="button"
              className="btn btn-signal"
              onClick={() => window.location.reload()}
            >
              Reload Portfolio
            </button>
          </div>
        </div>
      </div>
    );
  }
}
