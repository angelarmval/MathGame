import { motion, useReducedMotion } from 'motion/react'

interface CelebrationBurstProps {
  active: boolean
}

const STARS = [
  { x: -38, y: -24, delay: 0, color: '#F59E0B', size: 12 },
  { x: 38, y: -26, delay: 0.04, color: '#10B981', size: 11 },
  { x: -22, y: -38, delay: 0.06, color: '#0284C7', size: 10 },
  { x: 24, y: -36, delay: 0.08, color: '#F59E0B', size: 12 },
  { x: 0, y: -44, delay: 0.02, color: '#38BDF8', size: 13 },
]

export function CelebrationBurst({ active }: CelebrationBurstProps) {
  const shouldReduceMotion = useReducedMotion()

  if (!active || shouldReduceMotion) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-2 flex justify-center overflow-visible"
    >
      <div className="relative w-0 h-0">
        {STARS.map((star, index) => (
          <motion.svg
            key={index}
            viewBox="0 0 24 24"
            width={star.size}
            height={star.size}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            initial={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.5, 1.15, 0.8],
              x: star.x,
              y: star.y,
            }}
            transition={{
              duration: 0.55,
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
