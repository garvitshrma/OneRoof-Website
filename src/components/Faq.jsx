import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

const QUESTIONS = [
  { q: 'What is oneroof?', a: 'A desktop app with an infinite canvas. Each service you use, like your code folder, GitHub and Vercel, is a block. Connect the blocks and oneroof does the real work: creating repos, pushing code and deploying.' },
  { q: 'Do I need to know git or the terminal?', a: 'No. oneroof sets up git, writes a safe .gitignore and pushes for you. You never type a command.' },
  { q: 'Where do my passwords and keys go?', a: "You sign in on GitHub's and Vercel's own pages. oneroof keeps the resulting tokens encrypted on your computer and never sends them anywhere else." },
  { q: 'Does it work with code an AI wrote?', a: "That's exactly who it's for. oneroof doesn't care which tool made your project. If it's a folder, it can go live." },
  { q: 'What does it cost?', a: 'Nothing during early access. You use your own free GitHub and Vercel accounts.' },
  { q: "What's coming next?", a: 'Environment variables, Supabase, Google sign-in, more blocks, and an AI assistant that wires the canvas for you.' }
]

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq" id="faq">
      <div className="faq-head">
        <p className="eyebrow">questions</p>
        <h2>Fair questions.</h2>
      </div>
      <div className="faq-list">
        {QUESTIONS.map(({ q, a }, k) => {
          const isOpen = open === k
          return (
            <div key={q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
              <button
                className="faq-q"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : k)}
              >
                <span className="faq-num">{String(k + 1).padStart(2, '0')}</span>
                <span className="faq-text">{q}</span>
                <span className="faq-icon" aria-hidden="true" />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="faq-a"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    <p>{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
