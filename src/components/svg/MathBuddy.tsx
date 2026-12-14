import { motion, useReducedMotion } from 'motion/react'

type MathOperationKind = 'add' | 'subtract' | 'multiply' | 'divide' | 'mixed'
type BuddyState = 'thinking' | 'correct' | 'incorrect'

interface MathBuddyProps {
  expression: string
  state: BuddyState
  className?: string
}

function detectOperation(expression: string): MathOperationKind {
  const hasParens = expression.includes('(')
  const ops = expression.match(/[+\-×÷]/g) ?? []
  if (hasParens || ops.length > 1) {
    return 'mixed'
  }
  const op = ops[0]
  if (op === '×') return 'multiply'
  if (op === '÷') return 'divide'
  if (op === '-') return 'subtract'
  return 'add'
}

function getOperationSymbol(kind: MathOperationKind): string {
  switch (kind) {
    case 'add':
      return '+'
    case 'subtract':
      return '−'
    case 'multiply':
      return '×'
    case 'divide':
      return '÷'
    case 'mixed':
      return '∑'
  }
}

function getOperationHint(kind: MathOperationKind, state: BuddyState): string {
  if (state === 'correct') {
    return 'Keren! Hitunganmu tepat!'
  }
  if (state === 'incorrect') {
    return 'Yuk cek lagi langkahnya!'
  }
  switch (kind) {
    case 'add':
      return 'Ayo jumlahkan bersama!'
    case 'subtract':
      return 'Kurangkan dengan teliti!'
    case 'multiply':
      return 'Saatnya perkalian!'
    case 'divide':
      return 'Bagi sama rata ya!'
    case 'mixed':
      return 'Ingat urutan operasi ya!'
  }
}

