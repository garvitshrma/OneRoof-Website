import { motion } from 'motion/react'
import Rooftops from './Rooftops.jsx'
import { DOWNLOAD_URL } from '../links.js'

export default function Cta() {
  return (
    <section className="cta" id="download">
      <motion.div
        className="cta-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <h2>Put your app under one roof.</h2>
        <p>Free during early access. Windows 10 and 11, with macOS and Linux on the way.</p>
        <p className="cta-fine">
          oneroof isn't code-signed yet, so Windows may show a warning. Click <b>More info</b>, then{' '}
          <b>Run anyway</b>.
        </p>
        <a className="btn btn-primary btn-lg" href={DOWNLOAD_URL}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M3 5.5 10.5 4.4v7.1H3V5.5Zm8.5-1.2L21 3v8.5h-9.5V4.3ZM3 12.5h7.5v7.1L3 18.5v-6Zm8.5 0H21V21l-9.5-1.3v-7.2Z" />
          </svg>
          Download for Windows
        </a>
        <div className="cta-town">
          <Rooftops seed={29} height={260} rowGap={120} />
        </div>
      </motion.div>
    </section>
  )
}
