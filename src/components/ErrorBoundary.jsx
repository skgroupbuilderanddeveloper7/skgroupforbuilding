import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error(error, info); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div style={{ minHeight: '100vh', background: '#06152F', color: '#fff', padding: '4rem 1.5rem', fontFamily: 'sans-serif' }}>
        <h1 style={{ color: '#C49A35', fontSize: '1.8rem' }}>Something went wrong</h1>
        <p style={{ marginTop: '1rem', opacity: 0.8 }}>Please refresh the page. If it continues, contact S.K. Group on +91 8400616462.</p>
        <pre style={{ marginTop: '1.5rem', whiteSpace: 'pre-wrap', fontSize: '0.8rem', opacity: 0.6 }}>{String(this.state.error?.message || this.state.error)}</pre>
      </div>
    );
  }
}
