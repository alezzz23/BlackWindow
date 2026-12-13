import type { Metadata } from "next"

import { FloatingNavbar } from "@/components/floating-navbar"
import { LiquidMetalBackground } from "@/components/liquid-metal-background"
import { Feature } from "@/components/ui/feature-with-advantages"

export const metadata: Metadata = {
  title: "Qué ofrece",
  description:
    "Un chat de texto en español con modelos abiertos y formas de pago pensadas para Venezuela. Esto es lo que estamos construyendo.",
  alternates: { canonical: "/que-ofrece" },
}

export default function QueOfrecePage() {
  return (
    <main className="relative min-h-app">
      <LiquidMetalBackground />

      <div className="fixed inset-0 z-[5] bg-black/50" />

      <FloatingNavbar />

      <section className="relative z-10 flex min-h-app items-center px-4 py-28">
        <div className="mx-auto max-w-7xl w-full">
          <Feature as="h1" />
        </div>
      </section>
    </main>
  )
}
