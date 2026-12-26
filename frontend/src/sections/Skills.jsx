import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionGrid from '../components/SectionGrid'
import { skillCategories } from '../data/skills'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
    const sectionRef = useRef(null)
    const cardRefs = useRef([])
    const iconRefs = useRef([])

    const { reduced } = useReducedMotion()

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
                        start: 'top 78%',
                        end: 'top 22%',
                        scrub: 1,
                        invalidateOnRefresh: true,
                    },
                })

                // Cards stagger into position
                tl.fromTo(
                    cardRefs.current.filter(Boolean),
                    { opacity: 0, y: 60, scale: 0.96 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        stagger: 0.14,
                        duration: 0.7,
                        ease: 'power2.out',
                    }
                )

                // Icons reveal in staggered grid wave
                const allIcons = iconRefs.current.filter(Boolean)
                tl.fromTo(
                    allIcons,
                    { opacity: 0, y: 20, scale: 0.9 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        stagger: { each: 0.045, grid: 'auto' },
                        duration: 0.4,
                        ease: 'power2.out',
                    },
                    0.25
                )
            }, section)

            ScrollTrigger.refresh()
        }

        const fontsReady = document.fonts?.ready ?? Promise.resolve()
        const safety = new Promise((resolve) => setTimeout(resolve, 1200))
        Promise.race([fontsReady, safety]).then(setup)

        return () => {
            mounted = false
            ctx?.revert()
            ScrollTrigger.refresh()
        }
    }, [reduced])

    let iconIndex = 0

    return (
        <section
            ref={sectionRef}
            id="skills"
            className="relative z-10 min-h-screen w-full overflow-hidden bg-black py-24 md:py-32"
        >
            <SectionGrid />

            <div className="relative z-10 mx-auto flex min-h-[75vh] max-w-6xl flex-col justify-center px-6">
                <div className="mb-12">
                    <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
                        [ 02 ] Stack
                    </p>
                    <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
                        Tools of the craft.
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
                    {skillCategories.map((cat, ci) => (
                        <div
                            key={cat.title}
                            ref={(el) => (cardRefs.current[ci] = el)}
                            className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 backdrop-blur-sm md:p-6"
                        >
                            <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
                                {cat.title}
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                {cat.skills.map((skill) => {
                                    const Icon = skill.icon
                                    const idx = iconIndex++
                                    return (
                                        <div
                                            key={skill.name}
                                            ref={(el) => (iconRefs.current[idx] = el)}
                                            className="flex flex-col items-start gap-2 rounded-lg border border-white/5 bg-white/[0.02] p-3 transition-colors hover:border-indigo-400/30 hover:bg-indigo-500/[0.06]"
                                        >
                                            <Icon
                                                size={18}
                                                className="text-indigo-300/80"
                                                strokeWidth={1.5}
                                            />
                                            <span className="font-mono text-[10px] uppercase tracking-wider text-white/70">
                                                {skill.name}
                                            </span>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}