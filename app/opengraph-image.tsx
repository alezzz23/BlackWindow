import { ImageResponse } from "next/og"

import { SITE } from "@/lib/site"

export const alt = SITE.title
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// Imagen que se ve al compartir el enlace (WhatsApp, Telegram, redes). Diseño provisional.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          color: "#ffffff",
          background: "linear-gradient(135deg, #00042e 0%, #1b1560 60%, #5b4dc7 100%)",
        }}
      >
        <div style={{ fontSize: 124, fontWeight: 800, letterSpacing: -3 }}>BlackWindow</div>
        <div style={{ fontSize: 46, marginTop: 24, color: "#d1d5db" }}>Chat de IA en español con modelos abiertos</div>
        <div style={{ fontSize: 30, marginTop: 44, color: "#c7d2fe" }}>Beta en preparación · Pensado primero para Venezuela</div>
      </div>
    ),
    { ...size },
  )
}
