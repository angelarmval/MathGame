import { beforeEach, describe, expect, it } from 'vitest'
import {
  clearLeaderboard,
  formatDuration,
  loadLeaderboard,
  saveLeaderboardEntry,
} from '../leaderboard'

describe('leaderboard utilities', () => {
  beforeEach(() => {
    clearLeaderboard()
  })

  it('saves, sorts by percentage/score/duration, and clears entries', () => {
    saveLeaderboardEntry({
      id: 'e1',
      difficulty: 'mudah',
      score: 8,
      totalQuestions: 10,
      percentage: 80,
      durationSeconds: 30,
      timerMode: 'none',
      completedAt: '2026-12-14T08:00:00Z',
    })
    saveLeaderboardEntry({
      id: 'e2',
      difficulty: 'sulit',
      score: 10,
      totalQuestions: 10,
      percentage: 100,
      durationSeconds: 45,
      timerMode: 'per-question',
      completedAt: '2026-12-14T08:05:00Z',
    })

    const list = loadLeaderboard()
    expect(list).toHaveLength(2)
    expect(list[0].id).toBe('e2')
    expect(list[1].id).toBe('e1')

    expect(clearLeaderboard()).toEqual([])
    expect(loadLeaderboard()).toEqual([])
  })

  it('formats durations cleanly in Indonesian', () => {
    expect(formatDuration(14)).toBe('14 detik')
    expect(formatDuration(75)).toBe('1m 15d')
  })
})
