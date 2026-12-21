const BASE = import.meta.env.VITE_API_URL

export async function fetchProjects(signal) {
  // no API address configured (like on Vercel): fail so the caller uses its fallback
  if (!BASE) throw new Error('No API configured')

  const res = await fetch(`${BASE}/api/projects`, { signal })
  if (!res.ok) throw new Error(`API responded with ${res.status}`)
  return res.json()
}