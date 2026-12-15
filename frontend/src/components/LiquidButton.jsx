import { useState } from 'react'

const TONES = {
  sovereign: {
    vars: { '--liquid-fill': 'var(--color-sovereign)', '--liquid-crest': 'var(--color-sovereign-light)' },
    look: 'border-sovereign-light/70 bg-sovereign/10',
  },
  system: {
    vars: { '--liquid-fill': 'var(--color-system)', '--liquid-crest': 'var(--color-system-light)' },
    look: 'border-system-light/70 bg-system/10',
  },
  obsidian: {
    vars: { '--liquid-fill': '#1b1e2b', '--liquid-crest': '#2a2e40' },
    look: 'border-line bg-white/5',
  },
}

export default function LiquidButton({
  tone = 'sovereign',
  href,
  onClick,
  className = '',
  active=false,
  children,
  ...rest
}) {
  const [ripples, setRipples] = useState([])
  const Tag = href ? 'a' : 'button'
  const { vars, look } = TONES[tone]

  function handlePointerMove(e) {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }

  function handleClick(e) {
    const r = e.currentTarget.getBoundingClientRect()
    const id = Math.random()
    // e.detail is 0 for keyboard "clicks", so ripple from the centre then
    const x = e.detail ? e.clientX - r.left : r.width / 2
    const y = e.detail ? e.clientY - r.top : r.height / 2

    setRipples((list) => [...list, { id, x, y }])
    setTimeout(() => setRipples((list) => list.filter((item) => item.id !== id)), 520)

    onClick?.(e)
  }

  return (
    <Tag
      href={href}
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      style={vars}
      className={`liquid ${active ? 'is-active' : ''} relative isolate inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border px-7 py-3 text-sm font-semibold text-ink ${look} ${className}`}
      {...rest}
    >
      <span aria-hidden="true" className="liquid-fill absolute inset-0 -z-10">
        <span className="liquid-wave" />
        <span className="liquid-wave slow" />
      </span>

      <span aria-hidden="true" className="liquid-sheen pointer-events-none absolute inset-0" />

      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="liquid-ripple pointer-events-none absolute"
          style={{ left: r.x, top: r.y }}
        />
      ))}

      <span className="relative z-10">{children}</span>
    </Tag>
  )
}