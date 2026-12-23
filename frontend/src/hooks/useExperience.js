import { useEffect, useState } from 'react'
import { TIMELINE } from '../data/timeline'
import { fetchExperience } from '../services/api'

export default function useExperience() {
  const [items, setItems] = useState(TIMELINE)

  useEffect(() => {
    const controller = new AbortController()
    fetchExperience(controller.signal)
      .then((data) => {
        if (data.length > 0) setItems(data)
      })
      .catch(() => {
        // backend off or unreachable: keep the local timeline.js list
      })
    return () => controller.abort()
  }, [])

  return items
}
