"use client"

import { Check } from "lucide-react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { useIdleWave } from "@/hooks/use-idle-wave"
import { Badge } from "@/components/ui/badge"

const FEATURES = [
  {
    title: "Chat en español",
    description: "La primera versión es un chat de texto, pensado para conversar en español.",
  },
  {
    title: "Modelos abiertos",
    description: "Modelos de pesos abiertos, como Dolphin. Aún evaluamos cuál responde mejor en español.",
  },
  {
    title: "Rechazan menos",
    description: "Algunos modelos están ajustados para rechazar menos solicitudes. Eso no significa sin reglas ni errores.",
  },
  {
    title: "Sin configurar nada",
    description: "No buscas ni descargas modelos, ni necesitas una GPU: nosotros los elegimos y los operamos.",
  },
  {
    title: "Tú controlas el gasto",
    description: "Una mensualidad con créditos incluidos o una recarga cuando quieras, sin suscripción.",
  },
  {
    title: "Bolívares o USDT",
    description: "Es lo que queremos ofrecer desde Venezuela. Las integraciones de pago siguen en evaluación.",
  },
]

type FeatureProps = {
  /** Id del título, para enlazarlo con `aria-labelledby` de la sección. */
  headingId?: string
  /** `h1` solo cuando es la página completa; dentro de la portada es `h2`. */
  as?: "h1" | "h2"
}

function Feature({ headingId, as: Heading = "h2" }: FeatureProps) {
  const idleIndex = useIdleWave(FEATURES.length, 4000, 2200)

  return (
    <div className="w-full">
      <div className="container mx-auto px-4">
        <div className="flex gap-4 flex-col items-start">
          <div>
            <Badge className="bg-white/10 text-white border-white/20 backdrop-blur-sm">Beta en preparación</Badge>
          </div>
          <div className="flex gap-2 flex-col">
            <Heading
              id={headingId}
              className="text-3xl md:text-5xl tracking-tighter lg:max-w-xl font-open-sans-custom text-white [text-shadow:_0_4px_20px_rgb(0_0_0_/_60%)]"
            >
              Lo que estamos construyendo
            </Heading>
            <p className="text-lg max-w-xl lg:max-w-xl leading-relaxed tracking-tight text-gray-200 font-open-sans-custom [text-shadow:_0_2px_12px_rgb(0_0_0_/_75%)]">
              Un chat de texto en español, con modelos abiertos y formas de pago pensadas para Venezuela.
            </p>
          </div>
          <div className="flex pt-8 flex-col w-full">
            <ul className="grid grid-cols-1 items-stretch sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {FEATURES.map((feature, index) => {
                const isIdleActive = idleIndex === index

                return (
                  <motion.li
                    key={feature.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
                    className={cn(
                      "flex flex-row gap-4 w-full items-start rounded-xl border border-white/10 bg-black/35 p-5 backdrop-blur-md transition-all duration-500 hover:border-white/25 hover:bg-black/45",
                      isIdleActive && "border-white/35 bg-white/[0.09] -translate-y-0.5",
                    )}
                  >
                    <Check aria-hidden="true" className="w-[1.05rem] h-[1.05rem] mt-1 shrink-0 text-white" strokeWidth={3} />
                    <div className="flex flex-col gap-1.5">
                      <motion.h3
                        animate={{ x: isIdleActive ? 4 : 0 }}
                        whileHover={{ x: 4 }}
                        transition={{ type: "spring", stiffness: 240, damping: 20 }}
                        className="text-white font-open-sans-custom"
                      >
                        {feature.title}
                      </motion.h3>
                      <p className="text-gray-200 text-sm leading-relaxed font-open-sans-custom">{feature.description}</p>
                    </div>
                  </motion.li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export { Feature }