import { useState } from 'react'
import { Phone, Mail, Facebook, Instagram, MessageCircle, Send, MapPin, Clock } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

export default function Contact() {
  const [form, setForm] = useState({ nom: '', email: '', objet: 'partenariat', message: '' })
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
          <Mail size={36} className="mx-auto mb-4 opacity-80" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Contactez-nous
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Une question, un partenariat, un projet ? Nous répondons sous 48h.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Infos contact */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'var(--font-display)' }}>
              Nos coordonnées
            </h2>

            <div className="card p-6 space-y-5">
              {[
                {
                  icon: Phone,
                  label: 'Téléphone',
                  value: '+229 01 94 81 45 25',
                  href: 'tel:+22901948145 25',
                },
                {
                  icon: MessageCircle,
                  label: 'WhatsApp',
                  value: '+229 01 94 81 45 25',
                  href: 'https://wa.me/22901948145 25',
                },
                {
                  icon: Mail,
                  label: 'Email',
                  value: 'huriel.dev@gmail.com',
                  href: 'mailto:huriel.dev@gmail.com',
                },
                {
                  icon: Facebook,
                  label: 'Facebook',
                  value: 'Numérique Pour Tous',
                  href: 'https://facebook.com/profile.php?id=61584937643162',
                },
                {
                  icon: Instagram,
                  label: 'Instagram',
                  value: '@hurielgeovanio',
                  href: 'https://instagram.com/hurielgeovanio',
                },
                {
                  icon: MapPin,
                  label: 'Adresse',
                  value: 'Cotonou, Bénin',
                  href: null,
                },
                {
                  icon: Clock,
                  label: 'Disponibilité',
                  value: 'Lun–Ven, 8h–18h (WAT)',
                  href: null,
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(26,107,60,0.1)' }}
                  >
                    <Icon size={18} style={{ color: 'var(--color-green)' }} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-gray-800 hover:text-green-700 transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-gray-800">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Formulaire */}
          <div ref={ref} className="reveal">
            <h2 className="text-2xl font-bold text-gray-800 mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Envoyer un message
            </h2>

            <div className="card p-8">
              {sent ? (
                <div className="text-center py-10">
                  <div
                    className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center"
                    style={{ background: 'rgba(26,107,60,0.1)' }}
                  >
                    <Send size={24} style={{ color: 'var(--color-green)' }} />
                  </div>
                  <h3 className="font-bold text-gray-800 text-xl mb-2">Message envoyé !</h3>
                  <p className="text-gray-500 text-sm">
                    Nous vous répondrons sous 48h. Merci de nous avoir contacté.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom *</label>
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
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Objet *</label>
                    <select
                      className="input-field"
                      value={form.objet}
                      onChange={e => setForm({ ...form, objet: e.target.value })}
                    >
                      <option value="partenariat">Partenariat</option>
                      <option value="don">Don</option>
                      <option value="benevole">Bénévolat</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                    <textarea
                      rows={6} required
                      className="input-field resize-none"
                      placeholder="Décrivez votre demande..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center">
                    <Send size={16} />
                    Envoyer le message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
