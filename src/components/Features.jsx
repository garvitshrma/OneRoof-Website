import { motion } from 'motion/react'
import { TerminalDoodle, KeyDoodle, CloudDoodle, EyeDoodle, RetryDoodle, RocketDoodle } from './Doodles.jsx'

const FEATURES = [
  { Icon: TerminalDoodle, title: 'No terminal, ever', text: 'git init, commits, remotes and pushes happen behind one button. Write a commit message if you like.' },
  { Icon: KeyDoodle, title: 'Keys where they belong', text: "See every key in your .env and send it to Vercel or Render in one click. oneroof warns you before a secret ends up public." },
  { Icon: CloudDoodle, title: 'Frontend meets backend', text: "Run your backend on Render's free plan, then draw a line to your site. oneroof wires them together, no CORS headaches." },
  { Icon: RocketDoodle, title: 'An AI that asks first', text: 'Say what you want. It draws the plan on the canvas as see-through blocks, and nothing runs until you approve.' },
  { Icon: EyeDoodle, title: 'See every build', text: 'Live status for Vercel and Render on the canvas, and the log lines that matter when something breaks.' },
  { Icon: RetryDoodle, title: 'Undo anything', text: 'Every change on the canvas, even a whole AI plan, is one Ctrl+Z away. Failed pushes and deploys can simply be retried.' }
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
            <div className={`why-icon tile-${k % 5}`}>
              <Icon size={34} />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
