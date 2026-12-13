import type { Metadata } from "next"

import { DottedOverlay } from "@/components/dotted-overlay"
import { FloatingNavbar } from "@/components/floating-navbar"
import { LiquidMetalBackground } from "@/components/liquid-metal-background"
import { SectionHeading } from "@/components/section-heading"
import { BentoPricing } from "@/components/ui/bento-pricing"
import { SECTION_IDS } from "@/lib/site"

export const metadata: Metadata = {
  title: "Cómo pagas",
  description:
    "Mensualidad con créditos incluidos o recarga sin suscripción, en bolívares o USDT. Los precios se definirán después de la beta.",
  alternates: { canonical: "/como-pagas" },
}

export default function ComoPagasPage() {
  return (
    <main className="relative min-h-app">
      <LiquidMetalBackground />

      {/* Máscara oscura */}
      <div className="fixed inset-0 z-[5] bg-black/50" />

      {/* Trama de puntos */}
      <DottedOverlay className="fixed z-[6]" />

      <FloatingNavbar />

      <section className="relative z-10 flex min-h-app items-center px-4 py-28">
        <div className="mx-auto w-full max-w-5xl">
          <SectionHeading
            as="h1"
            title="Tú decides cuánto gastar"
            description="Esto es lo que probaremos en la beta. Los precios se definirán después, con datos reales de uso."
          />
          <BentoPricing ctaHref={`/#${SECTION_IDS.beta}`} />
        </div>
      </section>
    </main>
  )
}
