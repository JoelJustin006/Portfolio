import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useLenis(locked = false) {
  const lenisRef = useRef(null)
  const lockedRef = useRef(locked)
  lockedRef.current = locked

  useEffect(() => {
    // Reserve scrollbar width so hiding/showing it during the intro doesn't shift layout
    const prevGutter = document.documentElement.style.scrollbarGutter
    document.documentElement.style.scrollbarGutter = 'stable'

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis

    if (lockedRef.current) {
      lenis.stop()
    }

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
      document.documentElement.style.scrollbarGutter = prevGutter
      // Never leave scroll stuck locked after unmount
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    const html = document.documentElement
    const body = document.body

    if (locked) {
      // Force back to top and block both Lenis and native scrolling
      window.scrollTo(0, 0)
      html.style.overflow = 'hidden'
      body.style.overflow = 'hidden'
      lenis?.stop()
    } else {
      html.style.overflow = ''
      body.style.overflow = ''
      lenis?.start()
      // Recalculate all ScrollTriggers after unlocking / reveal transition
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }
  }, [locked])

  return lenisRef
}