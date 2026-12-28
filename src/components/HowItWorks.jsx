import { motion, useScroll, useMotionValueEvent } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import CanvasDemo from './CanvasDemo.jsx'
import usePhone from './usePhone.js'

const STEPS = [
  { title: 'Pick your folder', text: 'Any project, whatever wrote it. oneroof checks whether it is tracked and notices if it moves.' },
  { title: 'Push to GitHub', text: 'Sign in once. oneroof creates the repo, keeps your .env out of it and pushes your code.' },
  { title: 'Go live on Vercel', text: 'One click to deploy your site. You watch the build on the canvas, and see the error right there if one breaks.' },
  { title: 'Add a backend on Render', text: "Draw a line from GitHub to Render. oneroof sets up your backend on Render's free plan; you approve it once." },
  { title: 'Keep your keys in sync', text: 'The Secrets block reads your .env and sends the keys to Render or Vercel in one click.' },
  { title: 'Wire them together', text: 'Draw a line from Render to Vercel and your site knows where its backend is. Every push after that goes live by itself.' }
]

export default function HowItWorks() {
  const ref = useRef(null)
  const [step, setStep] = useState(0)
  const phone = usePhone()
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(0) // bumps when a step is tapped, restarting the timer
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // Computers: scroll position picks the step (the section is tall, the content stays pinned)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (phone) return
    setStep(Math.min(STEPS.length - 1, Math.floor(v * STEPS.length * 0.999)))
  })

  // Phones: no long pinned scroll. The steps play by themselves while the
  // section is on screen, and a tap picks one.
  useEffect(() => {
    if (!phone || !ref.current) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [phone])
  useEffect(() => {
    if (!phone || !visible) return
    const id = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 3600)
    return () => clearInterval(id)
  }, [phone, visible, paused])

  return (
    <section
      className={`how${phone ? ' how--phone' : ''}`}
      id="how"
      ref={ref}
      style={phone ? undefined : { height: `${STEPS.length * 70 + 40}vh` }}
    >
      <div className="how-sticky">
        <div className="how-text">
          <p className="eyebrow">how it works</p>
          <h2>
            One canvas,
            <br />
            the whole trip.
          </h2>
          <ol className="how-steps">
            {STEPS.map((s, k) => (
              <li
                key={s.title}
                className={k === step ? 'is-active' : k < step ? 'is-done' : ''}
                onClick={
                  phone
                    ? () => {
                        setStep(k)
                        setPaused((n) => n + 1)
                      }
                    : undefined
                }
              >
                <span className="how-num">{String(k + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{s.title}</h3>
                  <motion.p
                    initial={false}
                    animate={{ height: k === step ? 'auto' : 0, opacity: k === step ? 1 : 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    {s.text}
                  </motion.p>
                </div>
              </li>
            ))}
          </ol>
          <div className="how-progress" aria-hidden="true">
            {phone ? (
              <motion.span animate={{ scaleX: (step + 1) / STEPS.length }} transition={{ duration: 0.4 }} />
            ) : (
              <motion.span style={{ scaleX: scrollYProgress }} />
            )}
          </div>
        </div>
        <div className="how-demo">
          <CanvasDemo step={step} />
        </div>
      </div>
    </section>
  )
}
