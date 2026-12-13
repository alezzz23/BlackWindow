"use client"

import dynamic from "next/dynamic"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

// El shader pesa bastante: se carga aparte para que el texto y los enlaces estén listos antes.
const LiquidMetal = dynamic(() => import("@paper-design/shaders-react").then((module) => module.LiquidMetal), {
  ssr: false,
})

export function LiquidMetalBackground() {
  const reduceMotion = usePrefersReducedMotion()

  return (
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
        speed={reduceMotion ? 0 : 0.4}
        scale={2.2}
      />
    </div>
  )
}
