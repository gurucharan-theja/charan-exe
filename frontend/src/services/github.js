import { GITHUB } from '../data/githubConfig'

export async function fetchRepos(signal) {
  const res = await fetch(
    `https://api.github.com/users/${GITHUB.username}/repos?per_page=100&sort=pushed`,
    { signal, headers: { Accept: 'application/vnd.github+json' } },
  )
  if (!res.ok) throw new Error(`GitHub responded with ${res.status}`)

  const data = await res.json()
  // keep only the fields we use, so the cached copy stays small
  return data.map((r) => ({
    name: r.name,
    description: r.description,
    language: r.language,
    topics: r.topics ?? [],
    html_url: r.html_url,
    homepage: r.homepage,
    fork: r.fork,
    archived: r.archived,
  }))
}

function humanize(name) {
  return name
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ')
}

function isVisible(repo) {
  return (
    !repo.archived &&
    (GITHUB.includeForks || !repo.fork) &&
    !GITHUB.exclude.includes(repo.name) &&
    !repo.topics.includes('hide-from-portfolio') &&
    // the special profile README repo has the same name as the user
    repo.name.toLowerCase() !== GITHUB.username.toLowerCase()
  )
}

function repoToProject(repo) {
  return {
    slug: repo.name.toLowerCase(),
    title: humanize(repo.name),
    category: GITHUB.autoCategory,
    featured: false,
    badge: null,
    summary: repo.description || 'Repository on GitHub.',
    stack: [...new Set([repo.language, ...repo.topics].filter(Boolean))].slice(0, 6),
    repo: repo.html_url,
    // only accept real web links, never anything like "javascript:..."
    live: /^https?:\/\//i.test(repo.homepage ?? '') ? repo.homepage : null,
  }
}

export function mergeProjects(curated, repos) {
  const curatedNames = new Set(
    curated.map((p) => p.repo?.split('/').pop().toLowerCase()).filter(Boolean),
  )

  const auto = repos
    .filter(isVisible)
    .filter((repo) => !curatedNames.has(repo.name.toLowerCase()))
    .slice(0, GITHUB.maxAuto)
    .map(repoToProject)

  return [...curated, ...auto]
}