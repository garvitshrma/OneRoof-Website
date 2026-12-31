import { DiffView, FileView } from './CodeView.jsx'

// oneroof's Changes panel, with the same markup as the app's ChangesPanel.tsx

export const FILES = [
  { name: 'Hero.jsx', dir: 'src/components', kind: 'changed', added: 2, removed: 2 },
  { name: 'Press.jsx', dir: 'src/components', kind: 'added', added: 24 },
  { name: 'App.jsx', dir: 'src', kind: 'changed', added: 2 },
  { name: 'package.json', kind: 'changed', added: 1 }
]
const KIND = { changed: ['C', 'Changed'], added: ['N', 'New'], removed: ['D', 'Deleted'] }

export default function ChangesPanel({
  files = FILES,
  open = false, // Hero.jsx is open
  mode = 'diff', // diff or file
  editing = false,
  dirty = false,
  hover = null, // which button looks hovered: 'row0', 'whole', 'edit', 'save', 'write', 'github'
  selected,
  typed,
  saved,
  note = '',
  said = null
}) {
  const count = files.length
  const h = (k) => (hover === k ? ' is-hover' : '')
  return (
    <aside className={`changes-panel ui-panel ui-panel--right${open ? ' is-wide' : ''}`}>
      <header className="chg-head">
        <div className="chg-title">
          <strong>Changes</strong>
          <small>{count ? `${count} file${count === 1 ? '' : 's'} changed since your last save` : 'Everything is saved'}</small>
        </div>
        <button className="icon-btn" tabIndex={-1}>
          <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v3h-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button className="icon-btn" tabIndex={-1}>
          <svg width="12" height="12" viewBox="0 0 10 10" aria-hidden="true">
            <path d="M2 2l6 6m0-6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </header>
      <div className="chg-body">
        {open ? (
          <div className="chg-file">
            <div className="chg-file-head">
              <button className="chg-back" tabIndex={-1}>
                <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <span className="chg-kind chg-kind--changed">Changed</span>
              <span className="chg-file-path">
                <span dir="ltr">src/components/Hero.jsx</span>
              </span>
            </div>
            <div className="chg-tools">
              <div className="chg-seg" role="group">
                <button aria-pressed={mode === 'diff'} tabIndex={-1}>
                  Changes
                </button>
                <button aria-pressed={mode === 'file'} className={h('whole')} tabIndex={-1}>
                  Whole file
                </button>
              </div>
              <span className="chg-gap" />
              {editing ? (
                <>
                  <button className="chg-btn" tabIndex={-1}>
                    Cancel
                  </button>
                  <button className={`chg-btn chg-btn--main${h('save')}`} disabled={!dirty} tabIndex={-1}>
                    Save
                  </button>
                </>
              ) : (
                <>
                  <button className={`chg-btn${h('edit')}`} tabIndex={-1}>
                    Edit
                  </button>
                  <button className="chg-btn" tabIndex={-1}>
                    Ask Claude
                  </button>
                  <button className="chg-btn" tabIndex={-1}>
                    Open in my editor
                  </button>
                  <button className="chg-btn chg-btn--danger" tabIndex={-1}>
                    Undo changes
                  </button>
                </>
              )}
            </div>
            <div className="chg-view">
              {mode === 'diff' ? <DiffView /> : <FileView editing={editing} selected={selected} typed={typed} saved={saved} />}
            </div>
          </div>
        ) : count ? (
          <ul className="chg-list">
            {files.map((f, i) => (
              <li key={f.name}>
                <button className={`chg-row${h(`row${i}`)}`} tabIndex={-1}>
                  <span className={`chg-kind chg-kind--${f.kind}`}>{KIND[f.kind][0]}</span>
                  <span className="chg-path">
                    <span className="chg-name">{f.name}</span>
                    {f.dir && <span className="chg-dir">{f.dir}</span>}
                  </span>
                  <span className="chg-counts">
                    {f.added > 0 && <span className="chg-plus">+{f.added}</span>}
                    {f.removed > 0 && <span className="chg-minus">−{f.removed}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="chg-empty">Nothing changed since your last save to GitHub.</p>
        )}
      </div>
      {said && (
        <p className="chg-said" role="status">
          {said}
        </p>
      )}
      {count > 0 && (
        <footer className="chg-foot">
          <textarea readOnly tabIndex={-1} value={note} rows={2} placeholder="What changed? Leave it empty and oneroof writes the note." />
          <div className="chg-foot-row">
            <button className={`chg-link${h('write')}`} tabIndex={-1}>
              Write it for me
            </button>
            <span className="chg-gap" />
            <button className={`chg-btn chg-btn--main${h('github')}`} tabIndex={-1}>
              Save to GitHub
            </button>
          </div>
        </footer>
      )}
    </aside>
  )
}
