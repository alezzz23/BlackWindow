import Link from "next/link"

import { Button } from "@/components/ui/button"
import { SECTION_IDS } from "@/lib/site"

const LINKS = [
  { href: `/#${SECTION_IDS.queOfrece}`, label: "Qué ofrece" },
  { href: `/#${SECTION_IDS.comoPagas}`, label: "Cómo pagas" },
  { href: `/#${SECTION_IDS.proyecto}`, label: "El proyecto" },
  { href: `/#${SECTION_IDS.terminos}`, label: "Términos" },
  { href: `/#${SECTION_IDS.beta}`, label: "Acceso beta" },
]

const focusRing = "rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-transparent"

export function FloatingNavbar() {
  return (
    <nav aria-label="Principal" className="fixed left-0 right-0 top-0 z-50 px-4 py-4">
      <div className="mx-auto max-w-7xl rounded-2xl border-2 border-white/10 bg-white/5 px-6 py-4 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          {/* Logotipo provisional: solo texto, hasta que exista una marca gráfica. */}
          <Link
            href={`/#${SECTION_IDS.inicio}`}
            aria-label="BlackWindow, ir al inicio"
            className={`text-xl text-white [text-shadow:_0_2px_8px_rgb(0_0_0_/_40%)] ${focusRing}`}
          >
            <span className="font-open-sans-custom tracking-tight">
              Black<span className="font-serif font-normal italic">Window</span>
            </span>
          </Link>

          {/* Enlaces de navegación */}
          <ul className="hidden items-center gap-8 md:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm font-open-sans-custom text-gray-300 transition-colors hover:text-white [text-shadow:_0_2px_6px_rgb(0_0_0_/_40%)] ${focusRing}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Acción principal */}
          <Button
            asChild
            size="sm"
            className="bg-white text-black hover:bg-gray-100 [text-shadow:_0_1px_2px_rgb(0_0_0_/_10%)] font-open-sans-custom"
          >
            <Link href={`/#${SECTION_IDS.beta}`}>Pedir acceso</Link>
          </Button>
        </div>
      </div>
    </nav>
  )
}