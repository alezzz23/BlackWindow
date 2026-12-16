"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { submitBetaRequest } from "@/app/actions/beta-request"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { betaRequestSchema, PAYMENT_OPTIONS, type BetaRequestInput } from "@/lib/beta-request"

// ============================================================================
// >>> CONFIGURACIÓN PROVISIONAL DE PRUEBA <<<
// Cambien aquí el correo o coloquen el número de WhatsApp cuando lo tengan.
// Si en producción configuran BETA_WEBHOOK_URL en el servidor, el formulario
// usará esa URL automáticamente en lugar de este respaldo.
// ============================================================================
const DESTINO_PROVISIONAL = {
  correo: "Moisesalejandro200713@gmail.com",
  // >>> PONER AQUÍ EL NÚMERO DE WHATSAPP DEL EQUIPO (ej: "+584121234567") <<<
  whatsappEquipo: "PONER_NUMERO_WHATSAPP_AQUI",
} as const

// El resolver se construye una sola vez, fuera del render.
const resolver = zodResolver(betaRequestSchema)

const LABEL_CLASS = "text-white [text-shadow:_0_2px_6px_rgb(0_0_0_/_40%)] font-open-sans-custom"
const INPUT_CLASS =
  "bg-white/10 border-white/20 text-white placeholder:text-gray-400 [text-shadow:_0_2px_6px_rgb(0_0_0_/_40%)]"
const ERROR_CLASS = "text-red-300 [text-shadow:_0_2px_6px_rgb(0_0_0_/_40%)] font-open-sans-custom"

const MESSAGES = {
  sent: "Gracias. Recibimos tu solicitud y te avisaremos cuando abramos la beta.",
  unavailable: "Todavía no estamos recibiendo solicitudes desde esta página. Vuelve a intentarlo pronto.",
  error: "No pudimos enviar tu solicitud. Inténtalo de nuevo en unos minutos.",
  network: "No pudimos conectar. Revisa tu conexión e inténtalo de nuevo.",
} as const

export function BetaForm() {
  const [sent, setSent] = useState(false)
  const sentRef = useRef<HTMLDivElement>(null)

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BetaRequestInput>({
    resolver,
    // Valida al salir de cada campo y, desde entonces, mientras escribes: sin regañar a mitad de frase.
    mode: "onTouched",
    defaultValues: { email: "", whatsapp: "", payment: "", website: "" },
  })

  // Al enviarse, el foco pasa al mensaje de confirmación para que se anuncie.
  useEffect(() => {
    if (sent) sentRef.current?.focus()
  }, [sent])

  async function onSubmit(values: BetaRequestInput) {
    try {
      const result = await submitBetaRequest(values)

      switch (result.status) {
        case "ok":
          reset()
          setSent(true)
          return
        case "invalid":
          for (const [field, message] of Object.entries(result.fieldErrors)) {
            if (message) setError(field as "email" | "whatsapp" | "payment", { type: "server", message })
          }
          return
        case "unavailable": {
          // Respaldo provisional desde el navegador mientras no exista BETA_WEBHOOK_URL.
          if (!DESTINO_PROVISIONAL.correo) {
            setError("root.serverError", { type: "unavailable", message: MESSAGES.unavailable })
            return
          }

          const response = await fetch(
            `https://formsubmit.co/ajax/${encodeURIComponent(DESTINO_PROVISIONAL.correo)}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify({
                _subject: "Nueva solicitud de acceso a la beta - BlackWindow",
                _template: "table",
                Correo: values.email,
                WhatsApp: values.whatsapp || "No indicado",
                "Preferencia de pago": values.payment || "No indicada",
              }),
            },
          )

          if (response.ok) {
            reset()
            setSent(true)
            return
          }

          setError("root.serverError", { type: "server", message: MESSAGES.error })
          return
        }
        default:
          setError("root.serverError", { type: "server", message: MESSAGES.error })
      }
    } catch {
      setError("root.serverError", { type: "network", message: MESSAGES.network })
    }
  }

  if (sent) {
    return (
      <div
        ref={sentRef}
        role="status"
        tabIndex={-1}
        className="w-full text-base text-white [text-shadow:_0_2px_6px_rgb(0_0_0_/_40%)] font-open-sans-custom outline-none"
      >
        {MESSAGES.sent}
      </div>
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="w-full">
      <FieldGroup className="gap-4">
        <Field data-invalid={errors.email ? true : undefined}>
          <FieldLabel htmlFor="beta-email" className={LABEL_CLASS}>
            Correo
          </FieldLabel>
          <Input
            id="beta-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="tu@correo.com"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "beta-email-error" : undefined}
            className={INPUT_CLASS}
            {...register("email")}
          />
          <FieldError id="beta-email-error" className={ERROR_CLASS}>
            {errors.email?.message}
          </FieldError>
        </Field>

        <Field data-invalid={errors.whatsapp ? true : undefined}>
          <FieldLabel htmlFor="beta-whatsapp" className={LABEL_CLASS}>
            WhatsApp <span className="font-normal text-gray-300">(opcional)</span>
          </FieldLabel>
          <Input
            id="beta-whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+58 412 1234567"
            aria-invalid={errors.whatsapp ? true : undefined}
            aria-describedby={errors.whatsapp ? "beta-whatsapp-error" : undefined}
            className={INPUT_CLASS}
            {...register("whatsapp")}
          />
          <FieldError id="beta-whatsapp-error" className={ERROR_CLASS}>
            {errors.whatsapp?.message}
          </FieldError>
        </Field>

        <FieldSet className="gap-0">
          <FieldLegend variant="label" className={`${LABEL_CLASS} mb-2`}>
            ¿Cómo prefieres pagar? <span className="font-normal text-gray-300">(opcional)</span>
          </FieldLegend>
          <div className="flex flex-wrap gap-2">
            {PAYMENT_OPTIONS.map((option) => (
              <label key={option.value} className="cursor-pointer">
                <input type="radio" value={option.value} className="peer sr-only" {...register("payment")} />
                <span className="flex h-9 items-center rounded-md border border-white/20 bg-white/10 px-3 text-sm text-white transition-colors [text-shadow:_0_2px_6px_rgb(0_0_0_/_40%)] font-open-sans-custom hover:bg-white/20 peer-checked:border-white peer-checked:bg-white peer-checked:text-black peer-checked:[text-shadow:none] peer-focus-visible:ring-[3px] peer-focus-visible:ring-white/80">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </FieldSet>

        {/* Señuelo para bots: fuera de la vista y del orden de tabulación. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Sitio web (déjalo vacío)
            <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
          </label>
        </div>

        <div className="flex flex-col gap-2">
          <Button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="w-full bg-white text-black hover:bg-gray-100 [text-shadow:_0_1px_2px_rgb(0_0_0_/_10%)] font-open-sans-custom"
          >
            {isSubmitting ? "Enviando…" : "Pedir acceso a la beta"}
          </Button>

          <div role="status" aria-live="polite">
            {errors.root?.serverError?.message && (
              <p className={`text-sm ${ERROR_CLASS}`}>{errors.root.serverError.message}</p>
            )}
          </div>

          <FieldDescription className="text-xs text-gray-300 [text-shadow:_0_2px_6px_rgb(0_0_0_/_40%)] font-open-sans-custom">
            Usaremos estos datos solo para avisarte sobre la beta. Consulta nuestros{" "}
            <Link href="/terminos" className="underline underline-offset-4 hover:text-white">
              Términos y servicios
            </Link>
            .
          </FieldDescription>
        </div>
      </FieldGroup>
    </form>
  )
}