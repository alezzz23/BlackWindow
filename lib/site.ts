/**
 * Datos públicos del sitio en un solo lugar: nombre, textos de metadatos y URL base.
 * Mientras no haya dominio propio se usa el de Vercel (o localhost en desarrollo).
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.replace(/\/$/, "")

  // Vercel expone el dominio de producción sin esquema.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (vercel) return `https://${vercel}`

  return "http://localhost:3000"
}

export const SITE = {
  name: "BlackWindow",
  url: resolveSiteUrl(),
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
} as const
