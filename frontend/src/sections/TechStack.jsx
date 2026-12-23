import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import LiquidButton from '../components/LiquidButton'
import TiltCard from '../components/TiltCard'
import { SKILL_GROUPS } from '../data/skills'
import useSkills from '../hooks/useSkills'

export default function TechStack() {
  const groups = useSkills()
  const [activeId, setActiveId] = useState(SKILL_GROUPS[0].id)
  const group = groups.find((g) => g.id === activeId) ?? groups[0]

  return (
    <section id="stack" className="scroll-mt-16 border-t border-line">
      <div className="container-page py-20 lg:py-28">
        <SectionHeading code="02" label="Tech stack" title="What I build with" />

        <div role="group" aria-label="Skill categories" className="mt-8 flex flex-wrap gap-3">
          {groups.map((g) => (
            <LiquidButton
              key={g.id}
              type="button"
              active={g.id === activeId}
              aria-pressed={g.id === activeId}
              onClick={() => setActiveId(g.id)}
            >
              {g.label}
            </LiquidButton>
          ))}
        </div>

        <div key={group.id} aria-live="polite" className="panel-in mt-8">
          <p className="text-muted">{group.blurb}</p>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.skills.map((skill) => {
              const learning = skill.status === 'learning'
              return (
                <li key={skill.name}>
                  <TiltCard className="system-window h-full rounded-xl border border-line p-6">
                    <div className="layer-2 flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-bold">{skill.name}</h3>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-xs ${
                          learning
                            ? 'border-sovereign-light/50 bg-sovereign/10 text-sovereign-light'
                            : 'border-system-light/50 bg-system/10 text-system-light'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`size-1.5 rounded-full ${
                            learning ? 'bg-sovereign-light' : 'bg-system-light'
                          }`}
                        />
                        {learning ? 'Learning' : 'Using'}
                      </span>
                    </div>
                    <p className="layer-1 mt-2.5 text-sm text-muted">{skill.note}</p>
                  </TiltCard>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
