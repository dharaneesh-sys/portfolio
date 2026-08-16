import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './App.css'

// Dev-only tooling — never ships to production (import.meta.env.DEV is
// statically replaced with false at build time, so this branch is
// dead-code-eliminated from the production bundle).
if (import.meta.env.DEV) {
  void import('react-grab')
  // react-scan must initialize before React renders to catch the first render
  const { scan } = await import('react-scan')
  scan()
  void import('react-doctor')
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
