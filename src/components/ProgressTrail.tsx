import { Flag, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

interface ProgressTrailProps {
  completedCount: number
  totalCount: number
}

export function ProgressTrail({ completedCount, totalCount }: ProgressTrailProps) {
  const shouldReduceMotion = useReducedMotion()
  const safeTotal = Math.max(1, totalCount)
  const clampedCompleted = Math.min(Math.max(0, completedCount), safeTotal)
  const percent = Math.round((clampedCompleted / safeTotal) * 100)

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
        <span className="inline-flex items-center gap-1">
          <Flag className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
          Jejak Petualangan
        </span>
        <span className="inline-flex items-center gap-1 text-sky-800">
          <span>{percent}% selesai</span>
          <Sparkles className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
        </span>
      </div>

      {/* Progress track + accessible progressbar */}
      <div
        role="progressbar"
        aria-label="Progres kuis"
        aria-valuemin={0}
        aria-valuemax={safeTotal}
        aria-valuenow={clampedCompleted}
        className="relative h-3.5 w-full rounded-full bg-slate-200/90 overflow-hidden"
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500"
          initial={false}
          animate={{ width: `${percent}%` }}
          transition={
            shouldReduceMotion
              ? { duration: 0.01 }
              : { duration: 0.22, ease: 'easeOut' }
          }
        />
      </div>

      {/* Animated SVG milestone trail with moving explorer marker */}
      <div className="relative w-full h-7 flex items-center" aria-hidden="true">
        <svg
          viewBox="0 0 320 24"
          fill="none"
          className="w-full h-6"
          preserveAspectRatio="none"
        >
          <line
            x1="12"
            y1="12"
            x2="308"
            y2="12"
            stroke="#CBD5E1"
            strokeWidth="2.5"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="4" fill="#0284C7" />
          <circle
            cx="110"
            cy="12"
            r="3"
            fill={percent >= 33 ? '#0EA5E9' : '#CBD5E1'}
          />
          <circle
            cx="210"
            cy="12"
            r="3"
            fill={percent >= 67 ? '#10B981' : '#CBD5E1'}
          />
          <circle
            cx="308"
            cy="12"
            r="5"
            fill={percent >= 100 ? '#F59E0B' : '#CBD5E1'}
          />
        </svg>

        {/* Moving explorer marker along the path */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none"
          initial={false}
          animate={{ left: `${Math.min(96, Math.max(4, percent))}%` }}
          transition={
            shouldReduceMotion
              ? { duration: 0.01 }
              : { duration: 0.25, ease: 'easeOut' }
          }
        >
          <motion.svg
            viewBox="0 0 24 24"
            className="w-6 h-6 drop-shadow-xs"
            fill="none"
            animate={
              shouldReduceMotion ? undefined : { y: [0, -2.5, 0] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="#F59E0B"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <path
              d="M12 6.5L13.7 10.3L17.5 12L13.7 13.7L12 17.5L10.3 13.7L6.5 12L10.3 10.3L12 6.5Z"
              fill="#FEF3C7"
            />
          </motion.svg>
        </motion.div>
      </div>
    </div>
  )
}
