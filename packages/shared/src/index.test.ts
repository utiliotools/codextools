import { describe, expect, it } from "vitest";
import { buildAffiliateUrl, leadSchema, scoreOffer } from "./index";

describe("scoreOffer", () => {
  it("calcula score ponderado", () => {
    expect(scoreOffer({ price: 8, support: 7, features: 9, transparency: 8 })).toBe(8.15);
  });
});

describe("buildAffiliateUrl", () => {
  it("anexa parámetros de afiliación", () => {
    const url = buildAffiliateUrl("https://ejemplo.com", { subid: "abc", clickref: "123" });
    expect(url).toContain("subid=abc");
    expect(url).toContain("clickref=123");
  });
});

describe("leadSchema", () => {
  it("valida payload correcto", () => {
    const parsed = leadSchema.parse({
      name: "Ana Lopez",
      email: "ana@example.com",
      categorySlug: "seguro-impago",
      consent: true,
      turnstileToken: "token_turnstile_123"
    });
    expect(parsed.name).toBe("Ana Lopez");
  });
});
