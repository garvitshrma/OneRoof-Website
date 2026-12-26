import { motion } from 'motion/react'
import { TerminalDoodle, KeyDoodle, CloudDoodle, EyeDoodle, RetryDoodle, HouseDoodle } from './Doodles.jsx'

const FEATURES = [
  { Icon: TerminalDoodle, title: 'No terminal, ever', text: 'git init, commits, remotes and pushes happen behind one button.' },
  { Icon: KeyDoodle, title: 'Secrets stay secret', text: '.env files never reach GitHub, and your tokens are stored encrypted on your computer.' },
  { Icon: CloudDoodle, title: 'Sign in once', text: "GitHub and Vercel sign-ins happen on their own pages, inside oneroof's window." },
  { Icon: EyeDoodle, title: 'See every build', text: 'Live status on the canvas, and the log lines that matter when something breaks.' },
  { Icon: RetryDoodle, title: 'Safe to click again', text: 'A failed push or deploy can simply be retried. Nothing gets duplicated or overwritten.' },
  { Icon: HouseDoodle, title: 'Your machine, your accounts', text: 'oneroof runs locally and uses your own free GitHub and Vercel accounts. No middleman.' }
]

export default function Features() {
  return (
    <section className="why" id="why">
      <p className="eyebrow">why oneroof</p>
      <h2>
        As simple as dragging a line.
        <br />
        <span className="soft">As real as a production deploy.</span>
      </h2>
      <div className="why-grid">
        {FEATURES.map(({ Icon, title, text }, k) => (
          <motion.article
            key={title}
            className="why-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: (k % 3) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="why-icon">
              <Icon size={46} />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
