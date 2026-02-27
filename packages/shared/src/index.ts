import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(9).optional(),
  categorySlug: z.string().min(2),
  offerSlug: z.string().optional(),
  message: z.string().max(1000).optional(),
  consent: z.literal(true),
  turnstileToken: z.string().min(10)
});

export type LeadInput = z.infer<typeof leadSchema>;

export function buildAffiliateUrl(baseUrl: string, params: Record<string, string | undefined>) {
  const url = new URL(baseUrl);
  Object.entries(params).forEach(([k, v]) => {
    if (v) url.searchParams.set(k, v);
  });
  return url.toString();
}

export function scoreOffer(metrics: { price: number; support: number; features: number; transparency: number }) {
  const weighted = metrics.price * 0.25 + metrics.support * 0.2 + metrics.features * 0.35 + metrics.transparency * 0.2;
  return Number(weighted.toFixed(2));
}
