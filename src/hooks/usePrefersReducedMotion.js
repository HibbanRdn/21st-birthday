import { useEffect, useState } from 'react'

const motionQuery = '(prefers-reduced-motion: reduce)'

const getInitialValue = () => {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia(motionQuery).matches
}

export function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(getInitialValue)

  useEffect(() => {
    if (!window.matchMedia) return undefined

    const mediaQuery = window.matchMedia(motionQuery)
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches)

    handleChange()
    mediaQuery.addEventListener('change', handleChange)

    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return prefersReducedMotion
}
