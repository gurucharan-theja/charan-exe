import { useEffect, useState } from 'react'

const SWAP_MS = 210

// Delays the page swap on route changes so it happens behind the veil.
export default function useGate(location) {
  const [shownLocation, setShownLocation] = useState(location)
  const [gate, setGate] = useState(0) // 0 = no veil
  const [target, setTarget] = useState(location.pathname)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  // same page (like a #section jump) or reduced motion: swap instantly, no veil
  const instant = reduced || location.pathname === shownLocation.pathname

  if (location.pathname !== target) {
    setTarget(location.pathname)
    if (!instant) setGate((n) => n + 1)
  }
  if (instant && location !== shownLocation) setShownLocation(location)

  useEffect(() => {
    if (instant) return
    const id = setTimeout(() => setShownLocation(location), SWAP_MS)
    return () => clearTimeout(id)
  }, [instant, location])

  return { shownLocation, gate, closeGate: () => setGate(0) }
}