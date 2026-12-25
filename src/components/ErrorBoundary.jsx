import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
            textAlign: 'center',
            background: '#000000',
            color: '#f5f5f5',
          }}
        >
          <div>
            <h1 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>Something went wrong.</h1>
            <p style={{ color: '#b4b6bc', marginBottom: '20px', fontSize: '0.95rem' }}>
              Please reload the page to try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-sharp btn-sharp--white"
            >
              Reload Page
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
