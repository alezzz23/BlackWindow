# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personas en Venezuela (primero) y, más adelante, en otros países de Latinoamérica que quieren conversar con una IA en español usando modelos abiertos, incluidos algunos que sus desarrolladores describen como *uncensored* porque están ajustados para rechazar menos solicitudes. No quieren buscar modelos, descargarlos ni configurar una GPU, y necesitan poder pagar en bolívares o en USDT eligiendo cuánto gastar.

Dos patrones de uso confirmados:

- Uso frecuente: pagaría una mensualidad con créditos incluidos.
- Uso ocasional: compraría una recarga sin comprometerse a una suscripción.

Los suscriptores también podrían recargar cuando agoten su saldo.

[Inferido, por confirmar] El visitante suele llegar desde un móvil modesto o un equipo básico, con conexión irregular.

## Product Purpose

BlackWindow es una plataforma de IA inspirada en Venice.ai. Su primera versión es un chat de texto en español: la persona entra, conversa, y BlackWindow se encarga de elegir y operar los modelos.

La apuesta es comprobar si la combinación de modelos más abiertos, una buena experiencia en español y pagos accesibles desde Venezuela es lo bastante valiosa como para que la gente pague y vuelva.

Éxito de la primera etapa (beta pequeña): medir cuánto cuesta atender a cada usuario, qué modelo prefiere y si renueva o vuelve a recargar. Con esos datos se definen los precios definitivos y cuándo expandirse.

## Positioning

Dos cosas que ningún vecino ofrece juntas, según el contexto del proyecto:

1. Acceso en español a modelos de pesos abiertos, incluidos algunos ajustados para rechazar menos, ya elegidos y operados por BlackWindow.
2. Pago local (bolívares o USDT) con control del gasto: mensualidad con créditos incluidos o recarga suelta.

Venice.ai es referencia de calidad y de categoría, no del aspecto visual: no se copia su look.

## Operating Context

- BlackWindow está en etapa de planificación. Todavía no existe un chat público que probar.
- La web es la plantilla de v0 adaptada a BlackWindow: textos en español, secciones y formulario propios. El diseño visual de la plantilla (cristal translúcido, fondo de metal líquido, tipografía mixta sans y serif cursiva) se conserva a petición de quien dirige el proyecto.
- Existe un scaffold Laravel-Rust + Inertia en `/home/ale/Escritorio/BlackWindow`, sin marca ni assets. [Sin confirmar] podría ser la app y el destino del formulario de la beta.
- Hosting de la web: Vercel.

## Capabilities and Constraints

- Primera versión: solo chat de texto.
- Modelos: pesos abiertos publicados en Hugging Face (por ejemplo Dolphin). Falta evaluar cuál responde mejor en español y cuánto cuesta mantenerlo. No hay modelo definitivo.
- Cobro: mensualidad con créditos incluidos; recarga sin suscripción; los suscriptores también pueden recargar.
- Pagos: se evalúan Venflow (bolívares) y Binance Pay (USDT). Ambas integraciones siguen pendientes de confirmación, así que la web no las nombra ni las promete como disponibles; solo dice que se evalúa pagar en bolívares o USDT.
- Precios: sin definir. Se fijan después de la beta. La web no muestra cifras.
- Acción principal de la web: pedir acceso a la beta con un formulario validado (correo; WhatsApp y forma de pago preferida opcionales).
- Destino del formulario: se configura con `BETA_WEBHOOK_URL` (ver `README.md`). Mientras no esté configurada, el formulario no guarda datos y la web lo dice en vez de fingir que sí.
- Decisiones abiertas: dominio de producción, canal de contacto público, logo y marca gráfica, texto de privacidad del formulario.
- Terminología: *recarga* (no "top-up"), *créditos*, *beta*. "Uncensored" se atribuye a los desarrolladores del modelo y significa "ajustado para rechazar menos solicitudes".
- Idioma: español (Venezuela). Una sola lengua por ahora.

## Brand Commitments

- Nombre: BlackWindow (una palabra, dos mayúsculas).
- Voz en español con tuteo. [Inferido, por confirmar]
- Sin logo ni paleta de marca confirmados. El nombre en la barra de navegación ("Black" en sans, "Window" en serif cursiva) y el icono de pestaña son provisionales.
- El titular de la portada ("Abre. Conversa. Recarga.") es una propuesta; es la pieza de texto más fácil de cambiar.

## Evidence on Hand

Solo `Contexto.md`. No hay testimonios, cifras de usuarios, benchmarks, capturas del producto, precios ni logo. No se deben fabricar. Todo ejemplo de conversación que aparezca en la web es material de demostración y se etiqueta como tal.

## Product Principles

1. Decir solo lo que BlackWindow puede cumplir hoy: es una beta en planificación, y la web lo dice.
2. Español propio, no traducido: vocabulario y ritmo de quien lo usa en Venezuela.
3. El control del gasto es parte del producto: recarga o mensualidad, en bolívares o USDT.
4. "Rechaza menos" no es "sin reglas ni errores": precisión en lo que se afirma sobre los modelos.
5. Liviana y usable en equipos y conexiones modestas. [Inferido, por confirmar]

## Accessibility & Inclusion

Objetivo WCAG 2.2 AA. Navegable con teclado, contraste suficiente, movimiento reducido respetado, zoom del navegador sin bloquear, tipografía legible en pantallas pequeñas.
