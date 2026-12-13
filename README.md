# BlackWindow

Página web de **BlackWindow**, una plataforma de IA inspirada en Venice.ai: un chat de texto en español con modelos de pesos abiertos, pensado primero para Venezuela y con pagos en bolívares o USDT.

BlackWindow está en etapa de planificación. Esta web presenta la idea y recoge solicitudes de acceso a una beta pequeña. No hay chat público ni precios definidos todavía.

El contexto del proyecto está en [`Contexto.md`](./Contexto.md) y las decisiones de producto y marca, en [`PRODUCT.md`](./PRODUCT.md).

## Stack

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS v4 y shadcn/ui (estilo `new-york`, base Radix)
- `react-hook-form` + `zod` para el formulario de la beta
- `framer-motion` y `@paper-design/shaders-react` para el movimiento y el fondo
- Alojamiento en Vercel

## Desarrollo

```bash
pnpm install
pnpm dev
```

La web queda en <http://localhost:3000>. Para comprobar una compilación de producción: `pnpm build && pnpm start`.

## Variables de entorno

Ninguna es obligatoria para ver la web. Se definen en Vercel (o en `.env.local` en desarrollo).

| Variable | Para qué sirve |
| --- | --- |
| `BETA_WEBHOOK_URL` | URL que recibe cada solicitud de acceso (JSON por `POST`). **Sin ella el formulario no guarda nada** y avisa a la persona de que todavía no recibe solicitudes. |
| `BETA_WEBHOOK_TOKEN` | Opcional. Se envía como `Authorization: Bearer <token>` al destino. |
| `NEXT_PUBLIC_SITE_URL` | Opcional. Dominio público (con `https://`) para enlaces canónicos, `sitemap.xml` e imagen al compartir. Si falta, se usa el dominio de producción de Vercel. |

Cuerpo que recibe el destino:

```json
{
  "email": "persona@correo.com",
  "whatsapp": "+58 412 1234567",
  "payment": "usdt",
  "source": "blackwindow-web",
  "submittedAt": "2026-12-12T21:00:00.000Z"
}
```

`whatsapp` y `payment` (`bolivares`, `usdt` o `cualquiera`) son `null` si la persona no los indicó.

## Estructura

```
app/
  page.tsx               Portada: cinco secciones en un carrusel horizontal
  que-ofrece/            Versión de página completa de "Qué ofrece"
  como-pagas/            Versión de página completa de "Cómo pagas"
  actions/beta-request.ts  Server Action que valida y reenvía la solicitud
components/
  beta-form.tsx          Formulario de la beta (cliente)
  section-scroller.tsx   Navegación entre secciones con la rueda del ratón
  floating-navbar.tsx    Barra de navegación flotante
  ui/                    Componentes de shadcn/ui y piezas del diseño
lib/
  site.ts                Nombre, textos de metadatos y URL del sitio
  beta-request.ts        Esquema zod compartido entre cliente y servidor
```

## Pendiente de decidir

- Dominio de producción y canal de contacto público.
- Logo y marca gráfica (el nombre en la barra y el icono de pestaña son provisionales).
- Destino de las solicitudes de la beta (`BETA_WEBHOOK_URL`).
- Texto de privacidad del formulario, que hay que confirmar antes de publicar.
