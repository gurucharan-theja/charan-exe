import { useRef } from 'react'

export default function TiltCard({ className = '', children }) {
  const ref = useRef(null)

  function handleMove(e) {
    // skip touch screens and people who prefer reduced motion
    if (e.pointerType === 'touch') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    const x = px - 0.5
    const y = py - 0.5

    ref.current.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(6px)`
    ref.current.style.setProperty('--tx', `${px * 100}%`)
    ref.current.style.setProperty('--ty', `${py * 100}%`)
  }

  function handleLeave() {
    ref.current.style.transform = ''
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`preserve-3d group relative transition-[transform,border-color,box-shadow] duration-200 ease-out hover:border-sovereign-light/80 hover:shadow-[0_24px_56px_-16px_rgb(139_92_246/0.5),0_0_0_1px_rgb(56_189_248/0.25)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(circle 220px at var(--tx, 50%) var(--ty, 50%), rgb(56 189 248 / 0.10), transparent 70%)',
        }}
      />
      {children}
    </div>
  )
}
