import { useNavigate } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'
import { useReveal } from '../../hooks/useReveal'

export default function SectionDons() {
  const navigate = useNavigate()
  const ref = useReveal()

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Image de fond */}
      <div className="absolute inset-0">
        <img
          src="/assets/images/ONGdashboard13.png"
          alt="Communauté numérique"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(26,107,60,0.88)' }} />
      </div>

      <div ref={ref} className="reveal relative z-10 max-w-3xl mx-auto px-6 text-center">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold text-white/80 border border-white/30 mb-6">
          <Heart size={12} />
          Soutenir notre mission
        </span>

        <h2
          className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Chaque don connecte une famille
        </h2>

        <p className="text-white/80 text-lg mb-10 leading-relaxed">
          1 000 FCFA offre 1 heure d'internet à un élève. 10 000 FCFA finance une journée de formation. Donnez maintenant via Mobile Money ou carte bancaire.
        </p>

        {/* Montants rapides */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[1000, 5000, 10000, 25000].map((m) => (
            <button
              key={m}
              onClick={() => navigate('/don')}
              className="px-5 py-2.5 rounded-full border-2 border-white/40 text-white font-semibold text-sm hover:bg-white hover:text-green-800 transition-all duration-200"
            >
              {m.toLocaleString('fr-FR')} FCFA
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => navigate('/don')}
            className="btn-gold text-base py-3 px-8"
          >
            <Heart size={18} />
            Faire un don maintenant
            <ArrowRight size={18} />
          </button>
        </div>

        <p className="text-white/50 text-xs mt-6">
          MTN Money · Moov Money · Carte bancaire — Facture PDF automatique
        </p>
      </div>
    </section>
  )
}
