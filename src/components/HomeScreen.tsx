import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { DIFFICULTY_OPTIONS, QUESTION_COUNTS } from '../constants/gameConfig'
import type { Difficulty, QuestionCount, TimerMode } from '../types/game'
import { DifficultyBadge } from './svg/DifficultyBadge'
import { MathAdventureLogo } from './svg/MathAdventureLogo'

interface HomeScreenProps {
  difficulty: Difficulty
  questionCount: QuestionCount
  timerMode: TimerMode
  soundEnabled: boolean
  onSelectDifficulty: (difficulty: Difficulty) => void
  onSelectQuestionCount: (count: QuestionCount) => void
  onSelectTimerMode: (mode: TimerMode) => void
  onToggleSound: () => void
  onBackToMenu: () => void
  onStartGame: () => void
}

export function HomeScreen({
  difficulty,
  questionCount,
  timerMode,
  soundEnabled,
  onSelectDifficulty,
  onSelectQuestionCount,
  onSelectTimerMode,
  onToggleSound,
  onBackToMenu,
  onStartGame,
}: HomeScreenProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="setup-title"
      className="w-full max-w-xl mx-auto space-y-4"
    >
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-2 px-1">
        <button
          type="button"
          onClick={onBackToMenu}
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/95 hover:bg-slate-50 px-3.5 text-sm font-semibold text-slate-700 shadow-2xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Menu Utama</span>
        </button>

        <div className="flex items-center gap-2">
          <MathAdventureLogo tileClassName="w-8 h-8" />
          <h1
            id="setup-title"
            className="text-base sm:text-lg font-extrabold text-slate-900"
          >
            Persiapan Permainan
          </h1>
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          aria-label={
            soundEnabled ? 'Matikan efek suara' : 'Aktifkan efek suara'
          }
          aria-pressed={soundEnabled}
          className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white/95 hover:bg-slate-50 text-slate-700 shadow-2xs transition-colors cursor-pointer"
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-400" aria-hidden="true" />
          )}
        </button>
      </header>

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

      {/* Timer Mode Selector */}
      <div className="rounded-3xl bg-white/95 border border-slate-200/80 shadow-sm p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 id="timer-heading" className="text-base font-bold text-slate-900">
            3. Mode Waktu
          </h2>
          <span className="text-xs font-medium text-slate-500">Opsional</span>
        </div>

        <div
          role="radiogroup"
          aria-labelledby="timer-heading"
          className="grid grid-cols-2 gap-2.5"
        >
          <button
            type="button"
            role="radio"
            aria-checked={timerMode === 'none'}
            onClick={() => onSelectTimerMode('none')}
            className={`min-h-[52px] rounded-2xl border-2 px-3 py-2 text-left transition-colors cursor-pointer ${
              timerMode === 'none'
                ? 'bg-sky-50 border-sky-500 text-sky-900'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <p className="text-sm font-bold flex items-center gap-1.5">
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              Tanpa Batas
            </p>
            <p className="text-[11px] text-slate-600 mt-0.5">
              Hitung waktu santai
            </p>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={timerMode === 'per-question'}
            onClick={() => onSelectTimerMode('per-question')}
            className={`min-h-[52px] rounded-2xl border-2 px-3 py-2 text-left transition-colors cursor-pointer ${
              timerMode === 'per-question'
                ? 'bg-amber-50 border-amber-500 text-amber-950'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <p className="text-sm font-bold flex items-center gap-1.5">
              <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
              15 Detik/Soal
            </p>
            <p className="text-[11px] text-slate-600 mt-0.5">
              Mode tantangan cepat
            </p>
          </button>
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
            <strong>1 poin</strong>, dan tersedia <strong>3x bantuan</strong>{' '}
            per sesi.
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
