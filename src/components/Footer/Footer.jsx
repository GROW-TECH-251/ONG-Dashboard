import { Link } from 'react-router-dom'
import { Phone, Mail, Facebook, Instagram, MapPin, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--color-dark)' }} className="text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm"
              style={{ background: 'var(--color-green)' }}
            >
              N
            </div>
            <div>
              <div className="font-bold text-sm" style={{ fontFamily: 'var(--font-display)' }}>
                Numérique Pour Tous
              </div>
              <div className="text-xs text-gray-400">Bénin</div>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Connecter chaque communauté béninoise au numérique pour un avenir plus inclusif.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-gray-300">
            Navigation
          </h4>
          <ul className="space-y-2">
            {[
              { to: '/',                label: 'Accueil' },
              { to: '/projets',         label: 'Nos projets' },
              { to: '/impact',          label: 'Impact' },
              { to: '/nous-rejoindre',  label: 'Nous rejoindre' },
              { to: '/don',             label: 'Faire un don' },
              { to: '/contact',         label: 'Contact' },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-gray-300">
            Contact
          </h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 text-sm text-gray-400">
              <Phone size={14} className="flex-shrink-0" style={{ color: 'var(--color-green)' }} />
              +229 01 94 81 45 25
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-400">
              <Mail size={14} className="flex-shrink-0" style={{ color: 'var(--color-green)' }} />
              huriel.dev@gmail.com
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-400">
              <MapPin size={14} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--color-green)' }} />
              Cotonou, Bénin
            </li>
          </ul>

          <div className="flex gap-3 mt-5">
            <a
              href="https://facebook.com/profile.php?id=61584937643162"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <Facebook size={16} />
            </a>
            <a
              href="https://instagram.com/hurielgeovanio"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <Instagram size={16} />
            </a>
          </div>
        </div>

        {/* CTA don */}
        <div>
          <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-gray-300">
            Soutenir
          </h4>
          <p className="text-gray-400 text-sm mb-4 leading-relaxed">
            Chaque don finance directement un projet terrain au Bénin.
          </p>
          <Link to="/don" className="btn-gold text-sm justify-center w-full">
            <Heart size={14} />
            Faire un don
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <span>© 2025 Numérique Pour Tous — ONG béninoise</span>
          <span>Développé par <span style={{ color: 'var(--color-green)' }}>GROW TECH</span></span>
        </div>
      </div>
    </footer>
  )
}
