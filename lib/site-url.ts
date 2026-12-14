import { headers } from "next/headers"

/**
 * URL pública del sitio.
 * Prioridad: `NEXT_PUBLIC_SITE_URL`, dominio de Vercel y, si no hay ninguno,
 * el host de la petición (Cloudflare Workers o localhost).
 */

function siteUrlFromEnv(): string | null {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.replace(/\/$/, "")

  // Vercel expone el dominio de producción sin esquema.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (vercel) return `https://${vercel}`

  return null
}

function firstHeaderValue(value: string | null): string | null {
  const first = value?.split(",")[0]?.trim()
  return first || null
}

/** URL pública de esta petición. En el build, sin petición, cae a localhost. */
export async function getSiteUrl(): Promise<string> {
  const fromEnv = siteUrlFromEnv()
  if (fromEnv) return fromEnv

  try {
    const headerList = await headers()
    const host = firstHeaderValue(headerList.get("x-forwarded-host") ?? headerList.get("host"))
    if (host) {
      const forwardedProto = firstHeaderValue(headerList.get("x-forwarded-proto"))
      const proto =
        forwardedProto ?? (host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https")
      return `${proto}://${host}`
    }
  } catch {
    // Fuera de una petición (generación estática): no hay host.
  }

  return "http://localhost:3000"
}
