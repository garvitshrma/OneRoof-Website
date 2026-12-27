import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

const QUESTIONS = [
  { q: 'What is oneroof?', a: 'A desktop app with an infinite canvas. Each part of your app, like your code folder, GitHub, Vercel, Render and your keys, is a block. Connect the blocks and oneroof does the real work: creating repos, pushing code, deploying your site and your backend, and keeping your keys in sync.' },
  { q: 'Do I need to know git or the terminal?', a: 'No. oneroof sets up git, writes a safe .gitignore and pushes for you. You never type a command.' },
  { q: 'Where do my passwords and keys go?', a: "You sign in on GitHub's and Vercel's own pages, and paste your Render and AI keys into oneroof. Everything is stored encrypted on your computer and only ever sent to the service it belongs to." },
  { q: 'Will the AI change things without asking?', a: 'Only if you let it. By default it shows its plan as see-through blocks and waits for your approval. You choose how much it can do on its own: Plan only, Ask first, Auto canvas or Full auto. Deleting keys or making a repo public always asks.' },
  { q: 'Does it work with code an AI wrote?', a: "That's exactly who it's for. oneroof doesn't care which tool made your project. If it's a folder, it can go live." },
  { q: 'What does it cost?', a: "Nothing during early access. You use your own free GitHub, Vercel and Render accounts, and the AI runs on your own key. Groq, for example, has a free tier." },
  { q: "What's coming next?", a: 'Supabase, Google sign-in, custom domains, deploy history with rollback, and versions for macOS and Linux.' }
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
