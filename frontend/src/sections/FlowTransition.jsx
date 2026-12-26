import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionGrid from '../components/SectionGrid'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
    {
        index: '01',
        title: 'Structure',
        text: 'System architecture mapped before any visual layer is built.',
    },
    {
        index: '02',
        title: 'Interface',
        text: 'Motion, hierarchy, and interaction designed as one system.',
    },
    {
        index: '03',
        title: 'Refinement',
        text: 'Performance, accessibility, and polish applied to every frame.',
    },
]

export default function FlowTransition() {
    const sectionRef = useRef(null)
    const videoRef = useRef(null)
    const progressBarRef = useRef(null)

    const [ready, setReady] = useState(false)
    const [videoError, setVideoError] = useState(false)

    const { reduced, isMobile } = useReducedMotion()
    const showCinematic = !reduced && !isMobile && !videoError

    useEffect(() => {
        if (!showCinematic) return
        const video = videoRef.current
        if (!video) return

        // Enforce muted + paused even if browser attributes are overridden
        video.muted = true
        video.pause()

        const onLoadedMetadata = () => {
            video.muted = true
            video.pause()
            // Once metadata is known, allow the browser to buffer more data
            // without calling load() (which would reset the element).
            video.preload = 'auto'
            setReady(true)
            requestAnimationFrame(() => ScrollTrigger.refresh())
        }

        const onCanPlay = () => {
            setReady(true)
            ScrollTrigger.refresh()
        }

        const onError = () => {
            setVideoError(true)
        }

        video.addEventListener('loadedmetadata', onLoadedMetadata)
        video.addEventListener('canplay', onCanPlay)
        video.addEventListener('error', onError)

        // If metadata is already available (cached)
        if (video.readyState >= 1) {
            onLoadedMetadata()
        }

        return () => {
            video.removeEventListener('loadedmetadata', onLoadedMetadata)
            video.removeEventListener('canplay', onCanPlay)
            video.removeEventListener('error', onError)
            video.pause()
        }
    }, [showCinematic])

    useLayoutEffect(() => {
        if (!showCinematic) return
        const section = sectionRef.current
        const video = videoRef.current
        if (!section || !video) return

        let mounted = true
        const proxy = { t: 0 }
        let ctx

        const setup = () => {
            if (!mounted) return

            ctx = gsap.context(() => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: section,
                        start: 'top top',
                        end: '+=180%',
                        pin: true,
                        pinSpacing: true,
                        scrub: 0.65,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                    },
                })

                tl.to(
                    proxy,
                    {
                        t: 1,
                        ease: 'none',
                        duration: 1,
                        onUpdate: () => {
                            const v = videoRef.current
                            if (!v) return

                            const duration = v.duration
                            if (!Number.isFinite(duration) || duration <= 0) return
                            if (v.readyState < 2) return

                            const target = Math.min(
                                duration - 0.03,
                                Math.max(0, proxy.t * duration)
                            )

                            if (Math.abs(v.currentTime - target) > 0.012) {
                                try {
                                    v.currentTime = target
                                } catch {
                                    // Ignore transient seek errors while buffering
                                }
                            }

                            if (progressBarRef.current) {
                                progressBarRef.current.style.transform = `scaleX(${proxy.t})`
                            }
                        },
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
            if (video) video.pause()
            ctx?.revert()
            ScrollTrigger.refresh()
        }
    }, [showCinematic])

    if (!showCinematic) {
        return <StaticFlowFallback />
    }

    return (
        <section
            ref={sectionRef}
            id="flow"
            className="relative h-screen w-full overflow-hidden bg-black"
        >
            <div className="relative h-screen w-full overflow-hidden bg-black">
                {/* Video itself — muted, paused, never autoplayed */}
                <video
                    ref={videoRef}
                    className="absolute inset-0 h-full w-full object-cover"
                    muted
                    playsInline
                    preload="metadata"
                    poster="/video/flow-poster.jpg"
                    aria-hidden="true"
                    tabIndex={-1}
                >
                    <source src="/video/flow-transition.webm" type="video/webm" />
                    <source src="/video/flow-transition.mp4" type="video/mp4" />
                </video>

                {/* Dark cinematic gradients for text legibility */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/55 to-black/10" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70" />
                <SectionGrid />

                {/* Top label */}
                <div className="absolute left-6 top-24 z-10 font-mono text-[10px] uppercase tracking-[0.4em] text-white/50 md:left-10">
                    [ 01.5 ] Process Sequence
                </div>

                {/* Persistent explanatory content — video is not the only meaning */}
                <div className="pointer-events-none absolute inset-0 z-10 flex items-center">
                    <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
                        <div className="max-w-xl">
                            <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-tight text-white sm:text-5xl md:text-6xl">
                                Design in
                                <br />
                                motion.
                            </h2>
                            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/65 md:text-base">
                                Scroll to scrub through the process — architecture first,
                                interface second, refinement last. Scroll back up to reverse
                                the sequence.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom steps — always visible */}
                <div className="absolute inset-x-0 bottom-0 z-10">
                    <div className="mx-auto max-w-6xl px-6 pb-8 md:px-10 md:pb-10">
                        <div className="grid grid-cols-1 gap-4 border-t border-white/15 pt-5 sm:grid-cols-3">
                            {STEPS.map((step) => (
                                <div key={step.index} className="min-w-0">
                                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-indigo-300/80">
                                        {step.index} — {step.title}
                                    </p>
                                    <p className="mt-1.5 text-xs leading-relaxed text-white/55 md:text-sm">
                                        {step.text}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Scroll progress bar */}
                        <div className="mt-5 h-px w-full overflow-hidden bg-white/10">
                            <div
                                ref={progressBarRef}
                                className="h-full w-full origin-left bg-gradient-to-r from-indigo-400 to-violet-400"
                                style={{ transform: 'scaleX(0)' }}
                            />
                        </div>

                        <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/35">
                            <span>Scroll to scrub</span>
                            <span>{ready ? 'Sequence ready' : 'Loading sequence'}</span>
                        </div>
                    </div>
                </div>

                {/* Poster/immediate visual while buffering */}
                {!ready && (
                    <div className="pointer-events-none absolute inset-0 z-[5] bg-black" />
                )}
            </div>
        </section>
    )
}

function StaticFlowFallback() {
    return (
        <section
            id="flow"
            className="relative min-h-[85vh] w-full overflow-hidden bg-black py-28 md:py-36"
        >
            <SectionGrid />

            {/* Static poster image via CSS background — no broken image icon if missing */}
            <div
                className="pointer-events-none absolute inset-0 opacity-35"
                style={{
                    backgroundImage:
                        "url('/video/flow-poster.jpg'), radial-gradient(ellipse at center, #0a0a1a 0%, #000 70%)",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/40" />

            <div className="relative z-10 mx-auto max-w-6xl px-6">
                <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.4em] text-white/45">
                    [ 01.5 ] Process Sequence
                </p>

                <h2 className="max-w-2xl font-display text-4xl font-bold leading-[0.95] tracking-tight text-white sm:text-5xl md:text-6xl">
                    Design in motion.
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/65 md:text-base">
                    Structure, interface, and refinement — the same sequence shown in the
                    cinematic transition on larger screens.
                </p>

                <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
                    {STEPS.map((step) => (
                        <div key={step.index}>
                            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-indigo-300/80">
                                {step.index} — {step.title}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-white/60">
                                {step.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}