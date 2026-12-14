export function MathDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 40 40"
        className="absolute top-4 left-4 w-7 h-7 text-sky-400/20"
        fill="none"
      >
        <path d="M20 8V32M8 20H32" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <svg
        viewBox="0 0 40 40"
        className="absolute top-6 right-5 w-6 h-6 text-amber-400/25"
        fill="none"
      >
        <path d="M10 10L30 30M30 10L10 30" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <svg
        viewBox="0 0 40 40"
        className="absolute bottom-5 left-6 w-6 h-6 text-emerald-400/20"
        fill="none"
      >
        <path d="M9 20H31" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <svg
        viewBox="0 0 40 40"
        className="absolute bottom-5 right-6 w-7 h-7 text-sky-400/20"
        fill="none"
      >
        <circle cx="20" cy="11" r="2.8" fill="currentColor" />
        <path d="M9 20H31" stroke="currentColor" strokeWidth="3.8" strokeLinecap="round" />
        <circle cx="20" cy="29" r="2.8" fill="currentColor" />
      </svg>
    </div>
  )
}
