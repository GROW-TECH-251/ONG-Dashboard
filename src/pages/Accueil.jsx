import { useNavigate } from 'react-router-dom'
import { ArrowRight, Building2 } from 'lucide-react'
import Hero from '../components/Hero/Hero'
import StatsBar from '../components/StatsBar/StatsBar'
import SectionImpact from '../components/SectionImpact/SectionImpact'
import CarteInteractive from '../components/CarteInteractive/CarteInteractive'
import StoriesCarrousel from '../components/StoriesCarrousel/StoriesCarrousel'
import SectionDons from '../components/SectionDons/SectionDons'
import ProjetCard from '../components/ProjetCard/ProjetCard'
import { projets, partenaires } from '../data/projets'
import { useReveal } from '../hooks/useReveal'

function SectionProjetsPreview() {
  const navigate = useNavigate()
  const ref = useReveal()
  const actifs = projets.filter(p => p.statut === 'actif').slice(0, 3)

  return (
    <section className="py-20" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="section-tag">🚀 Projets actifs</span>
            <h2 className="section-title">Ce que nous faisons en ce moment</h2>
          </div>
          <button
            onClick={() => navigate('/projets')}
            className="btn-outline text-sm flex-shrink-0"
          >
            Tous les projets
            <ArrowRight size={14} />
          </button>
        </div>

        <div ref={ref} className="reveal grid grid-cols-1 md:grid-cols-3 gap-6">
          {actifs.map(p => <ProjetCard key={p.id} projet={p} />)}
        </div>
      </div>
    </section>
  )
}

function SectionBailleurs() {
  const ref = useReveal()
  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="reveal text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-8">
            Ils nous font confiance
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {partenaires.map((p) => (
              <div
                key={p.nom}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-50 text-gray-600 font-medium text-sm hover:bg-gray-100 transition-colors"
              >
                <Building2 size={16} style={{ color: 'var(--color-green)' }} />
                {p.nom}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Accueil() {
  return (
    <>
      <Hero />
      <StatsBar />
      <SectionProjetsPreview />
      <SectionImpact />
      <CarteInteractive />
      <StoriesCarrousel />
      <SectionBailleurs />
      <SectionDons />
    </>
  )
}
