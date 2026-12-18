import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { NAV_LINKS } from '../data/nav'
import { PROFILE } from '../data/profile'
import { Link } from 'react-router'

const iconLink =
  'rounded-lg p-2 text-muted transition-colors hover:bg-white/5 hover:text-ink'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-canvas/75 backdrop-blur-md">
      <div className="container-page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-extrabold tracking-tight">
            SHADOW<span className="text-sovereign-light">MONARCH</span>
          </p>
          <p className="mt-1 text-sm text-muted">
            © {new Date().getFullYear()} Charan. Built with React and Tailwind CSS.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {NAV_LINKS.map((link) => (
            <Link key={link.id} to={`/#${link.id}`} className="transition-colors hover:text-ink">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
            <GithubIcon />
          </a>
          <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}>
            <LinkedinIcon />
          </a>
          <a href={`mailto:${PROFILE.socials.email}`} aria-label="Email" className={iconLink}>
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  )
}