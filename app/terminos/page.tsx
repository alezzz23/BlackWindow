import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { DottedOverlay } from "@/components/dotted-overlay"
import { FloatingNavbar } from "@/components/floating-navbar"
import { LiquidMetalBackground } from "@/components/liquid-metal-background"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Términos y servicios",
  description:
    "Condiciones provisionales de uso, privacidad de la lista de espera y lineamientos de la beta de BlackWindow.",
  alternates: { canonical: "/terminos" },
}

const TERMS_SECTIONS = [
  {
    title: "1. Naturaleza de la beta",
    body: "BlackWindow se encuentra actualmente en fase de planificación y pruebas cerradas. Esta web tiene fines informativos y sirve para recoger solicitudes de acceso anticipado; las funciones, modelos disponibles y modalidades de uso pueden cambiar antes del lanzamiento público.",
  },
  {
    title: "2. Modelos abiertos y uso responsable",
    body: "La plataforma operará con modelos de inteligencia artificial de pesos abiertos orientados a conversaciones en español. Aunque algunos modelos están ajustados para rechazar menos solicitudes, el servicio no permite actividades ilícitas ni sustituye asesoría médica, legal o financiera profesional.",
  },
  {
    title: "3. Privacidad de la lista de espera",
    body: "El correo electrónico, el número de WhatsApp opcional y la preferencia de pago que envíes en el formulario se utilizarán exclusivamente para notificarte sobre la apertura de la beta y coordinar pruebas iniciales. No vendemos ni compartimos tus datos con terceros.",
  },
  {
    title: "4. Créditos, pagos y precios definitivos",
    body: "Durante la etapa de evaluación estamos probando modalidades de mensualidad y recarga de créditos con opciones de pago en bolívares o USDT. Ningún precio es definitivo todavía y cualquier tarifa se comunicará con claridad antes de realizar un cobro.",
  },
  {
    title: "5. Uso empresarial y auditorías",
    body: "Para equipos y organizaciones que evalúen BlackWindow en entornos corporativos, ofreceremos acuerdos específicos de control de consumo, trazabilidad y manejo de datos una vez concluidas las pruebas piloto.",
  },
]

export default function TerminosPage() {
  return (
    <main className="relative min-h-app">
      <LiquidMetalBackground />

      <div className="fixed inset-0 z-[5] bg-black/50" />

      <DottedOverlay className="fixed z-[6]" />

      <FloatingNavbar />

      <section className="relative z-10 flex min-h-app items-center px-4 py-28">
        <div className="mx-auto w-full max-w-4xl">
          <SectionHeading
            as="h1"
            title="Términos y servicios"
            description="Lineamientos provisionales para la lista de espera y la beta de BlackWindow. Se actualizarán antes del lanzamiento público."
          />

          <div className="grid gap-4">
            {TERMS_SECTIONS.map((section) => (
              <article
                key={section.title}
                className="rounded-xl border border-white/15 bg-black/35 p-6 backdrop-blur-md transition-colors hover:border-white/25"
              >
                <h2 className="text-lg font-semibold text-white font-open-sans-custom">{section.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-200 font-open-sans-custom">{section.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Button
              asChild
              variant="outline"
              className="bg-white/5 text-white border-white/20 hover:bg-white/15 font-open-sans-custom"
            >
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                Volver al inicio
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}