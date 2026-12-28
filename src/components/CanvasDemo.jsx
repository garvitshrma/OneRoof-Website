import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import usePhone from './usePhone.js'

// A miniature of the real oneroof app. `step` comes from the scroll position:
// 0 folder, 1 GitHub, 2 Vercel, 3 Render backend, 4 keys, 5 wire site to backend
const STAGE_W = 800
const STAGE_H = 540
const NODE_W = 200
const NODE_H = 118

const NODES = {
  code: { x: 20, y: 220, color: 'var(--code)', label: 'Code', l: false, r: true },
  github: { x: 290, y: 40, color: 'var(--github)', label: 'GitHub', l: true, r: true },
  secrets: { x: 290, y: 380, color: 'var(--secrets)', label: 'Secrets', l: true, r: true },
  vercel: { x: 570, y: 40, color: 'var(--vercel)', label: 'Vercel', l: true, r: false },
  render: { x: 570, y: 290, color: 'var(--render)', label: 'Render', l: true, r: false }
}

const out = (n) => [NODES[n].x + NODE_W, NODES[n].y + NODE_H / 2]
const inn = (n) => [NODES[n].x, NODES[n].y + NODE_H / 2]
const curve = ([x1, y1], [x2, y2]) => {
  const mx = (x1 + x2) / 2
  return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`
}
// Backend to website: a short vertical link from Render up to Vercel
const UP_X = NODES.render.x + NODE_W / 2
const UP = `M${UP_X},${NODES.render.y} L${UP_X},${NODES.vercel.y + NODE_H}`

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
      {n.l && <span className="demo-handle l" />}
      <div className="demo-node-head">{n.label}</div>
      <div className="demo-node-body">
        <AnimatePresence mode="wait">
          <motion.div
            key={children?.key ?? 'x'}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
      {n.r && <span className="demo-handle r" />}
    </div>
  )
}

const Status = ({ kind, children }) => <div className={`demo-status ${kind ?? ''}`}>{children}</div>

function Wire({ d, show, live, dashed }) {
  return (
    <motion.path
      d={d}
      className={`demo-wire ${live ? 'is-live' : ''} ${dashed ? 'is-dashed' : ''}`}
      initial={false}
      animate={{ pathLength: show ? 1 : 0, opacity: show ? 1 : 0 }}
      transition={{ duration: 0.8, ease: [0.6, 0, 0.25, 1] }}
    />
  )
}

const KEYS = ['HELLO_MESSAGE', 'DATABASE_URL', 'STRIPE_KEY']

// The block each step is about: on phones the canvas slides to it
const FOCUS = ['code', 'github', 'vercel', 'render', 'secrets', 'vercel']
const PHONE_MIN_SCALE = 0.62 // below this the labels get too small to read

export default function CanvasDemo({ step }) {
  const wrapRef = useRef(null)
  const [scale, setScale] = useState(1)
  const phone = usePhone()

  // Scale the fixed-size stage to fit its width. Phones keep it readable
  // instead: a bit bigger than fits, and it slides sideways to the step
  useLayoutEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => {
      const fit = Math.min(1, e.contentRect.width / STAGE_W)
      setScale(phone ? Math.max(PHONE_MIN_SCALE, fit) : fit)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [phone])

  useEffect(() => {
    const el = wrapRef.current
    if (!phone || !el) return
    const n = NODES[FOCUS[step] ?? 'code']
    const left = (n.x + NODE_W / 2) * scale - el.clientWidth / 2
    el.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
  }, [phone, step, scale])

  const pushLine = useSequence(step === 1, ['Creating the repo…', 'Saving 24 files…', 'Uploading…', 'done'])
  const deployLine = useSequence(step === 2, ['Waiting in line…', 'Building your site…', 'Going live…', 'done'], 900)
  const renderLine = useSequence(
    step === 3,
    ['Writing render.yaml…', 'Approve it in your browser', 'Building your backend…', 'done'],
    1000
  )
  const keysLine = useSequence(step === 4, ['Reading your .env…', 'Saving 3 keys on Render…', 'done'], 1000)
  const wireLine = useSequence(step === 5, ['Connecting the backend…', 'Deploying your site…', 'done'], 1000)

  const pushed = step > 1 || pushLine === 'done'
  const siteLive = step > 2 || deployLine === 'done'
  const backendLive = step > 3 || renderLine === 'done'
  const keysSynced = step > 4 || keysLine === 'done'
  const wired = step === 5 && wireLine === 'done'

  return (
    <div
      className={`demo-wrap${phone ? ' demo-wrap--pan' : ''}`}
      ref={wrapRef}
      style={{ height: STAGE_H * scale + 38 }}
    >
      <div
        className="demo-app"
        style={{
          width: STAGE_W,
          transform: `scale(${scale})`,
          // take up only the scaled size, so the phone version can slide
          marginRight: STAGE_W * scale - STAGE_W
        }}
      >
        <div className="demo-bar">
          <span className="logo-tile logo-tile--xs" aria-hidden="true" />
          <b>my-app</b>
          <span className="demo-saved">Saved</span>
          <span className="demo-win" aria-hidden="true">
            <i>–</i>
            <i>□</i>
            <i>×</i>
          </span>
        </div>
        <div className="demo-stage" style={{ height: STAGE_H }}>
          <svg className="demo-wires" width={STAGE_W} height={STAGE_H}>
            <Wire d={curve(out('code'), inn('github'))} show={step >= 1} live={pushed} />
            <Wire d={curve(out('github'), inn('vercel'))} show={step >= 2} live={siteLive} />
            <Wire d={curve(out('github'), inn('render'))} show={step >= 3} live={backendLive} />
            <Wire d={curve(out('code'), inn('secrets'))} show={step >= 4} live={keysSynced} />
            <Wire d={curve(out('secrets'), inn('render'))} show={step >= 4} live={keysSynced} />
            <Wire d={UP} show={step >= 5} live={wired} dashed={!wired} />
            {step >= 5 && (
              <text className="demo-wire-label" x={UP_X + 10} y={(NODES.vercel.y + NODE_H + NODES.render.y) / 2 + 4}>
                /api
              </text>
            )}
          </svg>

          <Node id="code" focus={step === 0}>
            <div key={step === 0 ? 'pick' : 'tracked'}>
              <div className="demo-title">my-app</div>
              <div className="demo-sub">C:\Projects\my-app</div>
              {step === 0 ? <Status>Not on GitHub yet</Status> : <Status kind="ok">Tracked with git</Status>}
            </div>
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
                <Status kind="ok">Pushed 24 files</Status>
              </div>
            )}
          </Node>

          <Node id="vercel" focus={step === 2 || step === 5}>
            {step < 2 ? (
              <div key="wait">
                <div className="demo-sub">Your website</div>
                <Status>Push to GitHub first</Status>
              </div>
            ) : step === 2 && !siteLive ? (
              <div key={'dep-' + deployLine}>
                <div className="demo-title">my-app</div>
                <div className="demo-sub">Project name</div>
                <Status kind="busy">{deployLine}</Status>
              </div>
            ) : step === 5 && !wired ? (
              <div key={'wire-' + wireLine}>
                <div className="demo-url">my-app.vercel.app</div>
                <Status kind="busy">{wireLine}</Status>
              </div>
            ) : (
              <div key={wired ? 'wired' : 'live'}>
                <div className="demo-url">my-app.vercel.app</div>
                <Status kind="ok">Live · updated just now</Status>
                {wired && <div className="demo-sub">Backend connected via /api</div>}
              </div>
            )}
          </Node>

          <Node id="render" focus={step === 3}>
            {step < 3 ? (
              <div key="wait">
                <div className="demo-sub">Your backend, free plan</div>
                <Status>Connect a GitHub block</Status>
              </div>
            ) : !backendLive ? (
              <div key={'render-' + renderLine}>
                <div className="demo-title">my-app-api</div>
                <div className="demo-sub">Node, from backend/</div>
                <Status kind="busy">{renderLine}</Status>
              </div>
            ) : (
              <div key="up">
                <div className="demo-url">my-app-api.onrender.com</div>
                <Status kind="ok">Live · updated just now</Status>
              </div>
            )}
          </Node>

          <Node id="secrets" focus={step === 4}>
            <div key={keysSynced ? 'synced' : step === 4 ? 'k-' + keysLine : 'idle'}>
              {KEYS.map((k) => (
                <div key={k} className={`demo-key ${keysSynced ? 'is-on' : ''}`}>
                  {k}
                </div>
              ))}
              {step === 4 && !keysSynced && <Status kind="busy">{keysLine}</Status>}
            </div>
          </Node>
        </div>
      </div>
    </div>
  )
}
