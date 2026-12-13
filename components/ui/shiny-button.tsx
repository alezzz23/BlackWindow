"use client"

import type React from "react"
import { motion, type HTMLMotionProps } from "framer-motion"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { cn } from "@/lib/utils"

type AnimationProps = Pick<HTMLMotionProps<"button">, "initial" | "animate" | "whileTap" | "transition">

const animationProps: AnimationProps = {
  initial: { "--x": "100%", scale: 0.8 },
  animate: { "--x": "-100%", scale: 1 },
  whileTap: { scale: 0.95 },
  transition: {
    repeat: Number.POSITIVE_INFINITY,
    repeatType: "loop",
    repeatDelay: 1,
    type: "spring",
    stiffness: 20,
    damping: 15,
    mass: 2,
    scale: {
      type: "spring",
      stiffness: 200,
      damping: 5,
      mass: 0.5,
    },
  },
}

// Con "reducir movimiento" no hay barrido de brillo ni rebote: el botón queda quieto.
const staticProps: AnimationProps = { initial: false }

const baseClassName = [
  "relative inline-flex items-center justify-center rounded-lg px-8 py-4 uppercase tracking-wide overflow-hidden font-open-sans-custom text-xs scale-90",
  "bg-white/20 backdrop-blur-sm border-2 border-white/30",
  "shadow-[0_0_30px_rgba(255,255,255,0.4),inset_0_0_20px_rgba(255,255,255,0.1)]",
  "hover:shadow-[0_0_50px_rgba(255,255,255,0.6),inset_0_0_30px_rgba(255,255,255,0.2)]",
  "transition-all duration-300",
  "outline-none focus-visible:ring-[3px] focus-visible:ring-white/80",
]

/**
 * Botón con barrido de brillo. Con `href` se renderiza como enlace (para ir a una sección);
 * sin `href`, como botón.
 */
export type ShinyButtonProps = { href: string; children: React.ReactNode } & Omit<HTMLMotionProps<"a">, "children">
export type ShinyButtonAsButtonProps = { href?: undefined; children: React.ReactNode } & Omit<
  HTMLMotionProps<"button">,
  "children"
>

export function ShinyButton(props: ShinyButtonProps | ShinyButtonAsButtonProps) {
  const reduceMotion = usePrefersReducedMotion()
  const motionProps = reduceMotion ? staticProps : animationProps

  const label = (children: React.ReactNode) => (
    <>
      <span className="relative z-10 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">{children}</span>

      {!reduceMotion && (
        <span
          aria-hidden="true"
          className="absolute inset-0 z-0"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.6) 50%, transparent 100%)",
            transform: "translateX(var(--x))",
          }}
        />
      )}
    </>
  )

  if (props.href !== undefined) {
    const { children, className, ...rest } = props
    return (
      <motion.a {...motionProps} {...rest} className={cn(baseClassName, className)}>
        {label(children)}
      </motion.a>
    )
  }

  const { children, className, type = "button", ...rest } = props
  return (
    <motion.button {...motionProps} type={type} {...rest} className={cn(baseClassName, className)}>
      {label(children)}
    </motion.button>
  )
}
