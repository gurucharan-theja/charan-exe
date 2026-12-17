import { BrowserRouter, Routes, Route } from 'react-router'
import Header from './components/Header'
import ShadowEmbers from './components/ShadowEmbers'
import Footer from './components/Footer'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'

export default function App() {
  return (
    <BrowserRouter>
      <ShadowEmbers />
      <Header />
      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<CaseStudy />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}