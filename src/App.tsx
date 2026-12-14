import { MotionConfig, motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import { GameScreen as GamePlayScreen } from './components/GameScreen'
import { HomeScreen } from './components/HomeScreen'
import { ResultScreen } from './components/ResultScreen'
import { AdventureBackdrop } from './components/svg/AdventureBackdrop'
import type {
  AnswerRecord,
  Difficulty,
  GameScreen,
  Question,
  QuestionCount,
} from './types/game'
import { generateQuestions } from './utils/questionGenerator'

export function App() {
  const [screen, setScreen] = useState<GameScreen>('home')
  const [difficulty, setDifficulty] = useState<Difficulty>('mudah')
  const [questionCount, setQuestionCount] = useState<QuestionCount>(10)

  const [questions, setQuestions] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [score, setScore] = useState(0)

  const shouldReduceMotion = useReducedMotion()

  function startNewSession(
    selectedDifficulty: Difficulty = difficulty,
    selectedCount: QuestionCount = questionCount,
  ) {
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
    setScreen('playing')
  }

  function handleSubmitAnswer(userAnswer: number) {
    const currentQuestion = questions[currentIndex]
    if (!currentQuestion) {
      return
    }

    // Guard against duplicate grading of the same question
    const alreadyAnswered = answers.some(
      (record) => record.questionId === currentQuestion.id,
    )
    if (alreadyAnswered) {
      return
    }

    const isCorrect = userAnswer === currentQuestion.answer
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

  function handleNextQuestion() {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      setScreen('result')
    }
  }

  function handleReturnHome() {
    setScreen('home')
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
          {screen === 'home' && (
            <motion.div
              key="home"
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
                onSelectDifficulty={setDifficulty}
                onSelectQuestionCount={setQuestionCount}
                onStartGame={() => startNewSession(difficulty, questionCount)}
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
                currentAnswerRecord={currentAnswerRecord}
                onSubmitAnswer={handleSubmitAnswer}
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
                onPlayAgain={() => startNewSession(difficulty, questionCount)}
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
