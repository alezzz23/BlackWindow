"use client"

import type React from "react"
import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

/** Movimiento mínimo de la rueda para cambiar de sección (evita saltos por ruido del trackpad). */
const WHEEL_THRESHOLD = 10

const LINE_HEIGHT_PX = 16

/**
 * Contenedor horizontal con una sección por pantalla.
 *
 * La rueda del ratón mueve entre secciones; si la sección actual tiene más contenido que la
 * pantalla, primero se desplaza hacia abajo/arriba dentro de ella y solo al llegar al borde
 * pasa a la siguiente. El zoom con Ctrl/⌘ y los gestos horizontales se dejan al navegador.
 */
export function SectionScroller({ children, className }: { children: React.ReactNode; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return

      // Firefox con ratón reporta líneas o páginas en vez de píxeles.
      const delta =
        event.deltaMode === 1
          ? event.deltaY * LINE_HEIGHT_PX
          : event.deltaMode === 2
            ? event.deltaY * container.clientHeight
            : event.deltaY

      const width = container.offsetWidth
      const lastIndex = container.children.length - 1
      const currentIndex = Math.round(container.scrollLeft / width)
      const section = container.children[currentIndex] as HTMLElement | undefined

      if (section) {
        const isAtTop = section.scrollTop <= 0
        const isAtBottom = section.scrollTop + section.clientHeight >= section.scrollHeight - 1

        // Aún hay contenido por recorrer dentro de la sección: que lo haga el navegador.
        if ((delta > 0 && !isAtBottom) || (delta < 0 && !isAtTop)) return
      }

      event.preventDefault()

      if (Math.abs(delta) <= WHEEL_THRESHOLD) return

      const targetIndex = Math.min(Math.max(currentIndex + (delta > 0 ? 1 : -1), 0), lastIndex)
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

      container.scrollTo({
        left: targetIndex * width,
        behavior: reduceMotion ? "auto" : "smooth",
      })
    }

    container.addEventListener("wheel", handleWheel, { passive: false })
    return () => container.removeEventListener("wheel", handleWheel)
  }, [])

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative z-10 flex h-app w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden no-scrollbar motion-safe:scroll-smooth",
        className,
      )}
    >
      {children}
    </div>
  )
}
