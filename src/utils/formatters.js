export function formatFCFA(montant) {
  if (montant >= 1000000) return (montant / 1000000).toFixed(1) + 'M FCFA'
  if (montant >= 1000) return Math.round(montant / 1000) + 'k FCFA'
  return montant.toLocaleString('fr-FR') + ' FCFA'
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric'
  })
}

export function formatDateShort(dateStr) {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    month: 'short', year: 'numeric'
  })
}

export function progressPercent(depense, total) {
  return Math.min(Math.round((depense / total) * 100), 100)
}

export function statutLabel(statut) {
  const map = {
    actif:     'Actif',
    planifie:  'Planifié',
    termine:   'Terminé',
    suspendu:  'Suspendu',
  }
  return map[statut] || statut
}

export function statutClass(statut) {
  const map = {
    actif:    'badge-actif',
    planifie: 'badge-planifie',
    termine:  'badge-termine',
    suspendu: 'badge-suspendu',
  }
  return map[statut] || 'badge-planifie'
}
