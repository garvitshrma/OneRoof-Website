import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// Shared parts of the product demos. Each demo is oneroof's real screen
// (its own markup and CSS, see orui.css), played by a short script.

const reduced = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

// Plays a script while the demo is on screen, then starts again.
// A script is a list of [time in ms, changes to the state]. Off screen it
// stops and goes back to the start, so it always begins at the beginning.
// With reduced motion, it shows one still frame (`still`) and doesn't move.
export function useScript(script, { initial, length, still, active }) {
  const [state, setState] = useState(initial)
  useEffect(() => {
    if (reduced()) {
      setState({ ...initial, ...still })
      return
    }
    if (!active) {
      setState(initial)
      return
    }
    let timers = []
    const run = () => {
      setState(initial)
      timers = script.map(([at, change]) =>
        setTimeout(() => setState((s) => ({ ...s, ...(typeof change === 'function' ? change(s) : change) })), at)
      )
      timers.push(setTimeout(run, length))
    }
    run()
    return () => timers.forEach(clearTimeout)
    // The script is fixed for each demo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])
  return state
}

// Typing, one letter at a time: script entries that grow `key` to `text`
export function typing(at, key, text, every = 45) {
  return Array.from({ length: text.length }, (_, i) => [at + i * every, { [key]: text.slice(0, i + 1) }])
}

// True while the element is on screen
export function useOnScreen(ref, amount = 0.35) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: amount })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref, amount])
  return on
}

// Shows a demo at its real size (as in the app), shrunk to fit the column.
// Children get `active` (on screen) through the render function.
export function Stage({ width, height, label, children }) {
  const outer = useRef(null)
  const [scale, setScale] = useState(1)
  const on = useOnScreen(outer)
  useLayoutEffect(() => {
    const el = outer.current
    if (!el) return
    const fit = () => setScale(Math.min(1, el.clientWidth / width))
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [width])
  return (
    <div className="ui-stage" ref={outer} style={{ height: height * scale }} role="img" aria-label={label}>
      <div className="orui" style={{ width, height, transform: `scale(${scale})` }} aria-hidden="true">
        {children(on)}
      </div>
    </div>
  )
}

// The mouse pointer that acts out each demo (not part of oneroof's screen)
export function Cursor({ x, y, down, hidden, speed = 700 }) {
  return (
    <svg
      className={`ui-cursor${down ? ' is-down' : ''}`}
      width="22"
      height="24"
      viewBox="0 0 22 24"
      style={{
        transform: `translate(${x}px, ${y}px)`,
        transitionDuration: `${speed}ms`,
        opacity: hidden ? 0 : 1
      }}
    >
      <path
        d="M3 2.2v17.2l4.6-4.3 3 6.8 3.2-1.4-3-6.7h6.4z"
        fill="#fff"
        stroke="#111"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}
