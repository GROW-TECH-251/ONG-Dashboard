import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Accueil from './pages/Accueil'
import Projets from './pages/Projets'
import ProjetDetail from './pages/ProjetDetail'
import Impact from './pages/Impact'
import NousRejoindre from './pages/NousRejoindre'
import Don from './pages/Don'
import Contact from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/"              element={<Accueil />} />
          <Route path="/projets"       element={<Projets />} />
          <Route path="/projets/:slug" element={<ProjetDetail />} />
          <Route path="/impact"        element={<Impact />} />
          <Route path="/nous-rejoindre"element={<NousRejoindre />} />
          <Route path="/don"           element={<Don />} />
          <Route path="/contact"       element={<Contact />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
