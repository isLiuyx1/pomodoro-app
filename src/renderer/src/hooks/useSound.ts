import { useCallback, useRef } from 'react'

export function useSound() {
  const ctxRef = useRef<AudioContext | null>(null)

  const playBeep = useCallback((freq: number, duration: number) => {
    try {
      if (!ctxRef.current) {
        ctxRef.current = new AudioContext()
      }
      const ctx = ctxRef.current
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.type = 'sine'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.3, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + duration)
    } catch {
      // Audio not available
    }
  }, [])

  const playWorkEnd = useCallback(() => {
    playBeep(880, 0.15)
    setTimeout(() => playBeep(660, 0.15), 200)
    setTimeout(() => playBeep(880, 0.3), 400)
  }, [playBeep])

  const playBreakEnd = useCallback(() => {
    playBeep(660, 0.15)
    setTimeout(() => playBeep(880, 0.15), 200)
    setTimeout(() => playBeep(1100, 0.3), 400)
  }, [playBeep])

  return { playWorkEnd, playBreakEnd }
}
