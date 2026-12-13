import { Check } from "lucide-react"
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
            <p className="text-lg max-w-xl lg:max-w-xl leading-relaxed tracking-tight text-gray-300 font-open-sans-custom [text-shadow:_0_2px_10px_rgb(0_0_0_/_50%)]">
              Un chat de texto en español, con modelos abiertos y formas de pago pensadas para Venezuela.
            </p>
          </div>
          <div className="flex gap-10 pt-12 flex-col w-full">
            <ul className="grid grid-cols-1 items-start sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {FEATURES.map((feature) => (
                <li key={feature.title} className="flex flex-row gap-6 w-full items-start">
                  <Check aria-hidden="true" className="w-[1.05rem] h-[1.05rem] mt-2 shrink-0 text-white" strokeWidth={3} />
                  <div className="flex flex-col gap-1">
                    <h3 className="text-white font-open-sans-custom">{feature.title}</h3>
                    <p className="text-gray-300 text-sm font-open-sans-custom">{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export { Feature }
