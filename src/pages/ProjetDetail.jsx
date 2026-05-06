import { useParams, useNavigate } from 'react-router-dom'
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { MapPin, Calendar, Users, ArrowLeft, Download, Heart, CheckCircle, Circle } from 'lucide-react'
import StoriesCarrousel from '../components/StoriesCarrousel/StoriesCarrousel'
import { projets } from '../data/projets'
import { formatFCFA, formatDate, progressPercent, statutClass, statutLabel } from '../utils/formatters'

const GREEN = '#1a6b3c'
const GOLD  = '#d4a017'
const COLORS = [GREEN, GOLD, '#22873f', '#e8b520', '#86efac']

export default function ProjetDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const projet = projets.find(p => p.slug === slug)

  if (!projet) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Projet introuvable.</p>
          <button onClick={() => navigate('/projets')} className="btn-primary">
            Retour aux projets
          </button>
        </div>
      </div>
    )
  }

  const pct = progressPercent(projet.budget_depense, projet.budget_total)
  const equipData = Object.entries(projet.equipements)
    .filter(([, v]) => v > 0)
    .map(([k, v]) => ({
      name: { laptops: 'Laptops', tablettes: 'Tablettes', routeurs: 'Routeurs', serveurs: 'Serveurs' }[k] || k,
      value: v,
    }))

  return (
    <div className="min-h-screen pt-16" style={{ background: 'var(--color-bg)' }}>

      {/* Cover image */}
      <div className="relative h-72 md:h-96">
        <img
          src={projet.image}
          alt={projet.titre}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-gradient" />

        {/* Back button */}
        <button
          onClick={() => navigate('/projets')}
          className="absolute top-6 left-6 flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium transition-colors"
        >
          <ArrowLeft size={16} />
          Retour aux projets
        </button>

        {/* Titre overlay */}
        <div className="absolute bottom-8 left-6 right-6 max-w-4xl">
          <span className={`${statutClass(projet.statut)} mb-3`}>
            {statutLabel(projet.statut)}
          </span>
          <h1
            className="text-3xl md:text-4xl font-bold text-white mt-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {projet.titre}
          </h1>
          <p className="text-white/70 text-sm mt-1">{projet.secteur}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Colonne principale */}
          <div className="lg:col-span-2 space-y-8">

            {/* Description */}
            <div className="card p-6">
              <h2 className="font-bold text-gray-800 text-xl mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                Description du projet
              </h2>
              <p className="text-gray-600 leading-relaxed">{projet.description}</p>
            </div>

            {/* Graphiques */}
            {projet.budget_phases.length > 0 && (
              <div className="card p-6">
                <h2 className="font-bold text-gray-800 text-xl mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                  Budget par phase
                </h2>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={projet.budget_phases}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="phase" tick={{ fontSize: 12 }} />
                    <YAxis tickFormatter={v => (v/1000000).toFixed(1)+'M'} tick={{ fontSize: 11 }} />
                    <Tooltip
                      formatter={v => [formatFCFA(v)]}
                      contentStyle={{ borderRadius: 8, fontSize: 12 }}
                    />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="alloue"  name="Alloué"  fill={GREEN} radius={[4,4,0,0]} />
                    <Bar dataKey="depense" name="Dépensé" fill={GOLD}  radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {projet.evolution_beneficiaires.length > 0 && (
              <div className="card p-6">
                <h2 className="font-bold text-gray-800 text-xl mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                  Évolution des bénéficiaires
                </h2>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={projet.evolution_beneficiaires}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="mois" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                    <Line
                      type="monotone"
                      dataKey="val"
                      name="Bénéficiaires"
                      stroke={GREEN}
                      strokeWidth={2.5}
                      dot={{ fill: GREEN, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            {equipData.length > 0 && (
              <div className="card p-6">
                <h2 className="font-bold text-gray-800 text-xl mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                  Équipements distribués
                </h2>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={equipData} cx="50%" cy="50%" outerRadius={75} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                      {equipData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Timeline activités */}
            <div className="card p-6">
              <h2 className="font-bold text-gray-800 text-xl mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                Timeline des activités
              </h2>
              <div className="space-y-4">
                {projet.activites.map((act, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-0.5">
                      {act.done
                        ? <CheckCircle size={20} style={{ color: 'var(--color-green)' }} />
                        : <Circle size={20} className="text-gray-300" />
                      }
                    </div>
                    <div className="flex-1 pb-4 border-b border-gray-100 last:border-0">
                      <p className={`text-sm font-medium ${act.done ? 'text-gray-800' : 'text-gray-400'}`}>
                        {act.label}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">{formatDate(act.date)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stories terrain */}
            {projet.stories.length > 0 && (
              <div>
                <h2 className="font-bold text-gray-800 text-xl mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                  Témoignages terrain
                </h2>
                <StoriesCarrousel storyIds={projet.stories} compact />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Infos clés */}
            <div className="card p-5">
              <h3 className="font-bold text-gray-800 mb-4">Informations clés</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2 text-gray-600">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--color-green)' }} />
                  <div>
                    <p className="font-medium">{projet.zone}</p>
                    <p className="text-gray-400 text-xs">{projet.commune}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-gray-600">
                  <Calendar size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--color-green)' }} />
                  <div>
                    <p>{formatDate(projet.date_debut)}</p>
                    <p className="text-gray-400 text-xs">→ {formatDate(projet.date_fin)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users size={14} style={{ color: 'var(--color-green)' }} />
                  <span>{projet.cibles}</span>
                </div>
              </div>

              {/* Progression budget */}
              <div className="mt-5 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-xs text-gray-500 mb-2">
                  <span>Budget consommé</span>
                  <span className="font-bold" style={{ color: 'var(--color-green)' }}>{pct}%</span>
                </div>
                <div className="progress-bar mb-1">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>{formatFCFA(projet.budget_depense)}</span>
                  <span>{formatFCFA(projet.budget_total)}</span>
                </div>
              </div>

              {/* Bénéficiaires */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-xs text-gray-500 mb-2">
                  <span>Bénéficiaires atteints</span>
                  <span className="font-bold" style={{ color: 'var(--color-green)' }}>
                    {progressPercent(projet.beneficiaires_actuels, projet.beneficiaires_vises)}%
                  </span>
                </div>
                <div className="progress-bar mb-1">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${progressPercent(projet.beneficiaires_actuels, projet.beneficiaires_vises)}%`,
                      background: 'var(--color-gold)',
                    }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>{projet.beneficiaires_actuels.toLocaleString('fr-FR')}</span>
                  <span>{projet.beneficiaires_vises.toLocaleString('fr-FR')} visés</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <button className="btn-primary w-full justify-center text-sm">
              <Download size={15} />
              Télécharger le rapport PDF
            </button>
            <button
              onClick={() => navigate('/don')}
              className="btn-gold w-full justify-center text-sm"
            >
              <Heart size={15} />
              Soutenir ce projet
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
