"use client"

import React, { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

/** Movimiento mínimo de la rueda para cambiar de sección (evita saltos por ruido del trackpad). */
const WHEEL_THRESHOLD = 10

const LINE_HEIGHT_PX = 16

const SECTION_LABELS = ["Inicio", "Qué ofrece", "Cómo pagas", "El proyecto", "Pedir acceso", "Términos"]

/**
 * Contenedor horizontal con una sección por pantalla.
 *
 * La rueda del ratón mueve entre secciones; si la sección actual tiene más contenido que la
 * pantalla, primero se desplaza hacia abajo/arriba dentro de ella y solo al llegar al borde
 * pasa a la siguiente. El zoom con Ctrl/⌘ y los gestos horizontales se dejan al navegador.
 */
export function SectionScroller({ children, className }: { children: React.ReactNode; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const totalSections = React.Children.count(children)
  const [activeIndex, setActiveIndex] = useState(0)

  const scrollToSection = (index: number) => {
    const container = containerRef.current
    if (!container) return

    const width = container.offsetWidth
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    container.scrollTo({
      left: index * width,
      behavior: reduceMotion ? "auto" : "smooth",
    })
  }

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      const width = container.offsetWidth
      if (!width) return
      const index = Math.round(container.scrollLeft / width)
      setActiveIndex(Math.min(Math.max(index, 0), Math.max(totalSections - 1, 0)))
    }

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

    container.addEventListener("scroll", handleScroll, { passive: true })
    container.addEventListener("wheel", handleWheel, { passive: false })
    handleScroll()

    return () => {
      container.removeEventListener("scroll", handleScroll)
      container.removeEventListener("wheel", handleWheel)
    }
  }, [totalSections])

  return (
    <>
      <div
        ref={containerRef}
        className={cn(
          "relative z-10 flex h-app w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden no-scrollbar motion-safe:scroll-smooth",
          className,
        )}
      >
        {children}
      </div>

      {/* Aviso sutil de deslizar en móvil (solo visible en la primera pantalla) */}
      <AnimatePresence>
        {activeIndex === 0 && totalSections > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.3 }}
            aria-hidden="true"
            className="pointer-events-none fixed bottom-16 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 text-xs text-white/75 md:hidden font-open-sans-custom [text-shadow:_0_2px_8px_rgb(0_0_0_/_70%)]"
          >
            <span>Desliza</span>
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Indicadores de sección abajo en el centro */}
      {totalSections > 1 && (
        <div
          role="navigation"
          aria-label="Secciones de la página"
          className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-2.5 backdrop-blur-md"
        >
          {Array.from({ length: totalSections }).map((_, index) => {
            const isActive = index === activeIndex
            const label = SECTION_LABELS[index] ?? `Sección ${index + 1}`

            return (
              <button
                key={label}
                type="button"
                onClick={() => scrollToSection(index)}
                aria-label={`Ir a ${label}`}
                aria-current={isActive ? "step" : undefined}
                title={label}
                className={cn(
                  "h-2 rounded-full transition-all duration-300 cursor-pointer",
                  isActive ? "w-6 bg-white" : "w-2 bg-white/35 hover:bg-white/65",
                )}
              />
            )
          })}
        </div>
      )}
    </>
  )
}