export type Difficulty = 'mudah' | 'sedang' | 'sulit'

export type QuestionCount = 10 | 20 | 30 | 40 | 50

export type GameScreen = 'home' | 'playing' | 'result'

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
  userAnswer: number
  correctAnswer: number
  isCorrect: boolean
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
