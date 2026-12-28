import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/globals.css'
import App from './App.jsx'

// Keep direct requests for generated reading files on their canonical app route.
const { pathname, search, hash } = window.location
if (pathname.endsWith('.html') && document.querySelector('.reading-page')) {
  const route = pathname.replace(/(?:\/index)?\.html$/, '') || '/'
  window.history.replaceState(window.history.state, '', route + search + hash)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
