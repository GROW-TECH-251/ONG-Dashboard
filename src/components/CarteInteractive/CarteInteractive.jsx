import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Circle, Marker, Popup } from 'react-leaflet'
import { useNavigate } from 'react-router-dom'
import { useReveal } from '../../hooks/useReveal'
import { projets, zonesIntervention } from '../../data/projets'
import { statutClass, statutLabel, formatFCFA } from '../../utils/formatters'

// Fix Leaflet default marker icons
import L from 'leaflet'
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:       'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:     'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

export default function CarteInteractive({ compact = false }) {
  const ref = useReveal()
  const navigate = useNavigate()

  return (
    <section className={`${compact ? '' : 'py-20 bg-ong-bg'}`}>
      <div className={`${compact ? '' : 'max-w-7xl mx-auto px-6'}`}>
        {!compact && (
          <div className="text-center mb-12">
            <span className="section-tag">🗺️ Zones d'intervention</span>
            <h2 className="section-title">Notre présence au Bénin</h2>
            <p className="section-subtitle mx-auto">
              6 départements couverts, des projets qui transforment les communautés locales.
            </p>
          </div>
        )}

        <div ref={ref} className="reveal">
          <MapContainer
            center={[9.3, 2.3]}
            zoom={7}
            style={{ height: compact ? '350px' : '500px', width: '100%' }}
            className="rounded-2xl shadow-card z-0"
            scrollWheelZoom={false}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* Zones colorées en vert */}
            {zonesIntervention.map((zone) => (
              <Circle
                key={zone.nom}
                center={[zone.lat, zone.lng]}
                radius={zone.radius}
                pathOptions={{
                  color:       '#1a6b3c',
                  fillColor:   '#1a6b3c',
                  fillOpacity: 0.18,
                  weight:      2,
                }}
              />
            ))}

            {/* Marqueurs projets */}
            {projets.map((p) => (
              <Marker key={p.id} position={[p.lat, p.lng]}>
                <Popup>
                  <div className="text-sm min-w-[180px]">
                    <p className="font-bold text-gray-800 mb-1">{p.titre}</p>
                    <p className="text-gray-500 text-xs mb-2">{p.zone} — {p.commune}</p>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={statutClass(p.statut)} style={{ fontSize: 10 }}>
                        {statutLabel(p.statut)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-1">
                      👥 {p.beneficiaires_actuels.toLocaleString('fr-FR')} bénéficiaires
                    </p>
                    <p className="text-xs text-gray-600 mb-3">
                      💰 {formatFCFA(p.budget_total)}
                    </p>
                    <button
                      onClick={() => navigate(`/projets/${p.slug}`)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg text-white w-full text-center"
                      style={{ background: 'var(--color-green)' }}
                    >
                      Voir le projet →
                    </button>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {!compact && (
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            {zonesIntervention.map((z) => (
              <div key={z.nom} className="flex items-center gap-2 text-sm text-gray-600">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: 'var(--color-green)', opacity: 0.7 }}
                />
                {z.nom} ({z.projets} projet{z.projets > 1 ? 's' : ''})
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
