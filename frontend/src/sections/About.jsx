import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionGrid from '../components/SectionGrid'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const LINES = [
    "I'm Joel — a full-stack developer and AI engineer who builds products that feel inevitable.",
    "Ten years in, I've shipped everything from real-time infrastructure to LLM-native interfaces.",
    'My work sits at the intersection of performance engineering and thoughtful design.',
    'I care about the milliseconds, the margins, and the moments between.',
]

export default function About() {
    const sectionRef = useRef(null)
    const contentRef = useRef(null)
    const lineRefs = useRef([])
    const blob1Ref = useRef(null)
    const blob2Ref = useRef(null)

    const { reduced } = useReducedMotion()

    useLayoutEffect(() => {
        if (reduced) return
        const section = sectionRef.current
        if (!section) return

        const ctx = gsap.context(() => {
            // Clip-path wipe reveal — bidirectional via scrub
            gsap.fromTo(
                contentRef.current,
                { clipPath: 'inset(0 100% 0 0)' },
                {
                    clipPath: 'inset(0 0% 0 0)',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        end: 'top 30%',
                        scrub: 1,
                    },
                }
            )

            // Text lines stagger
            gsap.fromTo(
                lineRefs.current,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    stagger: 0.15,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 70%',
                        end: 'top 25%',
                        scrub: 1,
                    },
                }
            )

            // Two blobs at different speeds
            gsap.to(blob1Ref.current, {
                y: -140,
                ease: 'none',
                scrollTrigger: {
                    trigger: section,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            })
            gsap.to(blob2Ref.current, {
                y: -280,
                ease: 'none',
                scrollTrigger: {
                    trigger: section,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            })
        }, section)

        return () => ctx.revert()
    }, [reduced])

    return (
        <section
            ref={sectionRef}
            id="about"
            className="relative min-h-screen w-full overflow-hidden bg-black py-32 md:py-48"
        >
            <SectionGrid />

            <div
                ref={blob1Ref}
                className="pointer-events-none absolute top-1/4 left-1/4 h-[50vh] w-[50vh] rounded-full bg-indigo-600/10 blur-[120px]"
            />
            <div
                ref={blob2Ref}
                className="pointer-events-none absolute bottom-1/4 right-1/4 h-[40vh] w-[40vh] rounded-full bg-violet-600/10 blur-[120px]"
            />

            <div className="relative z-10 mx-auto max-w-6xl px-6">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
                    <div className="md:col-span-4">
                        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
                            [ 01 ] About
                        </p>
                        <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
                            Engineer.
                            <br />
                            <span className="text-white/40">Designer.</span>
                            <br />
                            Builder.
                        </h2>
                    </div>

                    <div
                        ref={contentRef}
                        className="md:col-span-8"
                        style={{ willChange: 'clip-path' }}
                    >
                        {LINES.map((line, i) => (
                            <p
                                key={i}
                                ref={(el) => (lineRefs.current[i] = el)}
                                className="mb-6 text-lg leading-relaxed text-white/70 md:text-xl"
                            >
                                {line}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}