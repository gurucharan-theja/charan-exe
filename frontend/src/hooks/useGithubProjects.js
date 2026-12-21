import { useEffect, useMemo, useState } from 'react'
import fallback from '../data/projects.json'
import { fetchProjects } from '../services/api'
import { fetchRepos, mergeProjects } from '../services/github'

const CACHE_KEY = 'charan-github-repos'
const CACHE_MS = 30 * 60 * 1000

function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY))
    if (cached && Date.now() - cached.at < CACHE_MS) return cached.repos
  } catch {
    // storage blocked or invalid JSON: act as if there is no cache
  }
  return null
}

function writeCache(repos) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos }))
  } catch {
    // ignore: caching is only an optimisation
  }
}

export default function useGithubProjects() {
  const [curated, setCurated] = useState(fallback)
  const [state, setState] = useState(() => {
    const cached = readCache()
    return cached ? { repos: cached, status: 'ready' } : { repos: [], status: 'loading' }
  })

  useEffect(() => {
    const controller = new AbortController()
    fetchProjects(controller.signal)
      .then(setCurated)
      .catch(() => {
        // backend off or unreachable: keep the local projects.json list
      })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    if (readCache()) return

    const controller = new AbortController()
    fetchRepos(controller.signal)
      .then((repos) => {
        writeCache(repos)
        setState({ repos, status: 'ready' })
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ repos: [], status: 'error' })
      })

    return () => controller.abort()
  }, [])

  const projects = useMemo(() => mergeProjects(curated, state.repos), [curated, state.repos])
  return { projects, status: state.status }
}