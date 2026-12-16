import type { Metadata } from "next"
import { MessageSquareTextIcon, UsersIcon, WalletIcon } from "lucide-react"

import { HeroTitle } from "@/components/hero-title"
import { BetaForm } from "@/components/beta-form"
import { DottedOverlay } from "@/components/dotted-overlay"
import { FloatingNavbar } from "@/components/floating-navbar"
import { LiquidMetalBackground } from "@/components/liquid-metal-background"
import { SectionHeading } from "@/components/section-heading"
import { SectionScroller } from "@/components/section-scroller"
import { AboutQuote } from "@/components/ui/about-quote"
import { BentoPricing } from "@/components/ui/bento-pricing"
import { ContactCard } from "@/components/ui/contact-card"
import { Feature } from "@/components/ui/feature-with-advantages"
import { ShinyButton } from "@/components/ui/shiny-button"
import { TermsSection } from "@/components/ui/terms-section"
import { SECTION_IDS } from "@/lib/site"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

// Cada sección ocupa una pantalla; si su contenido es más alto, se desplaza por dentro.
const SECTION = "relative min-w-full snap-start overflow-y-auto no-scrollbar px-4"

export default function Home() {
  return (
    <main className="relative h-app overflow-hidden">
      <LiquidMetalBackground />

      <div className="fixed inset-0 z-[5] bg-black/50" />

      <FloatingNavbar />

      <SectionScroller>
        <section id={SECTION_IDS.inicio} aria-labelledby="inicio-titulo" className={`${SECTION} flex py-28`}>
          <div className="m-auto w-full max-w-5xl">
            <div className="text-center px-0 leading-5">
              <HeroTitle />

              <p className="mb-8 mx-auto max-w-2xl text-pretty leading-relaxed text-gray-300 [text-shadow:_0_2px_10px_rgb(0_0_0_/_50%)] font-thin font-open-sans-custom tracking-wide leading-7 text-xl">
                Estamos preparando la beta de un chat de IA en <span className="font-serif italic">español</span> con
                modelos abiertos, pensado primero para Venezuela.
              </p>

              <div className="flex justify-center">
                <ShinyButton href={`#${SECTION_IDS.beta}`} className="px-8 py-3 text-base">
                  Pedir acceso a la beta
                </ShinyButton>
              </div>
            </div>
          </div>
        </section>

        <section id={SECTION_IDS.queOfrece} aria-labelledby="que-ofrece-titulo" className={`${SECTION} flex py-28`}>
          <div className="m-auto w-full max-w-7xl">
            <Feature headingId="que-ofrece-titulo" />
          </div>
        </section>

        <section id={SECTION_IDS.comoPagas} aria-labelledby="como-pagas-titulo" className={`${SECTION} pt-24 pb-24`}>
          <DottedOverlay />

          <div className="relative z-10 mx-auto w-full max-w-5xl">
            <SectionHeading
              id="como-pagas-titulo"
              title="Tú decides cuánto gastar"
              description="Esto es lo que probaremos en la beta. Los precios se definirán después, con datos reales de uso."
            />
            <BentoPricing ctaHref={`#${SECTION_IDS.beta}`} />
          </div>
        </section>

        <section id={SECTION_IDS.proyecto} aria-labelledby="proyecto-titulo" className={`${SECTION} pt-24 pb-20`}>
          <DottedOverlay />

          <div className="relative z-10 mx-auto w-full max-w-7xl">
            <SectionHeading
              id="proyecto-titulo"
              title="El proyecto"
              description="Qué estamos construyendo, por qué y en qué etapa estamos."
            />
            <AboutQuote />
          </div>
        </section>

        <section id={SECTION_IDS.terminos} aria-labelledby="terminos-titulo" className={`${SECTION} pt-24 pb-24`}>
          <DottedOverlay />

          <div className="relative z-10 mx-auto w-full max-w-5xl">
            <SectionHeading
              id="terminos-titulo"
              title="Términos y servicios"
              description="Lineamientos provisionales para la lista de espera y la beta de BlackWindow."
            />
            <TermsSection />
          </div>
        </section>

        <section id={SECTION_IDS.beta} aria-labelledby="beta-titulo" className={`${SECTION} pt-24 pb-20`}>
          <DottedOverlay />

          <div className="relative z-10 mx-auto w-full max-w-5xl mt-[5vh]">
            <ContactCard
              title="Pide acceso a la beta"
              titleId="beta-titulo"
              description="Deja tu correo y te avisaremos cuando abramos la beta. Si quieres, añade tu WhatsApp y cuéntanos cómo prefieres pagar."
              contactInfo={[
                {
                  icon: UsersIcon,
                  label: "Beta pequeña",
                  value: "Empezamos con pocas personas",
                },
                {
                  icon: MessageSquareTextIcon,
                  label: "Solo chat de texto",
                  value: "Es la primera versión",
                },
                {
                  icon: WalletIcon,
                  label: "Pagos en evaluación",
                  value: "Bolívares o USDT",
                  className: "col-span-2",
                },
              ]}
            >
              <BetaForm />
            </ContactCard>
          </div>
        </section>
      </SectionScroller>
    </main>
  )
}