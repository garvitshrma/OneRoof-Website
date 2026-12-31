import { Stage, Cursor, useScript } from './engine.jsx'
import PreviewFrame from './PreviewFrame.jsx'
import SampleSite from './SampleSite.jsx'
import LIST from './quick-list.html?raw'

// The quick tab: rest the pointer on the pill at the top of the screen, and
// oneroof drops down with every project. Press ▶ and the panel grows into
// the project's live preview, which can switch to a phone-shaped view.
// The list is the app's own markup (QuickApp.tsx, rendered with sample projects).

const W = 900
const H = 760
const SIZE = {
  list: { width: 400, height: 471 },
  desktop: { width: 820, height: 560 }, // previewSize(true)
  phone: { width: 400, height: 720 } // previewSize(false)
}
const PILL = { x: 450, y: 9 }
const PLAY = { x: 527, y: 194 } // ▶ on lantern-site
const BAR_Y = 29
const DESK = { phone: 728, pin: 796, back: 70 } // bar buttons, desktop view (stage x)
const PHONE = { phone: 518, pin: 586, back: 280 } // bar buttons, phone view

const greeting = () => {
  const h = new Date().getHours()
  return h < 5 ? 'Still up' : h < 12 ? 'Morning' : h < 17 ? 'Afternoon' : 'Evening'
}
const list = (hoverPlay) => {
  const html = LIST.replace(/<h1>[^<]*<\/h1>/, `<h1>${greeting()}.</h1>`)
  // the ▶ on the first project looks hovered (the app's own :hover look)
  return hoverPlay ? html.replace('class="quick-preview-btn"', 'class="quick-preview-btn is-hover"') : html
}

const SCRIPT = [
  [500, { cx: PILL.x, cy: PILL.y + 2, speed: 1000 }],
  [1500, { pillHover: true }],
  [1900, { open: true, pillHover: false }],
  [2700, { cx: PLAY.x, cy: PLAY.y, speed: 900, hover: 'play' }],
  [3700, { down: true }],
  [3820, { down: false, mode: 'preview', status: 'starting', hover: null, cx: 560, cy: 420, speed: 1100 }],
  [5100, { status: 'running' }],
  // A look at the phone layout, then back to the computer one
  [6000, { cx: DESK.phone, cy: BAR_Y, speed: 900, hover: 'phone' }],
  [7000, { down: true }],
  [7120, { down: false, desktop: false, hover: null, cx: 520, cy: 420, speed: 900 }],
  [8600, { cx: PHONE.phone, cy: BAR_Y, speed: 900, hover: 'phone' }],
  [9600, { down: true }],
  [9720, { down: false, desktop: true, hover: null }],
  // Keep it open while using other apps
  [10300, { cx: DESK.pin, cy: BAR_Y, speed: 800, hover: 'pin' }],
  [11200, { down: true }],
  [11320, { down: false, pinned: true }],
  [11900, { cx: DESK.back, cy: BAR_Y, speed: 1100, hover: 'back' }],
  [13000, { down: true }],
  [13120, { down: false, mode: 'list', pinned: false, hover: null }],
  [13800, { cx: 760, cy: 640, speed: 1200 }],
  [14700, { open: false }]
]
const INITIAL = { cx: 620, cy: 520, speed: 700, down: false, pillHover: false, open: false, mode: 'list', status: 'starting', desktop: true, pinned: false, hover: null }

export default function QuickDemo() {
  return (
    <Stage width={W} height={H} label="The quick tab: the pointer rests on the pill at the top of the screen and oneroof drops down with every project. Pressing play on lantern-site grows the panel into the site's live preview, which switches to a phone layout and back.">
      {(active) => <Play active={active} />}
    </Stage>
  )
}

function Play({ active }) {
  const s = useScript(SCRIPT, { initial: INITIAL, length: 15800, still: { open: true, mode: 'preview', status: 'running' }, active })
  const size = s.mode === 'list' ? SIZE.list : s.desktop ? SIZE.desktop : SIZE.phone
  const shown = s.open
  return (
    <div className="qd-screen">
      {/* the person's desktop (their wallpaper), with oneroof's pill at the top edge */}
      <div className="pill-zone qd-pill">
        <div className={`pill-bar${s.pillHover ? ' is-hover' : ''}`} />
      </div>
      {shown && <div className="catch-fog" />}
      <div className="quick-wrap qd-wrap">
        {s.mode === 'list' ? (
          <div
            className={`quick${shown ? ' qd-in' : ' qd-out'}`}
            style={size}
            dangerouslySetInnerHTML={{ __html: list(s.hover === 'play') }}
          />
        ) : (
          <PreviewFrame status={s.status} desktop={s.desktop} pinned={s.pinned} hover={s.hover} className="qd-morph" style={size}>
            {s.status === 'running' ? (
              <SampleSite phone={!s.desktop} />
            ) : (
              <div className="qpv-body">
                <div className="qpv-wait">
                  <span className="qpv-spin" aria-hidden="true" />
                  <p>Starting the dev server…</p>
                </div>
              </div>
            )}
          </PreviewFrame>
        )}
      </div>
      <Cursor x={s.cx} y={s.cy} down={s.down} speed={s.speed} />
    </div>
  )
}
