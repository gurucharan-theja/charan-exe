import { ABOUT } from '../data/about'
import { PROFILE } from '../data/profile'
import projects from '../data/projects.json'

const link = 'text-system-light underline underline-offset-4'

function Block({ title, children }) {
  return (
    <section className="mt-8 border-t border-line pt-6">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <div className="mt-3 text-muted">{children}</div>
    </section>
  )
}

export default function RecruiterSummary({ onExit }) {
  const { education, stack, objective } = ABOUT

  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onExit}
          className="rounded-lg border border-line px-4 py-2 text-sm font-semibold hover:bg-white/5"
        >
          Exit Recruiter Mode
        </button>
      </div>

      <h1 className="mt-8 font-display text-4xl font-extrabold tracking-tight">
        Boilla Guru Charan Theja
      </h1>
      <p className="mt-2 text-lg">{PROFILE.roles[0]}</p>
      <p className="text-system-light">{PROFILE.status}</p>
      <p className="mt-4 text-muted">{objective}</p>

      <Block title="Education">
        <p className="text-ink">{education.degree}</p>
        <p>{education.school}</p>
        <p>{education.score}</p>
      </Block>

      <Block title="Skills">
        <p>{stack.join(', ')}</p>
      </Block>

      <Block title="Projects">
        <ul className="space-y-4">
          {projects.map((p) => (
            <li key={p.slug}>
              <p className="font-semibold text-ink">{p.title}</p>
              <p>{p.summary}</p>
              <p className="text-sm">{p.stack.join(', ')}</p>
              {p.repo && (
                <a className={link} href={p.repo} target="_blank" rel="noopener noreferrer">
                  Code
                </a>
              )}
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Contact">
        <ul className="space-y-1">
          <li>
            <a className={link} href={`mailto:${PROFILE.socials.email}`}>
              {PROFILE.socials.email}
            </a>
          </li>
          <li>
            <a className={link} href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className={link} href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
        </ul>
      </Block>
    </main>
  )
}