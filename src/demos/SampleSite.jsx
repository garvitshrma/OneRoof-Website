// The person's own website, running in the preview: the landing page for
// Lantern, a cozy night-time game. (The example project, not oneroof's screen.)
const WINDOWS = [
  [6, 70, 26, 3],
  [40, 120, 30, 5],
  [78, 92, 22, 2],
  [108, 150, 34, 7],
  [150, 60, 20, 1],
  [176, 110, 28, 4],
  [212, 172, 38, 9],
  [258, 84, 24, 3],
  [290, 130, 30, 6],
  [328, 66, 22, 2],
  [356, 104, 26, 4]
] // [left, height, width, seed] for each building

export default function SampleSite({ heading = 'Light up a sleeping city', cta = false, phone = false }) {
  return (
    <div className={`site${phone ? ' is-phone' : ''}`}>
      <div className="site-sky" aria-hidden="true">
        <span className="site-moon" />
        <span className="site-stars" />
        <div className="site-city">
          {WINDOWS.map(([l, h, w, k]) => (
            <span key={l} className={`site-tower t${k % 4}`} style={{ left: l, height: h, width: w }} />
          ))}
        </div>
        <span className="site-lantern l1" />
        <span className="site-lantern l2" />
        <span className="site-lantern l3" />
      </div>
      <nav className="site-nav">
        <b>
          <i className="site-dot" />
          Lantern
        </b>
        {phone ? (
          <span className="site-menu" aria-hidden="true" />
        ) : (
          <>
            <span>Story</span>
            <span>Gallery</span>
            <span>Press</span>
          </>
        )}
      </nav>
      <section className="site-hero">
        <div className="site-copy">
          <h1>{heading}</h1>
          <p>A cozy adventure for one evening.</p>
          <button className={`site-btn${cta ? ' is-cta' : ''}`} tabIndex={-1}>
            Get early access
          </button>
        </div>
      </section>
    </div>
  )
}
