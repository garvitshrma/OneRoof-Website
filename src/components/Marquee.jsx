const TOOLS = ['Cursor', 'Claude', 'Lovable', 'Bolt', 'v0', 'Replit', 'Windsurf', 'Copilot', 'your own two hands']

function Roof() {
  return (
    <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true">
      <path d="M2 12 11 3l9 9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Marquee() {
  const row = TOOLS.flatMap((t) => [
    <span key={t}>{t}</span>,
    <Roof key={t + '-r'} />
  ])
  return (
    <section className="marquee" aria-label="Works with code from any tool">
      <p className="eyebrow center">works with whatever wrote your code</p>
      <div className="marquee-track">
        <div className="marquee-row">{row}</div>
        <div className="marquee-row" aria-hidden="true">{row}</div>
      </div>
    </section>
  )
}
