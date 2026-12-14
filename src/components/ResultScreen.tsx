import {
  CheckCircle2,
  Clock,
  Home,
  Lightbulb,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { getDifficultyLabel } from '../constants/gameConfig'
import type { Difficulty, TimerMode } from '../types/game'
import { formatDuration } from '../utils/leaderboard'
import { CompletionBadge } from './svg/CompletionBadge'
import { ExplorerMascot } from './svg/ExplorerMascot'

interface ResultScreenProps {
  difficulty: Difficulty
  totalQuestions: number
  correctCount: number
  durationSeconds: number
  hintsUsed: number
  timerMode: TimerMode
  onPlayAgain: () => void
  onOpenLeaderboard: () => void
  onBackToHome: () => void
}

function getSummaryMessage(percentage: number): string {
  if (percentage === 100) {
    return 'Luar biasa! Semua soal berhasil kamu taklukkan dengan sempurna!'
  }
  if (percentage >= 80) {
    return 'Hebat sekali! Kemampuan berhitungmu sangat mantap.'
  }
  if (percentage >= 60) {
    return 'Bagus! Terus berlatih agar semakin cepat dan teliti.'
  }
  return 'Usaha yang bagus! Coba lagi untuk meningkatkan skormu.'
}

export function ResultScreen({
  difficulty,
  totalQuestions,
  correctCount,
  durationSeconds,
  hintsUsed,
  timerMode,
  onPlayAgain,
  onOpenLeaderboard,
  onBackToHome,
}: ResultScreenProps) {
  const shouldReduceMotion = useReducedMotion()
  const safeTotal = Math.max(1, totalQuestions)
  const incorrectCount = Math.max(0, totalQuestions - correctCount)
  const percentage = Math.round((correctCount / safeTotal) * 100)

  return (
    <section
      aria-labelledby="result-title"
      className="w-full max-w-xl mx-auto space-y-5"
    >
      <div className="rounded-3xl bg-white/95 border border-sky-100 shadow-sm p-6 sm:p-7 text-center space-y-5">
        {/* Badge & Mascot */}
        <motion.div
          initial={
            shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }
          }
          animate={
            shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }
          }
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="flex items-center justify-center gap-3"
        >
          <CompletionBadge percentage={percentage} className="w-20 h-20" />
          <ExplorerMascot
            mood={percentage >= 60 ? 'celebrate' : 'happy'}
            className="w-20 h-20"
          />
        </motion.div>

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-bold text-sky-800">
              Tingkat: {getDifficultyLabel(difficulty)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-900">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {formatDuration(durationSeconds)}
              {timerMode === 'per-question' ? ' (15 dtk/soal)' : ''}
            </span>
          </div>
          <h1
            id="result-title"
            className="text-2xl sm:text-3xl font-extrabold text-slate-900"
          >
            Petualangan Selesai!
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            {getSummaryMessage(percentage)}
          </p>
        </div>

        {/* Main Score Highlight */}
        <div className="rounded-2xl bg-gradient-to-br from-sky-50 to-emerald-50 border border-sky-100 p-5 space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Skor Akhir
          </p>
          <div className="flex items-baseline justify-center gap-3">
            <span
              data-testid="result-score"
              className="text-4xl sm:text-5xl font-extrabold text-slate-900 tabular-nums"
            >
              {correctCount}/{totalQuestions}
            </span>
            <span
              data-testid="result-percentage"
              className="text-2xl sm:text-3xl font-extrabold text-sky-700 tabular-nums"
            >
              ({percentage}%)
            </span>
          </div>
        </div>

        {/* Correct / Incorrect / Hints Breakdown */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3 flex flex-col items-center justify-center gap-1">
            <CheckCircle2
              className="w-5 h-5 text-emerald-600"
              aria-hidden="true"
            />
            <p className="text-xs font-semibold text-emerald-800">Benar</p>
            <p
              data-testid="result-correct"
              className="text-xl font-extrabold text-emerald-950 tabular-nums"
            >
              {correctCount}
            </p>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-3 flex flex-col items-center justify-center gap-1">
            <XCircle className="w-5 h-5 text-rose-600" aria-hidden="true" />
            <p className="text-xs font-semibold text-rose-800">Salah</p>
            <p
              data-testid="result-incorrect"
              className="text-xl font-extrabold text-rose-950 tabular-nums"
            >
              {incorrectCount}
            </p>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3 flex flex-col items-center justify-center gap-1">
            <Lightbulb className="w-5 h-5 text-amber-700" aria-hidden="true" />
            <p className="text-xs font-semibold text-amber-900">Bantuan</p>
            <p className="text-xl font-extrabold text-amber-950 tabular-nums">
              {hintsUsed}x
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2.5 pt-1">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <motion.button
              type="button"
              onClick={onPlayAgain}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.14 }}
              className="min-h-[50px] flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-bold text-base shadow-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Main Lagi
            </motion.button>

            <motion.button
              type="button"
              onClick={onOpenLeaderboard}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.14 }}
              className="min-h-[50px] flex-1 inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 font-bold text-base transition-colors cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-amber-700" aria-hidden="true" />
              Lihat Peringkat
            </motion.button>
          </div>

          <button
            type="button"
            onClick={onBackToHome}
            className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-300 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-800 font-bold text-base transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </section>
  )
}
