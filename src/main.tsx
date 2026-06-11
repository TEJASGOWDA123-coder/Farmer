import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ fontFamily: 'sans-serif', padding: '2rem', color: '#333' }}>
          <h2 style={{ color: '#dc2626' }}>⚠ Application Error</h2>
          <pre style={{ background: '#fee2e2', padding: '1rem', borderRadius: '8px', overflowX: 'auto', whiteSpace: 'pre-wrap' }}>
            {String(this.state.error)}
          </pre>
          <p style={{ marginTop: '1rem', color: '#64748b' }}>Check the browser console (F12) for more details.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.getElementById('root');
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>
  );
}
