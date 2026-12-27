import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import DocsPage from './pages/DocsPage.jsx'
import './styles.css'
import './pages.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DocsPage />
  </StrictMode>
)
