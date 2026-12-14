import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Home,
  Send,
  XCircle,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { getDifficultyLabel } from '../constants/gameConfig'
import type { AnswerRecord, Question } from '../types/game'
import { validateAnswerInput } from '../utils/validation'
import { CelebrationBurst } from './CelebrationBurst'
import { ProgressTrail } from './ProgressTrail'
import { MathBuddy } from './svg/MathBuddy'
import { MathDecor } from './svg/MathDecor'

interface GameScreenProps {
  questions: readonly Question[]
  currentIndex: number
  score: number
  answeredCount: number
  currentAnswerRecord: AnswerRecord | null
  onSubmitAnswer: (userAnswer: number) => void
  onNextQuestion: () => void
  onReturnHome: () => void
}

interface QuestionCardProps {
  question: Question
  isLastQuestion: boolean
  currentAnswerRecord: AnswerRecord | null
  onSubmitAnswer: (userAnswer: number) => void
  onNextQuestion: () => void
}

function QuestionCard({
  question,
  isLastQuestion,
  currentAnswerRecord,
  onSubmitAnswer,
  onNextQuestion,
}: QuestionCardProps) {
  const shouldReduceMotion = useReducedMotion()
  const [inputValue, setInputValue] = useState('')
  const [validationMessage, setValidationMessage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)
  const nextButtonRef = useRef<HTMLButtonElement>(null)

  const isAnswered = currentAnswerRecord !== null
  const isEmptyInput = inputValue.trim() === ''
  const isSubmitDisabled = isAnswered || isEmptyInput || isProcessing

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    if (isAnswered) {
      nextButtonRef.current?.focus()
    }
  }, [isAnswered])

  function handleAttemptSubmit() {
    if (isAnswered || isProcessing) {
      return
    }

    const result = validateAnswerInput(inputValue)
    if (!result.valid) {
      setValidationMessage(result.message)
      inputRef.current?.focus()
      return
    }

    setIsProcessing(true)
    setValidationMessage(null)
    onSubmitAnswer(result.value)
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isAnswered) {
      onNextQuestion()
      return
    }
    handleAttemptSubmit()
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && !isAnswered && isEmptyInput) {
      event.preventDefault()
      handleAttemptSubmit()
    }
  }

  function handleInputChange(value: string) {
    setInputValue(value)
    if (validationMessage) {
      setValidationMessage(null)
    }
  }

  return (
    <div className="relative rounded-3xl bg-white border border-sky-100 shadow-sm p-5 sm:p-7 overflow-hidden">
      <MathDecor />
      <CelebrationBurst active={Boolean(currentAnswerRecord?.isCorrect)} />

      <div className="relative z-10 space-y-4">
        <MathBuddy
          expression={question.expression}
          state={
            !isAnswered
              ? 'thinking'
              : currentAnswerRecord.isCorrect
                ? 'correct'
                : 'incorrect'
          }
        />

        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="text-center py-2 sm:py-4"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Berapakah hasilnya?
          </p>
          <p
            data-testid="question-expression"
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 tabular-nums break-words"
          >
            {question.expression} = ?
          </p>
        </motion.div>

        <form onSubmit={handleFormSubmit} noValidate className="space-y-3.5">
          <div className="space-y-1.5">
            <label
              htmlFor="answer-input"
              className="block text-sm font-semibold text-slate-700"
            >
              Jawaban kamu (bilangan bulat)
            </label>
            <input
              ref={inputRef}
              id="answer-input"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="Ketik angka jawaban..."
              value={inputValue}
              readOnly={isAnswered}
              aria-invalid={Boolean(validationMessage)}
              aria-describedby={
                validationMessage ? 'answer-validation-hint' : undefined
              }
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={handleInputKeyDown}
              className={`min-h-[52px] w-full rounded-2xl border-2 px-4 text-center text-xl sm:text-2xl font-bold tabular-nums transition-colors ${
                isAnswered
                  ? currentAnswerRecord.isCorrect
                    ? 'border-emerald-400 bg-emerald-50/70 text-emerald-900'
                    : 'border-rose-300 bg-rose-50/70 text-rose-900'
                  : validationMessage
                    ? 'border-amber-500 bg-amber-50/50 text-slate-900'
                    : 'border-slate-300 bg-slate-50/40 text-slate-900 focus:border-sky-600 focus:bg-white'
              }`}
            />
          </div>

          {/* Validation Hint */}
          {validationMessage && !isAnswered && (
            <div
              id="answer-validation-hint"
              role="alert"
              className="flex items-start gap-2 rounded-2xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-sm font-medium text-amber-950"
            >
              <AlertCircle
                className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{validationMessage}</span>
            </div>
          )}

          {/* Answer Feedback */}
          <div aria-live="polite">
            {isAnswered && currentAnswerRecord && (
              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.97 }
                }
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1 }
                }
                transition={{ duration: 0.2 }}
                className={`rounded-2xl border-2 p-4 flex items-start gap-3 ${
                  currentAnswerRecord.isCorrect
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                    : 'border-rose-300 bg-rose-50 text-rose-950'
                }`}
              >
                {currentAnswerRecord.isCorrect ? (
                  <CheckCircle2
                    className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <XCircle
                    className="w-6 h-6 text-rose-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <div className="space-y-0.5 text-sm sm:text-base">
                  <p className="font-bold">
                    {currentAnswerRecord.isCorrect
                      ? 'Benar! +1 poin'
                      : 'Kurang tepat'}
                  </p>
                  {!currentAnswerRecord.isCorrect && (
                    <p className="text-slate-800">
                      Jawaban yang benar:{' '}
                      <strong
                        data-testid="correct-answer-value"
                        className="font-extrabold text-slate-950"
                      >
                        {currentAnswerRecord.correctAnswer}
                      </strong>
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </div>

          {/* Submit or Continue Action */}
          {!isAnswered ? (
            <motion.button
              type="submit"
              disabled={isSubmitDisabled}
              whileTap={
                isSubmitDisabled || shouldReduceMotion
                  ? undefined
                  : { scale: 0.98 }
              }
              transition={{ duration: 0.12 }}
              className={`min-h-[52px] w-full inline-flex items-center justify-center gap-2 rounded-2xl font-bold text-base sm:text-lg transition-colors ${
                isSubmitDisabled
                  ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  : 'bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white shadow-sm cursor-pointer'
              }`}
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              Kirim Jawaban
            </motion.button>
          ) : (
            <motion.button
              ref={nextButtonRef}
              type="button"
              onClick={onNextQuestion}
              aria-label={
                isLastQuestion
                  ? 'Lanjut ke ringkasan hasil'
                  : 'Lanjut ke soal berikutnya'
              }
              whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.14 }}
              className="min-h-[52px] w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-base sm:text-lg shadow-sm transition-colors cursor-pointer"
            >
              <span>Lanjut</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </motion.button>
          )}
        </form>
      </div>
    </div>
  )
}

