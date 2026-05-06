import { useEffect, useRef } from 'react'

export function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}

export function useCountUp(target, duration = 2000, start = false) {
  const ref = useRef(null)

  useEffect(() => {
    if (!start || !ref.current) return
    const startTime = performance.now()
    const isFloat = target % 1 !== 0

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(eased * target * (isFloat ? 10 : 1)) / (isFloat ? 10 : 1)
      if (ref.current) ref.current.textContent = formatNumber(current)
      if (progress < 1) requestAnimationFrame(step)
      else if (ref.current) ref.current.textContent = formatNumber(target)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])

  return ref
}

function formatNumber(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
  if (n >= 1000) return Math.round(n / 1000) + 'k'
  return n.toLocaleString('fr-FR')
}
