import { describe, expect, it } from "vitest";

import { demoRequestSchema, formatWhatsapp } from "@/lib/demo-request";

const valid = {
  specialty: "Odontologia",
  professionals: "De 2 a 4",
  monthlyRevenue: "De R$ 100 mil a R$ 300 mil",
  siteOrInstagram: "@clinica",
  name: "Ana Souza",
  whatsapp: "(11) 99999-9999",
  email: "ana@clinica.com.br",
};

describe("demo request", () => {
  it("accepts a complete request", () => {
    expect(demoRequestSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an answer that is not one of the listed options", () => {
    expect(demoRequestSchema.safeParse({ ...valid, specialty: "Veterinária" }).success).toBe(false);
  });
  it("rejects a WhatsApp number that is too short and an invalid e-mail", () => {
    expect(demoRequestSchema.safeParse({ ...valid, whatsapp: "9999-9999" }).success).toBe(false);
    expect(demoRequestSchema.safeParse({ ...valid, email: "ana@" }).success).toBe(false);
  });
  it("formats the WhatsApp number while typing", () => {
    expect(formatWhatsapp("11999999999")).toBe("(11) 99999-9999");
  });
});
