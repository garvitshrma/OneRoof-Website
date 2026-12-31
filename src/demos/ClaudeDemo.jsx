import { useRef } from 'react'
import { Stage, Cursor, useScript, typing } from './engine.jsx'

// The Claude panel: the person's own Claude Code inside oneroof. The frame,
// message box, model and usage row are oneroof's (ClaudePanel.tsx); the
// terminal shows what Claude Code prints, in oneroof's terminal colours.

const W = 520
const H = 660

// oneroof's terminal colours (termTheme in ClaudePanel.tsx)
const C = { fg: '#ececee', dim: '#6b6b72', green: '#5fd38d', red: '#ff8a80', blue: '#8fb4ff', white: '#d9d9de' }

const BEFORE = [
  [['> ', C.dim], ['Explain this project', C.dim]],
  [],
  [['⏺ ', C.white], ['This is the website for Lantern, a cozy game, made with', C.fg]],
  [['  React and Vite. The page is built from small parts in', C.fg]],
  [['  src/components: Hero.jsx is the top of the page, with', C.fg]],
  [['  the early access button. A Django backend in backend/', C.fg]],
  [['  keeps the sign-up list.', C.fg]],
  []
]
const REQUEST = 'Add a few press quotes under the hero'
const WORK = [
  [[['> ', C.dim], [REQUEST, C.dim]], []],
  [[['⏺ ', C.green], ['Read', C.fg, 1], ['(src/components/Hero.jsx)', C.fg]], [['  ⎿  ', C.dim], ['Read 12 lines', C.dim]], []],
  [[['⏺ ', C.green], ['Write', C.fg, 1], ['(src/components/Press.jsx)', C.fg]], [['  ⎿  ', C.dim], ['Wrote 24 lines to src/components/Press.jsx', C.dim]], []],
  [
    [['⏺ ', C.green], ['Update', C.fg, 1], ['(src/App.jsx)', C.fg]],
    [['  ⎿  ', C.dim], ['Updated src/App.jsx with 2 additions', C.dim]],
    [['        3 ', C.dim], ['+ import Press from ', C.green], ["'./components/Press'", C.green]],
    [['       14 ', C.dim], ['+       <Press />', C.green]],
    []
  ],
  [[['⏺ ', C.green], ['oneroof - look_at_preview', C.fg, 1], [' (MCP)(width: "desktop")', C.fg]], [['  ⎿  ', C.dim], ['[Image]', C.dim]], []],
  [
    [['⏺ ', C.white], ['Added three press quotes under the hero, on cards', C.fg]],
    [['  that glow like the lantern. I checked them in your', C.fg]],
    [['  preview, on desktop and phone.', C.fg]],
    []
  ]
]
const MODEL_LINES = [[['> ', C.dim], ['/model sonnet', C.dim]], [['  ⎿  ', C.dim], ['Set model to Sonnet 5.6', C.fg]], []]

const MODELS = ['Opus', 'Sonnet', 'Haiku', 'Opus plans, Sonnet builds', 'My plan’s default']
const PICK = { x: 56, y: 531 } // the model menu's button
const SONNET = { x: 60, y: 394 } // "Sonnet" in the open menu
const SEND = { x: 476, y: 578 }

const SCRIPT = [
  [600, { cx: 220, cy: 578, speed: 900 }],
  [1500, { down: true }],
  [1620, { down: false, focus: true }],
  ...typing(1800, 'draft', REQUEST, 48),
  [1800 + REQUEST.length * 48 + 300, { cx: SEND.x, cy: SEND.y, speed: 600 }],
  [1800 + REQUEST.length * 48 + 1000, { down: true }],
  [1800 + REQUEST.length * 48 + 1120, { down: false, draft: '', focus: false, working: true, shown: 1 }],
  [5000, { shown: 2 }],
  [5900, { shown: 3 }],
  [6900, { shown: 4 }],
  [8000, { shown: 5 }],
  [9100, { shown: 6, working: false, five: 36, context: 24 }],
  // Pick another model from the menu by the message box
  [9900, { cx: PICK.x, cy: PICK.y, speed: 900 }],
  [10900, { down: true }],
  [11020, { down: false, menu: true }],
  [11500, { cx: SONNET.x, cy: SONNET.y, speed: 700, hover: 1 }],
  [12500, { down: true }],
  [12620, { down: false, menu: false, hover: -1, modelLines: true, working: true }],
  [13300, { working: false, model: 'Sonnet 5.6' }],
  [13600, { cx: 300, cy: 470, speed: 1200 }]
]
const INITIAL = { cx: 360, cy: 470, speed: 700, down: false, focus: false, draft: '', working: false, shown: 0, five: 34, context: 18, menu: false, hover: -1, modelLines: false, model: 'Opus 5.6' }

