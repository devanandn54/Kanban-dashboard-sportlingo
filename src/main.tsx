import React from 'react'
import ReactDOM from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: '#1e1e2e',
          color: '#e8e8f0',
          border: '1px solid rgba(255,255,255,0.1)',
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '0.875rem',
        },
      }}
    />
  </React.StrictMode>,
)
