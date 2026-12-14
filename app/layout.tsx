import type React from "react"
import type { Metadata, Viewport } from "next"

import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"

import { Instrument_Serif, Open_Sans } from "next/font/google"

import { SITE } from "@/lib/site"
import { getSiteUrl } from "@/lib/site-url"

// Fuente variable: un solo archivo cubre todos los pesos (300–800) que usa el diseño.
const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
})

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-instrument",
  display: "swap",
})

export async function generateMetadata(): Promise<Metadata> {
  const url = await getSiteUrl()

  return {
    metadataBase: new URL(url),
    title: { default: SITE.title, template: `%s | ${SITE.name}` },
    description: SITE.description,
    applicationName: SITE.name,
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: SITE.ogLocale,
      title: SITE.title,
      description: SITE.description,
      url: "/",
    },
    twitter: {
      card: "summary_large_image",
      title: SITE.title,
      description: SITE.description,
    },
  }
}

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={SITE.lang}>
      <body className={`font-sans bg-[#00042e] ${openSans.variable} ${instrumentSerif.variable}`}>
        <Suspense fallback={null}>
          {children}
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
