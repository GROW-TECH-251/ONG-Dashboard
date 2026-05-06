import { useState } from 'react'
import { Users, Handshake, Send, Building2 } from 'lucide-react'
import { equipe, partenaires } from '../data/projets'
import { useReveal } from '../hooks/useReveal'

export default function NousRejoindre() {
  const [form, setForm] = useState({ nom: '', email: '', type: 'benevole', message: '' })
  const [sent, setSent] = useState(false)
  const ref = useReveal()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen pt-16" style={{ background: 'var(--color-bg)' }}>
      {/* Header */}
      <div style={{ background: 'var(--color-green)' }} className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center text-white">
          <Users size={36} className="mx-auto mb-4 opacity-80" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Rejoignez-nous
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Bénévoles, partenaires, bailleurs — ensemble, nous connectons le Bénin.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">

        {/* Équipe */}
        <section>
          <div className="text-center mb-10">
            <span className="section-tag">👥 Notre équipe</span>
            <h2 className="section-title">Les visages de Numérique Pour Tous</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipe.map((m) => (
              <div key={m.nom} className="card p-6 text-center">
                <div
                  className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-xl font-bold"
                  style={{ background: 'var(--color-green)' }}
                >
                  {m.nom.charAt(0)}
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{m.nom}</h3>
                <p className="text-xs font-semibold mb-3" style={{ color: 'var(--color-gold)' }}>{m.role}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Partenaires */}
        <section>
          <div className="text-center mb-10">
            <span className="section-tag">🤝 Partenaires</span>
            <h2 className="section-title">Ils nous soutiennent</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {partenaires.map((p) => (
              <div key={p.nom} className="card p-5 text-center hover:shadow-ong transition-shadow">
                <div
                  className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center"
                  style={{ background: 'rgba(26,107,60,0.1)' }}
                >
                  <Building2 size={18} style={{ color: 'var(--color-green)' }} />
                </div>
                <p className="text-xs font-semibold text-gray-700 text-center leading-snug">{p.nom}</p>
                <p className="text-xs text-gray-400 mt-1 capitalize">{p.type}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Formulaire candidature */}
        <section>
          <div className="text-center mb-10">
            <span className="section-tag">📩 Candidater</span>
            <h2 className="section-title">Rejoindre la mission</h2>
          </div>

          <div ref={ref} className="reveal max-w-2xl mx-auto card p-8">
            {sent ? (
              <div className="text-center py-8">
                <div
                  className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center"
                  style={{ background: 'rgba(26,107,60,0.1)' }}
                >
                  <Send size={24} style={{ color: 'var(--color-green)' }} />
                </div>
                <h3 className="font-bold text-gray-800 text-xl mb-2">Message envoyé !</h3>
                <p className="text-gray-500 text-sm">
                  Nous reviendrons vers vous sous 48–72h. Merci de l'intérêt que vous portez à notre mission.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom complet *</label>
                    <input
                      type="text" required
                      className="input-field"
                      value={form.nom}
                      onChange={e => setForm({ ...form, nom: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                    <input
                      type="email" required
                      className="input-field"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Type de collaboration *</label>
                  <select
                    className="input-field"
                    value={form.type}
                    onChange={e => setForm({ ...form, type: e.target.value })}
                  >
                    <option value="benevole">Bénévolat</option>
                    <option value="partenariat">Partenariat</option>
                    <option value="bailleur">Financement / Bailleur</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Votre message *</label>
                  <textarea
                    rows={5} required
                    className="input-field resize-none"
                    placeholder="Présentez-vous et expliquez comment vous souhaitez contribuer..."
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  <Send size={16} />
                  Envoyer ma candidature
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
