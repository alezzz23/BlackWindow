import Link from "next/link"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import DotPattern from "@/components/ui/dot-pattern"

type PricingCardProps = {
  titleBadge: string
  priceLabel: string
  priceSuffix?: string
  features: string[]
  /** Si se omite, la tarjeta es solo informativa y no muestra botón. */
  cta?: string
  ctaHref: string
  className?: string
}

function PricingCard({ titleBadge, priceLabel, priceSuffix, features, cta, ctaHref, className }: PricingCardProps) {
  return (
    <div
      className={cn(
        "bg-white/5 border-white/10 relative overflow-hidden rounded-md border-2",
        "backdrop-blur-sm",
        className,
      )}
    >
      <DotPattern width={5} height={5} />
      <div className="flex items-center gap-3 p-3">
        <Badge variant="secondary" className="bg-white/10 text-white border-white/20 font-open-sans-custom text-xs">
          {titleBadge}
        </Badge>
        {cta && (
          <div className="ml-auto">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="bg-white/5 text-white border-white/20 hover:bg-white/10 font-open-sans-custom text-xs"
            >
              <Link href={ctaHref}>{cta}</Link>
            </Button>
          </div>
        )}
      </div>

      <div className="flex items-end gap-2 px-3 py-1">
        <span className="font-mono text-3xl font-semibold tracking-tight text-white [text-shadow:_0_4px_20px_rgb(0_0_0_/_60%)]">
          {priceLabel}
        </span>
        {priceSuffix && <span className="text-gray-300 text-xs font-open-sans-custom">{priceSuffix}</span>}
      </div>

      <ul className="text-gray-300 grid gap-2 p-3 text-xs font-open-sans-custom">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <Check aria-hidden="true" className="w-[1.05rem] h-[1.05rem] text-white flex-shrink-0" strokeWidth={3} />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Las formas de pago que se probarán en la beta. No hay precios definidos todavía,
 * así que ninguna tarjeta muestra cifras.
 */
export function BentoPricing({ ctaHref = "#beta" }: { ctaHref?: string }) {
  return (
    <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2 lg:grid-cols-8">
      <div
        className={cn(
          "bg-white/5 border-white/10 relative w-full overflow-hidden rounded-md border-2",
          "backdrop-blur-sm",
          "lg:col-span-5",
        )}
      >
        <DotPattern width={5} height={5} />
        <div className="pointer-events-none absolute top-0 left-1/2 -mt-2 -ml-20 h-full w-full [mask-image:linear-gradient(white,transparent)]">
          <div className="from-white/5 to-white/2 absolute inset-0 bg-gradient-to-r [mask-image:radial-gradient(farthest-side_at_top,white,transparent)]">
            <div
              aria-hidden="true"
              className={cn(
                "absolute inset-0 size-full mix-blend-overlay",
                "bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px)]",
                "bg-[size:24px]",
              )}
            />
          </div>
        </div>
        <div className="flex items-center gap-3 p-3">
          <Badge variant="secondary" className="bg-white/10 text-white border-white/20 font-open-sans-custom text-xs">
            MENSUALIDAD
          </Badge>
          <Badge
            variant="outline"
            className="hidden sm:flex bg-white/5 text-white border-white/20 font-open-sans-custom text-xs"
          >
            Para uso frecuente
          </Badge>
          <div className="ml-auto">
            <Button asChild size="sm" className="bg-white text-black hover:bg-gray-100 font-open-sans-custom text-xs">
              <Link href={ctaHref}>Pedir acceso</Link>
            </Button>
          </div>
        </div>
        <div className="flex flex-col p-3 lg:flex-row">
          <div className="pb-2 lg:w-[30%]">
            <span className="font-mono text-3xl font-semibold tracking-tight text-white [text-shadow:_0_4px_20px_rgb(0_0_0_/_60%)]">
              Cada mes
            </span>
          </div>
          <ul className="text-gray-300 grid gap-2 text-xs lg:w-[70%] font-open-sans-custom">
            {[
              "Créditos incluidos en la mensualidad",
              "Pensada para quien usa el chat con frecuencia",
              "Precio por definir después de la beta",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Check aria-hidden="true" className="w-[1.05rem] h-[1.05rem] text-white flex-shrink-0" strokeWidth={3} />
                <span className="leading-relaxed">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <PricingCard
        titleBadge="RECARGA"
        priceLabel="Cuando quieras"
        features={[
          "Sin suscripción ni compromiso",
          "Para quien lo usa de vez en cuando",
          "Compras créditos y los gastas a tu ritmo",
        ]}
        className="lg:col-span-3"
        cta="Pedir acceso"
        ctaHref={ctaHref}
      />

      <PricingCard
        titleBadge="SUSCRIPTORES"
        priceLabel="Recarga extra"
        features={["Si agotas tus créditos, podrás recargar", "Los detalles los definimos durante la beta"]}
        className="lg:col-span-4"
        ctaHref={ctaHref}
      />

      <PricingCard
        titleBadge="PAGOS"
        priceLabel="Bs o USDT"
        priceSuffix="en evaluación"
        features={[
          "Bolívares o USDT, según prefieras",
          "Las integraciones de pago siguen pendientes de confirmación",
        ]}
        className="lg:col-span-4"
        ctaHref={ctaHref}
      />

      <PricingCard
        titleBadge="PRECIOS"
        priceLabel="Por definir"
        features={[
          "Primero medimos cuánto cuesta atender a cada usuario",
          "También vemos qué modelo prefieres y si renuevas o vuelves a recargar",
          "Con esos datos fijamos los precios definitivos",
        ]}
        className="lg:col-span-8"
        cta="Pedir acceso a la beta"
        ctaHref={ctaHref}
      />
    </div>
  )
}
