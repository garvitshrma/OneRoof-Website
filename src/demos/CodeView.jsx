import TOKENS from './tokens.json'

// The code view in oneroof's Changes panel. oneroof uses Monaco (the editor
// inside VS Code); this draws the same lines with Monaco's own colours, taken
// from Monaco itself (tokens.json), the same font, sizes and diff colours as
// CodeView.tsx and monaco.ts: changed lines inline, the old line above the new.

const LINE = 20
const TOP = 10

const indentOf = (tokens) => {
  const first = tokens[0]?.[0] ?? ''
  return first.trim() === '' ? Math.floor(first.length / 2) : 0
}

// Indent guides like Monaco's: a thin line for each level, inside the indentation
function Guides({ tokens, left }) {
  const n = indentOf(tokens)
  return Array.from({ length: n }, (_, i) => (
    <i key={i} className="mc-guide" style={{ left: `calc(${left}px + ${i * 2}ch)` }} />
  ))
}

function Tokens({ tokens, mark, caretAt }) {
  // mark: [from, to] columns to highlight (the part of the line that changed)
  let col = 0
  const out = []
  tokens.forEach(([text, color], i) => {
    const start = col
    col += text.length
    if (!mark || col <= mark[0] || start >= mark[1]) {
      out.push(<span key={i} style={{ color }}>{text}</span>)
      return
    }
    const a = Math.max(0, mark[0] - start)
    const b = Math.min(text.length, mark[1] - start)
    if (a > 0) out.push(<span key={`${i}a`} style={{ color }}>{text.slice(0, a)}</span>)
    out.push(<span key={`${i}m`} className="mc-mark" style={{ color }}>{text.slice(a, b)}</span>)
    if (b < text.length) out.push(<span key={`${i}b`} style={{ color }}>{text.slice(b)}</span>)
  })
  return (
    <>
      {out}
      {caretAt != null && <span className="mc-caret" style={{ left: `${caretAt}ch` }} />}
    </>
  )
}

// A line's tokens as typed so far: Monaco's tokens for the finished line, cut
// to the letters typed (`upto`), with the rest of the line after them
function partial(done, before, from, upto, oldEnd) {
  // done: tokens of the finished line; before: tokens of the original line
  // from: where the replaced text starts; upto: letters typed; oldEnd: where the old text ended
  const cut = (tokens, a, b) => {
    const out = []
    let col = 0
    for (const [t, c] of tokens) {
      const s = col
      col += t.length
      const x = Math.max(a, s)
      const y = Math.min(b, col)
      if (y > x) out.push([t.slice(x - s, y - s), c])
    }
    return out
  }
  const len = (tokens) => tokens.reduce((n, [t]) => n + t.length, 0)
  return [...cut(done, 0, from + upto), ...cut(before, oldEnd, len(before))]
}

const text = (tokens) => tokens.map(([t]) => t).join('')

// The changed part of a line, as Monaco marks it: what's left after the
// shared start and end of the old and new line
function changed(oldLine, newLine) {
  let a = 0
  while (a < oldLine.length && a < newLine.length && oldLine[a] === newLine[a]) a++
  let b = 0
  while (b < oldLine.length - a && b < newLine.length - a && oldLine[oldLine.length - 1 - b] === newLine[newLine.length - 1 - b]) b++
  return [[a, oldLine.length - b], [a, newLine.length - b]]
}

const DIFF = (() => {
  // Hero.jsx before and after: every line that differs shows old, then new
  const b = TOKENS.before
  const a = TOKENS.after
  const rows = []
  for (let i = 0; i < a.length; i++) {
    const was = text(b[i])
    const now = text(a[i])
    if (was === now) rows.push({ kind: 'same', o: i + 1, m: i + 1, tokens: a[i] })
    else {
      const [del, ins] = changed(was, now)
      rows.push({ kind: 'del', o: i + 1, tokens: b[i], mark: del })
      rows.push({ kind: 'ins', m: i + 1, tokens: a[i], mark: ins })
    }
  }
  return rows
})()

export function DiffView() {
  return (
    <div className="mc mc--diff">
      {DIFF.map((r, i) => (
        <div key={i} className={`mc-line${r.kind !== 'same' ? ` is-${r.kind}` : ''}${i === 0 ? ' is-current' : ''}`} style={{ top: TOP + i * LINE }}>
          <span className="mc-num mc-num--o">{r.o ?? ''}</span>
          <span className="mc-num mc-num--m">{r.m ?? ''}</span>
          <span className="mc-sign">{r.kind === 'del' ? '−' : r.kind === 'ins' ? '+' : ''}</span>
          <span className="mc-text" style={{ left: 89 }}>
            <Guides tokens={r.tokens} left={0} />
            <Tokens tokens={r.tokens} mark={r.mark} />
          </span>
        </div>
      ))}
    </div>
  )
}

// The whole file, read-only or being edited. While `typed` grows, line 8's
// words are replaced by the new ones, as if typed over a selection.
const EDIT_LINE = 7 // 0-based: the <p> line
const [[FROM, OLD_END], [, NEW_END]] = changed(text(TOKENS.after[EDIT_LINE]), text(TOKENS.edited[EDIT_LINE]))
export const NEW_TEXT = text(TOKENS.edited[EDIT_LINE]).slice(FROM, NEW_END)

export function FileView({ editing, selected, typed, saved }) {
  const lines = saved ? TOKENS.edited : TOKENS.after
  return (
    <div className="mc mc--file">
      {lines.map((tokens, i) => {
        let t = tokens
        let caretAt = null
        let mark = null
        if (!saved && i === EDIT_LINE) {
          if (typed != null && typed > 0) {
            t = partial(TOKENS.edited[i], TOKENS.after[i], FROM, typed, OLD_END)
            caretAt = FROM + typed
          } else if (selected) {
            mark = [FROM, OLD_END]
            caretAt = OLD_END
          } else if (editing) caretAt = FROM
        }
        return (
          <div key={i} className={`mc-line${i === (editing ? EDIT_LINE : 0) ? ' is-current' : ''}`} style={{ top: TOP + i * LINE }}>
            <span className={`mc-num mc-num--f${editing && i === EDIT_LINE ? ' is-on' : ''}`}>{i + 1}</span>
            <span className="mc-text" style={{ left: 66 }}>
              <Guides tokens={tokens} left={0} />
              <Tokens tokens={t} mark={mark ? mark : null} caretAt={caretAt} />
            </span>
          </div>
        )
      })}
    </div>
  )
}
