import { describe, expect, it } from 'vitest'
import { validateAnswerInput } from '../validation'

describe('validateAnswerInput', () => {
  it('accepts valid integers and trims leading/trailing whitespace', () => {
    expect(validateAnswerInput('42')).toEqual({ valid: true, value: 42 })
    expect(validateAnswerInput('  0  ')).toEqual({ valid: true, value: 0 })
    expect(validateAnswerInput(' -7 ')).toEqual({ valid: true, value: -7 })
    expect(validateAnswerInput('-0')).toEqual({ valid: true, value: 0 })
  })

  it('rejects empty or whitespace-only inputs', () => {
    const res1 = validateAnswerInput('')
    const res2 = validateAnswerInput('   ')
    expect(res1.valid).toBe(false)
    expect(res2.valid).toBe(false)
    if (!res1.valid) {
      expect(res1.reason).toBe('empty')
    }
  })

  it('rejects decimals and non-numeric strings with a clear Indonesian hint', () => {
    for (const bad of ['3.5', '3,5', 'abc', '12a', '1/2']) {
      const res = validateAnswerInput(bad)
      expect(res.valid).toBe(false)
      if (!res.valid) {
        expect(res.reason).toBe('invalid')
        expect(res.message.length).toBeGreaterThan(10)
      }
    }
  })
})
