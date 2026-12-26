import { useEffect, useState } from 'react'

const CODE_GLYPHS = [
    { text: '</>', top: '12%', left: '6%', delay: '0s' },
    { text: '{ }', top: '20%', right: '9%', delay: '0.6s' },
    { text: '=>', top: '68%', left: '12%', delay: '1.1s' },
    { text: '0x1F', top: '78%', right: '14%', delay: '1.6s' },
    { text: '[01]', top: '38%', left: '4%', delay: '0.3s' },
    { text: '::', top: '55%', right: '6%', delay: '0.9s' },
    { text: 'async', top: '46%', left: '16%', delay: '1.3s' },
    { text: 'fn()', top: '30%', right: '18%', delay: '0.7s' },
    { text: '&&', top: '85%', left: '22%', delay: '0.5s' },
    { text: '||', top: '15%', right: '28%', delay: '1.2s' },
]

export default function TechBackdrop() {
    const [stamp, setStamp] = useState(() => formatTime(new Date()))

    useEffect(() => {
        const id = setInterval(() => setStamp(formatTime(new Date())), 1000)
        return () => clearInterval(id)
    }, [])

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
        >
            {/* Coarse blueprint grid — masked radially so it fades at edges */}
            <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
                    backgroundSize: '80px 80px',
                    maskImage:
                        'radial-gradient(ellipse at center, black 25%, transparent 70%)',
                    WebkitMaskImage:
                        'radial-gradient(ellipse at center, black 25%, transparent 70%)',
                }}
            />

            {/* Fine grid — depth layer */}
            <div
                className="absolute inset-0 opacity-[0.035]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}
            />

            {/* Scanlines — CRT atmosphere */}
            <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                    backgroundImage:
                        'repeating-linear-gradient(0deg, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 3px)',
                }}
            />

            {/* HUD corner brackets */}
            <CornerBracket className="top-5 left-5" />
            <CornerBracket className="top-5 right-5 rotate-90" />
            <CornerBracket className="bottom-5 right-5 rotate-180" />
            <CornerBracket className="bottom-5 left-5 -rotate-90" />

            {/* HUD labels */}
            <div className="absolute top-7 left-14 font-mono text-[9px] uppercase tracking-[0.3em] text-white/30">
                [ JOEL_OS ]
            </div>
            <div className="absolute top-7 right-14 font-mono text-[9px] uppercase tracking-[0.3em] text-white/30">
                SYS.ONLINE
            </div>
            <div className="absolute bottom-7 left-14 font-mono text-[9px] uppercase tracking-[0.3em] text-white/30">
                v1.0.0 — 2025
            </div>
            <div className="absolute bottom-7 right-14 font-mono text-[9px] uppercase tracking-[0.3em] text-white/30">
                {stamp}
            </div>

            {/* Scattered code glyphs */}
            {CODE_GLYPHS.map((g, i) => (
                <span
                    key={i}
                    className="absolute font-mono text-[10px] sm:text-xs text-indigo-300/20 animate-pulse motion-reduce:animate-none"
                    style={{
                        top: g.top,
                        left: g.left,
                        right: g.right,
                        animationDelay: g.delay,
                        animationDuration: '4.5s',
                    }}
                >
                    {g.text}
                </span>
            ))}

            {/* Grain / noise overlay — SVG turbulence, very subtle */}
            <div
                className="absolute inset-0 opacity-[0.12] mix-blend-overlay"
                style={{
                    backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.6 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`,
                }}
            />
        </div>
    )
}

function CornerBracket({ className = '' }) {
    return (
        <div
            className={`absolute h-4 w-4 ${className}`}
            style={{
                borderColor: 'rgba(255,255,255,0.2)',
                borderStyle: 'solid',
                borderWidth: '1px 0 0 1px',
            }}
        />
    )
}

function formatTime(d) {
    return d.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    })
}