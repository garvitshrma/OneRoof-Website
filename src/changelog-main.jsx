import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ChangelogPage from './pages/ChangelogPage.jsx'
import './styles.css'
import './pages.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChangelogPage />
  </StrictMode>
)
