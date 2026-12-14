const TERMS_SECTIONS = [
  {
    title: "1. Naturaleza de la beta",
    body: "BlackWindow está en fase de planificación y pruebas cerradas. Esta web informa sobre el proyecto y recoge solicitudes de acceso; las funciones y modalidades pueden ajustarse antes del lanzamiento.",
  },
  {
    title: "2. Modelos abiertos y uso responsable",
    body: "Operamos con modelos de IA de pesos abiertos orientados al español. Aunque rechazan menos solicitudes, el servicio no permite usos ilícitos ni sustituye asesoría médica, legal o financiera.",
  },
  {
    title: "3. Privacidad de la lista de espera",
    body: "Tu correo, WhatsApp opcional y preferencia de pago se usan solo para avisarte sobre la apertura de la beta. No vendemos ni compartimos tus datos con terceros.",
  },
  {
    title: "4. Créditos, pagos y precios",
    body: "Evaluamos mensualidades y recargas con pagos en bolívares o USDT desde Venezuela. Ningún precio es definitivo todavía y se comunicará antes de cualquier cobro.",
  },
  {
    title: "5. Uso empresarial y auditorías",
    body: "Para equipos y organizaciones ofreceremos acuerdos específicos de control de consumo, trazabilidad y manejo de datos una vez concluidas las pruebas piloto.",
  },
]

export function TermsSection() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {TERMS_SECTIONS.map((section, index) => (
        <article
          key={section.title}
          className={`rounded-xl border border-white/15 bg-black/35 p-5 backdrop-blur-md transition-colors hover:border-white/25 ${
            index === TERMS_SECTIONS.length - 1 ? "md:col-span-2" : ""
          }`}
        >
          <h3 className="text-base font-semibold text-white font-open-sans-custom">{section.title}</h3>
          <p className="mt-2 text-xs leading-relaxed text-gray-200 font-open-sans-custom md:text-sm">{section.body}</p>
        </article>
      ))}
    </div>
  )
}