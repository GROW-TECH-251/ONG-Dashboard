import {
  LineChart, Line, BarChart, Bar, ComposedChart, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  RadialBarChart, RadialBar
} from 'recharts'
import { Download, TrendingUp, Users, Globe, DollarSign } from 'lucide-react'
import CarteInteractive from '../components/CarteInteractive/CarteInteractive'
import { evolutionPluriannuelle, comparaisonZones, statsGlobales } from '../data/projets'
import { formatFCFA } from '../utils/formatters'
import { useReveal } from '../hooks/useReveal'

const GREEN  = '#1a6b3c'
const GOLD   = '#d4a017'
const GREEN2 = '#22873f'

function BigStat({ icon: Icon, value, label, suffix = '' }) {
  return (
    <div className="card p-8 text-center">
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
        style={{ background: 'rgba(26,107,60,0.1)' }}
      >
        <Icon size={26} style={{ color: 'var(--color-green)' }} />
      </div>
      <div
        className="text-5xl font-bold mb-2"
        style={{ fontFamily: 'var(--font-display)', color: 'var(--color-green)' }}
      >
        {value}{suffix}
      </div>
      <p className="text-gray-500 text-sm font-medium">{label}</p>
    </div>
  )
}

export default function Impact() {
  const ref1 = useReveal()
  const ref2 = useReveal()
  const ref3 = useReveal()
  const ref4 = useReveal()

  const taux = [{ name: 'Couverture', value: statsGlobales.taux_couverture, fill: GREEN }]

  return (
    <div className="min-h-screen pt-16" style={{ background: 'var(--color-bg)' }}>
      {/* Header */}
      <div style={{ background: 'var(--color-green)' }} className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center text-white">
          <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-semibold mb-4">
            Rapport d'impact — 2022–2025
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Notre impact, en chiffres
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Des données vérifiées pour nos bailleurs institutionnels — UE, UNICEF, fondations et partenaires.
          </p>
          <button className="btn-gold text-sm">
            <Download size={15} />
            Télécharger le rapport annuel PDF
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-14 space-y-14">

        {/* Big stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          <BigStat icon={Users}      value={statsGlobales.beneficiaires_total.toLocaleString('fr-FR')} label="Bénéficiaires totaux" />
          <BigStat icon={TrendingUp} value={statsGlobales.equipements.toLocaleString('fr-FR')} label="Équipements distribués" />
          <BigStat icon={Globe}      value={statsGlobales.zones_couvertes} label="Départements couverts" />
          <BigStat icon={DollarSign} value={formatFCFA(statsGlobales.montant_collecte)} label="Budget mobilisé" />
        </div>

        {/* Évolution pluriannuelle */}
        <div ref={ref1} className="reveal card p-8">
          <h2 className="font-bold text-gray-800 text-2xl mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            Évolution pluriannuelle des bénéficiaires
          </h2>
          <p className="text-sm text-gray-400 mb-8">Nombre cumulatif de bénéficiaires par année</p>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={evolutionPluriannuelle}>
              <defs>
                <linearGradient id="gradBenef" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={GREEN} stopOpacity={0.25} />
                  <stop offset="95%" stopColor={GREEN} stopOpacity={0}    />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="annee" tick={{ fontSize: 13 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={v => [v.toLocaleString('fr-FR'), 'Bénéficiaires']}
                contentStyle={{ borderRadius: 8, fontSize: 12 }}
              />
              <Area type="monotone" dataKey="beneficiaires" name="Bénéficiaires"
                stroke={GREEN} strokeWidth={3} fill="url(#gradBenef)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Budget alloué vs dépensé — Composed */}
        <div ref={ref2} className="reveal card p-8">
          <h2 className="font-bold text-gray-800 text-2xl mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            Budget alloué vs dépensé — global
          </h2>
          <p className="text-sm text-gray-400 mb-8">Comparaison annuelle (FCFA)</p>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={evolutionPluriannuelle}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="annee" tick={{ fontSize: 13 }} />
              <YAxis tickFormatter={v => (v/1000000).toFixed(0)+'M'} tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={v => [formatFCFA(v)]}
                contentStyle={{ borderRadius: 8, fontSize: 12 }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="budget" name="Budget alloué" fill={GREEN} opacity={0.8} radius={[4,4,0,0]} />
              <Line dataKey="dons"  name="Dons reçus"   stroke={GOLD} strokeWidth={2.5} dot={{ fill: GOLD, r: 4 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Comparaison zones */}
        <div ref={ref3} className="reveal card p-8">
          <h2 className="font-bold text-gray-800 text-2xl mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            Bénéficiaires par zone géographique
          </h2>
          <p className="text-sm text-gray-400 mb-8">Répartition des bénéficiaires par département</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={comparaisonZones} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="zone" tick={{ fontSize: 12 }} width={80} />
              <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="beneficiaires" name="Bénéficiaires" fill={GREEN} radius={[0,4,4,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Taux couverture + Carte */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div ref={ref4} className="reveal card p-8 flex flex-col items-center justify-center">
            <h2 className="font-bold text-gray-800 text-xl mb-2 text-center" style={{ fontFamily: 'var(--font-display)' }}>
              Taux de couverture numérique
            </h2>
            <p className="text-sm text-gray-400 mb-6 text-center">% des zones cibles couvertes</p>
            <ResponsiveContainer width="100%" height={220}>
              <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={taux} startAngle={90} endAngle={-270}>
                <RadialBar background dataKey="value" cornerRadius={8} />
                <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, fill: GREEN }}>
                  {statsGlobales.taux_couverture}%
                </text>
                <text x="50%" y="60%" textAnchor="middle" dominantBaseline="middle"
                  style={{ fontSize: 13, fill: '#9ca3af' }}>
                  couvert
                </text>
              </RadialBarChart>
            </ResponsiveContainer>
          </div>

          <div className="card overflow-hidden">
            <CarteInteractive compact />
          </div>
        </div>

        {/* CTA rapport */}
        <div
          className="rounded-2xl p-10 text-center text-white"
          style={{ background: 'var(--color-green)' }}
        >
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            Accédez au rapport d'impact complet
          </h2>
          <p className="text-white/80 mb-6">
            Méthodologie, sources, données vérifiées — format PDF standard bailleurs institutionnels.
          </p>
          <button className="btn-gold">
            <Download size={16} />
            Télécharger le rapport 2024 (PDF)
          </button>
        </div>
      </div>
    </div>
  )
}
