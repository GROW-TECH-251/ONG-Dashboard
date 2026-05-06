import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { useReveal } from '../../hooks/useReveal'
import { evolutionDons, budgetsProjets, repartitionSecteurs } from '../../data/projets'

const GREEN  = '#1a6b3c'
const GOLD   = '#d4a017'
const GREEN2 = '#22873f'

function formatFCFA(v) {
  if (v >= 1000000) return (v / 1000000).toFixed(1) + 'M'
  if (v >= 1000) return Math.round(v / 1000) + 'k'
  return v
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white rounded-xl shadow-hover p-3 text-sm border border-gray-100">
      <p className="font-semibold text-gray-700 mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>
          {p.name} : {formatFCFA(p.value)} FCFA
        </p>
      ))}
    </div>
  )
}

export default function SectionImpact() {
  const ref1 = useReveal()
  const ref2 = useReveal()
  const ref3 = useReveal()

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="section-tag">📊 Nos chiffres</span>
          <h2 className="section-title">Impact mesurable, transparent</h2>
          <p className="section-subtitle mx-auto">
            Des données réelles pour nos bailleurs et partenaires institutionnels.
          </p>
        </div>

        {/* Grille graphiques */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">

          {/* Area chart — évolution dons */}
          <div ref={ref1} className="reveal card p-6">
            <h3 className="font-semibold text-gray-800 mb-1">Évolution des dons — 12 mois</h3>
            <p className="text-xs text-gray-400 mb-6">Montants mensuels collectés (FCFA)</p>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={evolutionDons} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradDons" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor={GREEN} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={GREEN} stopOpacity={0}   />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="mois" tick={{ fontSize: 11 }} />
                <YAxis tickFormatter={formatFCFA} tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="montant"
                  name="Dons"
                  stroke={GREEN}
                  strokeWidth={2.5}
                  fill="url(#gradDons)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Bar chart — budgets projets */}
          <div ref={ref2} className="reveal card p-6">
            <h3 className="font-semibold text-gray-800 mb-1">Budget par projet</h3>
            <p className="text-xs text-gray-400 mb-6">Alloué vs consommé (FCFA)</p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart
                data={budgetsProjets.slice(0, 6)}
                layout="vertical"
                margin={{ top: 0, right: 20, left: 10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis type="number" tickFormatter={formatFCFA} tick={{ fontSize: 10 }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={90} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="alloue"  name="Alloué"   fill={GREEN}  radius={[0,4,4,0]} />
                <Bar dataKey="depense" name="Dépensé"  fill={GOLD}   radius={[0,4,4,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie chart — répartition secteurs */}
        <div ref={ref3} className="reveal card p-6 max-w-lg mx-auto">
          <h3 className="font-semibold text-gray-800 mb-1 text-center">Répartition par secteur</h3>
          <p className="text-xs text-gray-400 mb-4 text-center">% du budget total par domaine d'intervention</p>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={repartitionSecteurs}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
              >
                {repartitionSecteurs.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v) => [`${v}%`, '']}
                contentStyle={{ borderRadius: 8, fontSize: 12 }}
              />
              <Legend
                iconType="circle"
                iconSize={10}
                wrapperStyle={{ fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  )
}
