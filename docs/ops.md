# Runbook operativo

- Deploy Web: Cloudflare Pages.
- Deploy Worker: `pnpm --filter @utilio/worker build && wrangler deploy`.
- Cron diario: recalcular score, export JSON, agregados.
- Cron horario: health checks y retención.
- Retención: clicks 180 días (agregación semanal), leads 180 días configurable, consent 24 meses.
- Seguridad: revisar OWASP Top 10 checklist antes de release.
