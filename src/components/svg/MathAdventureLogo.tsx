import { motion, useReducedMotion } from 'motion/react'

interface MathAdventureLogoProps {
  variant?: 'tile' | 'mark'
  className?: string
}

/**
 * Geometric "Summit M" brand mark designed with the logo-design skill:
 * Twin 45-degree adventure mountain peaks forming an M with an explorer sun orb.
 */
export function MathAdventureLogo({
  variant = 'tile',
  className = 'w-14 h-14',
}: MathAdventureLogoProps) {
  const shouldReduceMotion = useReducedMotion()

  if (variant === 'mark') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        fill="none"
        role="img"
        aria-label="Logo Math Adventure"
        className={className}
      >
        <path
          fill="#0369A1"
          d="M 24 216 V 68 C 24 46 52 38 68 56 L 128 116 L 188 56 C 204 38 232 46 232 68 V 216 H 188 V 120 L 140 168 C 133 175 123 175 116 168 L 68 120 V 216 Z"
        />
        <motion.circle
          cx="128"
          cy="54"
          r="22"
          fill="#D97706"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [1, 1.1, 1], y: [0, -3, 0] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
          }
        />
      </svg>
    )
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="none"
      role="img"
      aria-label="Logo Math Adventure"
      className={className}
    >
      <rect width="256" height="256" rx="57.6" fill="#0369A1" />
      <g transform="translate(30.34 33.39) scale(0.763)">
        <path
          fill="#FFFFFF"
          d="M 24 216 V 68 C 24 46 52 38 68 56 L 128 116 L 188 56 C 204 38 232 46 232 68 V 216 H 188 V 120 L 140 168 C 133 175 123 175 116 168 L 68 120 V 216 Z"
        />
        <motion.circle
          cx="128"
          cy="54"
          r="22"
          fill="#FBBF24"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [1, 1.12, 1], y: [0, -3, 0] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
          }
        />
      </g>
    </svg>
  )
}
