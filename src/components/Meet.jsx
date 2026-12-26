import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { FolderDoodle, RocketDoodle, LaptopDoodle } from './Doodles.jsx'

// Each word darkens as it scrolls into place, like reading along.
function Word({ children, range, progress }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

const LINE = [
  'Build',
  'it',
  { doodle: FolderDoodle },
  'anywhere.',
  'Ship',
  'it',
  'from',
  { doodle: RocketDoodle },
  'one',
  'canvas.'
]

export default function Meet() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'start 0.25'] })
  const words = LINE.filter((w) => typeof w === 'string').length
  let i = 0

  return (
    <section className="meet" id="meet" ref={ref}>
      <p className="eyebrow">meet oneroof</p>
      <h2 className="meet-title">
        {LINE.map((item, k) => {
          if (typeof item !== 'string') {
            const Doodle = item.doodle
            return (
              <motion.span
                key={k}
                className="inline-doodle"
                initial={{ rotate: -8, scale: 0.6, opacity: 0 }}
                whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 * k }}
              >
                <Doodle size={78} />
              </motion.span>
            )
          }
          const start = i / words
          i++
          return (
            <Word key={k} progress={scrollYProgress} range={[start, Math.min(1, start + 1.6 / words)]}>
              {item}
            </Word>
          )
        })}
      </h2>
      <div className="meet-body">
        <p>
          Cursor, Claude or Lovable wrote your app in an afternoon. Then came the repo, the keys, the
          deploy settings and the logs nobody explains. oneroof turns all of that into blocks on a
          canvas, so going live takes a minute instead of a weekend.
        </p>
        <motion.div
          className="meet-laptop"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <LaptopDoodle size={150} />
        </motion.div>
      </div>
    </section>
  )
}
