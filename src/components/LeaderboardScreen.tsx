import { ArrowLeft, Clock, Medal, Trash2, Trophy } from 'lucide-react'
import { getDifficultyLabel } from '../constants/gameConfig'
import type { LeaderboardEntry } from '../types/game'
import { formatDuration } from '../utils/leaderboard'

interface LeaderboardScreenProps {
  entries: readonly LeaderboardEntry[]
  onClear: () => void
  onBackToHome: () => void
}

export function LeaderboardScreen({
  entries,
  onClear,
  onBackToHome,
}: LeaderboardScreenProps) {
  return (
    <section
      aria-labelledby="leaderboard-title"
      className="w-full max-w-xl mx-auto space-y-4"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBackToHome}
          aria-label="Kembali ke menu utama"
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/95 hover:bg-slate-50 px-3.5 text-sm font-semibold text-slate-700 shadow-2xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Menu Utama</span>
        </button>

        {entries.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 px-3 text-xs sm:text-sm font-semibold text-rose-800 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>Hapus Riwayat</span>
          </button>
        )}
      </div>

      {/* Leaderboard Card */}
      <div className="rounded-3xl bg-white/95 border border-sky-100 shadow-sm p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-200 flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6 text-amber-700" aria-hidden="true" />
          </div>
          <div>
            <h1
              id="leaderboard-title"
              className="text-xl sm:text-2xl font-extrabold text-slate-900"
            >
              Papan Peringkat
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              10 pencapaian terbaik yang tersimpan di perangkat ini
            </p>
          </div>
        </div>

        {entries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center space-y-2">
            <Medal
              className="w-8 h-8 text-slate-400 mx-auto"
              aria-hidden="true"
            />
            <p className="text-sm font-semibold text-slate-700">
              Belum ada catatan peringkat.
            </p>
            <p className="text-xs text-slate-500">
              Selesaikan satu sesi kuis untuk mencatat skor terbaik pertamamu!
            </p>
          </div>
        ) : (
          <ol className="space-y-2.5">
            {entries.map((entry, idx) => {
              const rank = idx + 1
              const isTop = rank === 1
              return (
                <li
                  key={entry.id}
                  className={`rounded-2xl border px-3.5 py-3 flex items-center justify-between gap-3 ${
                    isTop
                      ? 'bg-amber-50/80 border-amber-300'
                      : 'bg-slate-50/70 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-extrabold shrink-0 ${
                        rank === 1
                          ? 'bg-amber-500 text-white'
                          : rank === 2
                            ? 'bg-slate-500 text-white'
                            : rank === 3
                              ? 'bg-amber-700 text-white'
                              : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      #{rank}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {getDifficultyLabel(entry.difficulty)} · {entry.score}/
                        {entry.totalQuestions} benar
                      </p>
                      <p className="text-xs text-slate-600 inline-flex items-center gap-1.5">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        <span>{formatDuration(entry.durationSeconds)}</span>
                        <span>·</span>
                        <span>
                          {entry.timerMode === 'per-question'
                            ? 'Timer 15 dtk'
                            : 'Santai'}
                        </span>
                      </p>
                    </div>
                  </div>

                  <span className="text-base sm:text-lg font-extrabold text-sky-700 tabular-nums shrink-0">
                    {entry.percentage}%
                  </span>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </section>
  )
}
