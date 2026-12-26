import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrollIndicator from '../components/ScrollIndicator'
import TechBackdrop from '../components/TechBackdrop'
import WhiteTechBackdrop from '../components/WhiteTechBackdrop'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const CAPABILITIES = [
  'TypeScript / React',
  'Node / FastAPI',
  'Python / PyTorch',
  'LLM Pipelines',
  'Cloud / Docker',
]

export default function Hero({ onIntroComplete }) {
  const sectionRef = useRef(null)
  const videoWrapRef = useRef(null)
  const whiteLayerRef = useRef(null)
  const contentRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const taglineRef = useRef(null)
  const stripRef = useRef(null)
  const videoRef = useRef(null)

  const { reduced, isMobile } = useReducedMotion()
  const [videoError, setVideoError] = useState(false)
  const [revealed, setRevealed] = useState(() => reduced || isMobile)

  const showVideo = !reduced && !isMobile && !videoError
  const revealedRef = useRef(revealed)
  revealedRef.current = revealed

  // Notify App to unlock scroll as soon as intro reveals / completes
  useEffect(() => {
    if (revealed) {
      onIntroComplete?.()
    }
  }, [revealed, onIntroComplete])

  // ---- Video first, detect zoom-into-white void ----
  useEffect(() => {
    if (!showVideo) {
      setRevealed(true)
      return
    }

    const video = videoRef.current
    if (!video) return

    video.muted = true
    video.defaultMuted = true
    video.playsInline = true
    video.loop = false

    let rafId = null
    let safetyTimer = null
    let finished = false
    const canvas = document.createElement('canvas')
    canvas.width = 8
    canvas.height = 8
    const ctx2d = canvas.getContext('2d', { willReadFrequently: true })

    const triggerReveal = () => {
      if (finished) return
      finished = true
      if (rafId) cancelAnimationFrame(rafId)
      if (safetyTimer) clearTimeout(safetyTimer)
      setRevealed(true)
    }

    const sampleIsWhite = () => {
      if (!ctx2d || video.videoWidth === 0) return false
      try {
        ctx2d.drawImage(video, 0, 0, 8, 8)
        const { data } = ctx2d.getImageData(0, 0, 8, 8)
        let sum = 0
        const pixels = data.length / 4
        for (let i = 0; i < data.length; i += 4) {
          sum += (data[i] + data[i + 1] + data[i + 2]) / 3
        }
        return sum / pixels > 225
      } catch {
        return false
      }
    }

    const checkFrame = () => {
      if (finished) return
      const dur = video.duration
      if (Number.isFinite(dur) && dur > 0) {
        const t = video.currentTime
        const progress = t / dur
        if (progress > 0.65 && sampleIsWhite()) {
          triggerReveal()
          return
        }
        if (t >= Math.max(0, dur - 0.42)) {
          triggerReveal()
          return
        }
      }
      rafId = requestAnimationFrame(checkFrame)
    }

    const onLoadedMetadata = () => {
      const dur = video.duration
      const waitMs =
        Number.isFinite(dur) && dur > 0
          ? Math.min(dur * 1000 + 700, 14000)
          : 7000
      clearTimeout(safetyTimer)
      safetyTimer = setTimeout(triggerReveal, waitMs)
    }

    const onEnded = () => triggerReveal()

    const onError = () => {
      setVideoError(true)
      triggerReveal()
    }

    video.addEventListener('loadedmetadata', onLoadedMetadata)
    video.addEventListener('ended', onEnded)
    video.addEventListener('error', onError)

    if (video.readyState >= 1) onLoadedMetadata()

    const playPromise = video.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        triggerReveal()
      })
    }

    rafId = requestAnimationFrame(checkFrame)

    return () => {
      finished = true
      if (rafId) cancelAnimationFrame(rafId)
      if (safetyTimer) clearTimeout(safetyTimer)
      video.removeEventListener('loadedmetadata', onLoadedMetadata)
      video.removeEventListener('ended', onEnded)
      video.removeEventListener('error', onError)
      video.pause()
    }
  }, [showVideo])

  // ---- Transition video → white tech hero + reveal text ----
  useLayoutEffect(() => {
    if (!revealed) return
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      if (videoWrapRef.current && showVideo) {
        gsap.to(videoWrapRef.current, {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          onComplete: () => {
            const v = videoRef.current
            if (v) v.pause()
          },
        })
      }

      if (whiteLayerRef.current) {
        gsap.fromTo(
          whiteLayerRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: 'power2.out' }
        )
      }

      if (reduced) return

      const tl = gsap.timeline({ delay: 0.12 })

      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' }
      )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 48, filter: 'blur(14px)', scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            scale: 1,
            duration: 1.05,
            ease: 'power3.out',
          },
          0.12
        )
        .fromTo(
          taglineRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
          0.45
        )
        .fromTo(
          stripRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
          0.62
        )
    }, section)

    return () => ctx.revert()
  }, [revealed, reduced, showVideo])

  // ---- Bidirectional scroll scrub ----
  useLayoutEffect(() => {
    if (reduced) return
    const section = sectionRef.current
    if (!section) return

    let mounted = true
    let ctx

    const setup = () => {
      if (!mounted) return

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (!revealedRef.current && self.progress > 0.04) {
                setRevealed(true)
              }
            },
          },
        })

        tl.to(
          contentRef.current,
          {
            yPercent: -32,
            opacity: 0,
            ease: 'none',
          },
          0
        )
      }, section)

      ScrollTrigger.refresh()
    }

    const fontsReady = document.fonts?.ready ?? Promise.resolve()
    const safety = new Promise((resolve) => setTimeout(resolve, 1500))
    Promise.race([fontsReady, safety]).then(setup)

    return () => {
      mounted = false
      ctx?.revert()
      ScrollTrigger.refresh()
    }
  }, [reduced])

  return (
    <section
      id="top"
      ref={sectionRef}
      className={`relative min-h-screen w-full overflow-hidden transition-colors duration-500 ${revealed ? 'bg-white' : 'bg-black'
        }`}
    >
      {/* ---------- DARK INTRO LAYER (video first) ---------- */}
      {!revealed && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#0a0a1a_0%,_#000_70%)]" />
          <TechBackdrop />
        </>
      )}

      {/* Video wrapper — plays first, fades when zoom hits white */}
      {showVideo && (
        <div
          ref={videoWrapRef}
          className="pointer-events-none absolute inset-0 z-[2] bg-black"
        >
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            muted
            autoPlay
            playsInline
            preload="auto"
            poster="/video/flow-poster.jpg"
            aria-hidden="true"
            tabIndex={-1}
          >
            <source src="/video/flow-transition.webm" type="video/webm" />
            <source src="/video/flow-transition.mp4" type="video/mp4" />
          </video>
        </div>
      )}

      {/* ---------- WHITE TECH LAYER (after zoom into void) ---------- */}
      {revealed && (
        <div ref={whiteLayerRef} className="absolute inset-0 z-[1]">
          <WhiteTechBackdrop />
        </div>
      )}

      {/* ---------- HERO CONTENT ---------- */}
      <div
        ref={contentRef}
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pointer-events-none will-change-transform"
      >
        {/* Bracketed technical subtitle */}
        <div
          ref={subtitleRef}
          className={`${revealed ? '' : 'opacity-0'
            } mb-4 flex items-center gap-3 font-mono text-[10px] sm:text-xs uppercase tracking-[0.35em] text-indigo-700/90`}
        >
          <span className="h-px w-8 bg-indigo-500/40" />
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse motion-reduce:animate-none" />
            FULL-STACK DEVELOPER · AI ENGINEER
          </span>
          <span className="h-px w-8 bg-indigo-500/40" />
        </div>

        {/* JOEL */}
        <h1
          ref={titleRef}
          className={`${revealed ? '' : 'opacity-0'
            } font-display text-[clamp(4.25rem,18.5vw,16.5rem)] font-bold leading-none tracking-tighter text-[#070714] will-change-transform`}
          style={{
            textShadow:
              '0 0 70px rgba(99,102,241,0.30), 0 0 140px rgba(139,92,246,0.20), 0 6px 30px rgba(255,255,255,0.95)',
          }}
        >
          JOEL
        </h1>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className={`${revealed ? '' : 'opacity-0'
            } mt-6 max-w-md text-center text-sm sm:text-base text-slate-600`}
        >
          Building fast, intelligent, and beautifully engineered digital
          experiences.
        </p>

        {/* Technical capability strip */}
        <div
          ref={stripRef}
          className={`${revealed ? '' : 'opacity-0'
            } mt-8 hidden max-w-3xl flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-slate-900/10 bg-white/75 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-slate-600 shadow-sm backdrop-blur-sm sm:flex`}
        >
          {CAPABILITIES.map((cap, idx) => (
            <span key={cap} className="flex items-center gap-4">
              {idx > 0 && <span className="text-indigo-400/60">/</span>}
              <span>{cap}</span>
            </span>
          ))}
        </div>

        {revealed && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <ScrollIndicator reduced={reduced} theme="light" />
          </div>
        )}
      </div>
    </section>
  )
}