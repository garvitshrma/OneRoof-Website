import { useEffect, useState } from 'react'

// True on phone-sized screens, kept up to date as the window changes
export default function usePhone(query = '(max-width: 640px)') {
  const [phone, setPhone] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setPhone(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return phone
}