export function MathBuddy({
  expression,
  state,
  className = '',
}: MathBuddyProps) {
  const shouldReduceMotion = useReducedMotion()
  const opKind = detectOperation(expression)
  const opSymbol = getOperationSymbol(opKind)
  const hintText = getOperationHint(opKind, state)

  const badgeFill =
    state === 'correct'
      ? '#10B981'
      : state === 'incorrect'
        ? '#F43F5E'
        : opKind === 'multiply' || opKind === 'mixed'
          ? '#D97706'
          : '#0284C7'

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 120 104"
        fill="none"
        className="w-20 h-[68px] sm:w-24 sm:h-20 shrink-0 overflow-visible"
        animate={
          shouldReduceMotion
            ? undefined
            : state === 'correct'
              ? { y: [0, -9, 0, -5, 0] }
              : state === 'incorrect'
                ? { rotate: [-3, 3, -2, 0] }
                : { y: [0, -4, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : state === 'correct'
              ? { duration: 0.7, ease: 'easeOut' }
              : state === 'incorrect'
                ? { duration: 0.55, ease: 'easeInOut' }
                : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        {/* Soft halo behind character */}
        <circle cx="56" cy="54" r="38" fill="#E0F2FE" />

        {/* Orbiting tiny math symbols while thinking/correct */}
        {!shouldReduceMotion && (
          <>
            <motion.text
              x="12"
              y="26"
              fill="#0284C7"
              fontSize="13"
              fontWeight="800"
              animate={{ y: [0, -4, 0], opacity: [0.45, 0.95, 0.45] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              +
            </motion.text>
            <motion.text
              x="92"
              y="22"
              fill="#D97706"
              fontSize="13"
              fontWeight="800"
              animate={{ y: [0, 4, 0], opacity: [0.45, 0.95, 0.45] }}
              transition={{
                duration: 2.8,
                delay: 0.7,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              ×
            </motion.text>
          </>
        )}

        {/* Character body (cute calculator-owl / math buddy) */}
        <rect
          x="32"
          y="42"
          width="48"
          height="46"
          rx="18"
          fill="#0EA5E9"
          stroke="#0369A1"
          strokeWidth="2"
        />

        {/* Belly calculator screen */}
        <rect x="41" y="59" width="30" height="21" rx="6" fill="#F0F9FF" />
        {/* Tiny abacus/calculator dots */}
        <circle cx="48" cy="66" r="2.2" fill="#38BDF8" />
        <circle cx="56" cy="66" r="2.2" fill="#F59E0B" />
        <circle cx="64" cy="66" r="2.2" fill="#10B981" />
        <rect x="46" y="72" width="20" height="3.5" rx="1.75" fill="#BAE6FD" />

        {/* Head / Face */}
        <circle
          cx="56"
          cy="34"
          r="21"
          fill="#FEF3C7"
          stroke="#F59E0B"
          strokeWidth="2"
        />

        {/* Math Scholar / Ruler Cap */}
        <path d="M35 24L56 12L77 24L56 30L35 24Z" fill="#0369A1" />
        <rect x="42" y="23" width="28" height="5" rx="2.5" fill="#0284C7" />
        {/* Tassel swinging */}
        <motion.path
          d="M73 25L77 35"
          stroke="#F59E0B"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ transformBox: 'fill-box', transformOrigin: '73px 25px' }}
          animate={
            shouldReduceMotion ? undefined : { rotate: [-10, 12, -10] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
          }
        />

        {/* Glasses / Math Goggles */}
        <circle
          cx="48"
          cy="35"
          r="6.5"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="2"
        />
        <circle
          cx="64"
          cy="35"
          r="6.5"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="2"
        />
        <line x1="54.5" y1="35" x2="57.5" y2="35" stroke="#0F172A" strokeWidth="2" />

        {/* Eyes inside glasses */}
        {state === 'correct' ? (
          <>
            <path
              d="M45 35C46.5 32.5 49.5 32.5 51 35"
              stroke="#0F172A"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M61 35C62.5 32.5 65.5 32.5 67 35"
              stroke="#0F172A"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </>
        ) : (
          <motion.g
            animate={
              shouldReduceMotion
                ? undefined
                : state === 'thinking'
                  ? { x: [0, 1.5, 0, -1.5, 0] }
                  : undefined
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <circle cx="48" cy="35" r="2.3" fill="#0F172A" />
            <circle cx="64" cy="35" r="2.3" fill="#0F172A" />
          </motion.g>
        )}

        {/* Mouth */}
        {state === 'incorrect' ? (
          <path
            d="M51 45C54 43.5 58 43.5 61 45"
            stroke="#0F172A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M50 44C53 48 59 48 62 44"
            stroke="#0F172A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        )}

        {/* Left waving arm */}
        <motion.path
          d="M32 56L21 48"
          stroke="#0EA5E9"
          strokeWidth="6.5"
          strokeLinecap="round"
          style={{ transformBox: 'fill-box', transformOrigin: '32px 56px' }}
          animate={
            shouldReduceMotion
              ? undefined
              : state === 'correct'
                ? { rotate: [0, -24, 10, -20, 0] }
                : { rotate: [-6, 8, -6] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: state === 'correct' ? 0.65 : 2.1,
                  repeat: state === 'correct' ? 1 : Infinity,
                  ease: 'easeInOut',
                }
          }
        />

        {/* Right arm holding animated Math Operator Board */}
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: '80px 58px' }}
          animate={
            shouldReduceMotion
              ? undefined
              : { rotate: [-5, 6, -5], y: [0, -2, 0] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <path
            d="M80 58L91 52"
            stroke="#0EA5E9"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <rect
            x="84"
            y="34"
            width="28"
            height="28"
            rx="8"
            fill={badgeFill}
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <text
            x="98"
            y="54"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="18"
            fontWeight="800"
          >
            {opSymbol}
          </text>
        </motion.g>
      </motion.svg>

      {/* Speech bubble pill */}
      <motion.div
        key={`${opKind}-${state}`}
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -4 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
        transition={{ duration: 0.18 }}
        className={`rounded-2xl border px-3 py-1.5 text-xs sm:text-sm font-semibold shadow-2xs ${
          state === 'correct'
            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
            : state === 'incorrect'
              ? 'bg-rose-50 border-rose-200 text-rose-900'
              : 'bg-sky-50/90 border-sky-200 text-sky-900'
        }`}
      >
        {hintText}
      </motion.div>
    </div>
  )
}
