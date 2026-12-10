import { useState } from 'react'
import { Mail } from 'lucide-react'
import LiquidButton from '../components/LiquidButton'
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
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 md:grid-cols-2 md:pt-16 lg:min-h-[calc(100svh-4rem)]">
        {/* left: text */}
        <div>
          <p className="fade-in inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-system-light opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-system-light" />
            </span>
            {PROFILE.status}
          </p>

          <h1 className="mt-6">
            <span className="reveal-line">
              <span className="font-display text-6xl font-extrabold leading-none tracking-tight sm:text-7xl lg:text-8xl">
                {PROFILE.name}
              </span>
            </span>
          </h1>

          {/* screen readers get the static role; the typing is decoration */}
          <p className="sr-only">{PROFILE.roles[0]}</p>
          <p className="reveal-line mt-4" aria-hidden="true">
            <span style={{ '--d': '120ms' }} className="min-h-8 font-mono text-lg text-system-light sm:text-xl">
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

        {/* right: portrait */}
        <div className="fade-in relative isolate mx-auto w-full max-w-sm md:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-[2rem] bg-sovereign/20 blur-3xl"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
            {photoFailed ? (
              <div className="grid size-full place-content-center text-center">
                <span className="font-display text-9xl font-extrabold text-sovereign-light/30">
                  C
                </span>
                <span className="font-mono text-xs text-muted">
                  Add portrait.jpg to the public folder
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
              className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-canvas/80 to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  )
}