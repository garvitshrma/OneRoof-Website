import { useMemo } from 'react'

// A whole town of little hand-drawn houses, generated from a seed so it looks
// the same on every visit. Rows further down overlap the ones above, like a crowd.
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

// Colours come from CSS (.town .hw / .hk / .hl1..5) so the town can be drawn at night.
const LIT = ['hl1', 'hl2', 'hl3', 'hl4', 'hl5']

function makeHouse({ x, y, w, h, key }, r) {
  const roofType = r() < 0.5 ? 'gable' : r() < 0.55 ? 'flat' : r() < 0.6 ? 'dome' : 'saw'
  const darkRoof = r() < 0.45
  const roofH = roofType === 'flat' ? 8 : h * (0.32 + r() * 0.25)
  const top = y - h
  const parts = []
  const stroke = { strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' }

  // chimney behind the roof
  if (r() < 0.35 && roofType !== 'dome') {
    const cx = x + w * (0.2 + r() * 0.55)
    parts.push(<rect key="ch" x={cx} y={top - roofH - 4} width={12} height={roofH + 8} className="hw" {...stroke} />)
  }
  // roof
  if (roofType === 'gable') {
    parts.push(
      <path key="roof" d={`M${x - 6},${top} L${x + w / 2},${top - roofH} L${x + w + 6},${top} Z`} className={darkRoof ? 'hk' : 'hw'} {...stroke} />
    )
  } else if (roofType === 'dome') {
    parts.push(
      <path key="roof" d={`M${x},${top} A${w / 2},${roofH} 0 0 1 ${x + w},${top} Z`} className={darkRoof ? 'hk' : 'hw'} {...stroke} />
    )
  } else if (roofType === 'saw') {
    const teeth = Math.max(2, Math.round(w / 34))
    const tw = w / teeth
    let d = `M${x},${top}`
    for (let i = 0; i < teeth; i++) d += ` L${x + tw * i + tw},${top - roofH * 0.7} L${x + tw * i + tw},${top}`
    parts.push(<path key="roof" d={d + ' Z'} className={darkRoof ? 'hk' : 'hw'} {...stroke} />)
  } else {
    parts.push(<rect key="roof" x={x - 5} y={top - 8} width={w + 10} height={10} className={darkRoof ? 'hk' : 'hw'} {...stroke} />)
  }
  // body
  parts.push(<rect key="body" x={x} y={top} width={w} height={h} className="hw" {...stroke} />)
  // windows
  const cols = Math.max(1, Math.floor(w / 34))
  const rows = Math.max(1, Math.floor((h - 34) / 30))
  const ww = 13
  const gap = (w - cols * ww) / (cols + 1)
  for (let ry = 0; ry < rows; ry++) {
    for (let cx = 0; cx < cols; cx++) {
      const wx = x + gap + cx * (ww + gap)
      const wy = top + 12 + ry * 30
      const lit = r()
      parts.push(
        <rect key={`w${ry}-${cx}`} x={wx} y={wy} width={ww} height={15} rx={lit < 0.15 ? 7 : 1.5} className={lit < 0.3 ? LIT[Math.floor(lit * 16) % 5] : 'hk'} strokeWidth={2.4} />
      )
    }
  }
  // door
  if (r() < 0.8) {
    const dw = 14
    const dx = x + w / 2 - dw / 2 + (r() - 0.5) * (w * 0.4)
    parts.push(<path key="door" d={`M${dx},${y} V${y - 20} a${dw / 2},${dw / 2} 0 0 1 ${dw},0 V${y}`} className={r() < 0.5 ? 'hk' : 'hw'} strokeWidth={2.4} />)
  }
  return <g key={key}>{parts}</g>
}

export default function Rooftops({ seed = 3, width = 1600, height = 1000, rowGap = 92, className }) {
  const houses = useMemo(() => {
    const r = rng(seed)
    const list = []
    let row = 0
    for (let base = 70; base < height + 170; base += rowGap, row++) {
      let x = -60 - r() * 60 - (row % 2) * 40
      while (x < width + 60) {
        const w = 58 + Math.round(r() * 70)
        const h = 70 + Math.round(r() * 70)
        list.push({ x, y: base + Math.round(r() * 16), w, h, key: `${row}-${list.length}` })
        x += w + 10 + Math.round(r() * 12)
      }
    }
    const r2 = rng(seed * 7 + 1)
    return list.map((hse) => makeHouse(hse, r2))
  }, [seed, width, height, rowGap])

  return (
    <svg className={`town-svg ${className ?? ''}`} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {houses}
    </svg>
  )
}
