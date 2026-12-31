import { Stage, Cursor, useScript } from './engine.jsx'
import PreviewFrame from './PreviewFrame.jsx'
import SampleSite from './SampleSite.jsx'

// Run any project: the site didn't start because a package is missing.
// oneroof says why, one click installs it, and the site starts.

const W = 820
const H = 560
const FIX_BTN = { x: 400, y: 384 } // "Install axios"

const SCRIPT = [
  [700, { cx: FIX_BTN.x, cy: FIX_BTN.y, speed: 1100 }],
  [2100, { down: true }],
  [2250, { down: false, working: true }],
  [2700, { status: 'installing', note: 'Installing axios…', cx: 560, cy: 470, speed: 1600 }],
  [5000, { status: 'starting', note: 'Starting the dev server…' }],
  [6600, { status: 'running', note: null }],
  [7400, { cx: 600, cy: 260, speed: 1800 }]
]
const INITIAL = { status: 'error', note: null, working: false, cx: 650, cy: 500, speed: 700, down: false }

export default function RunDemo() {
  return (
    <Stage width={W} height={H} label="Run any project: the preview says the project didn't start because a package is missing. A click on Install axios installs it, and the site starts with its Django backend running.">
      {(active) => <Play active={active} />}
    </Stage>
  )
}

function Play({ active }) {
  const s = useScript(SCRIPT, { initial: INITIAL, length: 10400, still: { status: 'error' }, active })
  return (
    <>
      <PreviewFrame status={s.status}>
        {s.status === 'running' ? (
          <SampleSite />
        ) : (
          <div className="qpv-body">
            {s.status === 'error' ? (
              <>
                <div className="qpv-card">
                  <h2>The project didn’t start</h2>
                  <div className="qpv-doctor">
                    <div className="qpv-doctor-text">
                      <strong>A package is missing</strong>
                      <p>Your code uses axios, but it isn’t installed in this project yet.</p>
                      <small>In src/api.js</small>
                    </div>
                    <div className="qpv-doctor-actions">
                      <button className="btn btn--primary" disabled={s.working} tabIndex={-1}>
                        {s.working ? 'Working…' : 'Install axios'}
                      </button>
                      <button className="btn btn--secondary" disabled={s.working} tabIndex={-1}>
                        Try again
                      </button>
                    </div>
                  </div>
                </div>
                <div className="qpv-log-wrap">
                  <button className="btn-link" tabIndex={-1}>
                    Show the output
                  </button>
                </div>
              </>
            ) : (
              <div className="qpv-wait">
                <span className="qpv-spin" aria-hidden="true" />
                <p>{s.note}</p>
              </div>
            )}
          </div>
        )}
      </PreviewFrame>
      <Cursor x={s.cx} y={s.cy} down={s.down} speed={s.speed} />
    </>
  )
}
