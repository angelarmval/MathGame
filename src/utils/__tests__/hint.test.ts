import { describe, expect, it } from 'vitest'
import { buildQuestionHint } from '../hint'

describe('buildQuestionHint', () => {
  it('gives a parenthesized first-step hint for Sulit expressions with parentheses', () => {
    const hint = buildQuestionHint({
      id: 'q1',
      expression: '(12 + 8) × 3',
      answer: 60,
      difficulty: 'sulit',
    })
    expect(hint).toContain('12 + 8 = 20')
  })

  it('gives an order-of-operations hint for unparenthesized two-step expressions', () => {
    const hint = buildQuestionHint({
      id: 'q2',
      expression: '15 + 4 × 5',
      answer: 35,
      difficulty: 'sulit',
    })
    expect(hint).toContain('perkalian/pembagian lebih dulu')
    expect(hint).toContain('30 dan 40')
  })

  it('gives a range and last-digit hint for single-step expressions', () => {
    const hint = buildQuestionHint({
      id: 'q3',
      expression: '9 + 6',
      answer: 15,
      difficulty: 'mudah',
    })
    expect(hint).toContain('15–20')
    expect(hint).toContain('berakhiran angka 5')
  })
})
