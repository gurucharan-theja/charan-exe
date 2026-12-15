import Reveal from './Reveal'

export default function SectionHeading({ code, label, title }) {
  return (
    <Reveal>
      <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-system-light">
        <span aria-hidden="true" className="text-sovereign-light">
          [{code}]
        </span>
        <span>{label}</span>
      </p>
      <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h2>
    </Reveal>
  )
}
