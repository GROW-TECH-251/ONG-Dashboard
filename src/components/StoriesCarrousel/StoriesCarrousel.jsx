import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useReveal } from '../../hooks/useReveal'
import { stories } from '../../data/projets'

export default function StoriesCarrousel({ storyIds = null, compact = false }) {
  const [current, setCurrent] = useState(0)
  const ref = useReveal()

  const data = storyIds
    ? stories.filter(s => storyIds.includes(s.id))
    : stories

  if (!data.length) return null

  const prev = () => setCurrent((c) => (c - 1 + data.length) % data.length)
  const next = () => setCurrent((c) => (c + 1) % data.length)

  const story = data[current]

  return (
    <section className={`${compact ? '' : 'py-20'} bg-white`}>
      <div className={`${compact ? '' : 'max-w-7xl mx-auto px-6'}`}>
        {!compact && (
          <div className="text-center mb-12">
            <span className="section-tag">💬 Témoignages</span>
            <h2 className="section-title">Voix du terrain</h2>
            <p className="section-subtitle mx-auto">
              Ce que nos bénéficiaires vivent, en leurs propres mots.
            </p>
          </div>
        )}

        <div ref={ref} className="reveal max-w-4xl mx-auto">
          <div className="card overflow-hidden">
            <div className="grid md:grid-cols-2">
              {/* Image */}
              <div className="relative h-64 md:h-auto">
                <img
                  src={story.image}
                  alt="Story terrain"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
              </div>

              {/* Texte */}
              <div className="p-8 flex flex-col justify-between">
                <div>
                  <Quote size={32} className="mb-4 opacity-30" style={{ color: 'var(--color-green)' }} />
                  <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                    "{story.texte}"
                  </p>
                  <div>
                    <p className="font-semibold text-gray-800">{story.auteur}</p>
                    <p className="text-sm text-gray-400">
                      {new Date(story.date).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                </div>

                {/* Navigation */}
                {data.length > 1 && (
                  <div className="flex items-center gap-3 mt-6">
                    <button
                      onClick={prev}
                      className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:border-green-600 hover:text-green-700 transition-colors"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <div className="flex gap-1.5">
                      {data.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrent(i)}
                          className="w-2 h-2 rounded-full transition-all"
                          style={{
                            background: i === current ? 'var(--color-green)' : '#d1d5db',
                            transform: i === current ? 'scale(1.3)' : 'scale(1)',
                          }}
                        />
                      ))}
                    </div>
                    <button
                      onClick={next}
                      className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:border-green-600 hover:text-green-700 transition-colors"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
