import { useEffect, useRef, useState } from 'react'
import { DOWNLOAD_URL } from '../links.js'

// On the docs and changelog pages, section links point back to the home page
export default function Nav({ home = true }) {
  const to = (hash) => (home ? hash : `/${hash}`)
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false) // the phone menu
  const menuRef = useRef(null)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The phone menu closes on a tap outside it, on Escape, or on scrolling away
  useEffect(() => {
    if (!menu) return
    const outside = (e) => menuRef.current && !menuRef.current.contains(e.target) && setMenu(false)
    const key = (e) => e.key === 'Escape' && setMenu(false)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', key)
    }
  }, [menu])

  const links = [
    { href: to('#how'), label: 'How it works' },
    { href: '/docs/', label: 'Docs' },
    { href: '/changelog/', label: 'Changelog' },
    { href: to('#faq'), label: 'Questions' }
  ]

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
        {links.map((l) => (
          <a key={l.label} className="nav-link" href={l.href}>
            {l.label}
          </a>
        ))}
        <a className="nav-cta" href={DOWNLOAD_URL}>Download</a>
        {/* Phones: the links live behind this button */}
        <div className="nav-menu" ref={menuRef}>
          <button
            className="nav-menu-btn"
            aria-label={menu ? 'Close the menu' : 'Open the menu'}
            aria-expanded={menu}
            aria-controls="nav-menu-list"
            onClick={() => setMenu(!menu)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {menu ? (
                <path d="M4.5 4.5l9 9M13.5 4.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3 5.5h12M3 9h12M3 12.5h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
          {menu && (
            <div className="nav-menu-list" id="nav-menu-list">
              {links.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setMenu(false)}>
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}
