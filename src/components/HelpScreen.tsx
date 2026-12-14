import {
  ArrowLeft,
  Award,
  BookOpen,
  Clock,
  HelpCircle,
  Lightbulb,
  Play,
  Trophy,
  Volume2,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { ExplorerMascot } from './svg/ExplorerMascot'
import { MathAdventureLogo } from './svg/MathAdventureLogo'

interface HelpScreenProps {
  onBackToHome: () => void
  onStartGame: () => void
}

export function HelpScreen({ onBackToHome, onStartGame }: HelpScreenProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="help-title"
      className="w-full max-w-xl mx-auto space-y-4"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBackToHome}
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/95 hover:bg-slate-50 px-3.5 text-sm font-semibold text-slate-700 shadow-2xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Menu Utama</span>
        </button>

        <div className="flex items-center gap-2">
          <MathAdventureLogo variant="tile" className="w-8 h-8" />
          <span className="text-sm font-bold text-slate-800">
            Panduan Bermain
          </span>
        </div>
      </div>

      {/* Header Card */}
      <div className="rounded-3xl bg-white/95 border border-sky-100 shadow-sm p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
        <ExplorerMascot mood="idle" className="w-20 h-20 shrink-0" />
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            Petunjuk Permainan
          </div>
          <h1
            id="help-title"
            className="text-2xl font-extrabold text-slate-900"
          >
            Cara Bermain Math Adventure
          </h1>
          <p className="text-sm text-slate-600">
            Ikuti langkah singkat berikut untuk memulai petualangan berhitungmu.
          </p>
        </div>
      </div>

      {/* Steps Card */}
      <div className="rounded-3xl bg-white/95 border border-slate-200/80 shadow-sm p-5 space-y-3.5">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-sky-600" aria-hidden="true" />
          Langkah Bermain
        </h2>
        <ol className="space-y-2.5 text-sm text-slate-700 list-decimal list-inside">
          <li>
            Pilih <strong>Tingkat Kesulitan</strong> (<em>Mudah</em>,{' '}
            <em>Sedang</em>, atau <em>Sulit</em>) dan{' '}
            <strong>Jumlah Soal</strong> (10–50 soal) di Menu Utama.
          </li>
          <li>
            Tentukan <strong>Mode Waktu</strong> (Tanpa Batas atau Tantangan 15
            Detik per soal) dan aktifkan/matikan <strong>Efek Suara</strong>.
          </li>
          <li>
            Tekan <strong>Mulai Petualangan</strong>, ketik jawaban berupa{' '}
            <strong>bilangan bulat</strong>, lalu tekan{' '}
            <strong>Kirim Jawaban</strong> atau tombol <kbd>Enter</kbd>.
          </li>
          <li>
            Lihat umpan balik instan (benar mendapat <strong>+1 poin</strong>,
            salah menampilkan jawaban yang benar), lalu tekan{' '}
            <strong>Lanjut</strong> hingga soal terakhir.
          </li>
        </ol>
      </div>

      {/* Levels & Extra Features Card */}
      <div className="rounded-3xl bg-white/95 border border-slate-200/80 shadow-sm p-5 space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-600" aria-hidden="true" />
          Level & Fitur Tambahan
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-sky-50/80 border border-sky-200/70 p-3.5 space-y-1">
            <p className="font-bold text-sky-900 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-sky-700" aria-hidden="true" />
              Timer & Pengukur Waktu
            </p>
            <p className="text-xs text-slate-700 leading-relaxed">
              Pilih mode santai (mengukur total durasi sesi) atau{' '}
              <strong>Tantangan 15 Detik</strong> untuk melatih kecepatan tiap
              soal.
            </p>
          </div>

          <div className="rounded-2xl bg-amber-50/80 border border-amber-200/70 p-3.5 space-y-1">
            <p className="font-bold text-amber-950 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-amber-700" aria-hidden="true" />
              Bantuan (3x per Sesi)
            </p>
            <p className="text-xs text-slate-700 leading-relaxed">
              Gunakan tombol <strong>Bantuan</strong> saat menemui soal sulit
              untuk melihat petunjuk langkah atau rentang jawaban.
            </p>
          </div>

          <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200/70 p-3.5 space-y-1">
            <p className="font-bold text-emerald-950 flex items-center gap-1.5">
              <Volume2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              Efek Suara Interaktif
            </p>
            <p className="text-xs text-slate-700 leading-relaxed">
              Tanda suara saat menjawab benar, salah, memakai bantuan, dan
              menyelesaikan sesi. Dapat dimatikan kapan saja.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <p className="font-bold text-slate-900 flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-600" aria-hidden="true" />
              Papan Peringkat Lokal
            </p>
            <p className="text-xs text-slate-700 leading-relaxed">
              Skor dan waktu terbaikmu otomatis tercatat di perangkat agar kamu
              bisa memecahkan rekor sebelumnya.
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <motion.button
          type="button"
          onClick={onStartGame}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.14 }}
          className="min-h-[50px] flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-base shadow-sm transition-colors cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" aria-hidden="true" />
          Mulai Petualangan
        </motion.button>

        <button
          type="button"
          onClick={onBackToHome}
          className="min-h-[50px] flex-1 inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-base transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Kembali ke Menu Utama
        </button>
      </div>
    </section>
  )
}
