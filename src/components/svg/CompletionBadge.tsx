import { motion, useReducedMotion } from 'motion/react'

interface CompletionBadgeProps {
  percentage: number
  className?: string
}

export function CompletionBadge({
  percentage,
  className = 'w-20 h-20',
}: CompletionBadgeProps) {
  const shouldReduceMotion = useReducedMotion()
  const isGold = percentage >= 80
  const isSilver = percentage >= 50 && percentage < 80

  const outerFill = isGold ? '#F59E0B' : isSilver ? '#0284C7' : '#10B981'
  const innerFill = isGold ? '#FEF3C7' : isSilver ? '#E0F2FE' : '#D1FAE5'
  const starFill = isGold ? '#B45309' : isSilver ? '#0369A1' : '#047857'

  return (
    <motion.svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={
        shouldReduceMotion
          ? undefined
          : { y: [0, -4, 0], rotate: [-2, 2, -2] }
      }
      transition={
        shouldReduceMotion
          ? undefined
          : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      {/* Ribbon tails */}
      <path d="M32 58L24 86L38 78L46 86V62H32Z" fill="#0369A1" />
      <path d="M64 58L72 86L58 78L50 86V62H64Z" fill="#0284C7" />

      {/* Medal outer */}
      <circle cx="48" cy="42" r="28" fill={outerFill} />
      <circle cx="48" cy="42" r="21" fill={innerFill} />

      {/* Center pulsing star */}
      <motion.path
        d="M48 26L52.6 35.4L63 36.9L55.5 44.2L57.3 54.5L48 49.6L38.7 54.5L40.5 44.2L33 36.9L43.4 35.4L48 26Z"
        fill={starFill}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={
          shouldReduceMotion ? undefined : { scale: [1, 1.1, 1] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
        }
      />

      {/* Twinkling side sparkles */}
      {!shouldReduceMotion && (
        <>
          <motion.circle
            cx="15"
            cy="24"
            r="2.5"
            fill="#F59E0B"
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.2, 0.7] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
          <motion.circle
            cx="81"
            cy="22"
            r="2.5"
            fill="#10B981"
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.2, 0.7] }}
            transition={{
              duration: 1.8,
              delay: 0.9,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
        </>
      )}
    </motion.svg>
  )
}
