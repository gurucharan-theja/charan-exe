import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import useExperience from '../hooks/useExperience'

export default function Experience() {
  const items = useExperience()

  return (
    <section id="experience" className="scroll-mt-16 border-t border-line">
      <div className="container-page py-20 lg:py-28">
        <SectionHeading code="04" label="Journey" title="Experience and education" />

        <ol className="relative mt-12 max-w-3xl space-y-8 border-l border-sovereign-light/30 pl-8">
          {items.map((item, i) => (
            <Reveal as="li" key={item.id} delay={Math.min(i, 4) * 80} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[2.4rem] top-7 size-3 rotate-45 border-2 border-sovereign-light bg-canvas shadow-[0_0_12px_rgb(139_92_246/0.65)]"
              />
              <div className="system-window card-3d-lift rounded-xl border border-line p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md border border-system-light/50 bg-system/10 px-2.5 py-0.5 font-mono text-xs text-system-light">
                    {item.type}
                  </span>
                  {item.period && (
                    <span className="font-mono text-xs tabular-nums text-muted">{item.period}</span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-xl font-bold">{item.title}</h3>
                <p className="text-muted">{item.org}</p>
                {item.detail && <p className="mt-2 text-sm text-muted">{item.detail}</p>}
                {item.points.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