export function GameScreen({
  questions,
  currentIndex,
  score,
  answeredCount,
  currentAnswerRecord,
  onSubmitAnswer,
  onNextQuestion,
  onReturnHome,
}: GameScreenProps) {
  const currentQuestion = questions[currentIndex]

  if (!currentQuestion) {
    return null
  }

  return (
    <section
      aria-label="Layar Permainan"
      className="w-full max-w-xl mx-auto space-y-4"
    >
      {/* Top Status Card */}
      <div className="rounded-3xl bg-white/95 border border-slate-200/80 shadow-sm p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onReturnHome}
            aria-label="Kembali ke beranda"
            className="min-h-[44px] min-w-[44px] inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 text-sm font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Beranda</span>
          </button>

          <span className="inline-flex items-center rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs sm:text-sm font-bold text-sky-800">
            Tingkat: {getDifficultyLabel(currentQuestion.difficulty)}
          </span>

          <div
            aria-label={`Skor saat ini ${score}`}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-amber-50 border border-amber-200 px-3 text-sm font-bold text-amber-900"
          >
            <Award className="w-4 h-4 text-amber-600" aria-hidden="true" />
            <span>Skor: {score}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm font-bold text-slate-800">
          <span>
            Soal {currentIndex + 1} dari {questions.length}
          </span>
          <span className="text-xs font-semibold text-slate-500">
            Terjawab: {answeredCount}/{questions.length}
          </span>
        </div>

        <ProgressTrail
          completedCount={answeredCount}
          totalCount={questions.length}
        />
      </div>

      {/* Question & Answer Card keyed by question id for clean state reset */}
      <QuestionCard
        key={currentQuestion.id}
        question={currentQuestion}
        isLastQuestion={currentIndex === questions.length - 1}
        currentAnswerRecord={currentAnswerRecord}
        onSubmitAnswer={onSubmitAnswer}
        onNextQuestion={onNextQuestion}
      />
    </section>
  )
}
