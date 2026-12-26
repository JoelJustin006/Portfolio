import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionGrid from '../components/SectionGrid'
import { projects } from '../data/projects'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
    const sectionRef = useRef(null)
    const cardRefs = useRef([])

    const { reduced } = useReducedMotion()

    useLayoutEffect(() => {
        if (reduced) return
        const section = sectionRef.current
        if (!section) return

        const ctx = gsap.context(() => {
            cardRefs.current.filter(Boolean).forEach((card) => {
                const image = card.querySelector('.project-image')
                const infoLines = card.querySelectorAll('.info-line, .info-tag')

                // Image scale with scroll progress
                gsap.fromTo(
                    image,
                    { scale: 1.15 },
                    {
                        scale: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top bottom',
                            end: 'top top',
                            scrub: 1,
                        },
                    }
                )

                // Project info stagger
                gsap.fromTo(
                    infoLines,
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1,
                        y: 0,
                        stagger: 0.08,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 65%',
                            end: 'top 25%',
                            scrub: 1,
                        },
                    }
                )
            })
        }, section)

        return () => ctx.revert()
    }, [reduced])

    return (
        <section
            ref={sectionRef}
            id="projects"
            className="relative w-full bg-black"
        >
            <SectionGrid />

            {/* Section heading */}
            <div className="relative z-10 mx-auto max-w-6xl px-6 pt-32 pb-16 md:pt-48 md:pb-24">
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
                    [ 03 ] Selected Work
                </p>
                <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
                    Projects that ship.
                </h2>
            </div>

            {/* Stacking cards — each sticky top increases by 2vh, height decreases by 2vh */}
            <div className="relative z-10">
                {projects.map((project, i) => (
                    <div
                        key={project.id}
                        ref={(el) => (cardRefs.current[i] = el)}
                        className="relative mx-auto w-full max-w-6xl px-6"
                        style={{
                            position: 'sticky',
                            top: `${10 + i * 2}vh`,
                            height: `${80 - i * 2}vh`,
                            marginBottom: '2vh',
                        }}
                    >
                        <div
                            className="project-card flex h-full w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#08080f] shadow-[0_40px_120px_rgba(0,0,0,0.6)]"
                            style={{ transformOrigin: 'top center' }}
                        >
                            {/* Image / placeholder gradient — swap for <img> when real assets exist */}
                            <div className="relative h-[55%] overflow-hidden">
                                <div
                                    className={`project-image absolute inset-0 bg-gradient-to-br ${project.accent}`}
                                    style={{ willChange: 'transform' }}
                                >
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="font-display text-[12vw] font-bold leading-none text-white/[0.06] md:text-[8vw]">
                                            {project.index}
                                        </span>
                                    </div>
                                    <div
                                        className="absolute inset-0 opacity-20"
                                        style={{
                                            backgroundImage:
                                                'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
                                            backgroundSize: '40px 40px',
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Info */}
                            <div className="flex flex-1 flex-col justify-between p-6 md:p-10">
                                <div>
                                    <div className="info-line mb-3 flex items-center gap-4">
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                                            {project.index} / 04
                                        </span>
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                                            {project.year}
                                        </span>
                                    </div>
                                    <h3 className="info-line font-display text-2xl font-bold text-white md:text-4xl">
                                        {project.title}
                                    </h3>
                                    <p className="info-line mt-2 text-sm text-white/60 md:text-base">
                                        {project.tagline}
                                    </p>
                                    <p className="info-line mt-4 max-w-2xl text-sm leading-relaxed text-white/50 md:text-base">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="mt-6 flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="info-tag rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/60"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}