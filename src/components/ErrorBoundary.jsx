import { Component } from 'react';

/** Keeps one broken section from taking the whole page down. */
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error(`[${this.props.name ?? 'Section'}] failed to render`, error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div
        role="alert"
        className="container"
        style={{
          margin: '4rem auto',
          padding: '2rem',
          borderRadius: 'var(--radius-m)',
          border: '1.5px dashed var(--line-strong)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.9rem',
        }}
      >
        <p>
          The “{this.props.name}” section hit a snag.{' '}
          <button type="button" style={{ textDecoration: 'underline' }} onClick={() => this.setState({ error: null })}>
            Try again
          </button>
        </p>
      </div>
    );
  }
}
