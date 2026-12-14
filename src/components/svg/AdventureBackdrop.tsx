import { motion, useReducedMotion } from 'motion/react'

export function AdventureBackdrop() {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none z-0"
    >
      {/* Drifting cloud top-left */}
      <motion.svg
        viewBox="0 0 120 56"
        className="absolute top-6 left-[4%] w-24 sm:w-32 text-white/80 drop-shadow-xs"
        fill="currentColor"
        animate={{ x: [0, 18, 0], y: [0, 3, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M28 46H94C104 46 112 38.5 112 29C112 20.5 105.5 13.5 97 12.2C93 5.5 85.5 1 77 1C66.5 1 57.6 7.5 54 16.8C51 15.3 47.6 14.5 44 14.5C32 14.5 22.5 23.5 21.6 35.1C14.5 36.2 9 42 9 49H28V46Z" />
      </motion.svg>

      {/* Drifting cloud top-right */}
      <motion.svg
        viewBox="0 0 120 56"
        className="absolute top-14 right-[5%] w-20 sm:w-28 text-white/75 drop-shadow-xs"
        fill="currentColor"
        animate={{ x: [0, -16, 0], y: [0, -3, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M28 46H94C104 46 112 38.5 112 29C112 20.5 105.5 13.5 97 12.2C93 5.5 85.5 1 77 1C66.5 1 57.6 7.5 54 16.8C51 15.3 47.6 14.5 44 14.5C32 14.5 22.5 23.5 21.6 35.1C14.5 36.2 9 42 9 49H28V46Z" />
      </motion.svg>

      {/* Floating hot air balloon bottom-left */}
      <motion.svg
        viewBox="0 0 64 80"
        className="hidden sm:block absolute bottom-12 left-[6%] w-12 h-16 opacity-65"
        fill="none"
        animate={{ y: [0, -12, 0], rotate: [-3, 3, -3] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ellipse cx="32" cy="28" rx="20" ry="23" fill="#38BDF8" />
        <path
          d="M32 5C23 12 23 44 32 51C41 44 41 12 32 5Z"
          fill="#FBBF24"
        />
        <line x1="23" y1="49" x2="27" y2="62" stroke="#64748B" strokeWidth="1.5" />
        <line x1="41" y1="49" x2="37" y2="62" stroke="#64748B" strokeWidth="1.5" />
        <rect x="24" y="61" width="16" height="10" rx="3" fill="#D97706" />
      </motion.svg>

      {/* Gliding paper plane bottom-right */}
      <motion.svg
        viewBox="0 0 56 48"
        className="hidden sm:block absolute bottom-16 right-[7%] w-12 h-10 opacity-60"
        fill="none"
        animate={{ y: [0, -8, 0], x: [0, 8, 0], rotate: [-4, 2, -4] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M6 22L48 8L32 40L24 27L6 22Z"
          fill="#BAE6FD"
          stroke="#0284C7"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M24 27L48 8" stroke="#0284C7" strokeWidth="2" />
      </motion.svg>

      {/* Subtle twinkling background stars */}
      <motion.svg
        viewBox="0 0 24 24"
        className="absolute top-[28%] left-[8%] w-4 h-4 text-amber-400/45"
        fill="currentColor"
        animate={{ opacity: [0.25, 0.75, 0.25], scale: [0.85, 1.15, 0.85] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
      </motion.svg>

      <motion.svg
        viewBox="0 0 24 24"
        className="absolute top-[34%] right-[9%] w-4 h-4 text-sky-400/45"
        fill="currentColor"
        animate={{ opacity: [0.25, 0.75, 0.25], scale: [0.85, 1.15, 0.85] }}
        transition={{
          duration: 4.2,
          delay: 1.4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
      </motion.svg>
    </div>
  )
}
