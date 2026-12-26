import { useEffect, useState } from 'react'

const CODE_GLYPHS = [
    { text: '</>', top: '13%', left: '5%', delay: '0s' },
    { text: '{ }', top: '21%', right: '7%', delay: '0.6s' },
    { text: '=>', top: '72%', left: '9%', delay: '1.1s' },
    { text: '0x1F', top: '79%', right: '11%', delay: '1.6s' },
    { text: '[01]', top: '41%', left: '3%', delay: '0.3s' },
    { text: '::', top: '57%', right: '5%', delay: '0.9s' },
    { text: 'async', top: '49%', left: '18%', delay: '1.3s' },
    { text: 'fn()', top: '31%', right: '20%', delay: '0.7s' },
    { text: '&&', top: '86%', left: '24%', delay: '0.5s' },
    { text: '||', top: '16%', right: '30%', delay: '1.2s' },
]

const MICRO_NODES = [
    { cx: 105, cy: 130, label: 'N_01' },
    { cx: 695, cy: 140, label: 'N_02' },
    { cx: 120, cy: 650, label: 'N_03' },
    { cx: 680, cy: 660, label: 'N_04' },
    { cx: 400, cy: 48, label: 'AX_Y' },
    { cx: 400, cy: 752, label: 'AX_X' },
]

