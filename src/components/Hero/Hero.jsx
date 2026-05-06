import { useNavigate } from 'react-router-dom'
import { Heart, ChevronDown, ArrowRight } from 'lucide-react'

export default function Hero() {
  const navigate = useNavigate()

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Image de fond */}
      <div className="absolute inset-0">
        <img
          src="/assets/images/ONGdashboard1.png"
          alt="Enfants avec ordinateurs au Bénin"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-gradient" />
      </div>

      {/* Contenu */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="max-w-3xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold text-white/90 border border-white/30 bg-white/10 backdrop-blur-sm mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            ONG béninoise — Accès au numérique
          </div>

          {/* Titre */}
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            L'accès au numérique pour chaque communauté au Bénin
          </h1>

          {/* Sous-titre */}
          <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed max-w-2xl">
            Nous connectons les communautés défavorisées au numérique — ordinateurs, internet, formation — pour un avenir plus inclusif et équitable.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => navigate('/projets')}
              className="btn-gold text-base py-3 px-8"
            >
              Découvrir nos projets
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => navigate('/don')}
              className="btn-outline-white text-base py-3 px-8"
            >
              <Heart size={18} />
              Faire un don
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 flex flex-col items-center gap-1 animate-bounce">
        <span className="text-xs">Défiler</span>
        <ChevronDown size={16} />
      </div>
    </section>
  )
}
