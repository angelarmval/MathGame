import { motion, useReducedMotion } from 'motion/react'

export function MathDecor() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <motion.svg
        viewBox="0 0 40 40"
        className="absolute top-4 left-4 w-7 h-7 text-sky-400/25"
        fill="none"
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, -5, 0], rotate: [-6, 6, -6] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <path
          d="M20 8V32M8 20H32"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 40 40"
        className="absolute top-6 right-5 w-6 h-6 text-amber-400/30"
        fill="none"
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, 5, 0], rotate: [0, 18, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 5.2, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <path
          d="M10 10L30 30M30 10L10 30"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 40 40"
        className="absolute bottom-5 left-6 w-6 h-6 text-emerald-400/25"
        fill="none"
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, 4, 0], rotate: [4, -4, 4] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <path
          d="M9 20H31"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 40 40"
        className="absolute bottom-5 right-6 w-7 h-7 text-sky-400/25"
        fill="none"
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, -4, 0], rotate: [-5, 5, -5] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 5.6, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <circle cx="20" cy="11" r="2.8" fill="currentColor" />
        <path
          d="M9 20H31"
          stroke="currentColor"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <circle cx="20" cy="29" r="2.8" fill="currentColor" />
      </motion.svg>
    </div>
  )
}
