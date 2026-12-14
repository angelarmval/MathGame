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

      {/* Mini SVG milestone trail */}
      <svg
        viewBox="0 0 320 20"
        fill="none"
        aria-hidden="true"
        className="w-full h-5"
        preserveAspectRatio="none"
      >
        <line
          x1="10"
          y1="10"
          x2="310"
          y2="10"
          stroke="#CBD5E1"
          strokeWidth="2.5"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />
        <circle cx="10" cy="10" r="4" fill="#0284C7" />
        <circle cx="110" cy="10" r="3" fill={percent >= 33 ? '#0EA5E9' : '#CBD5E1'} />
        <circle cx="210" cy="10" r="3" fill={percent >= 67 ? '#10B981' : '#CBD5E1'} />
        <circle cx="310" cy="10" r="4.5" fill={percent >= 100 ? '#F59E0B' : '#CBD5E1'} />
      </svg>
    </div>
  )
}
