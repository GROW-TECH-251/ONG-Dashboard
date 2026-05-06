import { useState, useEffect, useRef } from 'react'
import { Users, Monitor, FolderOpen, TrendingUp } from 'lucide-react'
import { statsGlobales } from '../../data/projets'

function StatItem({ icon: Icon, value, suffix, label, delay }) {
  const [started, setStarted] = useState(false)
  const [displayed, setDisplayed] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    const timer = setTimeout(() => {
      const duration = 2000
      const start = performance.now()
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setDisplayed(Math.round(eased * value))
        if (progress < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }, delay)
    return () => clearTimeout(timer)
  }, [started, value, delay])

  const format = (n) => {
    if (n >= 1000000) return (n / 1000000).toFixed(1)
    if (n >= 1000 && suffix === 'FCFA') return Math.round(n / 1000000 * 10) / 10
    return n.toLocaleString('fr-FR')
  }

  return (
    <div ref={ref} className="flex flex-col items-center gap-2 py-8 px-6">
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-1"
        style={{ background: 'rgba(26,107,60,0.1)' }}
      >
        <Icon size={22} style={{ color: 'var(--color-green)' }} />
      </div>
      <div className="flex items-end gap-1">
        <span
          className="text-4xl font-bold tabular-nums"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-green)' }}
        >
          {value >= 1000000 ? format(displayed) : displayed.toLocaleString('fr-FR')}
        </span>
        {suffix && (
          <span className="text-lg font-semibold mb-1" style={{ color: 'var(--color-gold)' }}>
            {value >= 1000000 ? 'M ' : ''}{suffix}
          </span>
        )}
      </div>
      <span className="text-sm text-gray-500 font-medium text-center">{label}</span>
    </div>
  )
}

export default function StatsBar() {
  return (
    <section className="bg-white shadow-card border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-gray-100">
          <StatItem
            icon={Users}
            value={statsGlobales.communautes}
            suffix="+"
            label="Communautés touchées"
            delay={0}
          />
          <StatItem
            icon={Monitor}
            value={statsGlobales.equipements}
            suffix="+"
            label="Équipements distribués"
            delay={200}
          />
          <StatItem
            icon={FolderOpen}
            value={statsGlobales.projets_actifs}
            suffix=""
            label="Projets actifs"
            delay={400}
          />
          <StatItem
            icon={TrendingUp}
            value={statsGlobales.montant_collecte}
            suffix="FCFA"
            label="Collectés"
            delay={600}
          />
        </div>
      </div>
    </section>
  )
}
