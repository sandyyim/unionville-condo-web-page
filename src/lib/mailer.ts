import { Resend } from "resend";
import type { LeadFormValues } from "./validation";

function formatLeadText(data: LeadFormValues, meta: { ip?: string }) {
  const name = `${data.firstName} ${data.lastName}`;
  const lines = [
    `Name: ${name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Buyer type: ${data.buyerType}`,
    `Brokerage: ${data.brokerage || "—"}`,
    `Preferred visit date: ${data.preferredVisitDate}`,
    `Preferred visit time: ${data.preferredVisitTime}`,
    `Page URL: ${data.pageUrl ?? "—"}`,
    `UTM: ${[data.utmSource, data.utmMedium, data.utmCampaign].filter(Boolean).join(" / ") || "—"}`,
    `Submitted: ${new Date().toISOString()}`,
    `IP: ${meta.ip ?? "—"}`,
  ];
  return lines.join("\n");
}

export async function sendLeadEmail(
  data: LeadFormValues,
  meta: { ip?: string } = {},
) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  const from =
    process.env.LEAD_FROM_EMAIL ?? "Unionville <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.warn(
      "[lead] RESEND_API_KEY or LEAD_TO_EMAIL not set; skipping email send",
    );
    return { skipped: true as const };
  }

  const resend = new Resend(apiKey);
  const text = formatLeadText(data, meta);
  const html = text.replace(/\n/g, "<br />");

  const result = await resend.emails.send({
    from,
    to: [to],
    subject: `Unionville lead — ${data.firstName} ${data.lastName}`,
    text,
    html: `<p>${html}</p>`,
  });

  if (result.error) {
    throw new Error(result.error.message);
  }

  return { skipped: false as const, id: result.data?.id };
}
