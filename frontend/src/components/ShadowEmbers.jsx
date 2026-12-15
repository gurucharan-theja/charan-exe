const VIOLET = 'var(--color-sovereign-light)'
const AZURE = 'var(--color-system-light)'

// negative delays mean the embers are already mid-air when the page loads
const EMBERS = [
  { x: '5%',  s: '3px', t: '24s', d: '-3s',  drift: '30px',  c: VIOLET },
  { x: '13%', s: '2px', t: '31s', d: '-19s', drift: '-22px', c: AZURE },
  { x: '21%', s: '2px', t: '29s', d: '-14s', drift: '-40px', c: AZURE },
  { x: '30%', s: '4px', t: '26s', d: '-9s',  drift: '50px',  c: VIOLET },
  { x: '39%', s: '2px', t: '34s', d: '-20s', drift: '-25px', c: AZURE },
  { x: '48%', s: '3px', t: '28s', d: '-6s',  drift: '35px',  c: VIOLET },
  { x: '57%', s: '2px', t: '32s', d: '-17s', drift: '-45px', c: AZURE },
  { x: '66%', s: '4px', t: '25s', d: '-11s', drift: '40px',  c: VIOLET },
  { x: '75%', s: '2px', t: '33s', d: '-24s', drift: '18px',  c: AZURE },
  { x: '84%', s: '3px', t: '31s', d: '-2s',  drift: '-30px', c: VIOLET },
  { x: '91%', s: '2px', t: '27s', d: '-23s', drift: '25px',  c: AZURE },
  { x: '96%', s: '3px', t: '29s', d: '-8s',  drift: '-18px', c: VIOLET },
]

export default function ShadowEmbers() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* subtle Shadow Monarch & System ambient aura + 3D perspective horizon grid */}
      <div className="absolute -left-40 -top-40 size-[38rem] rounded-full bg-sovereign/14 blur-[140px]" />
      <div className="absolute -right-40 top-1/4 size-[32rem] rounded-full bg-system/12 blur-[140px]" />
      <div className="system-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_20%,#000_35%,transparent_100%)]" />
      <div className="floor-grid-3d system-grid absolute inset-x-[-20%] bottom-0 h-72 opacity-80 [mask-image:linear-gradient(to_top,#000_10%,transparent_90%)]" />

      {EMBERS.map((e, i) => (
        <span
          key={i}
          className="ember"
          style={{ '--x': e.x, '--s': e.s, '--t': e.t, '--d': e.d, '--drift': e.drift, '--c': e.c }}
        />
      ))}
    </div>
  )
}
