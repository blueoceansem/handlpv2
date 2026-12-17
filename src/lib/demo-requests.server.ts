import { notifyOwner } from "@lovable.dev/email-js";

import type { DemoRequest } from "./demo-request";

export async function storeDemoRequest(data: DemoRequest): Promise<{ ok: boolean }> {
  const id = crypto.randomUUID();
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("demo_requests").insert({
    id,
    specialty: data.specialty,
    professionals: data.professionals,
    monthly_revenue: data.monthlyRevenue,
    site_or_instagram: data.siteOrInstagram,
    name: data.name,
    whatsapp: data.whatsapp,
    email: data.email,
  });
  if (error) {
    console.error("demo request insert failed", error.message);
    return { ok: false };
  }
  if (data.trap) return { ok: true }; // a bot: stored, not emailed

  const result = await notifyOwner(
    {
      subject: "Novo pedido de demonstração da Handi",
      text: [
        `Nome: ${data.name}`,
        `WhatsApp: ${data.whatsapp}`,
        `E-mail: ${data.email}`,
        "",
        `Especialidade: ${data.specialty}`,
        `Profissionais: ${data.professionals}`,
        `Faturamento mensal: ${data.monthlyRevenue}`,
        `Site ou Instagram: ${data.siteOrInstagram}`,
      ].join("\n"),
      replyTo: data.email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `demo-request-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true };
}
