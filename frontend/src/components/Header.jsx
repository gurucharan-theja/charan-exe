import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import LiquidButton from './LiquidButton'
import useActiveSection from '../hooks/useActiveSection'
import { NAV_LINKS } from '../data/nav'
import { Link } from 'react-router'
import CvModal from './CvModal'
// defined outside the component so the array is created only once
const SECTION_IDS = NAV_LINKS.map((link) => link.id)


export default function Header({ pathname, onRecruiterMode }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)
  const [cvOpen, setCvOpen] = useState(false)
const section = useActiveSection(SECTION_IDS, pathname)
const active = pathname === '/' ? section : null

  // glass background once scrolled + smart hide on scroll down / reveal on scroll up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 12)
      if (y <= 80) {
        setHidden(false)
      } else if (y > lastY.current + 4) {
        setHidden(true)
      } else if (y < lastY.current - 4) {
        setHidden(false)
      }
      lastY.current = y
    }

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
    <>
      <header
      className={`sticky top-0 z-50 border-b motion-safe:transition-[transform,background-color,border-color] motion-safe:duration-300 focus-within:translate-y-0 ${
        hidden && !open ? '-translate-y-full' : 'translate-y-0'
      } ${
        scrolled || open
          ? 'border-line bg-canvas/85 backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="container-page grid h-16 grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]">
        {/* zone 1: wordmark */}
        <Link to="/#home" className="font-display text-lg font-extrabold tracking-tight">
          SHADOW<span className="text-sovereign-light">MONARCH</span>
        </Link>

        {/* zone 2: links (desktop) */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id
            return (
              <Link
                key={link.id} to
                  ={`/#${link.id}`}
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
              </Link>
            )
          })}
        </nav>

        {/* zone 3: CV button (desktop) */}
      <div className="hidden items-center gap-3 justify-self-end lg:flex">
  <button
    type="button"
    onClick={onRecruiterMode}
    className="whitespace-nowrap text-sm font-medium text-muted hover:text-ink"
  >
    Recruiter Mode
  </button>
  <LiquidButton type="button" onClick={() => setCvOpen(true)} className="whitespace-nowrap">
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
          className="border-t border-line bg-canvas/95 px-5 pb-6 pt-3 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <Link
                  to={`/#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-3 text-lg font-medium ${
                    active === link.id ? 'text-sovereign-light' : 'text-ink'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
  type="button"
  onClick={onRecruiterMode}
  className="block w-full rounded-lg px-3 py-3 text-left text-lg font-medium text-system-light"
>
  Recruiter Mode
</button><LiquidButton
  type="button"
  onClick={() => {
    setOpen(false)
    setCvOpen(true)
  }}
  className="mt-4 w-full"
>
  Download CV
</LiquidButton>
        </nav>
      )}
      </header>
      {cvOpen && <CvModal onClose={() => setCvOpen(false)} />}
    </>
  )
}
