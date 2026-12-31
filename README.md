# SoyLina v4 — Plataforma Web & Booking de Lina Rivero

> Sitio oficial de **Lina Rivero** (`linarivero.com.ar`), orientado a posicionamiento artístico y captación de contrataciones (casamientos, eventos privados, restaurantes, corporativos y shows en vivo).

## Stack Técnico

- **Next.js 15** (App Router, Server Components, Server Actions, ISR) + **React 19** + **TypeScript strict**
- **Tailwind CSS v4** + **DaisyUI v5** (tema personalizado `lina` en carbón, bordó, naranja cálido y crema)
- **Supabase** (PostgreSQL + RLS + Storage `media` — preparado para Etapa 2 con Supabase Auth)
- **Resend** (notificaciones de consultas de contratación por email) + **Zod** (validación de formularios)
- **@tabler/icons-react** y `next/image` (conversión automática a AVIF/WebP)

## Rutas Principales

- `/` — Landing principal orientada a conversión (Hero, credenciales TV/banda, formatos de show, música/Spotify/YouTube/Que Nos Queda, bio, agenda inteligente, galería, testimonios y booking).
- `/links` — Hub liviano mobile-first para QR en Calle Corrientes / tren y bio de redes (incluye acceso exclusivo a gorra virtual por Mercado Pago).
- `/fechas` — Próximas fechas y recorrido destacado.
- `/galeria` — Galería filtrable por categoría con lightbox accesible.
- `/contratar` — Formulario guiado de presupuesto + FAQ de contratación.
- Redirects permanentes `301`: `/home` → `/`, `/socialmedia` → `/links`, `/home/events` → `/fechas`, `/home/gallery` → `/galeria`, `/home/contact` → `/contratar`.

## Configuración Local

1. Instalar dependencias:
   ```powershell
   pnpm install
   ```
2. Copiar `.env.example` a `.env.local` y completar credenciales (si aún no configurás Supabase/Resend, la web funciona igualmente con contenido de respaldo y envío directo a WhatsApp):
   ```env
   NEXT_PUBLIC_SITE_URL=https://linarivero.com.ar
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   RESEND_API_KEY=
   BOOKING_FROM_EMAIL=Web Lina Rivero <contrataciones@linarivero.com.ar>
   BOOKING_TO_EMAIL=info@linarivero.com.ar
   ```
3. En tu nuevo proyecto de **Supabase**, ejecutar `supabase/migrations/001_schema_and_rls.sql` en el SQL Editor para crear las tablas, el bucket público `media` (límite 3 MB) y las políticas RLS.
4. Ejecutar en desarrollo:
   ```powershell
   pnpm dev
   ```

## Scripts

- `pnpm dev` — Servidor local con Turbopack
- `pnpm lint` — ESLint (Next.js Core Web Vitals)
- `pnpm build` — Build de producción
- `pnpm start` — Servidor de producción local

## Versiones Anteriores (Ramas)

- `legacy/v1` — V1 (React / Create React App)
- `legacy/v2` — V2 (Astro 4 + Tailwind)
- `legacy/v3` — V3 (Next.js 15 + MUI v7)
