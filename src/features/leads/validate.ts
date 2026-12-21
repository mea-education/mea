import { LIMITS, STUDY_LEVELS, type LeadField } from "./fields";

export type Lead = {
  name: string;
  email: string;
  phone: string;
  country: string;
  study_level: string;
  message: string | null;
  interest: string | null;
  quiz: Record<string, unknown> | null;
  source_page: string | null;
  consent: true;
};

const text = (form: FormData, key: string) => String(form.get(key) ?? "").trim();
const optional = (value: string) => value || null;

/** Checks the form. Returns the clean lead, or a message for each field that needs fixing. */
export function validateLead(form: FormData): { lead: Lead } | { errors: Partial<Record<LeadField, string>> } {
  const errors: Partial<Record<LeadField, string>> = {};
  const name = text(form, "name"), email = text(form, "email"), phone = text(form, "phone");
  const country = text(form, "country"), level = text(form, "study_level"), message = text(form, "message");

  if (!name) errors.name = "Please tell us your name.";
  else if (name.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`;
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > LIMITS.email) errors.email = "Please enter a valid email address.";
  if (!phone) errors.phone = "Please add a phone or WhatsApp number.";
  else if (!/^\+?[\d\s()-]{6,40}$/.test(phone)) errors.phone = "Please enter a phone number with digits only, for example +60 12 345 6789.";
  if (!country) errors.country = "Please tell us which country you live in.";
  else if (country.length > LIMITS.country) errors.country = "Please shorten the country name.";
  if (!level) errors.study_level = "Please choose what you want to study.";
  else if (!STUDY_LEVELS.some((l) => l.id === level)) errors.study_level = "Please choose a study level from the list.";
  if (message.length > LIMITS.message) errors.message = `Please keep your message under ${LIMITS.message} characters.`;
  if (form.get("consent") !== "on") errors.consent = "Please tick the box so we can reply to you.";
  if (Object.keys(errors).length) return { errors };

  let quiz: Record<string, unknown> | null = null;
  const rawQuiz = text(form, "quiz");
  if (rawQuiz && rawQuiz.length <= LIMITS.quiz) {
    try {
      const parsed: unknown = JSON.parse(rawQuiz);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) quiz = parsed as Record<string, unknown>;
    } catch { /* ignore a broken quiz summary rather than lose the lead */ }
  }
  const source = text(form, "source");

  return {
    lead: {
      name, email,
      phone,
      country,
      study_level: level,
      message: optional(message),
      interest: optional(text(form, "interest").slice(0, LIMITS.interest)),
      quiz,
      source_page: source.startsWith("/") ? source.slice(0, LIMITS.source) : null,
      consent: true,
    },
  };
}
