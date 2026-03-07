import { AutoRouter, text, json } from 'itty-router';
import { buildAffiliateUrl, leadSchema } from '@utilio/shared';

export interface Env {
  DB: D1Database;
  JOBS_QUEUE: Queue;
  TURNSTILE_SECRET?: string;
  EXPORT_TOKEN?: string;
  POLICY_VERSION: string;
}

const router = AutoRouter({ base: '/' });

async function verifyTurnstile(token: string, env: Env) {
  if (!env.TURNSTILE_SECRET) return true;
  const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token });
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const data = await r.json<{ success: boolean }>();
  return data.success;
}

router.get('/api/health', async (_req, env: Env) => {
  await env.DB.prepare('select 1').first();
  return json({ ok: true, ts: new Date().toISOString() });
});

router.post('/api/consent', async (req, env: Env) => {
  const body = await req.json<any>();
  await env.DB.prepare(`insert into consent_log (consent_state, policy_version, created_at) values (?1, ?2, ?3)`)
    .bind(JSON.stringify(body), env.POLICY_VERSION, new Date().toISOString()).run();
  return json({ ok: true }, { headers: { 'Set-Cookie': `consent_state=${encodeURIComponent(JSON.stringify(body))}; Path=/; Max-Age=31536000; SameSite=Lax; Secure` } });
});

router.post('/api/lead', async (req, env: Env) => {
  const payload = leadSchema.parse(await req.json<any>());
  const validBot = await verifyTurnstile(payload.turnstileToken, env);
  if (!validBot) return json({ error: 'bot_detected' }, { status: 400 });
  await env.DB.prepare(`insert into leads (name,email,phone,category_slug,offer_slug,message,status,created_at)
    values (?1,?2,?3,?4,?5,?6,'new',?7)`)
    .bind(payload.name, payload.email, payload.phone ?? null, payload.categorySlug, payload.offerSlug ?? null, payload.message ?? null, new Date().toISOString()).run();
  return json({ ok: true });
});

router.get('/go/:offerSlug', async (req, env: Env) => {
  const offerSlug = req.params.offerSlug;
  const offer = await env.DB.prepare(`select o.slug,o.target_url,o.link_mode,a.network from offers o left join affiliate_programs a on a.id=o.affiliate_program_id where o.slug=?1`)
    .bind(offerSlug).first<any>();
  if (!offer) return text('Not found', { status: 404 });
  const clickId = crypto.randomUUID();
  await env.DB.prepare(`insert into clicks (click_id,offer_slug,path,created_at) values (?1,?2,?3,?4)`).bind(clickId, offerSlug, new URL(req.url).pathname, new Date().toISOString()).run();
  const redirect = offer.link_mode === 'direct'
    ? offer.target_url
    : buildAffiliateUrl(offer.target_url, { subid: clickId, clickref: clickId });
  return Response.redirect(redirect, 302);
});

router.post('/api/stripe/webhook', async () => json({ ok: true, note: 'Implementar validación Stripe-Signature en producción' }));

router.get('/api/export/content', async (req, env: Env) => {
  const token = req.headers.get('x-export-token');
  if (!env.EXPORT_TOKEN || token !== env.EXPORT_TOKEN) return json({ error: 'unauthorized' }, { status: 401 });
  const categories = await env.DB.prepare(`select * from categories where status='published'`).all();
  const offers = await env.DB.prepare(`select * from offers where status='published'`).all();
  return json({ generated_at: new Date().toISOString(), categories: categories.results, offers: offers.results });
});

router.get('/admin', () => text('<h1>Admin login</h1><p>Turnstile + password en /admin/dashboard.</p>', { headers: { 'content-type': 'text/html;charset=utf-8' } }));
router.get('/admin/dashboard', () => text('<h1>Dashboard</h1><ul><li>/admin/categories</li><li>/admin/offers</li><li>/admin/leads</li></ul>', { headers: { 'content-type': 'text/html;charset=utf-8' } }));
router.get('/admin/:section', (req) => text(`<h1>${req.params.section}</h1><p>CRUD básico vía API pendiente de hardening.</p>`, { headers: { 'content-type': 'text/html;charset=utf-8' } }));

export default {
  fetch: (request: Request, env: Env, ctx: ExecutionContext) => router.fetch(request, env, ctx),
  queue: async (batch: MessageBatch<any>, env: Env) => {
    for (const message of batch.messages) {
      await env.DB.prepare(`insert into jobs (type,payload,status,created_at) values (?1,?2,'done',?3)`)
        .bind(message.body?.type ?? 'sync', JSON.stringify(message.body ?? {}), new Date().toISOString()).run();
      message.ack();
    }
  },
  scheduled: async (_event: ScheduledEvent, env: Env) => {
    await env.DB.prepare(`insert into jobs (type,payload,status,created_at) values ('daily-cron','{}','done',?1)`).bind(new Date().toISOString()).run();
  }
};
