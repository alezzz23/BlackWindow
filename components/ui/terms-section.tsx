"use client"

import { motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { useIdleWave } from "@/hooks/use-idle-wave"

const TERMS_SECTIONS = [
  {
    title: "1. Naturaleza de la beta",
    body: "BlackWindow está en fase de planificación y pruebas cerradas. Esta web informa sobre el proyecto y recoge solicitudes de acceso; las funciones y modalidades pueden ajustarse antes del lanzamiento.",
  },
  {
    title: "2. Modelos abiertos y uso responsable",
    body: "Operamos con modelos de IA de pesos abiertos orientados al español. Aunque rechazan menos solicitudes, el servicio no permite usos ilícitos ni sustituye asesoría médica, legal o financiera.",
  },
  {
    title: "3. Privacidad de la lista de espera",
    body: "Tu correo, WhatsApp opcional y preferencia de pago se usan solo para avisarte sobre la apertura de la beta. No vendemos ni compartimos tus datos con terceros.",
  },
  {
    title: "4. Créditos, pagos y precios",
    body: "Evaluamos mensualidades y recargas con pagos en bolívares o USDT desde Venezuela. Ningún precio es definitivo todavía y se comunicará antes de cualquier cobro.",
  },
  {
    title: "5. Uso empresarial y auditorías",
    body: "Para equipos y organizaciones ofreceremos acuerdos específicos de control de consumo, trazabilidad y manejo de datos una vez concluidas las pruebas piloto.",
  },
]

export function TermsSection() {
  const idleIndex = useIdleWave(TERMS_SECTIONS.length, 4000, 2200)

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {TERMS_SECTIONS.map((section, index) => {
        const isIdleActive = idleIndex === index

        return (
          <motion.article
            key={section.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
            className={cn(
              "rounded-xl border border-white/15 bg-black/35 p-5 backdrop-blur-md transition-all duration-500 hover:border-white/25 hover:bg-black/45",
              index === TERMS_SECTIONS.length - 1 && "md:col-span-2",
              isIdleActive && "border-white/35 bg-white/[0.09] -translate-y-0.5",
            )}
          >
            <motion.h3
              animate={{ x: isIdleActive ? 4 : 0 }}
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 240, damping: 20 }}
              className="inline-block text-base font-semibold text-white font-open-sans-custom"
            >
              {section.title}
            </motion.h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-200 font-open-sans-custom md:text-sm">
              {section.body}
            </p>
          </motion.article>
        )
      })}
    </div>
  )
}