import { useEffect, useRef, useState } from 'react'

export function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [threshold])

  return [ref, isVisible]
}

export function RevealSection({ children, className = '', direction = 'up' }) {
  const [ref, isVisible] = useScrollReveal()

  const dirClass = {
    up: 'reveal',
    left: 'reveal-left',
    right: 'reveal-right',
    scale: 'reveal-scale'
  }[direction] || 'reveal'

  return (
    <div ref={ref} className={`${dirClass} ${isVisible ? 'visible' : ''} ${className}`}>
      {children}
    </div>
  )
}
