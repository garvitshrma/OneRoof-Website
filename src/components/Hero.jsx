import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import Rooftops from './Rooftops.jsx'
import { DOWNLOAD_URL, RELEASES_URL } from '../links.js'

export default function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // The town sinks slowly as you scroll (parallax); the card lifts away a little faster
  const townY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160])
  const cardY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60])

  return (
    <section className="hero" id="top" ref={ref}>
      <motion.div className="hero-town" style={{ y: townY }}>
        <Rooftops className="town" seed={11} />
      </motion.div>

      <motion.div
        className="hero-card"
        style={{ y: cardY }}
        initial={reduce ? false : { opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: 0.15 }}
      >
        <motion.div
          className="hero-mascot"
          animate={reduce ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="logo-tile" aria-hidden="true">
            <svg width="34" height="34" viewBox="0 0 20 20">
              <path d="M2.5 10.5 10 4l7.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5.5 9.5v6h9v-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
            </svg>
          </span>
        </motion.div>
        <a className="hero-new" href={RELEASES_URL}>
          New in 1.1: backends on Render, synced keys, and an AI that asks first
        </a>
        <h1>
          Everything after the code, under one roof.
        </h1>
        <p className="hero-sub">
          oneroof is a canvas where your code, GitHub, Vercel and Render are blocks. Drag a line,
          click once, and your app is live, frontend and backend. No terminals, no dashboards.
        </p>
        <div className="hero-actions">
          <a className="btn btn-outline" href="#how">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M6.5 5.2v5.6L11 8 6.5 5.2Z" fill="currentColor" />
            </svg>
            See it work
          </a>
          <a className="btn btn-primary" href={DOWNLOAD_URL}>
            Download for Windows
          </a>
        </div>
        <p className="hero-note">
          Free during early access. It runs on your machine, with your own GitHub, Vercel and Render
          accounts.
        </p>
      </motion.div>

      <a className="scroll-hint" href="#meet">
        Learn more
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </a>
    </section>
  )
}
