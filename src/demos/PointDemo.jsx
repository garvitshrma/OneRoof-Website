import { Stage, Cursor, useScript, typing } from './engine.jsx'
import PreviewFrame from './PreviewFrame.jsx'
import SampleSite from './SampleSite.jsx'

// Point and change: circle the button, say the change, Claude makes it while
// you stay on the page. The drawing layer is oneroof's own (point-page.ts).

const W = 820
const H = 560
const POINT_BTN = { x: 586, y: 29 } // the pen in the preview's bar
const BTN = { x: 58, y: 380, w: 160, h: 44 } // "Get early access" on the page (stage coordinates)
const AREA = { x: 13, y: 105, h: 442 }
const ASK = { w: 340, h: 86 } // the question box, as point-page.ts sizes it // where the page starts inside the stage

// A hand-drawn loop around the button: an ellipse with a little wobble that
// overshoots where it started, like a real circle drawn with a mouse
const LOOP = (() => {
  const cx = BTN.x + BTN.w / 2
  const cy = BTN.y + BTN.h / 2
  const rx = BTN.w / 2 + 26
  const ry = BTN.h / 2 + 20
  const pts = []
  const n = 46
  for (let i = 0; i <= n; i++) {
    const t = -Math.PI * 0.62 + (i / n) * Math.PI * 2.14
    const wob = 1 + Math.sin(i * 0.7) * 0.035
    pts.push([cx + Math.cos(t) * rx * wob, cy + Math.sin(t) * ry * wob + (i / n) * 5])
  }
  return pts
})()
const LOOP_D = 'M' + LOOP.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L')
const LOOP_BOX = (() => {
  const xs = LOOP.map((p) => p[0])
  const ys = LOOP.map((p) => p[1])
  return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) }
})()

const REQUEST = 'Make this button bigger and make it glow'
const DRAW_AT = 1900
const DRAW_EVERY = 30

const SCRIPT = [
  [500, { cx: POINT_BTN.x, cy: POINT_BTN.y, speed: 900 }],
  [1500, { down: true }],
  [1650, { down: false, pointing: true }],
  [1700, { cx: LOOP[0][0], cy: LOOP[0][1], speed: 450 }],
  // Draw: the pointer follows the loop and the line follows the pointer
  ...LOOP.map(([x, y], i) => [DRAW_AT + 250 + i * DRAW_EVERY, { cx: x, cy: y, speed: DRAW_EVERY, drawn: (i + 1) / LOOP.length, down: true }]),
  [DRAW_AT + 300 + LOOP.length * DRAW_EVERY, { down: false, closed: true }],
  [DRAW_AT + 500 + LOOP.length * DRAW_EVERY, { ask: true, cx: LOOP_BOX.x + LOOP_BOX.w + 150, cy: LOOP_BOX.y + 10, speed: 500 }],
  ...typing(DRAW_AT + 1000 + LOOP.length * DRAW_EVERY, 'typed', REQUEST, 42),
  // Send: the box goes, the circle fades, the bubble follows the pointer
  [5900, { ask: false, pointing: false, sent: true, buddy: true }],
  [6300, { cx: 470, cy: 300, speed: 1400 }],
  [7800, { cx: 560, cy: 250, speed: 1300 }],
  [9200, { cx: 500, cy: 330, speed: 1200 }],
  [10400, { buddy: false, sent: false, drawn: 0, closed: false, done: true, toast: true }],
  [13200, { toast: false }]
]

const INITIAL = { cx: 640, cy: 420, speed: 700, down: false, pointing: false, drawn: 0, closed: false, ask: false, typed: '', sent: false, buddy: false, done: false, toast: false }

export default function PointDemo() {
  return (
    <Stage width={W} height={H} label="Point and change: someone circles the Get early access button on their site and types make this button bigger and make it glow. A bubble by the pointer shows Claude working, then the button grows and glows amber.">
      {(active) => <Play active={active} />}
    </Stage>
  )
}

function Play({ active }) {
  const s = useScript(SCRIPT, { initial: INITIAL, length: 14200, still: { done: true, toast: true, cx: 500, cy: 330 }, active })
  // Below the circle if it fits, otherwise above (as point-page.ts places it)
  let askTop = LOOP_BOX.y + LOOP_BOX.h + 12 - AREA.y
  if (askTop + ASK.h > AREA.h - 8) askTop = Math.max(8, LOOP_BOX.y - AREA.y - ASK.h - 12)
  const askLeft = Math.max(8, LOOP_BOX.x + LOOP_BOX.w / 2 - ASK.w / 2 - AREA.x)
  return (
    <>
      <PreviewFrame status="running" pointing={s.pointing} note={s.pointing ? 'Draw around it, then say what to change' : undefined}>
        <SampleSite cta={s.done} />
        {(s.pointing || s.sent || s.ask) && (
          <div className="pt">
            {s.pointing && !s.sent && <div className="dim" />}
            <svg className="pt-draw" style={{ opacity: s.sent ? 0.35 : 1 }} width="100%" height="100%">
              <g transform={`translate(${-AREA.x} ${-AREA.y})`}>
                <path
                  d={LOOP_D + (s.closed ? ' Z' : '')}
                  pathLength="1"
                  strokeDasharray={`${s.drawn} 1`}
                  fill={s.closed ? 'rgba(143,180,255,.14)' : 'none'}
                />
              </g>
            </svg>
            {s.pointing && !s.ask && !s.closed && (
              <div className="hint">
                Draw around what you want to change <kbd>Esc</kbd>
              </div>
            )}
            {s.ask && (
              <div className="ask" style={{ top: askTop, left: askLeft }}>
                <p>What should change here?</p>
                <div className="row">
                  <input readOnly tabIndex={-1} value={s.typed} placeholder="e.g. make this bigger and green" />
                  <button disabled={!s.typed} tabIndex={-1}>
                    Send
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
        {(s.buddy || s.toast) && (
          <div className="pt">
            {s.buddy && (
              <div className="buddy" style={{ transform: `translate(${s.cx - AREA.x + 18}px, ${s.cy - AREA.y + 18}px)`, transitionDuration: `${s.speed}ms` }}>
                <div>
                  <span className="dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>Claude is on it…</span>
                </div>
              </div>
            )}
            {s.toast && <div className="toast">Claude is done. Have a look.</div>}
          </div>
        )}
      </PreviewFrame>
      <Cursor x={s.cx} y={s.cy} down={s.down} speed={s.speed} />
    </>
  )
}
