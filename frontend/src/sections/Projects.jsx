import { useState } from 'react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import LiquidButton from '../components/LiquidButton'
import ProjectCard from '../components/ProjectCard'
import useGithubProjects from '../hooks/useGithubProjects'

export default function Projects() {
  const { projects, status } = useGithubProjects()
  const [category, setCategory] = useState('All')

  const categories = ['All', ...new Set(projects.map((p) => p.category))]
  const visible =
    category === 'All' ? projects : projects.filter((p) => p.category === category)

  // the big-card layout only makes sense when showing everything
  const bento = category === 'All'

  return (
    <section id="projects" className="scroll-mt-16 border-t border-line">
      <div className="container-page py-20 lg:py-28">
        <SectionHeading code="03" label="Projects" title="Selected work" />

        <div role="group" aria-label="Project categories" className="mt-8 flex flex-wrap gap-3">
          {categories.map((name) => (
            <LiquidButton
              key={name}
              type="button"
              active={name === category}
              aria-pressed={name === category}
              onClick={() => setCategory(name)}
            >
              {name}
            </LiquidButton>
          ))}
        </div>

        {status === 'loading' && (
          <p className="mt-4 font-mono text-xs text-muted">
            [ SYSTEM ] Syncing repositories from GitHub…
          </p>
        )}

        <ul
          className={`mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${
            bento ? 'lg:grid-rows-2' : ''
          }`}
        >
          {visible.map((project, i) => {
            const featured = bento && project.featured
            return (
              <Reveal
                as="li"
                key={project.slug}
                delay={Math.min(i, 5) * 80}
                className={featured ? 'lg:col-span-2 lg:row-span-2' : ''}
              >
                <ProjectCard project={project} featured={featured} />
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
