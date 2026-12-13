"use server"

import { betaRequestSchema, type BetaRequestResult } from "@/lib/beta-request"

const REQUEST_TIMEOUT_MS = 8000

/**
 * Recibe una solicitud de acceso a la beta y la reenvía al destino configurado.
 *
 * - `BETA_WEBHOOK_URL` (obligatoria): URL que recibe el JSON. Sin ella no se guarda nada.
 * - `BETA_WEBHOOK_TOKEN` (opcional): se envía como `Authorization: Bearer ...`.
 *
 * Nunca devuelve "ok" si el destino no aceptó la solicitud.
 */
export async function submitBetaRequest(input: unknown): Promise<BetaRequestResult> {
  const parsed = betaRequestSchema.safeParse(input)

  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors
    return {
      status: "invalid",
      fieldErrors: {
        email: errors.email?.[0],
        whatsapp: errors.whatsapp?.[0],
        payment: errors.payment?.[0],
      },
    }
  }

  const { email, whatsapp, payment, website } = parsed.data

  // Señuelo lleno: es un bot. Se responde igual que a una persona, sin reenviar nada.
  if (website) return { status: "ok" }

  const url = process.env.BETA_WEBHOOK_URL
  if (!url) return { status: "unavailable" }

  const token = process.env.BETA_WEBHOOK_TOKEN

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        email,
        whatsapp: whatsapp || null,
        payment: payment || null,
        source: "blackwindow-web",
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      cache: "no-store",
    })

    if (!response.ok) {
      // Sin datos personales en el registro: solo el código.
      console.error(`[beta-request] el destino respondió ${response.status}`)
      return { status: "error" }
    }

    return { status: "ok" }
  } catch (error) {
    console.error("[beta-request] no se pudo contactar el destino:", error instanceof Error ? error.name : "desconocido")
    return { status: "error" }
  }
}
