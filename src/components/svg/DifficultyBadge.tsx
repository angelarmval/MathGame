import { motion, useReducedMotion } from 'motion/react'
import type { Difficulty } from '../../types/game'

interface DifficultyBadgeProps {
  difficulty: Difficulty
  selected: boolean
}

export function DifficultyBadge({ difficulty, selected }: DifficultyBadgeProps) {
  const shouldReduceMotion = useReducedMotion()
  const animateLoop = selected && !shouldReduceMotion

  if (difficulty === 'mudah') {
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="w-9 h-9 shrink-0"
      >
        <circle
          cx="20"
          cy="20"
          r="18"
          fill={selected ? '#10B981' : '#D1FAE5'}
          stroke={selected ? '#047857' : '#6EE7B7'}
          strokeWidth="2"
        />
        {/* Swaying Sprout */}
        <motion.path
          d="M20 29V17M20 21C16 21 13 18 13 14C17 14 20 17 20 21ZM20 19C20 15 23 12 27 12C27 16 24 19 20 19Z"
          stroke={selected ? '#FFFFFF' : '#047857'}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transformBox: 'fill-box', transformOrigin: '20px 29px' }}
          animate={animateLoop ? { rotate: [-5, 5, -5] } : { rotate: 0 }}
          transition={
            animateLoop
              ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.15 }
          }
        />
      </svg>
    )
  }

  if (difficulty === 'sedang') {
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="w-9 h-9 shrink-0"
      >
        <circle
          cx="20"
          cy="20"
          r="18"
          fill={selected ? '#0284C7' : '#E0F2FE'}
          stroke={selected ? '#0369A1' : '#7DD3FC'}
          strokeWidth="2"
        />
        {/* Oscillating Compass Needle */}
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          animate={
            animateLoop ? { rotate: [-12, 12, -12] } : { rotate: 0 }
          }
          transition={
            animateLoop
              ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.15 }
          }
        >
          <path
            d="M20 10L24 20L20 30L16 20L20 10Z"
            fill={selected ? '#FFFFFF' : '#0369A1'}
          />
          <circle
            cx="20"
            cy="20"
            r="2.2"
            fill={selected ? '#0284C7' : '#E0F2FE'}
          />
        </motion.g>
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="w-9 h-9 shrink-0"
    >
      <circle
        cx="20"
        cy="20"
        r="18"
        fill={selected ? '#D97706' : '#FEF3C7'}
        stroke={selected ? '#B45309' : '#FCD34D'}
        strokeWidth="2"
      />
      {/* Mountain peak + pulsing summit star */}
      <path
        d="M11 27L18 16L22 22L25 18L30 27H11Z"
        fill={selected ? '#FFFFFF' : '#B45309'}
        strokeLinejoin="round"
      />
      <motion.circle
        cx="26"
        cy="12"
        r="2.3"
        fill={selected ? '#FEF3C7' : '#D97706'}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={
          animateLoop ? { scale: [1, 1.45, 1], opacity: [0.85, 1, 0.85] } : undefined
        }
        transition={
          animateLoop
            ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
      />
    </svg>
  )
}
