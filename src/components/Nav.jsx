import { useEffect, useState } from 'react'
import { DOWNLOAD_URL } from '../links.js'

// On the docs and changelog pages, section links point back to the home page
export default function Nav({ home = true }) {
  const to = (hash) => (home ? hash : `/${hash}`)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="nav-pill" aria-label="Main">
        <a className="nav-logo" href={home ? '#top' : '/'}>
          <span className="logo-tile logo-tile--sm" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 20 20">
              <path d="M2.5 11 10 4.5l7.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          oneroof
        </a>
        <a href={to('#how')}>How it works</a>
        <a href="/docs/">Docs</a>
        <a href="/changelog/">Changelog</a>
        <a href={to('#faq')}>Questions</a>
        <a className="nav-cta" href={DOWNLOAD_URL}>Download</a>
      </nav>
    </header>
  )
}
