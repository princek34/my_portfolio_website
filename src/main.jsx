import React, { Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import './styles/index.css'

const rootElement =
  typeof document !== 'undefined'
    ? document.getElementById('root')
    : null

const App = React.lazy(() => import('./App.jsx'))

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <Suspense
        fallback={
          <div
            style={{
              height: '100vh',
              display: 'grid',
              placeItems: 'center',
              background: '#050816',
              color: '#ffffff',
              fontSize: '1rem',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Loading Portfolio...
          </div>
        }
      >
        <App />
      </Suspense>
    </React.StrictMode>
  )
}