// oneroof's preview (the quick tab's preview pane), with the same markup as
// the app's PreviewApp.tsx. The page itself goes in `children`.

export function Icon({ d }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const LABEL = {
  installing: 'Installing packages',
  starting: 'Starting',
  running: 'Live',
  error: 'Didn’t start'
}

export default function PreviewFrame({
  name = 'lantern-site',
  status,
  url = 'localhost:5173',
  note, // replaces the address while pointing or after a change
  pointing = false,
  backend = 'running', // the Django backend's status, or null
  desktop = true, // computer view (laptop-shaped) or phone view
  pinned = false, // "Keep open while you use other apps"
  className = 'ui-quick',
  style,
  hover = null, // which bar button looks hovered: 'phone', 'pin', 'back'
  children
}) {
  const h = (k) => (hover === k ? ' is-hover' : '')
  const live = status === 'running'
  const busy = status === 'installing' || status === 'starting'
  return (
    <div className={`quick quick--preview ${className}`} style={style}>
      <div className="qpv">
        <header className="qpv-bar">
          <button className={`qpv-icon${h('back')}`} tabIndex={-1}>
            <Icon d="M8.5 3 4.5 7l4 4" />
          </button>
          <span className="qpv-title">
            <strong>{name}</strong>
            <span className={`qpv-status is-${status}`}>
              <i />
              {note ?? (live ? url : LABEL[status])}
            </span>
          </span>
          {live && (
            <>
              <button className="qpv-with is-claude" tabIndex={-1}>
                Claude
              </button>
              <button className={`qpv-icon qpv-point${pointing ? ' is-on' : ''}`} aria-pressed={pointing} tabIndex={-1}>
                <Icon d="M2.6 9.6c-.7-2.6 1-5.6 4-6.4 3-.8 5.6.6 5.9 2.9.3 2.3-1.9 4.5-4.8 4.9-1.2.2-2.3 0-3.1-.5M5.4 10.6 3.8 12.6" />
              </button>
              <button className="qpv-icon" tabIndex={-1}>
                <Icon d="M8.5 3.5 5 7l3.5 3.5" />
              </button>
              <button className="qpv-icon" tabIndex={-1}>
                <Icon d="M11.5 7a4.5 4.5 0 1 1-1.3-3.2M11.5 2.5v2.8H8.7" />
              </button>
              <button className={`qpv-icon${h('phone')}`} aria-pressed={desktop} tabIndex={-1}>
                {desktop ? (
                  <Icon d="M5 1.8h4a.8.8 0 0 1 .8.8v8.8a.8.8 0 0 1-.8.8H5a.8.8 0 0 1-.8-.8V2.6a.8.8 0 0 1 .8-.8ZM6.3 10.2h1.4" />
                ) : (
                  <Icon d="M2 3h10v6.5H2zM5 12h4M7 9.5V12" />
                )}
              </button>
              <button className="qpv-icon" tabIndex={-1}>
                <Icon d="M8 2.5h3.5V6M11.5 2.5 6.5 7.5M10 8.5v3H2.5V4h3" />
              </button>
            </>
          )}
          <button className={`qpv-icon${h('pin')}`} aria-pressed={pinned} tabIndex={-1}>
            <Icon d="M7 12.5V8.6M4.3 8.6h5.4L8.8 6V2.3H5.2V6Z" />
          </button>
          {(live || busy) && (
            <button className="qpv-icon" tabIndex={-1}>
              <Icon d="M4 4h6v6H4z" />
            </button>
          )}
        </header>
        {backend && (
          <div className={`qpv-backend is-${backend}`}>
            <i aria-hidden="true" />
            <span className="qpv-backend-text">
              <strong>Django backend (backend)</strong>{' '}
              {backend === 'running' ? 'running at 127.0.0.1:8000' : 'starting'}
            </span>
          </div>
        )}
        <div className={`qpv-area${live ? ' is-live' : ''}`}>{children}</div>
      </div>
    </div>
  )
}
