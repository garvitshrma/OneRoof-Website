import '../demos/orui.css'
import '../demos/demo.css'
import QuickDemo from '../demos/QuickDemo.jsx'
import PointDemo from '../demos/PointDemo.jsx'
import RunDemo from '../demos/RunDemo.jsx'
import ClaudeDemo from '../demos/ClaudeDemo.jsx'
import ChangesDemo from '../demos/ChangesDemo.jsx'
import EditorDemo from '../demos/EditorDemo.jsx'

// oneroof's real screens, acting out what each feature does. Each demo is
// built from the app's own markup and stylesheet, not a drawing of it.
const ROWS = [
  {
    id: 'preview',
    title: 'Your projects, one hover away.',
    text: 'Rest your pointer on the small pill at the top of your screen and oneroof drops down with every project. Press play to see one running, at computer or phone size, and pin it to keep it open while you work.',
    Demo: QuickDemo
  },
  {
    id: 'point',
    title: 'Circle it. Say what to change.',
    text: 'Draw around anything on your running site and say what should change. Claude or oneroof’s AI makes the change while you stay on your page. A small bubble by your pointer shows it working, then says when it’s done.',
    Demo: PointDemo
  },
  {
    id: 'run',
    title: 'Run any project, no terminal.',
    text: 'Websites, backends and desktop apps start with one click. When something breaks, oneroof says why in plain words, with a button that fixes it.',
    Demo: RunDemo
  },
  {
    id: 'claude',
    title: 'Your Claude Code, inside oneroof.',
    text: 'Your own Claude Code, working in your project’s folder with your own Claude plan. Pick the model and effort, and keep an eye on your usage, right by the message box.',
    Demo: ClaudeDemo,
    narrow: true
  },
  {
    id: 'changes',
    title: 'See what changed before you save.',
    text: 'Every file that changed since your last save, with the changed lines highlighted. Let oneroof write the note, then save to GitHub in one click.',
    Demo: ChangesDemo
  },
  {
    id: 'edit',
    title: 'Fix it yourself, right there.',
    text: 'Spotted a typo? Press Edit and change the file in Monaco, the editor inside VS Code. Save, and your preview updates.',
    Demo: EditorDemo
  }
]

export default function Showcase() {
  return (
    <section className="show" id="see-it">
      <p className="eyebrow">see it work</p>
      <h2>
        Everything after the code,
        <br />
        <span className="soft">on one screen.</span>
      </h2>
      <div className="show-rows">
        {ROWS.map(({ id, title, text, Demo, narrow }, k) => (
          <article key={id} className={`show-row${k % 2 ? ' is-flipped' : ''}${narrow ? ' is-narrow' : ''}`} id={`see-${id}`}>
            <div className="show-text">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
            <div className="show-demo">
              <Demo />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
