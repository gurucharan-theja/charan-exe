import { BrowserRouter, Routes, Route } from 'react-router'
import Header from './components/Header'
import ShadowEmbers from './components/ShadowEmbers'
import Footer from './components/Footer'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import ScrollManager from './components/ScrollManager'

export default function App() {
  return (
    <BrowserRouter>
      <ShadowEmbers />
      <Header />
      <ScrollManager />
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