import { useId } from 'react'

// oneroof's mark, drawn in one piece so it's clean at any size: a soft blue
// tile with its top-left corner turned up, and a roof over a little house.
// The same drawing is the browser tab icon (public/favicon.svg).
export default function Mark({ size = 26, className = '' }) {
  const id = useId()
  return (
    <svg className={`mark ${className}`} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dbe6ff" />
          <stop offset="1" stopColor="#a2beff" />
        </linearGradient>
      </defs>
      <path d="M14 0H30A10 10 0 0 1 40 10V30A10 10 0 0 1 30 40H10A10 10 0 0 1 0 30V14Z" fill={`url(#${id}t)`} />
      <path d="M1.5 15.5 15.5 1.5V12.5Q15.5 15.5 12.5 15.5Z" fill="#2c4a92" opacity=".35" />
      <path d="M0 14 14 0V11Q14 14 11 14Z" fill="#ffffff" />
      <path d="M0 14 14 0" stroke="#0d1d3d" strokeWidth=".9" opacity=".3" />
      <path d="M8 20.5 20 10.5l12 10" fill="none" stroke="#0d1d3d" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.8 19.2V29.2h14.4V19.2" fill="none" stroke="#0d1d3d" strokeWidth="2.7" strokeLinejoin="round" opacity=".55" />
    </svg>
  )
}
