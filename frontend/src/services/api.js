const BASE = import.meta.env.VITE_API_URL

async function get(path, signal) {
  // no API address configured (like on Vercel): fail so the caller uses its fallback
  if (!BASE) throw new Error('No API configured')

  const res = await fetch(`${BASE}${path}`, { signal })
  if (!res.ok) throw new Error(`API responded with ${res.status}`)
  return res.json()
}

export const fetchProjects = (signal) => get('/api/projects', signal)
export const fetchSkills = (signal) => get('/api/skills', signal)
export const fetchExperience = (signal) => get('/api/experience', signal)