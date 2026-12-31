import { Stage, Cursor, useScript } from './engine.jsx'
import ChangesPanel from './ChangesPanel.jsx'
import { NEW_TEXT } from './CodeView.jsx'

// Edit it yourself: the whole file, Edit, change a line, Save.

const W = 820
const H = 600
const WHOLE = { x: 125, y: 112 }
const EDIT = { x: 452, y: 112 }
const SEL_FROM = { x: 152, y: 294 }
const SEL_TO = { x: 400, y: 294 }
const SAVE = { x: 780, y: 112 }

const typing = (at) => Array.from({ length: NEW_TEXT.length }, (_, i) => [at + i * 55, { typed: i + 1 }])

const SCRIPT = [
  [600, { cx: WHOLE.x, cy: WHOLE.y, speed: 900, hover: 'whole' }],
  [1600, { down: true }],
  [1720, { down: false, mode: 'file', hover: null }],
  [2300, { cx: EDIT.x, cy: EDIT.y, speed: 800, hover: 'edit' }],
  [3300, { down: true }],
  [3420, { down: false, editing: true, hover: null }],
  [3900, { cx: SEL_FROM.x, cy: SEL_FROM.y, speed: 800 }],
  [4900, { down: true }],
  [5000, { cx: SEL_TO.x, cy: SEL_TO.y, speed: 600, selected: true }],
  [5700, { down: false }],
  ...typing(6100),
  [6100 + NEW_TEXT.length * 55, { dirty: true }],
  [6100 + NEW_TEXT.length * 55 + 400, { cx: SAVE.x, cy: SAVE.y, speed: 900, hover: 'save' }],
  [6100 + NEW_TEXT.length * 55 + 1500, { down: true }],
  [6100 + NEW_TEXT.length * 55 + 1620, { down: false, said: 'Saving…', hover: null }],
  [6100 + NEW_TEXT.length * 55 + 2300, { said: 'Saved to your computer.', editing: false, dirty: false, saved: true, selected: false, typed: null }],
  [6100 + NEW_TEXT.length * 55 + 2900, { cx: 520, cy: 420, speed: 1300 }]
]
const INITIAL = { cx: 600, cy: 420, speed: 700, down: false, hover: null, mode: 'diff', editing: false, selected: false, typed: null, dirty: false, saved: false, said: null }

export default function EditorDemo() {
  return (
    <Stage width={W} height={H} label="Editing a file in oneroof: Whole file shows Hero.jsx, Edit makes it editable, a line of text is replaced with two hours, every Saturday morning, and Save writes it to the computer.">
      {(active) => <Play active={active} />}
    </Stage>
  )
}

function Play({ active }) {
  const s = useScript(SCRIPT, { initial: INITIAL, length: 6100 + NEW_TEXT.length * 55 + 5200, still: { mode: 'file', saved: true }, active })
  return (
    <>
      <ChangesPanel open mode={s.mode} editing={s.editing} dirty={s.dirty} hover={s.hover} selected={s.selected} typed={s.typed} saved={s.saved} said={s.said} />
      <Cursor x={s.cx} y={s.cy} down={s.down} speed={s.speed} />
    </>
  )
}
