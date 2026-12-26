import { useEffect, useState } from 'react'

function getInitial() {
  if (typeof window === 'undefined') {
    return { reduced: false, isMobile: false }
  }
  return {
    reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    isMobile: window.matchMedia('(max-width: 768px)').matches,
  }
}

export function useReducedMotion() {
  const initial = getInitial()
  const [reduced, setReduced] = useState(initial.reduced)
  const [isMobile, setIsMobile] = useState(initial.isMobile)

  useEffect(() => {
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqMobile = window.matchMedia('(max-width: 768px)')
    const update = () => {
      setReduced(mqReduce.matches)
      setIsMobile(mqMobile.matches)
    }
    update()
    mqReduce.addEventListener('change', update)
    mqMobile.addEventListener('change', update)
    return () => {
      mqReduce.removeEventListener('change', update)
      mqMobile.removeEventListener('change', update)
    }
  }, [])

  return { reduced, isMobile }
}
