// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import './styles/index.css'

// const rootElement = typeof document !== 'undefined' ? document.getElementById('root') : null

// if (rootElement) {
//   import('./App.jsx').then(({ default: App }) => {
//     ReactDOM.createRoot(rootElement).render(
//       <React.StrictMode>
//         <App />
//       </React.StrictMode>,
//     )
//   })
// }
import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles/index.css'

const rootElement = typeof document !== 'undefined' ? document.getElementById('root') : null

if (rootElement) {
  import('./App.jsx').then(({ default: App }) => {
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
  })
}