import type { LeaderboardEntry } from '../types/game'

const STORAGE_KEY = 'math-adventure-leaderboard-v1'
const MAX_ENTRIES = 10

export function loadLeaderboard(): LeaderboardEntry[] {
  if (typeof window === 'undefined') {
    return []
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return []
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }
    return parsed as LeaderboardEntry[]
  } catch {
    return []
  }
}

export function saveLeaderboardEntry(entry: LeaderboardEntry): LeaderboardEntry[] {
  const existing = loadLeaderboard()
  const updated = [...existing, entry]
    .sort((a, b) => {
      if (b.percentage !== a.percentage) return b.percentage - a.percentage
      if (b.score !== a.score) return b.score - a.score
      return a.durationSeconds - b.durationSeconds
    })
    .slice(0, MAX_ENTRIES)

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // Ignore storage quota errors
    }
  }
  return updated
}

export function clearLeaderboard(): LeaderboardEntry[] {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage errors
    }
  }
  return []
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  if (mins === 0) {
    return `${secs} detik`
  }
  return `${mins}m ${secs}d`
}
