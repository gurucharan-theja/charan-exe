export default function Marquee({ items }) {
  // two copies, then the CSS moves the track left by exactly one copy
  const loop = [...items, ...items]

  return (
    <div className="marquee overflow-hidden border-y border-line py-5" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 pr-8 font-display text-2xl font-bold text-muted sm:text-3xl"
          >
            {item}
            <span className="size-1.5 rounded-full bg-sovereign-light" />
          </span>
        ))}
      </div>
    </div>
  )
}