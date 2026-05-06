import { useNavigate } from 'react-router-dom'
import { MapPin, Calendar, Users, ArrowRight } from 'lucide-react'
import { statutClass, statutLabel, formatFCFA, progressPercent, formatDateShort } from '../../utils/formatters'

export default function ProjetCard({ projet }) {
  const navigate = useNavigate()
  const pct = progressPercent(projet.budget_depense, projet.budget_total)

  return (
    <div
      className="card cursor-pointer group"
      onClick={() => navigate(`/projets/${projet.slug}`)}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={projet.image}
          alt={projet.titre}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-card-gradient" />

        {/* Badge statut */}
        <div className="absolute top-3 left-3">
          <span className={statutClass(projet.statut)}>
            {statutLabel(projet.statut)}
          </span>
        </div>

        {/* Secteur */}
        <div className="absolute bottom-3 left-3">
          <span className="text-xs text-white/80 bg-black/30 px-2 py-1 rounded-full backdrop-blur-sm">
            {projet.secteur}
          </span>
        </div>
      </div>

      {/* Contenu */}
      <div className="p-5">
        <h3
          className="font-bold text-gray-800 text-lg mb-1 group-hover:text-green-800 transition-colors"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {projet.titre}
        </h3>
        <p className="text-sm text-gray-500 mb-4 line-clamp-2 leading-relaxed">
          {projet.description}
        </p>

        {/* Infos */}
        <div className="flex flex-col gap-1.5 mb-4">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <MapPin size={12} style={{ color: 'var(--color-green)' }} />
            {projet.zone} — {projet.commune}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Calendar size={12} style={{ color: 'var(--color-green)' }} />
            {formatDateShort(projet.date_debut)} → {formatDateShort(projet.date_fin)}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Users size={12} style={{ color: 'var(--color-green)' }} />
            {projet.beneficiaires_actuels.toLocaleString('fr-FR')} / {projet.beneficiaires_vises.toLocaleString('fr-FR')} bénéficiaires
          </div>
        </div>

        {/* Barre de progression budget */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Budget consommé</span>
            <span className="font-semibold" style={{ color: 'var(--color-green)' }}>{pct}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>{formatFCFA(projet.budget_depense)}</span>
            <span>{formatFCFA(projet.budget_total)}</span>
          </div>
        </div>

        {/* CTA */}
        <button
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 border-2"
          style={{ borderColor: 'var(--color-green)', color: 'var(--color-green)' }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'var(--color-green)'
            e.currentTarget.style.color = 'white'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.color = 'var(--color-green)'
          }}
        >
          Voir le projet
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  )
}
