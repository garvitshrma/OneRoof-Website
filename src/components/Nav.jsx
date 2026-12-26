import { useEffect, useState } from 'react'
import { DOWNLOAD_URL } from '../links.js'

export default function Nav() {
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
        <a className="nav-logo" href="#top">oneroof</a>
        <a href="#how">How it works</a>
        <a href="#why">Why</a>
        <a href="#faq">Questions</a>
        <a className="nav-cta" href={DOWNLOAD_URL}>Download</a>
      </nav>
    </header>
  )
}
