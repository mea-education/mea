// @vitest-environment node
import { describe, expect, it } from "vitest";
import { validateLead } from "./validate";

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
};
const VALID = { name: "Aina", email: "aina@example.com", phone: "+60 12 345 6789", country: "Malaysia", study_level: "bachelor", consent: "on" };

describe("validateLead", () => {
  it("accepts the five required fields without a message", () => {
    const result = validateLead(form(VALID));
    expect("lead" in result && result.lead).toMatchObject({ name: "Aina", phone: "+60 12 345 6789", study_level: "bachelor", message: null, consent: true });
  });

  it("asks for every required field on an empty form", () => {
    const result = validateLead(form({}));
    expect("errors" in result && Object.keys(result.errors).sort()).toEqual(["consent", "country", "email", "name", "phone", "study_level"]);
  });

  it.each([
    ["phone", "", "Please add a phone or WhatsApp number."],
    ["phone", "call me", "Please enter a phone number with digits only, for example +60 12 345 6789."],
    ["country", "   ", "Please tell us which country you live in."],
    ["study_level", "", "Please choose what you want to study."],
    ["study_level", "astronaut", "Please choose a study level from the list."],
    ["email", "not-an-email", "Please enter a valid email address."],
  ])("rejects %s = %j", (field, value, message) => {
    const result = validateLead(form({ ...VALID, [field]: value }));
    expect("errors" in result && result.errors).toEqual({ [field]: message });
  });

  it("needs the consent box", () => {
    const result = validateLead(form({ ...VALID, consent: "" }));
    expect("errors" in result && result.errors.consent).toBeTruthy();
  });

  it("accepts 'Not sure yet' as a study level", () => {
    expect("lead" in validateLead(form({ ...VALID, study_level: "not_sure" }))).toBe(true);
  });

  it("keeps a valid quiz summary and ignores a broken one", () => {
    const good = validateLead(form({ ...VALID, quiz: JSON.stringify({ program: "law" }) }));
    const broken = validateLead(form({ ...VALID, quiz: "{not json" }));
    expect("lead" in good && good.lead.quiz).toEqual({ program: "law" });
    expect("lead" in broken && broken.lead.quiz).toBeNull();
  });

  it("only keeps a source page that is a path on this site", () => {
    const local = validateLead(form({ ...VALID, source: "/universities/um" }));
    const outside = validateLead(form({ ...VALID, source: "https://evil.example" }));
    expect("lead" in local && local.lead.source_page).toBe("/universities/um");
    expect("lead" in outside && outside.lead.source_page).toBeNull();
  });
});
