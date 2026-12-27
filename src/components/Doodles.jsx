// Hand-drawn style line doodles, drawn for oneroof. They use currentColor.
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}

export function HouseDoodle({ size = 64, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" {...props}>
      <path {...base} d="M8 30 32 9l24 21" />
      <path {...base} d="M14 26v28h36V26" style={{ fill: 'var(--doodle-fill, transparent)' }} />
      <path {...base} d="M27 54V40h10v14" />
      <rect {...base} x="18" y="31" width="7" height="7" />
      <rect {...base} x="39" y="31" width="7" height="7" />
      <path {...base} d="M42 15V8h5v11" />
      <path {...base} d="M45 4c2-1 4 0 5-2" strokeWidth="1.8" />
    </svg>
  )
}

export function FolderDoodle({ size = 64, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" {...props}>
      <path {...base} style={{ fill: 'var(--doodle-fill, transparent)' }} d="M8 18c0-2 1.5-3.5 3.5-3.5h13l5 5h23c2 0 3.5 1.5 3.5 3.5v25c0 2-1.5 3.5-3.5 3.5h-41C9.5 51.5 8 50 8 48V18Z" />
      <path {...base} d="M8 26h48" />
      <path {...base} d="m24 38 5 4-5 4M33 46h8" strokeWidth="2.2" />
    </svg>
  )
}

export function RocketDoodle({ size = 64, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" {...props}>
      <path {...base} style={{ fill: 'var(--doodle-fill, transparent)' }} d="M32 6c9 7 13 17 11 30l-5 6H26l-5-6C19 23 23 13 32 6Z" />
      <circle {...base} cx="32" cy="24" r="5" />
      <path {...base} d="m21 36-7 7 3 7 9-8M43 36l7 7-3 7-9-8" />
      <path {...base} d="M28 48c0 4 2 7 4 9 2-2 4-5 4-9" />
    </svg>
  )
}

export function CloudDoodle({ size = 64, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" {...props}>
      <path {...base} style={{ fill: 'var(--doodle-fill, transparent)' }} d="M18 46c-6 0-10-4-10-9s4-9 9-9c1-8 7-13 15-13 7 0 13 5 14 12 6 0 10 4 10 9s-4 10-10 10H18Z" />
      <path {...base} d="m26 36 5 5 9-10" />
    </svg>
  )
}

export function KeyDoodle({ size = 64, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" {...props}>
      <circle {...base} cx="22" cy="32" r="11" style={{ fill: 'var(--doodle-fill, transparent)' }} />
      <circle {...base} cx="19" cy="32" r="3" />
      <path {...base} d="M33 32h23M48 32v8M54 32v6" />
    </svg>
  )
}

export function EyeDoodle({ size = 64, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" {...props}>
      <path {...base} style={{ fill: 'var(--doodle-fill, transparent)' }} d="M6 32c7-11 16-17 26-17s19 6 26 17c-7 11-16 17-26 17S13 43 6 32Z" />
      <circle {...base} cx="32" cy="32" r="8" />
      <circle cx="32" cy="32" r="3" fill="currentColor" />
    </svg>
  )
}

export function RetryDoodle({ size = 64, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" {...props}>
      <path {...base} d="M48 22a18 18 0 1 0 3 16" />
      <path {...base} d="M50 10v13H37" />
    </svg>
  )
}

export function TerminalDoodle({ size = 64, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" {...props}>
      <rect {...base} x="8" y="13" width="48" height="38" rx="5" style={{ fill: 'var(--doodle-fill, transparent)' }} />
      <path {...base} d="m18 28 6 5-6 5M30 39h10" />
      <path {...base} d="M10 56 54 8" strokeWidth="3" />
    </svg>
  )
}

export function LaptopDoodle({ size = 64, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" {...props}>
      <rect {...base} x="13" y="14" width="38" height="26" rx="3" style={{ fill: 'var(--doodle-fill, transparent)' }} />
      <path {...base} d="M6 46h52l-4 5H10l-4-5Z" />
      <path {...base} d="M26 27h12" />
    </svg>
  )
}
