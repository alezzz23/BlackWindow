"use client"

import { useState } from "react"
import Link from "next/link"
import { Check, Coins, Minus, RefreshCw, ShieldCheck } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { useIdleWave } from "@/hooks/use-idle-wave"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import DotPattern from "@/components/ui/dot-pattern"

type Audience = "personal" | "empresas"

type CopilotPlan = {
  id: string
  name: string
  badge?: string
  description: string
  priceLabel: string
  priceSuffix: string
  cta: string
  highlighted?: boolean
  featuresTitle: string
  features: string[]
}

const PERSONAL_PLANS: CopilotPlan[] = [
  {
    id: "beta",
    name: "Acceso Beta",
    description: "Para probar el chat en español antes del lanzamiento público.",
    priceLabel: "Gratis",
    priceSuffix: "cupos limitados",
    cta: "Pedir acceso a la beta",
    featuresTitle: "Qué incluye la prueba:",
    features: [
      "Chat de texto en español sin configurar nada",
      "Acceso a modelos abiertos seleccionados",
      "Tus comentarios ayudan a definir los planes",
    ],
  },
  {
    id: "recarga",
    name: "Recarga",
    description: "Sin suscripción ni compromiso. Pagas solo por los créditos que usas.",
    priceLabel: "Cuando quieras",
    priceSuffix: "pago por uso",
    cta: "Pedir acceso",
    featuresTitle: "Todo lo de Beta, más:",
    features: [
      "Compras créditos y los gastas a tu propio ritmo",
      "Sin cobros automáticos cada mes",
      "Pagos en evaluación con bolívares o USDT",
    ],
  },
  {
    id: "mensualidad",
    name: "Mensualidad",
    badge: "Recomendado",
    description: "Pensada para quienes usan el chat todos los días para estudiar o trabajar.",
    priceLabel: "Cada mes",
    priceSuffix: "precio por definir",
    cta: "Pedir acceso",
    highlighted: true,
    featuresTitle: "Todo lo de Recarga, más:",
    features: [
      "Bolsa mensual de créditos incluidos",
      "Recarga extra disponible si agotas tu saldo",
      "Precio definitivo fijado tras medir la beta",
    ],
  },
]

const BUSINESS_PLANS: CopilotPlan[] = [
  {
    id: "equipos",
    name: "Equipos",
    badge: "En evaluación",
    description: "Para grupos pequeños que necesitan controlar el gasto desde una sola cuenta.",
    priceLabel: "Por definir",
    priceSuffix: "por miembro / mes",
    cta: "Consultar piloto",
    highlighted: true,
    featuresTitle: "Pensado para equipos:",
    features: [
      "Límites y cupos centralizados por usuario",
      "Recargas compartidas en bolívares o USDT",
      "Modelos abiertos operados sin GPU local",
    ],
  },
  {
    id: "empresas",
    name: "Empresas y Auditorías",
    description: "Diseñado para organizaciones que exigen trazabilidad y control operativo.",
    priceLabel: "A medida",
    priceSuffix: "según volumen",
    cta: "Hablar con el equipo",
    featuresTitle: "Todo lo de Equipos, más:",
    features: [
      "Enfoque en privacidad y modelos auditables",
      "Acuerdos de manejo de datos y soporte directo",
      "Evaluación conjunta durante la etapa piloto",
    ],
  },
]

const COMPARISON_ROWS = [
  { label: "Chat en español con modelos abiertos", recarga: true, mensual: true, empresas: true },
  { label: "Sin suscripción obligatoria", recarga: true, mensual: false, empresas: false },
  { label: "Bolsa mensual de créditos incluidos", recarga: false, mensual: true, empresas: true },
  { label: "Recarga extra al agotar saldo", recarga: true, mensual: true, empresas: true },
  { label: "Pagos en Bs o USDT (en evaluación)", recarga: true, mensual: true, empresas: true },
  { label: "Control por equipo y auditorías", recarga: false, mensual: false, empresas: true },
]

const BETA_NOTES = [
  {
    icon: RefreshCw,
    badge: "SUSCRIPTORES",
    title: "Recarga extra",
    description: "Si agotas los créditos de tu mensualidad, podrás sumar recargas adicionales sin cambiar de plan.",
  },
  {
    icon: Coins,
    badge: "PAGOS",
    title: "Bs o USDT",
    description: "Evaluamos pagos en bolívares o USDT desde Venezuela; las integraciones se confirman en la beta.",
  },
  {
    icon: ShieldCheck,
    badge: "TRANSPARENCIA",
    title: "Por definir",
    description: "Primero medimos el costo real de uso en la beta para fijar precios justos y definitivos.",
  },
]

/**
 * Planes y comparativa inspirados en la estructura de GitHub Copilot,
 * acompañados de los detalles clave de la beta.
 */
