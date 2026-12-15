import { motion, useReducedMotion } from 'motion/react'

interface MathAdventureLogoProps {
  showWordmark?: boolean
  className?: string
  tileClassName?: string
}

/**
 * Brand logo matching the user's PDF artwork:
 * Rounded sky-blue tile with +, ×, twin green mountain peaks, snow cap,
 * red summit flag, golden sun, curved orange trail hill, dotted path, and ÷.
 */
export function MathAdventureLogo({
  showWordmark = false,
  className = '',
  tileClassName = 'w-14 h-14',
}: MathAdventureLogoProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className={`inline-flex flex-col items-center ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        fill="none"
        role="img"
        aria-label="Logo Math Adventure"
        className={tileClassName}
      >
        <defs>
          <clipPath id="ma-logo-tile-clip">
            <rect x="0" y="0" width="256" height="256" rx="56" />
          </clipPath>
        </defs>
        <g clipPath="url(#ma-logo-tile-clip)">
          {/* Sky background */}
          <rect x="0" y="0" width="256" height="256" fill="#1FA6F0" />

          {/* Golden yellow sun */}
          <motion.circle
            cx="196"
            cy="70"
            r="25"
            fill="#FCD12A"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            animate={
              shouldReduceMotion ? undefined : { scale: [1, 1.07, 1] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
            }
          />

          {/* White + symbol */}
          <path
            d="M38 56 H64 M51 43 V69"
            stroke="#FFFFFF"
            strokeWidth="11"
            strokeLinecap="round"
          />

          {/* White x symbol */}
          <path
            d="M90 46 L109 65 M109 46 L90 65"
            stroke="#FFFFFF"
            strokeWidth="11"
            strokeLinecap="round"
          />

          {/* Left smaller dark green mountain */}
          <polygon points="18,186 90,88 158,186" fill="#126E38" />

          {/* Red flag + pole waving gently */}
          <motion.g
            style={{ transformBox: 'fill-box', transformOrigin: '156px 70px' }}
            animate={
              shouldReduceMotion ? undefined : { rotate: [-2, 3, -2] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <path d="M156 42 L123 53 L156 64 Z" fill="#E93B32" />
            <rect x="153" y="40" width="6" height="34" rx="3" fill="#0F2942" />
          </motion.g>

          {/* Right taller bright green mountain */}
          <polygon points="74,186 156,66 238,186" fill="#12BE57" />

          {/* White snow cap */}
          <polygon
            points="156,66 135,97 145,91 153,102 162,92 174,98"
            fill="#FFFFFF"
          />

          {/* Curved orange hill foreground */}
          <path d="M0 176 Q128 150 256 176 V256 H0 Z" fill="#F68D2E" />

          {/* Dotted white adventure trail */}
          <circle cx="54" cy="218" r="3.8" fill="#FFFFFF" />
          <circle cx="72" cy="215" r="3.8" fill="#FFFFFF" />
          <circle cx="90" cy="211" r="3.8" fill="#FFFFFF" />
          <circle cx="107" cy="204" r="3.8" fill="#FFFFFF" />
          <circle cx="122" cy="193" r="3.8" fill="#FFFFFF" />
          <circle cx="137" cy="183" r="3.8" fill="#FFFFFF" />
          <circle cx="154" cy="179" r="3.8" fill="#FFFFFF" />

          {/* White division symbol */}
          <circle cx="195" cy="197" r="4.8" fill="#FFFFFF" />
          <path
            d="M178 210 H212"
            stroke="#FFFFFF"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle cx="195" cy="223" r="4.8" fill="#FFFFFF" />
        </g>
      </svg>

      {showWordmark && (
        <div className="mt-2.5 text-center leading-tight select-none">
          <span className="block text-2xl sm:text-3xl font-black tracking-tight text-[#152553]">
            Math
          </span>
          <span className="block text-2xl sm:text-3xl font-black tracking-tight text-[#C84308] -mt-1">
            Adventure
          </span>
        </div>
      )}
    </div>
  )
}
