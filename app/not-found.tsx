import type { Metadata } from "next"
import Link from "next/link"

import { FloatingNavbar } from "@/components/floating-navbar"
import { LiquidMetalBackground } from "@/components/liquid-metal-background"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main className="relative min-h-app">
      <LiquidMetalBackground />

      <div className="fixed inset-0 z-[5] bg-black/50" />

      <FloatingNavbar />

      <section className="relative z-10 flex min-h-app items-center justify-center px-4 py-28 text-center">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl text-white [text-shadow:_0_4px_20px_rgb(0_0_0_/_60%)] font-open-sans-custom">
            No encontramos esa página
          </h1>
          <p className="text-gray-300 mt-4 mb-8 text-sm md:text-base font-open-sans-custom [text-shadow:_0_2px_10px_rgb(0_0_0_/_50%)]">
            Puede que el enlace esté mal escrito o que la página ya no exista.
          </p>
          <Button
            asChild
            className="bg-white text-black hover:bg-gray-100 [text-shadow:_0_1px_2px_rgb(0_0_0_/_10%)] font-open-sans-custom"
          >
            <Link href="/">Volver al inicio</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
