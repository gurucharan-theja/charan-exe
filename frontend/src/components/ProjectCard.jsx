import { ExternalLink } from 'lucide-react'
import { GithubIcon } from './SocialIcons'
import TiltCard from './TiltCard'
import { Link } from 'react-router'

const iconLink =
  'rounded-lg p-2 text-muted transition-colors hover:bg-white/5 hover:text-ink'

export default function ProjectCard({ project, featured = false }) {
  return (
    <TiltCard
      className={`system-window flex h-full flex-col rounded-xl border border-line ${
        featured ? 'hud-corners p-8 lg:p-10' : 'p-6'
      }`}
    >
      <div className="layer-1 flex items-center justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-widest text-system-light">
          {project.category}
        </span>
        {project.badge && (
          <span className="rounded-md border border-sovereign-light/40 bg-sovereign/10 px-2.5 py-0.5 font-mono text-xs text-sovereign-light">
            {project.badge}
          </span>
        )}
      </div>

      <h3
        className={`layer-2 mt-4 font-display font-bold tracking-tight ${
          featured ? 'text-3xl lg:text-4xl' : 'text-2xl'
        }`}
      >
        {project.title}
      </h3>
      <p className="layer-1 mt-3 text-muted">{project.summary}</p>

      {featured && (
        <div className="layer-2 cover-glow system-grid relative mt-8 flex min-h-44 flex-1 flex-col justify-between overflow-hidden rounded-lg border border-line p-5 shadow-xl">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="absolute inset-0 size-full object-cover"
            />
          ) : (
            <>
              <div aria-hidden="true" className="scanlines pointer-events-none absolute inset-0" />
              <div className="relative flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted">
                <span className="text-system-light">FEATURED QUEST · {project.title}</span>
                <span>STATUS: ACTIVE</span>
              </div>
              <div className="relative mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-md border border-line bg-canvas/75 px-3 py-2 shadow-md">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                    Squad
                  </span>
                  <span className="font-mono text-sm font-semibold text-ink">
                    {project.badge || 'Core build'}
                  </span>
                </div>
                <div className="rounded-md border border-line bg-canvas/75 px-3 py-2 shadow-md">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                    Primary
                  </span>
                  <span className="font-mono text-sm font-semibold text-sovereign-light">
                    {project.stack.slice(0, 2).join(' · ')}
                  </span>
                </div>
                <div className="col-span-2 rounded-md border border-line bg-canvas/75 px-3 py-2 shadow-md sm:col-span-1">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                    Store
                  </span>
                  <span className="font-mono text-sm font-semibold text-system-light">
                    {project.stack.find((s) => /sql|db|neo4j/i.test(s)) || 'Database'}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      <ul className="layer-1 mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-line bg-canvas/50 px-2.5 py-1 font-mono text-xs text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="layer-1 mt-auto flex items-center gap-1 pt-6">
        <Link
  to={`/projects/${project.slug}`}
  className="mr-auto py-2 text-sm font-semibold text-system-light hover:underline"
>
  Read case study →
</Link>
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className={iconLink}
          >
            <GithubIcon />
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live demo`}
            className={iconLink}
          >
            <ExternalLink size={20} />
          </a>
        )}
      </div>
    </TiltCard>
  )
}
