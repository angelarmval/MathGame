export type ValidationResult =
  | { valid: true; value: number }
  | { valid: false; reason: 'empty' | 'invalid'; message: string }

const INTEGER_PATTERN = /^-?\d+$/

/**
 * Validates and parses a user's answer string according to MVP scoring rules:
 * - Leading and trailing whitespace is ignored.
 * - Empty, non-numeric, or decimal inputs are rejected with a clear Indonesian hint.
 */
export function validateAnswerInput(raw: string): ValidationResult {
  const trimmed = raw.trim()

  if (trimmed === '') {
    return {
      valid: false,
      reason: 'empty',
      message: 'Masukkan jawaban terlebih dahulu sebelum mengirim.',
    }
  }

  if (!INTEGER_PATTERN.test(trimmed)) {
    return {
      valid: false,
      reason: 'invalid',
      message:
        'Masukkan bilangan bulat saja (tanpa huruf, koma, atau titik desimal).',
    }
  }

  const parsed = Number(trimmed)
  if (!Number.isSafeInteger(parsed)) {
    return {
      valid: false,
      reason: 'invalid',
      message: 'Angka terlalu besar. Masukkan bilangan bulat yang sesuai.',
    }
  }

  return {
    valid: true,
    value: parsed === 0 ? 0 : parsed,
  }
}
