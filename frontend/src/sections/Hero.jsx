import { useState } from 'react'
import { Mail } from 'lucide-react'
import LiquidButton from '../components/LiquidButton'
import TiltCard from '../components/TiltCard'
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons'
import useTypewriter from '../hooks/useTypewriter'
import { PROFILE } from '../data/profile'

const socialLink =
  'rounded-lg p-2 text-muted transition-colors hover:bg-white/5 hover:text-ink'

export default function Hero() {
  const typedRole = useTypewriter(PROFILE.roles)
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <section id="home" className="scroll-mt-16 overflow-x-clip">
      <div className="container-page grid items-center gap-12 pb-20 pt-12 md:grid-cols-2 md:pt-16 lg:min-h-[calc(100svh-4rem)] lg:gap-16">
        {/* left: text */}
        <div>
          <p className="fade-in system-window inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 text-xs text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-system-light opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-system-light" />
            </span>
            <span>{PROFILE.status}</span>
          </p>

          <h1 className="mt-6">
            <span className="reveal-line">
              <span
                data-text={PROFILE.name}
                className="glitch font-display text-6xl font-extrabold leading-none tracking-tight sm:text-7xl lg:text-8xl 2xl:text-9xl"
              >
                {PROFILE.name}
              </span>
            </span>
          </h1>

          {/* screen readers get the static role; the typing is decoration */}
          <p className="sr-only">{PROFILE.roles[0]}</p>
          <p className="reveal-line mt-4" aria-hidden="true">
            <span style={{ '--d': '120ms' }} className="min-h-8 font-mono text-lg text-system-light sm:text-xl">
              <span className="mr-2 text-sovereign-light">&gt;</span>
              {typedRole}
              <span className="caret ml-1 inline-block h-[1.1em] w-[0.5em] translate-y-[0.18em] bg-sovereign-light" />
            </span>
          </p>

          <p className="reveal-line mt-6 max-w-prose text-muted">
            <span style={{ '--d': '240ms' }}>{PROFILE.intro}</span>
          </p>

          <div className="fade-in mt-8 flex flex-wrap gap-3">
            <LiquidButton href="#projects" tone="sovereign">
              View projects
            </LiquidButton>
            <LiquidButton href="#contact" tone="system">
              Contact me
            </LiquidButton>
          </div>

          <div className="fade-in mt-6 flex items-center gap-1">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={socialLink}
            >
              <GithubIcon />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={socialLink}
            >
              <LinkedinIcon />
            </a>
            <a href={`mailto:${PROFILE.socials.email}`} aria-label="Email" className={socialLink}>
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* right: 3D System player window */}
        <div className="fade-in relative isolate mx-auto w-full max-w-sm md:mx-0 md:justify-self-end lg:max-w-md 2xl:max-w-lg">
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-[2rem] bg-linear-to-br from-sovereign/30 via-transparent to-system/25 blur-3xl"
          />
          <TiltCard className="system-window hud-corners rounded-xl border border-line p-2.5">
            <div className="layer-1 flex items-center justify-between border-b border-line px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-muted">
              <span className="text-system-light">PLAYER · CHARAN</span>
              <span>SHADOW MONARCH</span>
            </div>

            <div className="layer-2 relative mt-2 aspect-[4/5] overflow-hidden rounded-lg border border-line bg-canvas/70 shadow-2xl">
              {photoFailed ? (
                <div className="cover-glow system-grid relative grid size-full place-content-center p-6 text-center">
                  <div aria-hidden="true" className="scanlines pointer-events-none absolute inset-0" />
                  <span
                    className="relative font-display text-8xl font-extrabold tracking-tight text-transparent sm:text-9xl"
                    style={{ WebkitTextStroke: '1px rgb(139 92 246 / 0.42)' }}
                  >
                    C
                  </span>
                  <span className="relative mt-3 font-mono text-xs uppercase tracking-[0.28em] text-system-light">
                    Developer profile
                  </span>
                  <span className="relative mt-2 font-mono text-[10px] uppercase tracking-widest text-muted">
                    Java · Spring · React
                  </span>
                </div>
              ) : (
                <img
                  src="/portrait.jpg"
                  alt="Portrait of Charan"
                  className="size-full object-cover"
                  onError={() => setPhotoFailed(true)}
                />
              )}
              <div
                aria-hidden="true"
                className="scanlines pointer-events-none absolute inset-0 opacity-40"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-canvas/85 to-transparent"
              />
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  )
}
