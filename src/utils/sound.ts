type SoundKind = 'click' | 'correct' | 'incorrect' | 'hint' | 'tick' | 'complete'

let sharedAudioContext: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null
  }
  const AudioCtx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  if (!AudioCtx) {
    return null
  }
  if (!sharedAudioContext) {
    sharedAudioContext = new AudioCtx()
  }
  if (sharedAudioContext.state === 'suspended') {
    void sharedAudioContext.resume().catch(() => {})
  }
  return sharedAudioContext
}

function playTone(
  ctx: AudioContext,
  frequency: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  peakGain = 0.08,
): void {
  const now = ctx.currentTime + startOffset
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(frequency, now)

  gain.gain.setValueAtTime(0.001, now)
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + duration + 0.02)
}

/**
 * Plays lightweight synthesized Web Audio API sound effects offline.
 * Fails silently when audio is muted or unavailable (e.g. test environments).
 */
export function playSoundEffect(kind: SoundKind, enabled: boolean): void {
  if (!enabled) {
    return
  }
  try {
    const ctx = getAudioContext()
    if (!ctx) {
      return
    }

    switch (kind) {
      case 'click':
        playTone(ctx, 520, 0, 0.06, 'triangle', 0.04)
        break
      case 'hint':
        playTone(ctx, 660, 0, 0.09, 'sine', 0.06)
        playTone(ctx, 880, 0.07, 0.12, 'sine', 0.06)
        break
      case 'tick':
        playTone(ctx, 740, 0, 0.045, 'square', 0.025)
        break
      case 'correct':
        playTone(ctx, 523.25, 0, 0.1, 'sine', 0.08)
        playTone(ctx, 659.25, 0.08, 0.14, 'sine', 0.08)
        break
      case 'incorrect':
        playTone(ctx, 280, 0, 0.12, 'triangle', 0.07)
        playTone(ctx, 220, 0.1, 0.16, 'triangle', 0.07)
        break
      case 'complete':
        playTone(ctx, 523.25, 0, 0.11, 'sine', 0.08)
        playTone(ctx, 659.25, 0.1, 0.11, 'sine', 0.08)
        playTone(ctx, 783.99, 0.2, 0.14, 'sine', 0.08)
        playTone(ctx, 1046.5, 0.32, 0.24, 'sine', 0.09)
        break
    }
  } catch {
    // Ignore audio errors on restricted devices
  }
}
