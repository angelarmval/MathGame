export type Difficulty = 'mudah' | 'sedang' | 'sulit'

export type QuestionCount = 10 | 20 | 30 | 40 | 50

export type TimerMode = 'none' | 'per-question'

export type GameScreen =
  | 'menu'
  | 'setup'
  | 'help'
  | 'leaderboard'
  | 'playing'
  | 'result'

export type QuestionStatus = 'unanswered' | 'answered'

export interface Question {
  id: string
  expression: string
  answer: number
  difficulty: Difficulty
}

export interface AnswerRecord {
  questionId: string
  expression: string
  userAnswer: number | null
  correctAnswer: number
  isCorrect: boolean
  timedOut?: boolean
}

export interface LeaderboardEntry {
  id: string
  difficulty: Difficulty
  score: number
  totalQuestions: number
  percentage: number
  durationSeconds: number
  timerMode: TimerMode
  completedAt: string
}

export interface DifficultyOption {
  id: Difficulty
  label: string
  tagline: string
  rangeHint: string
  accentBg: string
  accentBorder: string
  accentText: string
  badgeBg: string
}
