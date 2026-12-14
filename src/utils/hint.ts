import type { Question } from '../types/game'

/**
 * Builds an educational hint for a question without revealing the exact answer directly.
 */
export function buildQuestionHint(question: Question): string {
  const expr = question.expression
  const ans = question.answer

  // Check if expression has parentheses: help with the first step inside ()
  const parenMatch = expr.match(/\(([^)]+)\)/)
  if (parenMatch) {
    const innerExpr = parenMatch[1]
    const jsInner = innerExpr.replace(/×/g, '*').replace(/÷/g, '/')
    try {
      const innerValue = Function(`"use strict"; return (${jsInner});`)() as number
      return `Petunjuk: Hitung bagian di dalam kurung dulu (${innerExpr} = ${innerValue}), lalu selesaikan operasi berikutnya.`
    } catch {
      // Fallback below
    }
  }

  // Check if two-step without parentheses (has + or - AND × or ÷)
  if (/[+-]/.test(expr) && /[×÷]/.test(expr)) {
    const lower = Math.max(0, Math.floor(ans / 10) * 10)
    const upper = lower + 10
    return `Petunjuk: Kerjakan perkalian/pembagian lebih dulu sebelum tambah/kurang. Hasil akhirnya di antara ${lower} dan ${upper}.`
  }

  // Single-step hint: narrow range + last digit clue
  const step = ans <= 20 ? 5 : 10
  const low = Math.max(0, Math.floor(ans / step) * step)
  const high = low + step
  const lastDigit = Math.abs(ans) % 10

  return `Petunjuk: Hasilnya berada di rentang ${low}–${high} dan berakhiran angka ${lastDigit}.`
}