export default function WhiteTechBackdrop() {
    const [stamp, setStamp] = useState(() => formatTime(new Date()))
    const [telemetry, setTelemetry] = useState({
        latency: 11.4,
        tokSec: 148,
        cpu: 34,
        mem: 61,
        gpu: 72,
        hex: '0x7F4A·0x9C02·0xE11B',
        packets: 48219,
    })

    // Live clock
    useEffect(() => {
        const id = setInterval(() => setStamp(formatTime(new Date())), 1000)
        return () => clearInterval(id)
    }, [])

    // Subtle live telemetry jitter
    useEffect(() => {
        const id = setInterval(() => {
            setTelemetry((prev) => {
                const nextLat = clamp(prev.latency + (Math.random() - 0.5) * 1.4, 8.2, 18.9)
                const nextTok = Math.round(clamp(prev.tokSec + (Math.random() - 0.5) * 12, 120, 190))
                const nextCpu = Math.round(clamp(prev.cpu + (Math.random() - 0.5) * 6, 22, 58))
                const nextGpu = Math.round(clamp(prev.gpu + (Math.random() - 0.5) * 5, 55, 88))
                const nextPkts = prev.packets + Math.floor(Math.random() * 9) + 1
                const hex = `0x${randHex(4)}·0x${randHex(4)}·0x${randHex(4)}`
                return {
                    latency: Number(nextLat.toFixed(1)),
                    tokSec: nextTok,
                    cpu: nextCpu,
                    mem: prev.mem,
                    gpu: nextGpu,
                    hex,
                    packets: nextPkts,
                }
            })
        }, 650)
        return () => clearInterval(id)
    }, [])

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none bg-[#f8f9fd]"
        >
            {/* Ambient electric blue + violet light washes */}
            <div className="absolute -top-1/4 left-1/4 h-[65vh] w-[65vh] rounded-full bg-indigo-500/[0.09] blur-[120px]" />
            <div className="absolute -bottom-1/4 right-1/4 h-[55vh] w-[55vh] rounded-full bg-violet-500/[0.09] blur-[120px]" />
            <div className="absolute top-1/2 left-1/2 h-[42vh] w-[42vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.06] blur-[100px]" />

            {/* Coarse architectural grid */}
            <div
                className="absolute inset-0 opacity-[0.09]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(15,23,42,0.75) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.75) 1px, transparent 1px)',
                    backgroundSize: '80px 80px',
                    maskImage:
                        'radial-gradient(ellipse at center, black 32%, transparent 82%)',
                    WebkitMaskImage:
                        'radial-gradient(ellipse at center, black 32%, transparent 82%)',
                }}
            />

            {/* Fine sub-grid */}
            <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(15,23,42,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.6) 1px, transparent 1px)',
                    backgroundSize: '16px 16px',
                }}
            />

            {/* Horizontal + vertical center axis lines */}
            <div className="absolute left-0 right-0 top-1/2 h-px bg-slate-900/[0.08]" />
            <div className="absolute bottom-0 top-0 left-1/2 w-px bg-slate-900/[0.08]" />

            {/* Edge measurement rulers (top, bottom, left, right) */}
            <div
                className="absolute inset-x-0 top-0 h-3 opacity-[0.22]"
                style={{
                    backgroundImage:
                        'repeating-linear-gradient(90deg, rgba(15,23,42,0.9) 0px, rgba(15,23,42,0.9) 1px, transparent 1px, transparent 40px)',
                }}
            />
            <div
                className="absolute inset-x-0 bottom-0 h-3 opacity-[0.22]"
                style={{
                    backgroundImage:
                        'repeating-linear-gradient(90deg, rgba(15,23,42,0.9) 0px, rgba(15,23,42,0.9) 1px, transparent 1px, transparent 40px)',
                }}
            />
            <div
                className="absolute inset-y-0 left-0 w-3 opacity-[0.22]"
                style={{
                    backgroundImage:
                        'repeating-linear-gradient(0deg, rgba(15,23,42,0.9) 0px, rgba(15,23,42,0.9) 1px, transparent 1px, transparent 40px)',
                }}
            />
            <div
                className="absolute inset-y-0 right-0 w-3 opacity-[0.22]"
                style={{
                    backgroundImage:
                        'repeating-linear-gradient(0deg, rgba(15,23,42,0.9) 0px, rgba(15,23,42,0.9) 1px, transparent 1px, transparent 40px)',
                }}
            />

            {/* Fine scanlines */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage:
                        'repeating-linear-gradient(0deg, rgba(15,23,42,0.7) 0px, rgba(15,23,42,0.7) 1px, transparent 1px, transparent 3px)',
                }}
            />

            {/* Central blueprint schematic SVG */}
            <svg
                className="absolute left-1/2 top-1/2 h-[92vmin] w-[92vmin] -translate-x-1/2 -translate-y-1/2"
                viewBox="0 0 800 800"
                fill="none"
            >
                <defs>
                    <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.14" />
                        <stop offset="65%" stopColor="#8b5cf6" stopOpacity="0.04" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* Soft schematic core glow */}
                <circle cx="400" cy="400" r="290" fill="url(#coreGlow)" />

                {/* Static outer structural rings */}
                <circle
                    cx="400"
                    cy="400"
                    r="356"
                    stroke="#4f46e5"
                    strokeOpacity="0.22"
                    strokeWidth="0.9"
                    strokeDasharray="3 7"
                />
                <circle
                    cx="400"
                    cy="400"
                    r="312"
                    stroke="#0f172a"
                    strokeOpacity="0.14"
                    strokeWidth="0.7"
                />
                <circle
                    cx="400"
                    cy="400"
                    r="266"
                    stroke="#6366f1"
                    strokeOpacity="0.28"
                    strokeWidth="0.9"
                />
                <circle
                    cx="400"
                    cy="400"
                    r="216"
                    stroke="#8b5cf6"
                    strokeOpacity="0.24"
                    strokeWidth="0.7"
                    strokeDasharray="14 8"
                />
                <circle
                    cx="400"
                    cy="400"
                    r="164"
                    stroke="#0f172a"
                    strokeOpacity="0.16"
                    strokeWidth="0.7"
                />
                <circle
                    cx="400"
                    cy="400"
                    r="108"
                    stroke="#06b6d4"
                    strokeOpacity="0.22"
                    strokeWidth="0.8"
                    strokeDasharray="2 5"
                />

                {/* Degree ticks around the r=356 circle */}
                {Array.from({ length: 72 }).map((_, i) => {
                    const angle = (i * 5 * Math.PI) / 180
                    const isMajor = i % 6 === 0
                    const r1 = 348
                    const r2 = isMajor ? 336 : 342
                    const x1 = 400 + r1 * Math.cos(angle)
                    const y1 = 400 + r1 * Math.sin(90 * 0 - angle)
                    const x2 = 400 + r2 * Math.cos(angle)
                    const y2 = 400 + r2 * Math.sin(0 - angle)
                    return (
                        <line
                            key={i}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke="#0f172a"
                            strokeOpacity={isMajor ? 0.35 : 0.16}
                            strokeWidth={isMajor ? 1 : 0.6}
                        />
                    )
                })}

                {/* Slow rotating dashed orbital ring */}
                <g
                    style={{
                        transformOrigin: '400px 400px',
                        animation: 'spin 60s linear infinite',
                    }}
                >
                    <circle
                        cx="400"
                        cy="400"
                        r="286"
                        stroke="#4f46e5"
                        strokeOpacity="0.26"
                        strokeWidth="1"
                        strokeDasharray="28 18 6 18"
                    />
                    <circle cx="686" cy="400" r="3" fill="#6366f1" fillOpacity="0.65" />
                    <circle cx="114" cy="400" r="2.5" fill="#8b5cf6" fillOpacity="0.55" />
                </g>

                {/* Counter-rotating inner arc */}
                <g
                    style={{
                        transformOrigin: '400px 400px',
                        animation: 'spinReverse 42s linear infinite',
                    }}
                >
                    <circle
                        cx="400"
                        cy="400"
                        r="238"
                        stroke="#8b5cf6"
                        strokeOpacity="0.28"
                        strokeWidth="1.1"
                        strokeDasharray="90 160 24 160"
                    />
                    <circle cx="400" cy="162" r="2.5" fill="#06b6d4" fillOpacity="0.7" />
                </g>

                {/* Axis crosshairs */}
                <path
                    d="M400 32V110 M400 690V768 M32 400H110 M690 400H768"
                    stroke="#4f46e5"
                    strokeOpacity="0.32"
                    strokeWidth="1"
                />

                {/* Circuit traces branching from center to peripheral nodes */}
                <g
                    stroke="#4f46e5"
                    strokeOpacity="0.24"
                    strokeWidth="0.9"
                    fill="none"
                >
                    <path d="M138 400 H232 L268 364 H315" />
                    <path d="M662 400 H568 L532 436 H485" />
                    <path d="M400 138 V220 L440 260 V310" />
                    <path d="M400 662 V580 L360 540 V490" />
                    <path d="M212 212 L274 274 L274 326" />
                    <path d="M588 212 L526 274 L526 326" />
                    <path d="M212 588 L274 526 L274 474" />
                    <path d="M588 588 L526 526 L526 474" />
                </g>

                {/* Node dots on schematic */}
                {MICRO_NODES.map((n) => (
                    <g key={n.label}>
                        <circle
                            cx={n.cx}
                            cy={n.cy}
                            r="5"
                            stroke="#4f46e5"
                            strokeOpacity="0.35"
                            strokeWidth="1"
                        />
                        <circle cx={n.cx} cy={n.cy} r="2" fill="#6366f1" fillOpacity="0.7" />
                        <text
                            x={n.cx + 9}
                            y={n.cy + 3}
                            fill="#0f172a"
                            fillOpacity="0.42"
                            fontSize="8"
                            fontFamily="JetBrains Mono, monospace"
                            letterSpacing="0.1em"
                        >
                            {n.label}
                        </text>
                    </g>
                ))}

                {/* Schematic technical annotations */}
                <text
                    x="408"
                    y="152"
                    fill="#0f172a"
                    fillOpacity="0.4"
                    fontSize="8"
                    fontFamily="JetBrains Mono, monospace"
                >
                    R=356 · Ø 712
                </text>
                <text
                    x="690"
                    y="288"
                    fill="#4f46e5"
                    fillOpacity="0.55"
                    fontSize="8"
                    fontFamily="JetBrains Mono, monospace"
                >
                    042.5° // ORBIT
                </text>
                <text
                    x="74"
                    y="514"
                    fill="#0f172a"
                    fillOpacity="0.4"
                    fontSize="8"
                    fontFamily="JetBrains Mono, monospace"
                >
                    CORE_SYNC: ACTIVE
                </text>
            </svg>

            {/* ---------- TELEMETRY PANELS (floating HUD cards around edges) ---------- */}

            {/* Top-left telemetry card */}
            <div className="absolute left-12 top-20 hidden w-56 rounded-lg border border-slate-900/10 bg-white/70 p-3 font-mono text-[9px] text-slate-600 shadow-sm backdrop-blur-sm md:block">
                <div className="mb-2 flex items-center justify-between border-b border-slate-900/10 pb-1.5 text-slate-800">
                    <span className="font-semibold tracking-wider">SYS_TELEMETRY</span>
                    <span className="flex items-center gap-1 text-emerald-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        ONLINE
                    </span>
                </div>
                <div className="space-y-1.5">
                    <MeterRow label="LATENCY" value={`${telemetry.latency}ms`} pct={telemetry.latency * 4.5} color="bg-indigo-500" />
                    <MeterRow label="CPU_LOAD" value={`${telemetry.cpu}%`} pct={telemetry.cpu} color="bg-indigo-500" />
                    <MeterRow label="GPU_COMPUTE" value={`${telemetry.gpu}%`} pct={telemetry.gpu} color="bg-violet-500" />
                    <MeterRow label="MEM_ALLOC" value={`${telemetry.mem}%`} pct={telemetry.mem} color="bg-cyan-500" />
                </div>
            </div>

            {/* Top-right neural / inference telemetry */}
            <div className="absolute right-12 top-20 hidden w-56 rounded-lg border border-slate-900/10 bg-white/70 p-3 font-mono text-[9px] text-slate-600 shadow-sm backdrop-blur-sm md:block">
                <div className="mb-2 flex items-center justify-between border-b border-slate-900/10 pb-1.5 text-slate-800">
                    <span className="font-semibold tracking-wider">AI_PIPELINE</span>
                    <span className="text-indigo-600">v2.4</span>
                </div>
                <div className="mb-2 flex items-baseline justify-between">
                    <span className="text-[8px] uppercase tracking-wider text-slate-400">TOKEN_RATE</span>
                    <span className="text-sm font-semibold text-slate-900">
                        {telemetry.tokSec} <span className="text-[9px] font-normal text-slate-400">tok/s</span>
                    </span>
                </div>
                {/* Mini sparkline */}
                <svg className="mb-2 h-8 w-full" viewBox="0 0 160 28" fill="none">
                    <path
                        d="M0 20 L16 16 L32 19 L48 11 L64 15 L80 8 L96 13 L112 7 L128 12 L144 6 L160 10"
                        stroke="#6366f1"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M0 20 L16 16 L32 19 L48 11 L64 15 L80 8 L96 13 L112 7 L128 12 L144 6 L160 10 V28 H0 Z"
                        fill="url(#sparkFill)"
                        fillOpacity="0.12"
                    />
                </svg>
                <div className="flex justify-between text-[8px] text-slate-500">
                    <span>MODEL: JOEL_CORE</span>
                    <span className="text-emerald-600">READY</span>
                </div>
            </div>

            {/* Left-mid code/schema snippet card */}
            <div className="absolute bottom-24 left-12 hidden w-60 rounded-lg border border-slate-900/10 bg-white/75 p-3 font-mono text-[9px] leading-relaxed text-slate-600 shadow-sm backdrop-blur-sm lg:block">
                <div className="mb-1.5 flex items-center justify-between text-slate-800">
                    <span className="font-semibold tracking-wider">PROFILE.JSON</span>
                    <span className="text-[8px] text-slate-400">UTF-8</span>
                </div>
                <pre className="overflow-hidden text-[8.5px] text-slate-600">
                    {`{
  "name": "Joel",
  "role": "Full-Stack | AI",
  "stack": ["TS","Node","Py","Rust"],
  "focus": "intelligent interfaces",
  "status": "shipping"
}`}
                </pre>
            </div>

            {/* Right-mid signal / packet / hex monitor */}
            <div className="absolute bottom-24 right-12 hidden w-60 rounded-lg border border-slate-900/10 bg-white/75 p-3 font-mono text-[9px] text-slate-600 shadow-sm backdrop-blur-sm lg:block">
                <div className="mb-1.5 flex items-center justify-between border-b border-slate-900/10 pb-1.5 text-slate-800">
                    <span className="font-semibold tracking-wider">DATA_STREAM</span>
                    <span className="text-emerald-600">200 OK</span>
                </div>
                <div className="space-y-1 text-[8.5px]">
                    <div className="flex justify-between">
                        <span className="text-slate-400">PKT_COUNT</span>
                        <span className="text-slate-800">#{telemetry.packets}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-400">HEX_MEM</span>
                        <span className="text-indigo-700">{telemetry.hex}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-400">BUILD_HASH</span>
                        <span className="text-slate-800">8f4b2c9a</span>
                    </div>
                    <div className="mt-2 flex gap-1">
                        {Array.from({ length: 18 }).map((_, i) => (
                            <span
                                key={i}
                                className="h-3 w-1 rounded-[1px] bg-indigo-500/30"
                                style={{
                                    opacity: 0.25 + ((i * 7 + telemetry.packets) % 6) * 0.12,
                                }}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* HUD corner brackets */}
            <CornerBracket className="top-5 left-5" />
            <CornerBracket className="top-5 right-5 rotate-90" />
            <CornerBracket className="bottom-5 right-5 rotate-180" />
            <CornerBracket className="bottom-5 left-5 -rotate-90" />

            {/* HUD corners text */}
            <div className="absolute top-7 left-14 font-mono text-[9px] uppercase tracking-[0.3em] text-slate-500/90">
                [ JOEL_OS // FULLSTACK_AI ]
            </div>
            <div className="absolute top-7 right-14 font-mono text-[9px] uppercase tracking-[0.3em] text-slate-500/90">
                SYS.ONLINE · TLS_1.3
            </div>
            <div className="absolute bottom-7 left-14 font-mono text-[9px] uppercase tracking-[0.3em] text-slate-500/90">
                v1.0.0 · BUILD_2025 · NODE_22
            </div>
            <div className="absolute bottom-7 right-14 font-mono text-[9px] uppercase tracking-[0.3em] text-slate-500/90">
                UTC {stamp}
            </div>

            {/* Scattered code glyphs */}
            {CODE_GLYPHS.map((g, i) => (
                <span
                    key={i}
                    className="absolute font-mono text-[10px] sm:text-xs text-indigo-600/30 animate-pulse motion-reduce:animate-none"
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

            {/* Fine technical grain */}
            <div
                className="absolute inset-0 opacity-[0.045] mix-blend-multiply"
                style={{
                    backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`,
                }}
            />

            {/* Keyframes for slow orbital rotation */}
            <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          svg g {
            animation: none !important;
          }
        }
      `}</style>
        </div>
    )
}

function MeterRow({ label, value, pct, color }) {
    const clamped = Math.max(4, Math.min(100, pct))
    return (
        <div>
            <div className="mb-0.5 flex justify-between text-[8px]">
                <span className="text-slate-400">{label}</span>
                <span className="text-slate-800">{value}</span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-slate-900/10">
                <div
                    className={`h-full rounded-full ${color} transition-all duration-500`}
                    style={{ width: `${clamped}%` }}
                />
            </div>
        </div>
    )
}

function CornerBracket({ className = '' }) {
    return (
        <div
            className={`absolute h-4 w-4 ${className}`}
            style={{
                borderColor: 'rgba(15, 23, 42, 0.32)',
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

function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v))
}

function randHex(len) {
    const chars = '0123456789ABCDEF'
    let out = ''
    for (let i = 0; i < len; i++) {
        out += chars[Math.floor(Math.random() * chars.length)]
    }
    return out
}