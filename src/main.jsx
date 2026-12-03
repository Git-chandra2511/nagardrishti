import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'leaflet/dist/leaflet.css'
import './index.css'
import { LanguageProvider } from './i18n'

// Start in the user's saved theme; App keeps it synchronized after mount.
if (typeof document !== 'undefined') {
  const savedTheme = localStorage.getItem('nagar_drishti_theme') || 'light'
  document.body.classList.toggle('light-theme', savedTheme === 'light')
  document.documentElement.setAttribute('data-theme', savedTheme)
}
import App from './App'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
