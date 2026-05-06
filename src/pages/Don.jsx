import { useState } from 'react'
import { Heart, CheckCircle, Phone, CreditCard, Smartphone, User, Mail, Lock } from 'lucide-react'
import { projets } from '../data/projets'

const MONTANTS = [1000, 5000, 10000, 25000, 50000]

export default function Don() {
  const [montant,    setMontant]    = useState(5000)
  const [libre,      setLibre]      = useState('')
  const [anonyme,    setAnonyme]    = useState(false)
  const [paiement,   setPaiement]   = useState('mtn_money')
  const [projet,     setProjet]     = useState('')
  const [nom,        setNom]        = useState('')
  const [email,      setEmail]      = useState('')
  const [confirme,   setConfirme]   = useState(false)
  const [loading,    setLoading]    = useState(false)

  const montantFinal = libre ? parseInt(libre) || 0 : montant

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulation paiement — à remplacer par FedaPay/CinetPay
    await new Promise(r => setTimeout(r, 2000))
    setLoading(false)
    setConfirme(true)
  }

  if (confirme) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center px-6" style={{ background: 'var(--color-bg)' }}>
        <div className="card p-10 max-w-md w-full text-center">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(26,107,60,0.1)' }}
          >
            <CheckCircle size={32} style={{ color: 'var(--color-green)' }} />
          </div>
          <h2
            className="text-2xl font-bold text-gray-800 mb-3"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Merci pour votre don !
          </h2>
          <p className="text-gray-500 mb-3">
            Votre don de <span className="font-bold text-green-800">{montantFinal.toLocaleString('fr-FR')} FCFA</span> a été enregistré.
          </p>
          {email && (
            <p className="text-sm text-gray-400 mb-6">
              Une facture PDF a été envoyée à <strong>{email}</strong>.
            </p>
          )}
          <p className="text-xs text-gray-400 bg-gray-50 rounded-xl p-4">
            L'équipe de Numérique Pour Tous vous remercie chaleureusement. Votre contribution aide directement les communautés béninoises à accéder au numérique.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-16" style={{ background: 'var(--color-bg)' }}>
      {/* Header avec image */}
      <div className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/images/ONGdashboard13.png"
            alt="Don"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: 'rgba(26,107,60,0.88)' }} />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto text-center text-white">
          <Heart size={32} className="mx-auto mb-4 opacity-80" />
          <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            Faire un don
          </h1>
          <p className="text-white/80 text-lg">
            Chaque franc compte. Chaque don connecte une famille au numérique.
          </p>
        </div>
      </div>

      {/* Formulaire */}
      <div className="max-w-xl mx-auto px-6 py-12">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Montant */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-4">Choisir un montant</h3>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {MONTANTS.map(m => (
                <button
                  type="button"
                  key={m}
                  onClick={() => { setMontant(m); setLibre('') }}
                  className="py-2.5 rounded-xl text-sm font-semibold transition-all border-2"
                  style={{
                    borderColor: montant === m && !libre ? 'var(--color-green)' : '#e5e7eb',
                    background:  montant === m && !libre ? 'var(--color-green)' : 'white',
                    color:       montant === m && !libre ? 'white' : '#374151',
                  }}
                >
                  {m.toLocaleString('fr-FR')}
                </button>
              ))}
            </div>
            <div className="relative">
              <input
                type="number"
                placeholder="Autre montant (FCFA)"
                className="input-field pr-16"
                value={libre}
                onChange={e => setLibre(e.target.value)}
                min={100}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-medium">
                FCFA
              </span>
            </div>
          </div>

          {/* Projet ciblé */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-4">Projet à soutenir (optionnel)</h3>
            <select
              className="input-field"
              value={projet}
              onChange={e => setProjet(e.target.value)}
            >
              <option value="">Don général — réparti selon les besoins</option>
              {projets.filter(p => p.statut !== 'termine').map(p => (
                <option key={p.id} value={p.id}>{p.titre} ({p.zone})</option>
              ))}
            </select>
          </div>

          {/* Type de donateur */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-4">Votre identité</h3>
            <div className="flex gap-3 mb-4">
              <button
                type="button"
                onClick={() => setAnonyme(false)}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium border-2 transition-all"
                style={{
                  borderColor: !anonyme ? 'var(--color-green)' : '#e5e7eb',
                  background:  !anonyme ? 'rgba(26,107,60,0.08)' : 'white',
                  color:       !anonyme ? 'var(--color-green)' : '#6b7280',
                }}
              >
                <User size={15} />
                Don nominatif
              </button>
              <button
                type="button"
                onClick={() => setAnonyme(true)}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium border-2 transition-all"
                style={{
                  borderColor: anonyme ? 'var(--color-green)' : '#e5e7eb',
                  background:  anonyme ? 'rgba(26,107,60,0.08)' : 'white',
                  color:       anonyme ? 'var(--color-green)' : '#6b7280',
                }}
              >
                <Lock size={15} />
                Don anonyme
              </button>
            </div>

            {!anonyme && (
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Votre nom complet"
                  className="input-field"
                  value={nom}
                  onChange={e => setNom(e.target.value)}
                />
                <input
                  type="email"
                  placeholder="Votre email (pour la facture PDF)"
                  className="input-field"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>
            )}
          </div>

          {/* Mode de paiement */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-4">Mode de paiement</h3>
            <div className="space-y-3">
              {[
                { id: 'mtn_money',  label: 'MTN Mobile Money',  sub: '+229 01 94 81 45 25', icon: Smartphone },
                { id: 'moov_money', label: 'Moov Money',        sub: '+229 01 94 81 45 25', icon: Smartphone },
                { id: 'carte',      label: 'Carte bancaire',    sub: 'Visa, Mastercard',     icon: CreditCard },
              ].map(({ id, label, sub, icon: Icon }) => (
                <label
                  key={id}
                  className="flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all"
                  style={{
                    borderColor: paiement === id ? 'var(--color-green)' : '#e5e7eb',
                    background:  paiement === id ? 'rgba(26,107,60,0.05)' : 'white',
                  }}
                >
                  <input
                    type="radio"
                    name="paiement"
                    value={id}
                    checked={paiement === id}
                    onChange={() => setPaiement(id)}
                    className="sr-only"
                  />
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: paiement === id ? 'var(--color-green)' : '#f3f4f6' }}
                  >
                    <Icon size={18} color={paiement === id ? 'white' : '#6b7280'} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{label}</p>
                    <p className="text-xs text-gray-400">{sub}</p>
                  </div>
                  <div
                    className="ml-auto w-4 h-4 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: paiement === id ? 'var(--color-green)' : '#d1d5db' }}
                  >
                    {paiement === id && (
                      <div className="w-2 h-2 rounded-full" style={{ background: 'var(--color-green)' }} />
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Récap + bouton */}
          <div className="card p-6 text-center">
            <p className="text-gray-500 text-sm mb-1">Montant de votre don</p>
            <p
              className="text-4xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--color-green)' }}
            >
              {montantFinal.toLocaleString('fr-FR')} <span className="text-2xl">FCFA</span>
            </p>
            <button
              type="submit"
              disabled={loading || !montantFinal}
              className="btn-primary w-full justify-center text-base py-3 disabled:opacity-60"
            >
              {loading ? (
                <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <Heart size={18} />
              )}
              {loading ? 'Traitement en cours…' : `Donner ${montantFinal.toLocaleString('fr-FR')} FCFA`}
            </button>
            <p className="text-xs text-gray-400 mt-3">
              🔒 Paiement sécurisé · Vous recevrez une facture par email
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
