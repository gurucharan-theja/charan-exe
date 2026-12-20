import { useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router'
import Header from './components/Header'
import ShadowEmbers from './components/ShadowEmbers'
import Footer from './components/Footer'
import ScrollManager from './components/ScrollManager'
import useGate from './hooks/useGate'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import RecruiterSummary from './pages/RecruiterSummary'

const MODE_KEY = 'charan-recruiter-mode'

function readMode() {
  try {
    return localStorage.getItem(MODE_KEY) === 'on'
  } catch {
    return false
  }
}

function Site({ onRecruiterMode }) {
  // shownLocation lags behind the real URL while the veil covers the page
  const { shownLocation, gate, closeGate } = useGate(useLocation())

  return (
    <>
      <ShadowEmbers />
      <Header pathname={shownLocation.pathname} onRecruiterMode={onRecruiterMode} />
      <ScrollManager location={shownLocation} />
      <main className="relative z-10">
        <Routes location={shownLocation}>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<CaseStudy />} />
        </Routes>
      </main>
      <Footer />
      {gate > 0 && (
        <div key={gate} aria-hidden="true" className="gate-veil" onAnimationEnd={closeGate} />
      )}
    </>
  )
}

export default function App() {
  const [recruiter, setRecruiter] = useState(readMode)

  function changeMode(on) {
    setRecruiter(on)
    window.scrollTo({ top: 0, behavior: 'instant' })
    try {
      localStorage.setItem(MODE_KEY, on ? 'on' : 'off')
    } catch {
      // storage blocked: the mode still works until the page reloads
    }
  }

  if (recruiter) return <RecruiterSummary onExit={() => changeMode(false)} />

  return (
    <BrowserRouter>
      <Site onRecruiterMode={() => changeMode(true)} />
    </BrowserRouter>
  )
}