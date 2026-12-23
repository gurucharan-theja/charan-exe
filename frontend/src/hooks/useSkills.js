import { useEffect, useState } from 'react'
import { SKILL_GROUPS } from '../data/skills'
import { fetchSkills } from '../services/api'

export default function useSkills() {
  const [groups, setGroups] = useState(SKILL_GROUPS)

  useEffect(() => {
    const controller = new AbortController()
    fetchSkills(controller.signal)
      .then((data) => {
        if (data.length > 0) setGroups(data)
      })
      .catch(() => {
        // backend off or unreachable: keep the local skills.js list
      })
    return () => controller.abort()
  }, [])

  return groups
}