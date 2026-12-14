import {
  CheckCircle2,
  Compass,
  Play,
  Shuffle,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { DIFFICULTY_OPTIONS, QUESTION_COUNTS } from '../constants/gameConfig'
import type { Difficulty, QuestionCount } from '../types/game'
import { DifficultyBadge } from './svg/DifficultyBadge'
import { ExplorerMascot } from './svg/ExplorerMascot'
import { MathAdventureLogo } from './svg/MathAdventureLogo'

interface HomeScreenProps {
  difficulty: Difficulty
  questionCount: QuestionCount
  onSelectDifficulty: (difficulty: Difficulty) => void
  onSelectQuestionCount: (count: QuestionCount) => void
  onStartGame: () => void
}

export function HomeScreen({
  difficulty,
  questionCount,
  onSelectDifficulty,
  onSelectQuestionCount,
  onStartGame,
}: HomeScreenProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="home-title"
      className="w-full max-w-xl mx-auto space-y-5"
    >
      {/* Brand Lockup Bar */}
      <header className="flex items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-3">
          <MathAdventureLogo variant="tile" className="w-11 h-11 shadow-xs" />
          <div>
            <p className="text-sm font-extrabold tracking-tight text-slate-900 leading-none">
              Math Adventure
            </p>
            <p className="text-xs font-semibold text-sky-700 mt-1">
              Petualangan Berhitung Cepat
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/90 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-900">
          <Compass className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
          Edisi Kuis
        </span>
      </header>

      {/* Hero Welcome Card */}
      <div className="relative rounded-3xl bg-white/95 border border-sky-100 shadow-sm p-5 sm:p-6 overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="shrink-0 relative">
            <ExplorerMascot mood="happy" className="w-20 h-20 sm:w-24 sm:h-24" />
          </div>
          <div className="space-y-2">
            <h1
              id="home-title"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            >
              Math Adventure
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Pilih tingkat tantangan dan panjang perjalananmu, lalu pecahkan
              soal berhitung satu langkah demi satu langkah!
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 border border-sky-200/80 px-2.5 py-1 text-xs font-semibold text-sky-800">
                <Shuffle className="w-3 h-3" aria-hidden="true" />
                Soal Teracak
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                <Target className="w-3 h-3" aria-hidden="true" />
                10–50 Soal
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200/80 px-2.5 py-1 text-xs font-semibold text-amber-900">
                <Zap className="w-3 h-3" aria-hidden="true" />
                Langsung Main
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Difficulty Selector */}
      <div className="rounded-3xl bg-white/95 border border-slate-200/80 shadow-sm p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2
            id="difficulty-heading"
            className="text-base font-bold text-slate-900"
          >
            1. Pilih Tingkat Kesulitan
          </h2>
          <span className="text-xs font-medium text-slate-500">
            Wajib pilih 1
          </span>
        </div>

        <div
          role="radiogroup"
          aria-labelledby="difficulty-heading"
          className="grid grid-cols-1 gap-2.5"
        >
          {DIFFICULTY_OPTIONS.map((option) => {
            const isSelected = difficulty === option.id
            return (
              <motion.button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectDifficulty(option.id)}
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                transition={{ duration: 0.14 }}
                className={`min-h-[64px] w-full flex items-center gap-3.5 rounded-2xl border-2 px-4 py-3 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? `${option.accentBg} ${option.accentBorder} shadow-xs`
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <DifficultyBadge difficulty={option.id} selected={isSelected} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-base font-bold ${
                        isSelected ? option.accentText : 'text-slate-900'
                      }`}
                    >
                      {option.label}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600">
                    {option.tagline}
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                    {option.rangeHint}
                  </p>
                </div>
                <div className="shrink-0" aria-hidden="true">
                  {isSelected ? (
                    <CheckCircle2 className={`w-6 h-6 ${option.accentText}`} />
                  ) : (
                    <span className="block w-5 h-5 rounded-full border-2 border-slate-300" />
                  )}
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Question Count Selector */}
      <div className="rounded-3xl bg-white/95 border border-slate-200/80 shadow-sm p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 id="count-heading" className="text-base font-bold text-slate-900">
            2. Pilih Jumlah Soal
          </h2>
          <span className="text-xs font-semibold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full">
            {questionCount} soal
          </span>
        </div>

        <div
          role="radiogroup"
          aria-labelledby="count-heading"
          className="grid grid-cols-5 gap-2"
        >
          {QUESTION_COUNTS.map((count) => {
            const isSelected = questionCount === count
            return (
              <motion.button
                key={count}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`${count} soal`}
                onClick={() => onSelectQuestionCount(count)}
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.14 }}
                className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl border-2 font-bold text-base transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-sky-600 border-sky-700 text-white shadow-xs'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-sky-300 hover:bg-sky-50/60'
                }`}
              >
                <span>{count}</span>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Rules Summary + Primary CTA */}
      <div className="rounded-3xl bg-sky-50/90 border border-sky-200/80 p-4 sm:p-5 space-y-4">
        <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
          <Sparkles
            className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            <strong>Aturan singkat:</strong> Kerjakan satu soal per langkah
            dengan jawaban bilangan bulat. Tiap jawaban benar bernilai{' '}
            <strong>1 poin</strong>, dan soal diacak setiap permainan baru.
          </p>
        </div>

        <motion.button
          type="button"
          onClick={onStartGame}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.14 }}
          className="min-h-[52px] w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-bold text-base sm:text-lg shadow-sm transition-colors cursor-pointer"
        >
          <Play className="w-5 h-5 fill-current" aria-hidden="true" />
          Mulai Petualangan
        </motion.button>
      </div>
    </section>
  )
}
