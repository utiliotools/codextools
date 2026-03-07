# UtilioTools monorepo (MVP)

Monorepo pnpm con:
- `apps/web` (Astro estático SEO-first)
- `apps/worker` (Cloudflare Worker + D1 + Queue)
- `packages/shared` (tipos, zod, utilidades)

## Scripts
- `pnpm install`
- `pnpm build`
- `pnpm test`
- `pnpm dev`

## Acciones humanas pendientes
1. Configurar secretos en Cloudflare/GitHub (Turnstile, Stripe, Brevo, export token).
2. Configurar webhook de Stripe.
3. Revisar textos legales finales.
4. Configurar DNS/Pages/Worker en producción.
