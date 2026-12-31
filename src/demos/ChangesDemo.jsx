import { Stage, Cursor, useScript } from './engine.jsx'
import ChangesPanel from './ChangesPanel.jsx'

// See what changed: open a file to see its changes highlighted, let oneroof
// write the note, and save to GitHub.

const W = 820
const H = 600
const ROW = { x: 500, y: 76 }
const WRITE = { x: 56, y: 573 }
const GITHUB = { x: 751, y: 573 }
const NOTE = 'Make the early access button glow and add press quotes'

const SCRIPT = [
  [600, { cx: ROW.x, cy: ROW.y, speed: 900, hover: 'row0' }],
  [1700, { down: true }],
  [1820, { down: false, open: true, hover: null }],
  [2400, { cx: 300, cy: 250, speed: 1500 }],
  [4600, { cx: WRITE.x, cy: WRITE.y, speed: 1000, hover: 'write' }],
  [5800, { down: true }],
  [5920, { down: false, said: 'Writing a note…' }],
  [7300, { said: null, note: NOTE }],
  [8000, { cx: GITHUB.x, cy: GITHUB.y, speed: 1100, hover: 'github' }],
  [9300, { down: true }],
  [9420, { down: false, said: 'Saving to GitHub…' }],
  [11000, { said: 'Saved to GitHub.', open: false, files: [], note: '', hover: null }],
  [11600, { cx: 560, cy: 300, speed: 1400 }]
]
const INITIAL = { cx: 640, cy: 330, speed: 700, down: false, hover: null, open: false, said: null, note: '', files: undefined }

export default function ChangesDemo() {
  return (
    <Stage width={W} height={H} label="The Changes panel lists four changed files. Opening Hero.jsx shows the changed lines highlighted. Write it for me fills in a note, and Save to GitHub saves everything.">
      {(active) => <Play active={active} />}
    </Stage>
  )
}

function Play({ active }) {
  const s = useScript(SCRIPT, { initial: INITIAL, length: 14000, still: { open: true }, active })
  return (
    <>
      <ChangesPanel files={s.files} open={s.open} mode="diff" hover={s.hover} note={s.note} said={s.said} />
      <Cursor x={s.cx} y={s.cy} down={s.down} speed={s.speed} />
    </>
  )
}
