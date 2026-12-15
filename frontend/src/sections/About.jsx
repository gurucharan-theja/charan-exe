import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Marquee from '../components/Marquee'
import { ABOUT } from '../data/about'

export default function About() {
  const { story, objective, education, interests, metrics, stack } = ABOUT

  return (
    <section id="about" className="scroll-mt-16 border-t border-line">
      <div className="container-page py-20 lg:py-28">
        <SectionHeading code="01" label="About" title="Building things that work" />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          {/* story and objective */}
          <div className="space-y-6">
            {story.map((paragraph, i) => (
              <Reveal key={i} delay={i * 100}>
                <p className="text-lg leading-relaxed text-muted">{paragraph}</p>
              </Reveal>
            ))}

            <Reveal delay={200}>
              <h3 className="font-display text-xl font-bold">Career objective</h3>
              <p className="mt-2 leading-relaxed text-muted">{objective}</p>
            </Reveal>
          </div>

          {/* education and interests */}
          <div className="space-y-6">
            <Reveal className="system-window hud-corners card-3d-lift rounded-xl border border-line p-6">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs uppercase tracking-widest text-system-light">
                  [ Education ]
                </p>
                <span className="font-mono text-xs text-sovereign-light tabular-nums">
                  {education.score}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold">{education.school}</h3>
              <p className="mt-1 text-muted">{education.degree}</p>
              <p className="text-sm text-muted">{education.place}</p>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-4 font-mono text-xs tabular-nums">
                <span className="text-muted">TIMELINE</span>
                <span className="text-ink">{education.years}</span>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                Technical interests
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {interests.map((item) => (
                  <li
                    key={item}
                    className="system-window rounded-lg border border-line px-3 py-1.5 text-sm text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* player metrics strip */}
        <dl className="system-window mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
          {metrics.map((metric, i) => (
            <Reveal
              key={metric.label}
              delay={i * 80}
              className="flex flex-col-reverse gap-1.5 bg-surface/90 p-6 transition-colors hover:bg-surface"
            >
              <dt className="text-sm text-muted">{metric.label}</dt>
              <dd className="font-mono text-4xl font-semibold tabular-nums text-ink">
                {metric.value}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>

      <Marquee items={stack} />
    </section>
  )
}
