import Header from './components/Header'
import Hero from './sections/Hero'
import { NAV_LINKS } from './data/nav'

const PLACEHOLDERS = NAV_LINKS.filter((link) => link.id !== 'home')

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {PLACEHOLDERS.map((link) => (
          <section
            key={link.id}
            id={link.id}
            className="flex min-h-screen scroll-mt-16 items-center justify-center border-t border-line"
          >
            <h2 className="font-display text-5xl font-bold">{link.label}</h2>
          </section>
        ))}
      </main>
    </>
  )
}