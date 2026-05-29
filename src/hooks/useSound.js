// src/hooks/useSound.js
import { useRef, useCallback } from 'react'

export function useSound() {
  const ctxRef = useRef(null)

  const getCtx = useCallback(() => {
    if (!ctxRef.current)
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)()
    return ctxRef.current
  }, [])

  const play = useCallback((freq = 440, type = 'sine', dur = 0.08, vol = 0.05) => {
    if (!localStorage.getItem('ma_snd')) return
    try {
      const ctx = getCtx()
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.connect(g); g.connect(ctx.destination)
      o.frequency.value = freq; o.type = type
      g.gain.setValueAtTime(vol, ctx.currentTime)
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur)
      o.start(); o.stop(ctx.currentTime + dur)
    } catch {}
  }, [getCtx])

  return {
    click:   () => play(800, 'sine', .06, .05),
    hover:   () => play(600, 'sine', .04, .025),
    success: () => { play(880, 'sine', .08, .06); setTimeout(() => play(1100, 'sine', .12, .05), 80) },
    type:    () => play(380 + Math.random() * 180, 'square', .028, .018),
  }
}
