import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, Heart } from 'lucide-react'

const navItems = [
  { to: '/',               label: 'Accueil' },
  { to: '/projets',        label: 'Projets' },
  { to: '/impact',         label: 'Impact' },
  { to: '/nous-rejoindre', label: 'Nous rejoindre' },
  { to: '/contact',        label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-sm' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm"
            style={{ background: 'var(--color-green)' }}
          >
            N
          </div>
          <div className="leading-tight">
            <div className="font-bold text-sm" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-green)' }}>
              Numérique
            </div>
            <div className="text-xs text-gray-500 font-medium">Pour Tous · Bénin</div>
          </div>
        </Link>

        {/* Nav desktop */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `nav-link text-sm font-medium ${isActive ? 'active' : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* CTA desktop */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => navigate('/don')}
            className="btn-primary text-sm py-2 px-5"
          >
            <Heart size={14} />
            Faire un don
          </button>
        </div>

        {/* Burger mobile */}
        <button
          className="md:hidden p-2 rounded-lg"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Menu mobile */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-3">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-sm font-medium py-2 border-b border-gray-50 ${
                  isActive ? 'text-green-800 font-semibold' : 'text-gray-700'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <button
            onClick={() => { navigate('/don'); setOpen(false) }}
            className="btn-primary text-sm mt-2 justify-center"
          >
            <Heart size={14} />
            Faire un don
          </button>
        </div>
      )}
    </header>
  )
}
