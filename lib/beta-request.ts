import { z } from "zod"

/** Cómo prefiere pagar quien pide acceso (dato opcional para entender la demanda). */
export const PAYMENT_PREFERENCES = ["bolivares", "usdt", "cualquiera"] as const

export const PAYMENT_OPTIONS: ReadonlyArray<{ value: (typeof PAYMENT_PREFERENCES)[number]; label: string }> = [
  { value: "bolivares", label: "Bolívares" },
  { value: "usdt", label: "USDT" },
  { value: "cualquiera", label: "Cualquiera" },
]

const PHONE_PATTERN = /^\+?[\d\s().-]{7,20}$/

/**
 * Esquema único: el formulario lo usa para validar mientras escribes y el servidor lo vuelve a
 * aplicar antes de enviar nada (el navegador nunca es de fiar).
 */
export const betaRequestSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Escribe tu correo.")
    .max(254, "Ese correo es demasiado largo.")
    .email("Revisa tu correo: no parece completo."),
  whatsapp: z
    .string()
    .trim()
    .max(20, "Ese número es demasiado largo.")
    .refine((value) => value === "" || PHONE_PATTERN.test(value), "Revisa tu número: usa solo dígitos, espacios, + o guiones.")
    .optional(),
  payment: z.union([z.enum(PAYMENT_PREFERENCES), z.literal("")]).nullish(),
  /** Señuelo para bots: las personas no lo ven, así que debe llegar vacío. */
  website: z.string().max(200).optional(),
})

export type BetaRequestInput = z.infer<typeof betaRequestSchema>

export type BetaRequestFieldErrors = Partial<Record<"email" | "whatsapp" | "payment", string>>

export type BetaRequestResult =
  | { status: "ok" }
  | { status: "invalid"; fieldErrors: BetaRequestFieldErrors }
  /** No hay destino configurado (`BETA_WEBHOOK_URL`): no se guarda nada y no se finge lo contrario. */
  | { status: "unavailable" }
  | { status: "error" }
