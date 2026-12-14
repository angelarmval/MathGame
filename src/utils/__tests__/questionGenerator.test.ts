import { describe, expect, it } from 'vitest'
import type { QuestionCount } from '../../types/game'
import { generateQuestions } from '../questionGenerator'

function evalMathExpression(expr: string): number {
  const jsExpr = expr.replace(/×/g, '*').replace(/÷/g, '/')
  return Function(`"use strict"; return (${jsExpr});`)() as number
}

describe('questionGenerator', () => {
  it('generates the exact requested count for 10, 20, 30, 40, and 50', () => {
    const counts: QuestionCount[] = [10, 20, 30, 40, 50]
    for (const count of counts) {
      const questions = generateQuestions('mudah', count)
      expect(questions).toHaveLength(count)
    }
  })

  it('produces valid non-negative integer answers matching the expression across all difficulties', () => {
    const difficulties = ['mudah', 'sedang', 'sulit'] as const
    for (const difficulty of difficulties) {
      const questions = generateQuestions(difficulty, 50)
      const uniqueExpressions = new Set(questions.map((q) => q.expression))

      expect(uniqueExpressions.size).toBe(50)

      for (const q of questions) {
        expect(Number.isInteger(q.answer)).toBe(true)
        expect(q.answer).toBeGreaterThanOrEqual(0)
        expect(evalMathExpression(q.expression)).toBe(q.answer)
      }
    }
  })

  it('respects Mudah bounds (operands 0-20, result 0-20, + or - only)', () => {
    const questions = generateQuestions('mudah', 50)
    for (const q of questions) {
      expect(q.expression).toMatch(/^\d+ [+-] \d+$/)
      const nums = q.expression.match(/\d+/g)?.map(Number) ?? []
      expect(nums.every((n) => n >= 0 && n <= 20)).toBe(true)
      expect(q.answer).toBeGreaterThanOrEqual(0)
      expect(q.answer).toBeLessThanOrEqual(20)
    }
  })

  it('never divides by zero in Sedang or Sulit', () => {
    for (const difficulty of ['sedang', 'sulit'] as const) {
      const questions = generateQuestions(difficulty, 50)
      for (const q of questions) {
        expect(q.expression).not.toMatch(/÷\s*0\b/)
      }
    }
  })

  it('avoids repeating the exact same sequence on replay', () => {
    const first = generateQuestions('sedang', 10)
    const firstExpressions = first.map((q) => q.expression)
    const second = generateQuestions('sedang', 10, firstExpressions)
    const secondExpressions = second.map((q) => q.expression)
    expect(secondExpressions).not.toEqual(firstExpressions)
  })
})
