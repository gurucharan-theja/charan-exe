import Hero from '../sections/Hero'
import About from '../sections/About'
import TechStack from '../sections/TechStack'
import Projects from '../sections/Projects'
import Experience from '../sections/Experience'
import Contact from '../sections/Contact'
import useTitle from '../hooks/useTitle'

export default function Home() {
  useTitle()
  return (
    <>
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Experience />
      <Contact />
    </>
  )
}