import { Link, useParams } from 'react-router'
import projects from '../data/projects.json'
import useTitle from '../hooks/useTitle'

const PARTS = [
  ['problem', 'Problem'],
  ['approach', 'Approach'],
  ['challenges', 'Challenges'],
  ['result', 'Result'],
]

export default function CaseStudy() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  useTitle(project?.title)
  if (!project) {
    return <h1 className="container-page py-20 text-3xl">Project not found</h1>
  }

  return (
    <article className="container-page max-w-3xl! py-16">
      <Link to="/" className="text-sm text-muted hover:text-ink">
        ← All projects
      </Link>

      <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
        {project.title}
      </h1>
      <p className="mt-4 text-lg text-muted">{project.summary}</p>

      {PARTS.map(([key, label]) => (
        <section key={key} className="system-window mt-6 rounded-xl border border-line p-6">
          <h2 className="font-display text-2xl font-bold">{label}</h2>
          <p className="mt-2 text-muted">{project[key] || 'Coming soon.'}</p>
        </section>
      ))}
    </article>
  )
}