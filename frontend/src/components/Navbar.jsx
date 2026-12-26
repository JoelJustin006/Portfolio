import { motion } from 'motion/react'
import { Menu } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ reduced = false }) {
  return (
    <motion.nav
      initial={reduced ? false : { y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={
        reduced
          ? { duration: 0 }
          : { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }
      }
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-3xl"
    >
      <div className="flex items-center justify-between px-4 sm:px-5 py-3 rounded-2xl border border-white/10 bg-[#0b0b16]/80 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.25)]">
        <a
          href="#top"
          className="font-semibold tracking-tight text-white text-sm"
        >
          JOEL<span className="text-indigo-400">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-6 text-sm text-white/70">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="hover:text-white transition-colors duration-300"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden sm:inline-block text-xs font-medium px-4 py-2 rounded-xl bg-white text-black hover:bg-white/90 transition-colors"
          >
            Get in touch
          </a>
          <button
            type="button"
            aria-label="Open menu"
            className="md:hidden p-2 rounded-xl border border-white/10 text-white/80"
          >
            <Menu size={16} />
          </button>
        </div>
      </div>
    </motion.nav>
  )
}