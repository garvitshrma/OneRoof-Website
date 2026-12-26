import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// A miniature of the real OneRoof app. `step` comes from the scroll position:
// 0 pick folder, 1 push to GitHub, 2 deploy to Vercel, 3 every push auto-deploys.
const STAGE_W = 760
const STAGE_H = 430

const NODES = {
  code: { x: 40, y: 180, color: 'var(--code)', label: 'Code' },
  github: { x: 275, y: 70, color: 'var(--github)', label: 'GitHub' },
  vercel: { x: 510, y: 200, color: 'var(--vercel)', label: 'Vercel' }
}
const NODE_W = 210
const NODE_H = 118

const out = (n) => [NODES[n].x + NODE_W, NODES[n].y + NODE_H / 2]
const inn = (n) => [NODES[n].x, NODES[n].y + NODE_H / 2]
const curve = ([x1, y1], [x2, y2]) => {
  const mx = (x1 + x2) / 2
  return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`
}

// Little timed sequence of status lines inside a step
function useSequence(active, lines, every = 800) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!active) {
      setI(0)
      return
    }
    setI(0)
    const id = setInterval(() => setI((v) => Math.min(v + 1, lines.length - 1)), every)
    return () => clearInterval(id)
  }, [active, lines.length, every])
  return lines[i]
}

function Node({ id, focus, children }) {
  const n = NODES[id]
  return (
    <div
      className={`demo-node ${focus ? 'is-focus' : ''}`}
      style={{ left: n.x, top: n.y, width: NODE_W, '--c': n.color }}
    >
      {id !== 'code' && <span className="demo-handle l" />}
      <div className="demo-node-head">{n.label}</div>
      <div className="demo-node-body">
        <AnimatePresence mode="wait">
          <motion.div
            key={typeof children === 'string' ? children : JSON.stringify(children?.key ?? '')}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
      {id !== 'vercel' && <span className="demo-handle r" />}
    </div>
  )
}

const Status = ({ kind, children }) => <div className={`demo-status ${kind ?? ''}`}>{children}</div>

export default function CanvasDemo({ step }) {
  const wrapRef = useRef(null)
  const [scale, setScale] = useState(1)

  // Scale the fixed-size stage to fit whatever width it's given (phones too)
  useLayoutEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / STAGE_W)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const pushLine = useSequence(step === 1, ['Creating the repo…', 'Saving 24 files…', 'Uploading…', 'done'])
  const deployLine = useSequence(step === 2, ['Waiting in line…', 'Building your site…', 'Going live…', 'done'], 900)
  const autoLine = useSequence(step === 3, ['You pushed a change', 'Deploying your latest push…', 'done'], 1100)

  const pushed = step > 1 || pushLine === 'done'
  const live = step > 2 || deployLine === 'done'

  return (
    <div className="demo-wrap" ref={wrapRef} style={{ height: STAGE_H * scale + 38 }}>
      <div className="demo-app" style={{ width: STAGE_W, transform: `scale(${scale})` }}>
        <div className="demo-bar">
          <i />
          <i />
          <i />
          <b>OneRoof</b>
        </div>
        <div className="demo-stage" style={{ height: STAGE_H }}>
          <svg className="demo-wires" width={STAGE_W} height={STAGE_H}>
            <motion.path
              d={curve(out('code'), inn('github'))}
              className={`demo-wire ${pushed ? 'is-live' : ''}`}
              initial={false}
              animate={{ pathLength: step >= 1 ? 1 : 0 }}
              transition={{ duration: 0.8, ease: [0.6, 0, 0.25, 1] }}
            />
            <motion.path
              d={curve(out('github'), inn('vercel'))}
              className={`demo-wire ${live ? 'is-live' : ''}`}
              initial={false}
              animate={{ pathLength: step >= 2 ? 1 : 0 }}
              transition={{ duration: 0.8, ease: [0.6, 0, 0.25, 1] }}
            />
          </svg>

          <Node id="code" focus={step === 0}>
            {step === 0 ? (
              <div key="pick">
                <div className="demo-title">my-app</div>
                <div className="demo-sub">C:\Projects\my-app</div>
                <Status>Not on GitHub yet</Status>
              </div>
            ) : (
              <div key="tracked">
                <div className="demo-title">my-app</div>
                <div className="demo-sub">C:\Projects\my-app</div>
                <Status kind="ok">Tracked with git</Status>
              </div>
            )}
          </Node>

          <Node id="github" focus={step === 1}>
            {step === 0 ? (
              <div key="idle">
                <div className="demo-sub">Signed in as you</div>
                <Status>Connect a Code block</Status>
              </div>
            ) : !pushed ? (
              <div key={'push-' + pushLine}>
                <div className="demo-title">my-app</div>
                <div className="demo-sub">Private repo</div>
                <Status kind="busy">{pushLine}</Status>
              </div>
            ) : (
              <div key="pushed">
                <div className="demo-title">my-app</div>
                <div className="demo-sub">github.com/you/my-app</div>
                <Status kind="ok">{step === 3 ? 'Pushed 1 file' : 'Pushed 24 files'}</Status>
              </div>
            )}
          </Node>

          <Node id="vercel" focus={step >= 2}>
            {step < 2 ? (
              <div key="wait">
                <div className="demo-sub">Signed in as you</div>
                <Status>Push to GitHub first</Status>
              </div>
            ) : step === 2 && !live ? (
              <div key={'dep-' + deployLine}>
                <div className="demo-title">my-app</div>
                <div className="demo-sub">Project name</div>
                <Status kind="busy">{deployLine}</Status>
              </div>
            ) : step === 3 && autoLine !== 'done' ? (
              <div key={'auto-' + autoLine}>
                <div className="demo-url">my-app.vercel.app</div>
                <Status kind="busy">{autoLine}</Status>
              </div>
            ) : (
              <div key="live">
                <div className="demo-url">my-app.vercel.app</div>
                <Status kind="ok">Live · updated just now</Status>
              </div>
            )}
          </Node>
        </div>
      </div>
    </div>
  )
}
