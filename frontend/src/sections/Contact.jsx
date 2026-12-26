import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import SectionGrid from '../components/SectionGrid'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const SOCIALS = ['GitHub', 'LinkedIn', 'Twitter', 'Dribbble']

export default function Contact() {
    const sectionRef = useRef(null)
    const headingRef = useRef(null)
    const emailRef = useRef(null)
    const socialsRef = useRef(null)
    const statusRef = useRef(null)

    const { reduced } = useReducedMotion()

    useLayoutEffect(() => {
        if (reduced) return
        const section = sectionRef.current
        if (!section) return

        const ctx = gsap.context(() => {
            // Mask reveal on the giant heading
            gsap.fromTo(
                headingRef.current,
                { clipPath: 'inset(100% 0% 0% 0%)' },
                {
                    clipPath: 'inset(0% 0% 0% 0%)',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 75%',
                        end: 'top 25%',
                        scrub: 1,
                    },
                }
            )

            // Email from left
            gsap.fromTo(
                emailRef.current,
                { opacity: 0, x: -60 },
                {
                    opacity: 1,
                    x: 0,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: emailRef.current,
                        start: 'top 85%',
                        end: 'top 55%',
                        scrub: 1,
                    },
                }
            )

            // Socials from bottom
            gsap.fromTo(
                socialsRef.current,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: socialsRef.current,
                        start: 'top 85%',
                        end: 'top 55%',
                        scrub: 1,
                    },
                }
            )

            // Status from right
            gsap.fromTo(
                statusRef.current,
                { opacity: 0, x: 60 },
                {
                    opacity: 1,
                    x: 0,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: statusRef.current,
                        start: 'top 85%',
                        end: 'top 55%',
                        scrub: 1,
                    },
                }
            )
        }, section)

        return () => ctx.revert()
    }, [reduced])

    return (
        <section
            ref={sectionRef}
            id="contact"
            className="relative w-full overflow-hidden bg-black py-32 md:py-48"
        >
            <SectionGrid />

            <div className="relative z-10 mx-auto max-w-6xl px-6">
                <p className="mb-10 font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
                    [ 04 ] Contact
                </p>

                <div className="overflow-hidden">
                    <h2
                        ref={headingRef}
                        className="font-display text-[clamp(3rem,13vw,12rem)] font-bold leading-[0.9] tracking-tighter text-white"
                        style={{ willChange: 'clip-path' }}
                    >
                        LET&rsquo;S TALK<span className="text-indigo-400">.</span>
                    </h2>
                </div>

                <div className="mt-16 grid grid-cols-1 gap-12 md:mt-24 md:grid-cols-12 md:gap-8">
                    <div ref={emailRef} className="md:col-span-5">
                        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                            Email
                        </p>
                        <a
                            href="mailto:hello@joel.dev"
                            className="group inline-flex items-center gap-2 font-display text-xl font-medium text-white transition-colors hover:text-indigo-300 md:text-2xl"
                        >
                            hello@joel.dev
                            <ArrowUpRight
                                size={20}
                                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                            />
                        </a>
                    </div>

                    <div ref={socialsRef} className="md:col-span-4">
                        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                            Elsewhere
                        </p>
                        <div className="flex flex-wrap gap-x-5 gap-y-2">
                            {SOCIALS.map((s) => (
                                <a
                                    key={s}
                                    href="#"
                                    className="font-display text-base text-white/70 transition-colors hover:text-white"
                                >
                                    {s}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div ref={statusRef} className="md:col-span-3">
                        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                            Status
                        </p>
                        <div className="flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                {!reduced && (
                                    <motion.span
                                        className="absolute inline-flex h-full w-full rounded-full bg-emerald-400"
                                        animate={{ scale: [1, 1.8, 1], opacity: [0.7, 0, 0.7] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                                    />
                                )}
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                            </span>
                            <span className="text-sm text-white/70">
                                Available for projects
                            </span>
                        </div>
                    </div>
                </div>

                <div className="mt-24 flex items-center justify-between border-t border-white/10 pt-8">
                    <p className="font-mono text-xs text-white/40">
                        © 2025 Joel — All rights reserved
                    </p>
                    <a
                        href="#top"
                        className="font-mono text-xs text-white/40 transition-colors hover:text-white"
                    >
                        Back to top ↑
                    </a>
                </div>
            </div>
        </section>
    )
}