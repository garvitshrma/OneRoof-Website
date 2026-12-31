// Run: node scripts/orui.mjs ../OneRoof/src/renderer/src/assets/oneroof.css src/demos src/demos/orui.css
// Builds src/demos/orui.css from oneroof's own stylesheet: only the rules the
// demos use, scoped under .orui so they can't touch the rest of the website.
import fs from 'node:fs'
import postcss from 'postcss'

const [src, demosDir, out] = process.argv.slice(2)
const used = new Set()
for (const f of fs.readdirSync(demosDir)) {
  if (!/\.(jsx|html)$/.test(f)) continue
  for (const m of fs.readFileSync(`${demosDir}/${f}`, 'utf8').matchAll(/[a-z][a-z0-9_-]+/gi)) used.add(m[0])
}
// classes the demos set from data (`is-${status}`, `chg-kind--${kind}`)
for (const c of ['is-running', 'is-error', 'is-installing', 'is-starting', 'is-busy', 'is-on', 'is-live', 'is-wide', 'is-current', 'chg-kind--changed', 'chg-kind--added', 'chg-kind--removed', 'is-claude']) used.add(c)

const root = postcss.parse(fs.readFileSync(src, 'utf8'))
const frames = new Set()
root.walkAtRules('keyframes', (r) => frames.add(r.params))
root.walkAtRules('font-face', (r) => r.remove())
root.walkAtRules('import', (r) => r.remove())

const classesOf = (sel) => [...sel.matchAll(/\.([a-zA-Z_][\w-]*)/g)].map((m) => m[1])
root.walkRules((rule) => {
  if (rule.parent?.type === 'atrule' && /keyframes/.test(rule.parent.name)) return
  const out = []
  for (let sel of rule.selectors) {
    sel = sel.trim()
    if (/data-theme|\.light\b|react-flow|#root|^\.app\b/.test(sel)) continue
    if (sel === ':root') { out.push('.orui'); continue }
    if (/^(html|body)\b/.test(sel)) continue
    if (!classesOf(sel).every((c) => used.has(c))) continue
    out.push(`.orui ${sel}`)
    // the demos act out hover and focus with classes
    if (/:hover/.test(sel)) out.push(`.orui ${sel.replace(/:hover/g, '.is-hover')}`)
    if (/:focus(-visible)?/.test(sel) && /textarea|input/.test(sel)) out.push(`.orui ${sel.replace(/:focus(-visible)?/g, '.is-focus')}`)
  }
  if (!out.length) rule.remove()
  else rule.selectors = [...new Set(out)]
})
// keyframe names get a prefix, so they can't clash with the website's
root.walkAtRules('keyframes', (r) => { r.params = `orui-${r.params}` })
root.walkDecls(/^animation(-name)?$/, (d) => {
  d.value = d.value.split(',').map((part) => part.trim().split(/\s+/).map((w) => (frames.has(w) ? `orui-${w}` : w)).join(' ')).join(', ')
})
root.walkAtRules('media', (r) => { if (!r.nodes?.length) r.remove() })
root.walkComments((c) => c.remove())
const css = `/* Generated from oneroof's own stylesheet (src/renderer/src/assets/oneroof.css):\n   the rules these demos use, scoped under .orui. Don't edit by hand. */\n` + root.toString().replace(/\n{3,}/g, '\n\n')
fs.writeFileSync(out, css)
console.log('rules kept:', (css.match(/\{/g) || []).length, 'bytes:', css.length)
