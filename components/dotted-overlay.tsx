import { cn } from "@/lib/utils"

/** Trama de puntos que se coloca detrás del contenido de una sección. */
export function DottedOverlay({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 z-0 size-full pointer-events-none",
        "bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)]",
        "bg-[size:12px_12px]",
        "opacity-30",
        className,
      )}
    />
  )
}
