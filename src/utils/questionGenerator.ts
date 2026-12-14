import type { Difficulty, Question, QuestionCount } from '../types/game'

interface GeneratedRaw {
  expression: string
  answer: number
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = copy[i]
    copy[i] = copy[j]
    copy[j] = temp
  }
  return copy
}

function generateMudah(slotIndex: number): GeneratedRaw {
  const isAddition = slotIndex % 2 === 0
  if (isAddition) {
    const a = randomInt(0, 20)
    const b = randomInt(0, 20 - a)
    return {
      expression: `${a} + ${b}`,
      answer: a + b,
    }
  }

  const a = randomInt(0, 20)
  const b = randomInt(0, a)
  return {
    expression: `${a} - ${b}`,
    answer: a - b,
  }
}

function generateSedang(slotIndex: number): GeneratedRaw {
  const opIndex = slotIndex % 4

  switch (opIndex) {
    case 0: {
      // Penjumlahan 0-100
      const a = randomInt(1, 100)
      const b = randomInt(0, 100)
      return {
        expression: `${a} + ${b}`,
        answer: a + b,
      }
    }
    case 1: {
      // Pengurangan 0-100, hasil bulat tidak negatif
      const a = randomInt(1, 100)
      const b = randomInt(0, a)
      return {
        expression: `${a} - ${b}`,
        answer: a - b,
      }
    }
    case 2: {
      // Perkalian faktor 0-12
      const a = randomInt(0, 12)
      const b = randomInt(0, 12)
      return {
        expression: `${a} × ${b}`,
        answer: a * b,
      }
    }
    default: {
      // Pembagian hasil bulat, pembagi tidak boleh 0, faktor 1-12
      const divisor = randomInt(1, 12)
      const maxQuotient = Math.min(12, Math.floor(100 / divisor))
      const quotient = randomInt(0, maxQuotient)
      const dividend = divisor * quotient
      return {
        expression: `${dividend} ÷ ${divisor}`,
        answer: quotient,
      }
    }
  }
}

function generateSulit(slotIndex: number): GeneratedRaw {
  const templateIndex = slotIndex % 9

  switch (templateIndex) {
    case 0: {
      // Perkalian lebih menantang (hasil <= ~480)
      const a = randomInt(12, 32)
      const b = randomInt(3, 15)
      return {
        expression: `${a} × ${b}`,
        answer: a * b,
      }
    }
    case 1: {
      // Pembagian bilangan lebih besar (dividend <= 500)
      const divisor = randomInt(4, 20)
      const maxQuotient = Math.max(5, Math.floor(500 / divisor))
      const quotient = randomInt(5, Math.min(28, maxQuotient))
      const dividend = divisor * quotient
      return {
        expression: `${dividend} ÷ ${divisor}`,
        answer: quotient,
      }
    }
    case 2: {
      // Penjumlahan atau pengurangan bilangan besar hingga ~500
      if (Math.random() < 0.5) {
        const a = randomInt(110, 480)
        const b = randomInt(45, 500 - a > 45 ? 500 - a : 120)
        return {
          expression: `${a} + ${b}`,
          answer: a + b,
        }
      }
      const a = randomInt(180, 500)
      const b = randomInt(45, a)
      return {
        expression: `${a} - ${b}`,
        answer: a - b,
      }
    }
    case 3: {
      // (a + b) × c
      const a = randomInt(6, 35)
      const b = randomInt(4, 30)
      const c = randomInt(2, 8)
      return {
        expression: `(${a} + ${b}) × ${c}`,
        answer: (a + b) * c,
      }
    }
    case 4: {
      // (a - b) × c
      const b = randomInt(4, 25)
      const diff = randomInt(3, 35)
      const a = b + diff
      const c = randomInt(2, 9)
      return {
        expression: `(${a} - ${b}) × ${c}`,
        answer: (a - b) * c,
      }
    }
    case 5: {
      // (a + b) ÷ c dengan hasil bulat
      const c = randomInt(2, 12)
      const quotient = randomInt(4, 32)
      const sum = c * quotient
      const a = randomInt(2, sum - 2)
      const b = sum - a
      return {
        expression: `(${a} + ${b}) ÷ ${c}`,
        answer: quotient,
      }
    }
    case 6: {
      // (a - b) ÷ c dengan hasil bulat
      const c = randomInt(2, 12)
      const quotient = randomInt(3, 25)
      const diff = c * quotient
      const b = randomInt(5, Math.max(10, 450 - diff))
      const a = diff + b
      return {
        expression: `(${a} - ${b}) ÷ ${c}`,
        answer: quotient,
      }
    }
    case 7: {
      // Urutan operasi: a + b × c atau a × b - c
      if (Math.random() < 0.5) {
        const b = randomInt(3, 15)
        const c = randomInt(3, 15)
        const a = randomInt(12, 260)
        return {
          expression: `${a} + ${b} × ${c}`,
          answer: a + b * c,
        }
      }
      const a = randomInt(5, 18)
      const b = randomInt(4, 18)
      const product = a * b
      const c = randomInt(3, product)
      return {
        expression: `${a} × ${b} - ${c}`,
        answer: product - c,
      }
    }
    default: {
      // Urutan operasi: a + b ÷ c atau a - b × c
      if (Math.random() < 0.5) {
        const c = randomInt(2, 12)
        const q = randomInt(3, 24)
        const b = c * q
        const a = randomInt(10, 280)
        return {
          expression: `${a} + ${b} ÷ ${c}`,
          answer: a + q,
        }
      }
      const b = randomInt(2, 12)
      const c = randomInt(2, 12)
      const product = b * c
      const a = randomInt(product, Math.max(product + 20, 400))
      return {
        expression: `${a} - ${b} × ${c}`,
        answer: a - product,
      }
    }
  }
}

function generateSingleRaw(difficulty: Difficulty, slotIndex: number): GeneratedRaw {
  switch (difficulty) {
    case 'mudah':
      return generateMudah(slotIndex)
    case 'sedang':
      return generateSedang(slotIndex)
    case 'sulit':
      return generateSulit(slotIndex)
  }
}

/**
 * Generates a shuffled list of unique arithmetic questions for a session.
 * Avoids duplicate questions within the session and avoids repeating the exact
 * sequence from a previous game when provided.
 */
export function generateQuestions(
  difficulty: Difficulty,
  count: QuestionCount,
  previousExpressions: readonly string[] = [],
): Question[] {
  const used = new Set<string>()
  const rawQuestions: GeneratedRaw[] = []

  for (let i = 0; i < count; i += 1) {
    let candidate = generateSingleRaw(difficulty, i)
    let attempts = 0

    while (used.has(candidate.expression) && attempts < 80) {
      candidate = generateSingleRaw(difficulty, i + attempts + 1)
      attempts += 1
    }

    used.add(candidate.expression)
    rawQuestions.push(candidate)
  }

  let shuffled = shuffleArray(rawQuestions)

  if (
    previousExpressions.length === shuffled.length &&
    shuffled.every((q, idx) => q.expression === previousExpressions[idx])
  ) {
    shuffled = shuffleArray(shuffled)
    if (
      shuffled.length > 1 &&
      shuffled.every((q, idx) => q.expression === previousExpressions[idx])
    ) {
      const first = shuffled[0]
      shuffled[0] = shuffled[1]
      shuffled[1] = first
    }
  }

  const sessionStamp = Date.now().toString(36)
  return shuffled.map((item, idx) => ({
    id: `${difficulty}-${sessionStamp}-${idx}`,
    expression: item.expression,
    answer: item.answer,
    difficulty,
  }))
}