export function BentoPricing({ ctaHref = "#beta" }: { ctaHref?: string }) {
  const [audience, setAudience] = useState<Audience>("personal")
  const plans = audience === "personal" ? PERSONAL_PLANS : BUSINESS_PLANS
  const idleIndex = useIdleWave(plans.length + BETA_NOTES.length, 4000, 2200)

  return (
    <div className="flex flex-col gap-6">
      {/* Selector Personal / Empresas estilo GitHub Copilot */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Tipo de plan"
          className="inline-flex rounded-full border border-white/15 bg-black/40 p-1 backdrop-blur-md"
        >
          {(
            [
              { id: "personal", label: "Personal" },
              { id: "empresas", label: "Empresas" },
            ] as const
          ).map((tab) => {
            const active = audience === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setAudience(tab.id)}
                className={cn(
                  "rounded-full px-5 py-1.5 text-xs font-medium transition-all duration-300 font-open-sans-custom cursor-pointer",
                  active ? "bg-white text-black shadow-sm" : "text-gray-300 hover:text-white",
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Tarjetas de planes alineadas */}
      <AnimatePresence mode="wait">
        <motion.div
          key={audience}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={cn(
            "grid grid-cols-1 gap-4",
            audience === "personal" ? "md:grid-cols-3" : "mx-auto w-full max-w-3xl md:grid-cols-2",
          )}
        >
          {plans.map((plan, index) => {
            const isIdleActive = idleIndex === index

            return (
              <div
                key={plan.id}
                className={cn(
                  "relative flex flex-col overflow-hidden rounded-xl border bg-black/40 p-5 backdrop-blur-md transition-all duration-500",
                  plan.highlighted
                    ? "border-white/35 bg-white/[0.08] hover:border-white/50"
                    : "border-white/15 hover:border-white/30",
                  isIdleActive && "border-white/50 bg-white/[0.11] -translate-y-0.5",
                )}
              >
                <DotPattern width={6} height={6} className="opacity-50" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-white font-open-sans-custom">{plan.name}</h3>
                  {plan.badge && (
                    <Badge
                      variant="secondary"
                      className="bg-white/15 text-white border-white/25 font-open-sans-custom text-[11px]"
                    >
                      {plan.badge}
                    </Badge>
                  )}
                </div>

                <p className="relative z-10 mt-2 min-h-[2.5rem] text-xs leading-relaxed text-gray-300 font-open-sans-custom">
                  {plan.description}
                </p>

                {/* Bloque de precio */}
                <div className="relative z-10 mt-4 flex flex-wrap items-baseline gap-2">
                  <motion.span
                    animate={{ x: isIdleActive ? 5 : 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 240, damping: 20 }}
                    className="inline-block font-mono text-2xl font-semibold tracking-tight text-white [text-shadow:_0_4px_20px_rgb(0_0_0_/_60%)]"
                  >
                    {plan.priceLabel}
                  </motion.span>
                  <span className="text-[11px] text-gray-300 font-open-sans-custom">{plan.priceSuffix}</span>
                </div>

                {/* Botón principal justo debajo del precio, igual que en GitHub Copilot */}
                <div className="relative z-10 mt-4">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className={cn(
                      "w-full font-open-sans-custom text-xs transition-colors",
                      plan.highlighted
                        ? "bg-white/15 text-white border-white/35 hover:bg-white/25"
                        : "bg-white/5 text-white border-white/20 hover:bg-white/15",
                    )}
                  >
                    <Link href={ctaHref}>{plan.cta}</Link>
                  </Button>
                </div>

                <div className="relative z-10 my-5 h-px w-full bg-white/10" />

                <p className="relative z-10 mb-3 text-[11px] font-medium uppercase tracking-wider text-gray-300 font-open-sans-custom">
                  {plan.featuresTitle}
                </p>

                <ul className="relative z-10 grid gap-2.5 text-xs text-gray-200 font-open-sans-custom">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-white" strokeWidth={3} />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </motion.div>
      </AnimatePresence>

      {/* Tabla comparativa limpia estilo GitHub Copilot */}
      <div className="overflow-x-auto rounded-xl border border-white/15 bg-black/35 backdrop-blur-md">
        <table className="w-full min-w-[520px] border-collapse text-left text-xs font-open-sans-custom">
          <thead>
            <tr className="border-b border-white/10 text-gray-300">
              <th className="px-4 py-3 font-medium text-white">Comparativa de modalidades</th>
              <th className="px-4 py-3 text-center font-medium">Recarga</th>
              <th className="px-4 py-3 text-center font-medium text-white">Mensualidad</th>
              <th className="px-4 py-3 text-center font-medium">Empresas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-gray-200">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.label} className="transition-colors hover:bg-white/[0.04]">
                <td className="px-4 py-2.5">{row.label}</td>
                {[row.recarga, row.mensual, row.empresas].map((included, i) => (
                  <td key={i} className="px-4 py-2.5 text-center">
                    {included ? (
                      <Check aria-label="Incluido" className="mx-auto h-4 w-4 text-white" strokeWidth={3} />
                    ) : (
                      <Minus aria-label="No incluido" className="mx-auto h-4 w-4 text-white/30" />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Franja inferior conservada con los detalles clave de la beta */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {BETA_NOTES.map((note, index) => {
          const Icon = note.icon
          const isIdleActive = idleIndex === plans.length + index

          return (
            <motion.div
              key={note.badge}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.4, delay: 0.15 + index * 0.06, ease: "easeOut" }}
              className={cn(
                "relative overflow-hidden rounded-xl border border-white/10 bg-black/30 p-4 backdrop-blur-md transition-all duration-500 hover:border-white/25",
                isIdleActive && "border-white/35 bg-white/[0.08] -translate-y-0.5",
              )}
            >
              <div className="flex items-center gap-2 text-white/80">
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span className="text-[11px] tracking-wider uppercase font-open-sans-custom text-gray-300">
                  {note.badge}
                </span>
              </div>
              <motion.p
                animate={{ x: isIdleActive ? 4 : 0 }}
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 240, damping: 20 }}
                className="mt-2 inline-block font-mono text-lg font-semibold text-white"
              >
                {note.title}
              </motion.p>
              <p className="mt-1 text-xs leading-relaxed text-gray-300 font-open-sans-custom">{note.description}</p>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}