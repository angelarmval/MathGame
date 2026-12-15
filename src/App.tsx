import { MotionConfig, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { GameScreen as GamePlayScreen } from './components/GameScreen'
import { HelpScreen } from './components/HelpScreen'
import { HomeScreen } from './components/HomeScreen'
import { LeaderboardScreen } from './components/LeaderboardScreen'
import { MainMenuScreen } from './components/MainMenuScreen'
import { ResultScreen } from './components/ResultScreen'
import { AdventureBackdrop } from './components/svg/AdventureBackdrop'
import type {
  AnswerRecord,
  Difficulty,
  GameScreen,
  LeaderboardEntry,
  Question,
  QuestionCount,
  TimerMode,
} from './types/game'
import {
  clearLeaderboard,
  loadLeaderboard,
  saveLeaderboardEntry,
} from './utils/leaderboard'
import { generateQuestions } from './utils/questionGenerator'
import { playSoundEffect } from './utils/sound'

const MAX_HINTS_PER_SESSION = 3

export function App() {
  const [screen, setScreen] = useState<GameScreen>('menu')
  const [difficulty, setDifficulty] = useState<Difficulty>('mudah')
  const [questionCount, setQuestionCount] = useState<QuestionCount>(10)
  const [timerMode, setTimerMode] = useState<TimerMode>('none')
  const [soundEnabled, setSoundEnabled] = useState(true)

  const [questions, setQuestions] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [score, setScore] = useState(0)
  const [hintsRemaining, setHintsRemaining] = useState(MAX_HINTS_PER_SESSION)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() =>
    loadLeaderboard(),
  )

  const shouldReduceMotion = useReducedMotion()

  // Session stopwatch ticks while playing
  useEffect(() => {
    if (screen !== 'playing') {
      return
    }
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [screen])

  function startNewSession(
    selectedDifficulty: Difficulty = difficulty,
    selectedCount: QuestionCount = questionCount,
  ) {
    playSoundEffect('click', soundEnabled)
    const previousExpressions = questions.map((q) => q.expression)
    const nextQuestions = generateQuestions(
      selectedDifficulty,
      selectedCount,
      previousExpressions,
    )
    setQuestions(nextQuestions)
    setCurrentIndex(0)
    setAnswers([])
    setScore(0)
    setHintsRemaining(MAX_HINTS_PER_SESSION)
    setElapsedSeconds(0)
    setScreen('playing')
  }

  function handleSubmitAnswer(userAnswer: number) {
    const currentQuestion = questions[currentIndex]
    if (!currentQuestion) {
      return
    }

    const alreadyAnswered = answers.some(
      (record) => record.questionId === currentQuestion.id,
    )
    if (alreadyAnswered) {
      return
    }

    const isCorrect = userAnswer === currentQuestion.answer
    playSoundEffect(isCorrect ? 'correct' : 'incorrect', soundEnabled)

    const record: AnswerRecord = {
      questionId: currentQuestion.id,
      expression: currentQuestion.expression,
      userAnswer,
      correctAnswer: currentQuestion.answer,
      isCorrect,
    }

    setAnswers((prev) => [...prev, record])
    if (isCorrect) {
      setScore((prev) => prev + 1)
    }
  }

  function handleTimeOut() {
    const currentQuestion = questions[currentIndex]
    if (!currentQuestion) {
      return
    }

    const alreadyAnswered = answers.some(
      (record) => record.questionId === currentQuestion.id,
    )
    if (alreadyAnswered) {
      return
    }

    playSoundEffect('incorrect', soundEnabled)
    const record: AnswerRecord = {
      questionId: currentQuestion.id,
      expression: currentQuestion.expression,
      userAnswer: null,
      correctAnswer: currentQuestion.answer,
      isCorrect: false,
      timedOut: true,
    }
    setAnswers((prev) => [...prev, record])
  }

  function handleNextQuestion() {
    if (currentIndex + 1 < questions.length) {
      playSoundEffect('click', soundEnabled)
      setCurrentIndex((prev) => prev + 1)
    } else {
      playSoundEffect('complete', soundEnabled)
      const total = Math.max(1, questions.length)
      const percentage = Math.round((score / total) * 100)
      const updated = saveLeaderboardEntry({
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        difficulty,
        score,
        totalQuestions: questions.length,
        percentage,
        durationSeconds: elapsedSeconds,
        timerMode,
        completedAt: new Date().toISOString(),
      })
      setLeaderboard(updated)
      setScreen('result')
    }
  }

  function handleUseHint() {
    setHintsRemaining((prev) => Math.max(0, prev - 1))
  }

  function handleToggleSound() {
    setSoundEnabled((prev) => {
      const next = !prev
      if (next) {
        playSoundEffect('click', true)
      }
      return next
    })
  }

  function handleReturnHome() {
    playSoundEffect('click', soundEnabled)
    setScreen('menu')
  }

  function handleOpenSetup() {
    playSoundEffect('click', soundEnabled)
    setScreen('setup')
  }

  const currentQuestion = questions[currentIndex]
  const currentAnswerRecord = currentQuestion
    ? answers.find((record) => record.questionId === currentQuestion.id) ?? null
    : null

  return (
    <MotionConfig reducedMotion="user">
      <div className="adventure-bg relative min-h-dvh flex flex-col justify-between px-4 py-5 sm:px-6 sm:py-8 overflow-x-hidden">
        <AdventureBackdrop />
        <main className="relative z-10 w-full my-auto">
          {screen === 'menu' && (
            <motion.div
              key="menu"
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
              }
              animate={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <MainMenuScreen
                soundEnabled={soundEnabled}
                onContinueToSetup={handleOpenSetup}
                onOpenHelp={() => {
                  playSoundEffect('click', soundEnabled)
                  setScreen('help')
                }}
                onOpenLeaderboard={() => {
                  playSoundEffect('click', soundEnabled)
                  setScreen('leaderboard')
                }}
                onToggleSound={handleToggleSound}
              />
            </motion.div>
          )}

          {screen === 'setup' && (
            <motion.div
              key="setup"
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
              }
              animate={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <HomeScreen
                difficulty={difficulty}
                questionCount={questionCount}
                timerMode={timerMode}
                soundEnabled={soundEnabled}
                onSelectDifficulty={setDifficulty}
                onSelectQuestionCount={setQuestionCount}
                onSelectTimerMode={setTimerMode}
                onToggleSound={handleToggleSound}
                onBackToMenu={handleReturnHome}
                onStartGame={() => startNewSession(difficulty, questionCount)}
              />
            </motion.div>
          )}

          {screen === 'help' && (
            <motion.div
              key="help"
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
              }
              animate={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <HelpScreen
                onBackToHome={handleReturnHome}
                onStartGame={handleOpenSetup}
              />
            </motion.div>
          )}

          {screen === 'leaderboard' && (
            <motion.div
              key="leaderboard"
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
              }
              animate={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <LeaderboardScreen
                entries={leaderboard}
                onClear={() => setLeaderboard(clearLeaderboard())}
                onBackToHome={handleReturnHome}
              />
            </motion.div>
          )}

          {screen === 'playing' && (
            <motion.div
              key="playing"
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
              }
              animate={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <GamePlayScreen
                questions={questions}
                currentIndex={currentIndex}
                score={score}
                answeredCount={answers.length}
                hintsRemaining={hintsRemaining}
                timerMode={timerMode}
                elapsedSeconds={elapsedSeconds}
                soundEnabled={soundEnabled}
                currentAnswerRecord={currentAnswerRecord}
                onToggleSound={handleToggleSound}
                onUseHint={handleUseHint}
                onSubmitAnswer={handleSubmitAnswer}
                onTimeOut={handleTimeOut}
                onNextQuestion={handleNextQuestion}
                onReturnHome={handleReturnHome}
              />
            </motion.div>
          )}

          {screen === 'result' && (
            <motion.div
              key="result"
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
              }
              animate={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <ResultScreen
                difficulty={difficulty}
                totalQuestions={questions.length}
                correctCount={score}
                durationSeconds={elapsedSeconds}
                hintsUsed={MAX_HINTS_PER_SESSION - hintsRemaining}
                timerMode={timerMode}
                onPlayAgain={() => startNewSession(difficulty, questionCount)}
                onOpenLeaderboard={() => setScreen('leaderboard')}
                onBackToHome={handleReturnHome}
              />
            </motion.div>
          )}
        </main>

        <footer className="relative z-10 mt-6 text-center text-xs text-slate-500">
          Math Adventure · Latihan berhitung interaktif
        </footer>
      </div>
    </MotionConfig>
  )
}

export default App
