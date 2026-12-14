import { motion, useReducedMotion } from 'motion/react'

interface ExplorerMascotProps {
  mood?: 'idle' | 'happy' | 'encourage' | 'celebrate'
  className?: string
}

export function ExplorerMascot({
  mood = 'idle',
  className = 'w-20 h-20',
}: ExplorerMascotProps) {
  const shouldReduceMotion = useReducedMotion()
  const isCelebrating = mood === 'celebrate' || mood === 'happy'

  return (
    <motion.svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={
        shouldReduceMotion
          ? undefined
          : {
              y: isCelebrating ? [0, -5, 0] : [0, -3, 0],
            }
      }
      transition={
        shouldReduceMotion
          ? undefined
          : {
              duration: isCelebrating ? 2.4 : 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }
      }
    >
      {/* Soft backdrop glow */}
      <motion.circle
        cx="60"
        cy="64"
        r="46"
        fill="#E0F2FE"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={shouldReduceMotion ? undefined : { scale: [1, 1.04, 1] }}
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
        }
      />

      {/* Character group with subtle tilt */}
      <motion.g
        style={{ transformBox: 'fill-box', transformOrigin: '60px 95px' }}
        animate={
          shouldReduceMotion
            ? undefined
            : { rotate: isCelebrating ? [-2, 2, -2] : [-1, 1, -1] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        {/* Explorer backpack */}
        <rect x="26" y="64" width="68" height="34" rx="14" fill="#0369A1" />

        {/* Body / Tunic */}
        <rect x="33" y="68" width="54" height="38" rx="16" fill="#0EA5E9" />
        <path d="M52 72H68V104H52V72Z" fill="#FEF3C7" opacity="0.9" />
        <circle cx="60" cy="84" r="5" fill="#F59E0B" />

        {/* Head */}
        <circle
          cx="60"
          cy="52"
          r="24"
          fill="#FDE68A"
          stroke="#F59E0B"
          strokeWidth="2"
        />

        {/* Cheeks */}
        <circle cx="44" cy="57" r="4" fill="#FCA5A5" opacity="0.65" />
        <circle cx="76" cy="57" r="4" fill="#FCA5A5" opacity="0.65" />

        {/* Eyes */}
        {isCelebrating ? (
          <>
            <path
              d="M46 50C47.5 47 51.5 47 53 50"
              stroke="#0F172A"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M67 50C68.5 47 72.5 47 74 50"
              stroke="#0F172A"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        ) : (
          <motion.g
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            animate={
              shouldReduceMotion
                ? undefined
                : { scaleY: [1, 1, 0.15, 1, 1] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 4,
                    times: [0, 0.9, 0.94, 0.98, 1],
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
          >
            <circle cx="50" cy="50" r="3.5" fill="#0F172A" />
            <circle cx="70" cy="50" r="3.5" fill="#0F172A" />
            <circle cx="51.2" cy="48.8" r="1.2" fill="#FFFFFF" />
            <circle cx="71.2" cy="48.8" r="1.2" fill="#FFFFFF" />
          </motion.g>
        )}

        {/* Mouth */}
        {mood === 'encourage' ? (
          <path
            d="M54 61C57 59.5 63 59.5 66 61"
            stroke="#0F172A"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M52 59C55 64 65 64 68 59"
            stroke="#0F172A"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}

        {/* Explorer Hat */}
        <path
          d="M34 38C36 22 46 15 60 15C74 15 84 22 86 38H34Z"
          fill="#D97706"
        />
        <rect x="27" y="35" width="66" height="8" rx="4" fill="#F59E0B" />

        {/* Twinkling Compass Star on Hat */}
        <motion.path
          d="M60 20L62.5 25.5L68 28L62.5 30.5L60 36L57.5 30.5L52 28L57.5 25.5L60 20Z"
          fill="#FEF3C7"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [1, 1.18, 1], rotate: [0, 8, 0] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
          }
        />

        {/* Animated Waving Hand when celebrating */}
        {isCelebrating && (
          <motion.g
            style={{ transformBox: 'fill-box', transformOrigin: '84px 76px' }}
            animate={
              shouldReduceMotion
                ? undefined
                : { rotate: [0, 14, -8, 14, 0] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <path
              d="M83 76L91 66"
              stroke="#0EA5E9"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <circle
              cx="92"
              cy="64"
              r="7"
              fill="#FDE68A"
              stroke="#F59E0B"
              strokeWidth="2"
            />
          </motion.g>
        )}
      </motion.g>
    </motion.svg>
  )
}
