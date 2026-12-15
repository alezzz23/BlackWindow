/**
 * Datos públicos del sitio en un solo lugar: nombre y textos de metadatos.
 * La URL pública vive en `lib/site-url.ts` para no arrastrar `next/headers`
 * a los componentes que solo necesitan estos textos.
 */

export const SITE = {
  name: "BlackWindow",
  lang: "es-VE",
  ogLocale: "es_VE",
  title: "BlackWindow: chat de IA en español con modelos abiertos",
  description:
    "Estamos preparando BlackWindow: un chat de IA en español con modelos abiertos y pagos pensados para Venezuela. Pide acceso a la beta.",
  themeColor: "#00042e",
} as const

/** Ids de las secciones de la página principal (también son los anclajes de la URL: `/#beta`). */
export const SECTION_IDS = {
  inicio: "inicio",
  queOfrece: "que-ofrece",
  comoPagas: "como-pagas",
  proyecto: "proyecto",
  beta: "beta",
  terminos: "terminos",
} as const
