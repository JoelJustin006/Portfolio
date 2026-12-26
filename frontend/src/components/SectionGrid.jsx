export default function SectionGrid() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-[0.035]"
            style={{
                backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
                backgroundSize: '80px 80px',
                maskImage:
                    'radial-gradient(ellipse at center, black 30%, transparent 75%)',
                WebkitMaskImage:
                    'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            }}
        />
    )
}