import { z } from "zod";

export const SPECIALTIES = [
  "Odontologia",
  "Medicina",
  "Estética",
  "Fisioterapia",
  "Estúdio",
  "Pilates",
  "Outra",
] as const;

export const PROFESSIONALS = ["Só eu", "De 2 a 4", "De 5 a 8", "De 9 a 12", "Mais de 12"] as const;

export const REVENUES = [
  "Até R$ 100 mil",
  "De R$ 100 mil a R$ 300 mil",
  "De R$ 300 mil a R$ 500 mil",
  "De R$ 500 mil a R$ 1 milhão",
  "Acima de R$ 1 milhão",
] as const;

const digits = (value: string) => value.replace(/\D/g, "");

export const demoRequestSchema = z.object({
  specialty: z.enum(SPECIALTIES),
  professionals: z.enum(PROFESSIONALS),
  monthlyRevenue: z.enum(REVENUES),
  siteOrInstagram: z.string().trim().min(2).max(200),
  name: z.string().trim().min(2).max(120),
  whatsapp: z
    .string()
    .trim()
    .max(30)
    .refine((v) => digits(v).length >= 10 && digits(v).length <= 13),
  email: z.string().trim().email().max(200),
  // Hidden field a person leaves empty.
  trap: z.string().max(200).optional(),
});

export type DemoRequest = z.infer<typeof demoRequestSchema>;

/** Formats Brazilian phone digits as (11) 99999-9999 while typing. */
export function formatWhatsapp(value: string): string {
  const d = digits(value).slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
