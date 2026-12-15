import { BookOpen, Play, Trophy, Volume2, VolumeX } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { ExplorerMascot } from './svg/ExplorerMascot'
import { MathAdventureLogo } from './svg/MathAdventureLogo'

interface MainMenuScreenProps {
  soundEnabled: boolean
  onContinueToSetup: () => void
  onOpenHelp: () => void
  onOpenLeaderboard: () => void
  onToggleSound: () => void
}

export function MainMenuScreen({
  soundEnabled,
  onContinueToSetup,
  onOpenHelp,
  onOpenLeaderboard,
  onToggleSound,
}: MainMenuScreenProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="main-menu-title"
      className="w-full max-w-md mx-auto"
    >
      <div className="rounded-3xl bg-[#FFF9EB]/95 border border-amber-200/80 shadow-md p-6 sm:p-8 text-center space-y-6">
        {/* Brand Logo & Mascot */}
        <div className="flex flex-col items-center space-y-3">
          <div className="relative inline-flex items-end justify-center">
            <MathAdventureLogo
              showWordmark
              tileClassName="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-sm"
            />
            <div className="absolute -right-12 -top-2 hidden xs:block sm:block">
              <ExplorerMascot mood="happy" className="w-16 h-16" />
            </div>
          </div>

          <h1 id="main-menu-title" className="sr-only">
            Math Adventure — Menu Utama
          </h1>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-xs mx-auto">
            Petualangan berhitung cepat yang seru dan edukatif untuk melatih
            ketangkasan matematika.
          </p>
        </div>

        {/* Main Menu Navigation Buttons */}
        <nav aria-label="Navigasi menu utama" className="space-y-3">
          <motion.button
            type="button"
            onClick={onContinueToSetup}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.015 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.14 }}
            className="min-h-[54px] w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] active:bg-[#075985] text-white font-extrabold text-lg shadow-sm transition-colors cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" aria-hidden="true" />
            Mulai Bermain
          </motion.button>

          <motion.button
            type="button"
            onClick={onOpenHelp}
            whileHover={shouldReduceMotion ? undefined : { y: -1 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.14 }}
            className="min-h-[50px] w-full inline-flex items-center justify-center gap-2.5 rounded-2xl border-2 border-sky-200 bg-white hover:bg-sky-50 text-sky-900 font-bold text-base transition-colors cursor-pointer"
          >
            <BookOpen className="w-5 h-5 text-sky-600" aria-hidden="true" />
            Petunjuk Bermain
          </motion.button>

          <motion.button
            type="button"
            onClick={onOpenLeaderboard}
            whileHover={shouldReduceMotion ? undefined : { y: -1 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.14 }}
            className="min-h-[50px] w-full inline-flex items-center justify-center gap-2.5 rounded-2xl border-2 border-amber-200 bg-amber-50/90 hover:bg-amber-100 text-amber-950 font-bold text-base transition-colors cursor-pointer"
          >
            <Trophy className="w-5 h-5 text-amber-700" aria-hidden="true" />
            Papan Peringkat
          </motion.button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            className="min-h-[48px] w-full inline-flex items-center justify-center gap-2.5 rounded-2xl border border-slate-200 bg-white/90 hover:bg-slate-50 text-slate-700 font-semibold text-sm sm:text-base transition-colors cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" aria-hidden="true" />
            )}
            <span>
              Efek Suara: {soundEnabled ? 'Aktif' : 'Mati'}
            </span>
          </button>
        </nav>
      </div>
    </section>
  )
}
