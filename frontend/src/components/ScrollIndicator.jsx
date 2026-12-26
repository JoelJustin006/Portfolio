import { motion } from 'motion/react'

export default function ScrollIndicator({ reduced = false, theme = 'dark' }) {
  const isLight = theme === 'light'

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? { duration: 0 } : { duration: 0.7, delay: 0.2 }}
      className="flex flex-col items-center gap-3 pointer-events-none"
    >
      <span
        className={`text-[10px] uppercase tracking-[0.4em] ${isLight ? 'text-slate-500' : 'text-white/40'
          }`}
      >
        Scroll
      </span>
      <div
        className={`relative h-12 w-[1px] overflow-hidden ${isLight ? 'bg-slate-900/15' : 'bg-white/15'
          }`}
      >
        {!reduced && (
          <motion.div
            className={`absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b to-transparent ${isLight ? 'from-indigo-600' : 'from-white'
              }`}
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </div>
    </motion.div>
  )
}