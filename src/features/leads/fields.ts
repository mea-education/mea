import { LEVELS } from "@/features/catalog";

/* Form fields and limits. Shared by the form and the server check; the database enforces the same limits. */

export const STUDY_LEVELS = [...LEVELS, { id: "not_sure", label: "Not sure yet" }] as const;

export const LIMITS = { name: 100, email: 200, phone: 40, country: 80, message: 2000, interest: 200, source: 200, quiz: 3000 } as const;

export type LeadField = "name" | "email" | "phone" | "country" | "study_level" | "message" | "consent";

export type LeadState = {
  status: "idle" | "error" | "sent";
  message?: string;
  errors?: Partial<Record<LeadField, string>>;
  values?: Partial<Record<LeadField, string>>;
};
