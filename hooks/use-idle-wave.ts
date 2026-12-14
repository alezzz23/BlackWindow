"use client"

import { useEffect, useState } from "react"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

/**
 * Detecta inactividad del usuario y recorre suavemente los índices de las tarjetas
 * para dar una micro-animación de vida mientras el usuario lee la pantalla.
 * Devuelve -1 cuando el usuario está interactuando activamente.
 */
export function useIdleWave(itemCount: number, idleMs = 4000, stepMs = 2400) {
  const reduceMotion = usePrefersReducedMotion()
  const [activeIndex, setActiveIndex] = useState(-1)

  useEffect(() => {
    if (reduceMotion || itemCount <= 0) {
      setActiveIndex(-1)
      return
    }

    let idleTimer: ReturnType<typeof setTimeout> | null = null
    let waveInterval: ReturnType<typeof setInterval> | null = null

    const stopWave = () => {
      if (waveInterval) {
        clearInterval(waveInterval)
        waveInterval = null
      }
      setActiveIndex(-1)
    }

    const startWave = () => {
      let current = 0
      setActiveIndex(current)

      waveInterval = setInterval(() => {
        current = (current + 1) % itemCount
        setActiveIndex(current)
      }, stepMs)
    }

    const resetIdle = () => {
      stopWave()
      if (idleTimer) clearTimeout(idleTimer)
      idleTimer = setTimeout(startWave, idleMs)
    }

    const events: (keyof WindowEventMap)[] = ["mousemove", "pointerdown", "touchstart", "keydown", "wheel"]
    events.forEach((event) => window.addEventListener(event, resetIdle, { passive: true }))
    resetIdle()

    return () => {
      if (idleTimer) clearTimeout(idleTimer)
      if (waveInterval) clearInterval(waveInterval)
      events.forEach((event) => window.removeEventListener(event, resetIdle))
    }
  }, [itemCount, idleMs, stepMs, reduceMotion])

  return activeIndex
}