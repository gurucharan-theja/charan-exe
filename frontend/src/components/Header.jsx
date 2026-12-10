import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import LiquidButton from './LiquidButton'
import useActiveSection from '../hooks/useActiveSection'
import { NAV_LINKS } from '../data/nav'

// defined outside the component so the array is created only once
const SECTION_IDS = NAV_LINKS.map((link) => link.id)
const CV_PATH = '/Charan-CV.pdf'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  // glass background once the page has scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // while the mobile menu is open: Escape closes it, page scroll is locked,
  // and growing the window to desktop width closes it
  useEffect(() => {
    if (!open) return

    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const desktop = window.matchMedia('(min-width: 768px)')
    const onResize = (e) => e.matches && setOpen(false)

    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? 'border-line bg-canvas/80 backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto] items-center px-5 md:grid-cols-[1fr_auto_1fr]">
        {/* zone 1: wordmark */}
        <a href="#home" className="font-display text-lg font-extrabold tracking-tight">
          CHARAN<span className="text-sovereign-light">.exe</span>
        </a>

        {/* zone 2: links (desktop) */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-1 h-0.5 origin-left rounded bg-sovereign-light transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        {/* zone 3: CV button (desktop) */}
        <div className="hidden justify-self-end md:block">
          <LiquidButton href={CV_PATH} download>
            Download CV
          </LiquidButton>
        </div>

        {/* menu button (mobile) */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="justify-self-end rounded-lg p-2 text-ink hover:bg-white/5 md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* mobile menu panel */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-line bg-canvas/95 px-5 pb-6 pt-3 md:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-3 text-lg font-medium ${
                    active === link.id ? 'text-sovereign-light' : 'text-ink'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <LiquidButton href={CV_PATH} download className="mt-4 w-full">
            Download CV
          </LiquidButton>
        </nav>
      )}
    </header>
  )
}