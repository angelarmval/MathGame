interface CompletionBadgeProps {
  percentage: number
  className?: string
}

export function CompletionBadge({
  percentage,
  className = 'w-20 h-20',
}: CompletionBadgeProps) {
  const isGold = percentage >= 80
  const isSilver = percentage >= 50 && percentage < 80

  const outerFill = isGold ? '#F59E0B' : isSilver ? '#0284C7' : '#10B981'
  const innerFill = isGold ? '#FEF3C7' : isSilver ? '#E0F2FE' : '#D1FAE5'
  const starFill = isGold ? '#B45309' : isSilver ? '#0369A1' : '#047857'

  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={className}>
      {/* Ribbon tails */}
      <path d="M32 58L24 86L38 78L46 86V62H32Z" fill="#0369A1" />
      <path d="M64 58L72 86L58 78L50 86V62H64Z" fill="#0284C7" />

      {/* Medal outer */}
      <circle cx="48" cy="42" r="28" fill={outerFill} />
      <circle cx="48" cy="42" r="21" fill={innerFill} />

      {/* Center star */}
      <path
        d="M48 26L52.6 35.4L63 36.9L55.5 44.2L57.3 54.5L48 49.6L38.7 54.5L40.5 44.2L33 36.9L43.4 35.4L48 26Z"
        fill={starFill}
      />
    </svg>
  )
}