export default function ClaudeDemo() {
  return (
    <Stage width={W} height={H} label="The Claude panel in oneroof: someone types add a few press quotes under the hero. Claude Code reads and changes the files, checks the preview and replies. Then they switch the model to Sonnet from the menu by the message box.">
      {(active) => <Play active={active} />}
    </Stage>
  )
}

function Line({ parts }) {
  return (
    <div className="term-row">
      {parts.length === 0
        ? ' '
        : parts.map(([t, c, b], i) => (
            <span key={i} style={{ color: c, fontWeight: b ? 700 : 400 }}>
              {t}
            </span>
          ))}
    </div>
  )
}

function Play({ active }) {
  const s = useScript(SCRIPT, { initial: INITIAL, length: 16200, still: { shown: 6, five: 36, context: 24 }, active })
  const rows = [...BEFORE, ...WORK.slice(0, s.shown).flat(), ...(s.modelLines ? MODEL_LINES : [])]
  const term = useRef(null)
  // Like a terminal: whole rows, the newest at the bottom (the input box and
  // its hint take the last rows)
  const fits = 22
  const extra = (s.working ? 1 : 0) + 3
  const shownRows = rows.slice(Math.max(0, rows.length - (fits - extra)))
  const state = s.working ? 'Claude is working…' : 'Ready'
  return (
    <>
      <aside className="claude-panel ui-panel">
        <header className="claude-head">
          <div className="claude-title">
            <span className={`claude-dot${s.working ? ' is-busy' : ' is-on'}`} />
            <div>
              <strong>Claude</strong>
              <small>working in lantern-site</small>
            </div>
          </div>
          <span className="claude-state">{state}</span>
          <button className="ai-icon-btn" tabIndex={-1}>
            ↻
          </button>
          <button className="ai-icon-btn" tabIndex={-1}>
            ×
          </button>
        </header>
        <div className="claude-starters">
          <button className="chip-btn" tabIndex={-1}>
            Explain this project
          </button>
          <button className="chip-btn" tabIndex={-1}>
            Fix the errors
          </button>
          <button className="chip-btn" tabIndex={-1}>
            Make my site look better
          </button>
        </div>
        <div className="claude-term">
          <div className="claude-term-inner term-text" ref={term}>
            {shownRows.map((parts, i) => (
              <Line key={i} parts={parts} />
            ))}
            {s.working && (
              <div className="term-row" style={{ color: '#f2c46b' }}>
                ✶ <span style={{ color: C.fg }}>Working…</span> <span style={{ color: C.dim }}>(esc to interrupt)</span>
              </div>
            )}
            <div className="term-box">
              <span style={{ color: C.dim }}>&gt;</span>
            </div>
            <div className="term-row" style={{ color: C.dim }}>
              {'  ? for shortcuts'}
            </div>
          </div>
        </div>
        <div className="claude-meta">
          <div className="claude-pick">
            <button type="button" className="claude-pick-button" aria-expanded={s.menu} tabIndex={-1}>
              <span>{s.model}</span>
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                <path d="M2.5 6 5 3.5 7.5 6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {s.menu && (
              <div className="claude-pick-menu" role="menu">
                {MODELS.map((m, i) => (
                  <button
                    key={m}
                    type="button"
                    tabIndex={-1}
                    className={`claude-pick-item${i === 0 ? ' is-current' : ''}${i === s.hover ? ' is-hover' : ''}`}
                  >
                    <span>{m}</span>
                    {i === 0 && (
                      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M3 7.4 5.8 10 11 4.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="claude-pick">
            <button type="button" className="claude-pick-button" aria-expanded="false" tabIndex={-1}>
              <span>High effort</span>
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                <path d="M2.5 6 5 3.5 7.5 6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <span className="claude-meta-gap" />
          <span className="claude-chip">5-hour {s.five}%</span>
          <span className="claude-chip">Week 12%</span>
          <span className="claude-chip">Context {s.context}%</span>
        </div>
        <form className="claude-ask" onSubmit={(e) => e.preventDefault()}>
          <textarea rows={1} readOnly tabIndex={-1} value={s.draft} placeholder="Tell Claude what to change…" className={s.focus ? 'is-focus' : ''} />
          <button className="claude-send" type="button" disabled={!s.draft.trim()} tabIndex={-1}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>
        <p className="claude-foot">
          When Claude asks a question with choices, click inside its window and use the arrow keys and Enter. It can see your preview through oneroof and asks before putting anything online.
        </p>
      </aside>
      <Cursor x={s.cx} y={s.cy} down={s.down} speed={s.speed} />
    </>
  )
}
