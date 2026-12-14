import { motion, useReducedMotion } from 'motion/react'

interface CelebrationBurstProps {
  active: boolean
}

const PARTICLES = [
  { x: -46, y: -22, rotate: -35, delay: 0, color: '#F59E0B', size: 13 },
  { x: 46, y: -24, rotate: 35, delay: 0.04, color: '#10B981', size: 12 },
  { x: -24, y: -42, rotate: -20, delay: 0.06, color: '#0284C7', size: 11 },
  { x: 26, y: -40, rotate: 25, delay: 0.08, color: '#F59E0B', size: 13 },
  { x: 0, y: -48, rotate: 0, delay: 0.02, color: '#38BDF8', size: 14 },
  { x: -58, y: -6, rotate: -50, delay: 0.05, color: '#34D399', size: 10 },
  { x: 58, y: -8, rotate: 50, delay: 0.07, color: '#FBBF24', size: 10 },
]

export function CelebrationBurst({ active }: CelebrationBurstProps) {
  const shouldReduceMotion = useReducedMotion()

  if (!active || shouldReduceMotion) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-3 flex justify-center overflow-visible"
    >
      <div className="relative w-0 h-0">
        {PARTICLES.map((star, index) => (
          <motion.svg
            key={index}
            viewBox="0 0 24 24"
            width={star.size}
            height={star.size}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            initial={{ opacity: 0, scale: 0.4, x: 0, y: 0, rotate: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.5, 1.2, 0.8],
              x: star.x,
              y: star.y,
              rotate: star.rotate,
            }}
            transition={{
              duration: 0.56,
              delay: star.delay,
              ease: 'easeOut',
            }}
          >
            <path
              d="M12 2L14.8 8.8L22 9.6L16.5 14.3L18.2 21.4L12 17.6L5.8 21.4L7.5 14.3L2 9.6L9.2 8.8L12 2Z"
              fill={star.color}
            />
          </motion.svg>
        ))}
      </div>
    </div>
  )
}
