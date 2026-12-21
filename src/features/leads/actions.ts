"use server";

import { after } from "next/server";
import { createServerSupabase } from "@/shared/lib/supabase";
import type { LeadField, LeadState } from "./fields";
import { notifyTeam } from "./notify";
import { passesSpamCheck } from "./turnstile";
import { validateLead } from "./validate";

/* Sent back after an error, so the visitor doesn't have to fill the form in again */
const KEEP: LeadField[] = ["name", "email", "phone", "country", "study_level", "message", "consent"];

/** Saves a consultation request as a lead, then emails the team in the background. */
export async function sendLead(_previous: LeadState, form: FormData): Promise<LeadState> {
  const values = Object.fromEntries(KEEP.map((k) => [k, String(form.get(k) ?? "")]));

  /* Bots fill in the hidden "website" field. Pretend it worked and save nothing. */
  if (String(form.get("website") ?? "")) return { status: "sent" };

  const checked = validateLead(form);
  if ("errors" in checked) return { status: "error", message: "Please check the highlighted fields.", errors: checked.errors, values };

  if (!(await passesSpamCheck(String(form.get("cf-turnstile-response") ?? "")))) {
    return { status: "error", message: "Please complete the security check and send again.", values };
  }

  const db = createServerSupabase();
  const { error } = db ? await db.from("leads").insert(checked.lead) : { error: { message: "Supabase is not set up" } };
  if (error) {
    console.error("Could not save lead:", error.message);
    return { status: "error", message: "Sorry, we couldn't send that. Please try again in a minute.", values };
  }

  after(() => notifyTeam(checked.lead));
  return { status: "sent" };
}
