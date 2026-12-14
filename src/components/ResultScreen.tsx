import { CheckCircle2, Home, RotateCcw, XCircle } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { getDifficultyLabel } from '../constants/gameConfig'
import type { Difficulty } from '../types/game'
import { CompletionBadge } from './svg/CompletionBadge'
import { ExplorerMascot } from './svg/ExplorerMascot'

interface ResultScreenProps {
  difficulty: Difficulty
  totalQuestions: number
  correctCount: number
  onPlayAgain: () => void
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
  onPlayAgain,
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
          <span className="inline-flex items-center rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-bold text-sky-800">
            Tingkat: {getDifficultyLabel(difficulty)}
          </span>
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

        {/* Correct / Incorrect Breakdown */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 flex items-center justify-center gap-2.5">
            <CheckCircle2
              className="w-5 h-5 text-emerald-600 shrink-0"
              aria-hidden="true"
            />
            <div className="text-left">
              <p className="text-xs font-semibold text-emerald-800">Benar</p>
              <p
                data-testid="result-correct"
                className="text-xl font-extrabold text-emerald-950 tabular-nums"
              >
                {correctCount}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-3.5 flex items-center justify-center gap-2.5">
            <XCircle
              className="w-5 h-5 text-rose-600 shrink-0"
              aria-hidden="true"
            />
            <div className="text-left">
              <p className="text-xs font-semibold text-rose-800">Salah</p>
              <p
                data-testid="result-incorrect"
                className="text-xl font-extrabold text-rose-950 tabular-nums"
              >
                {incorrectCount}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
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
            onClick={onBackToHome}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.14 }}
            className="min-h-[50px] flex-1 inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-300 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-800 font-bold text-base transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            Kembali ke Beranda
          </motion.button>
        </div>
      </div>
    </section>
  )
}
