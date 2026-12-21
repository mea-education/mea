import "server-only";
import { levelLabel } from "@/features/catalog";
import { SITE } from "@/shared/config/site";
import type { Lead } from "./validate";

/**
 * Emails the team about a new lead, through Resend (resend.com). Skipped until RESEND_API_KEY
 * and LEAD_NOTIFY_EMAIL are set. A failed email never loses the lead: it is already saved.
 */
export async function notifyTeam(lead: Lead) {
  const apiKey = process.env.RESEND_API_KEY, to = process.env.LEAD_NOTIFY_EMAIL;
  if (!apiKey || !to) return;

  const lines = [
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone / WhatsApp: ${lead.phone}`,
    `Country: ${lead.country}`,
    `Study level: ${lead.study_level === "not_sure" ? "Not sure yet" : levelLabel(lead.study_level)}`,
    `Interested in: ${lead.interest ?? "-"}`,
    "",
    "Message:",
    lead.message ?? "-",
  ];
  if (lead.quiz) lines.push("", "Find your uni answers:", ...Object.entries(lead.quiz).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : String(v)}`));
  lines.push("", `Sent from: ${SITE.url}${lead.source_page ?? ""}`, "All leads are in Supabase: Table Editor > leads.");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL || "MEA Website <onboarding@resend.dev>",
        to: [to],
        reply_to: lead.email,
        subject: `New consultation request from ${lead.name}`,
        text: lines.join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("Lead email failed:", res.status, await res.text());
  } catch (e) {
    console.error("Lead email failed:", e);
  }
}
