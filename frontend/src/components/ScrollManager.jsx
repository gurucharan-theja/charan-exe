import { useEffect } from 'react'

// scrolls to the #section in the URL, or to the top of a new page
export default function ScrollManager({ location }) {
  const { pathname, hash, key } = location

  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])

  return null
}