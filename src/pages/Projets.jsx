import { useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import ProjetCard from '../components/ProjetCard/ProjetCard'
import { projets } from '../data/projets'

const STATUTS = ['Tous', 'actif', 'planifie', 'termine']
const ZONES   = ['Toutes', ...new Set(projets.map(p => p.zone))]
const SECTEURS = ['Tous', ...new Set(projets.map(p => p.secteur))]

const statutLabel = { actif: 'Actif', planifie: 'Planifié', termine: 'Terminé' }

export default function Projets() {
  const [search,  setSearch]  = useState('')
  const [statut,  setStatut]  = useState('Tous')
  const [zone,    setZone]    = useState('Toutes')
  const [secteur, setSecteur] = useState('Tous')

  const filtered = projets.filter(p => {
    const matchSearch  = p.titre.toLowerCase().includes(search.toLowerCase()) ||
                         p.zone.toLowerCase().includes(search.toLowerCase())
    const matchStatut  = statut  === 'Tous'    || p.statut  === statut
    const matchZone    = zone    === 'Toutes'  || p.zone    === zone
    const matchSecteur = secteur === 'Tous'    || p.secteur === secteur
    return matchSearch && matchStatut && matchZone && matchSecteur
  })

  return (
    <div className="min-h-screen pt-16" style={{ background: 'var(--color-bg)' }}>
      {/* Header */}
      <div style={{ background: 'var(--color-green)' }} className="py-16 px-6">
        <div className="max-w-7xl mx-auto text-center text-white">
          <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-semibold mb-4">
            {projets.length} projets au total
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Nos projets terrain
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Chaque projet est une communauté connectée, une vie transformée.
          </p>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white shadow-sm sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center gap-4">
          {/* Recherche */}
          <div className="relative flex-1 min-w-[200px]">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un projet, une zone..."
              className="input-field pl-9 py-2 text-sm"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Statut */}
          <div className="flex gap-2">
            {STATUTS.map(s => (
              <button
                key={s}
                onClick={() => setStatut(s)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                style={{
                  background: statut === s ? 'var(--color-green)' : '#f3f4f6',
                  color:      statut === s ? 'white' : '#6b7280',
                }}
              >
                {s === 'Tous' ? 'Tous' : statutLabel[s]}
              </button>
            ))}
          </div>

          {/* Zone */}
          <select
            className="input-field py-2 text-sm w-auto"
            value={zone}
            onChange={e => setZone(e.target.value)}
          >
            {ZONES.map(z => <option key={z}>{z}</option>)}
          </select>

          {/* Secteur */}
          <select
            className="input-field py-2 text-sm w-auto"
            value={secteur}
            onChange={e => setSecteur(e.target.value)}
          >
            {SECTEURS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Grille */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <SlidersHorizontal size={40} className="mx-auto mb-3 opacity-30" />
            <p>Aucun projet trouvé pour ces critères.</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-500 mb-6">
              {filtered.length} projet{filtered.length > 1 ? 's' : ''} trouvé{filtered.length > 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(p => <ProjetCard key={p.id} projet={p} />)}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
