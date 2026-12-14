"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { Pause, Play } from "lucide-react"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

// El shader pesa bastante: se carga aparte para que el texto y los enlaces estén listos antes.
const LiquidMetal = dynamic(() => import("@paper-design/shaders-react").then((module) => module.LiquidMetal), {
  ssr: false,
})

export function LiquidMetalBackground() {
  const reduceMotion = usePrefersReducedMotion()
  const [isPaused, setIsPaused] = useState(false)

  const stopped = reduceMotion || isPaused

  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#00042e]">
        <LiquidMetal
          width="100%"
          height="100%"
          colorBack="#00042e"
          colorTint="#5b4dc7"
          repetition={4}
          softness={0.45}
          shiftRed={-0.5}
          shiftBlue={-1}
          distortion={0.1}
          contour={1}
          shape="none"
          speed={stopped ? 0 : 0.4}
          scale={2.2}
        />
      </div>

      {!reduceMotion && (
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-pressed={isPaused}
          aria-label={isPaused ? "Reanudar animación del fondo" : "Pausar animación del fondo"}
          title={isPaused ? "Reanudar fondo" : "Pausar fondo"}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3.5 py-2 text-xs text-white/90 backdrop-blur-md transition-colors hover:border-white/30 hover:bg-black/60 font-open-sans-custom cursor-pointer"
        >
          {isPaused ? (
            <>
              <Play aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reanudar</span>
            </>
          ) : (
            <>
              <Pause aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Pausar</span>
            </>
          )}
        </button>
      )}
    </>
  )
}