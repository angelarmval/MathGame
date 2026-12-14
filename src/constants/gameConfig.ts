import type { DifficultyOption, QuestionCount } from '../types/game'

export const QUESTION_COUNTS: readonly QuestionCount[] = [10, 20, 30, 40, 50]

export const DIFFICULTY_OPTIONS: readonly DifficultyOption[] = [
  {
    id: 'mudah',
    label: 'Mudah',
    tagline: 'Penjumlahan & pengurangan dasar',
    rangeHint: 'Angka 0–20, hasil tidak negatif',
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-500',
    accentText: 'text-emerald-800',
    badgeBg: 'bg-emerald-100',
  },
  {
    id: 'sedang',
    label: 'Sedang',
    tagline: 'Tambah, kurang, kali & bagi bulat',
    rangeHint: 'Angka 0–100, perkalian/pembagian 0–12',
    accentBg: 'bg-sky-50',
    accentBorder: 'border-sky-500',
    accentText: 'text-sky-800',
    badgeBg: 'bg-sky-100',
  },
  {
    id: 'sulit',
    label: 'Sulit',
    tagline: 'Operasi campuran & angka lebih besar',
    rangeHint: 'Dua langkah, hingga ~500, hasil bulat',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-500',
    accentText: 'text-amber-900',
    badgeBg: 'bg-amber-100',
  },
]

export function getDifficultyLabel(difficulty: DifficultyOption['id']): string {
  const found = DIFFICULTY_OPTIONS.find((item) => item.id === difficulty)
  return found ? found.label : difficulty
}
