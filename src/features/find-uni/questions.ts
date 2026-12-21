import { LEVELS, PRICE_TIERS, REGIONS, UNI_TYPES, type Program } from "@/features/catalog";

export type Answers = { program: string; level: string; student: string; budget: string; region: string; type: string };
export type QuestionId = keyof Answers;
export type Option = { value: string; label: string; hint?: string };
export type Question = { id: QuestionId; title: string; help: string; options: Option[]; wide?: boolean };

export const ANY = "any";

/** The quiz questions, in order. Program options come from the catalog. */
export function buildQuestions(programs: Pick<Program, "slug" | "name">[]): Question[] {
  return [
    {
      id: "program", title: "What would you like to study?", help: "Pick the closest one. You can change your mind later.", wide: true,
      options: [...programs.map((p) => ({ value: p.slug, label: p.name })), { value: ANY, label: "Not sure yet" }],
    },
    {
      id: "level", title: "Which level are you applying for?", help: "Most school leavers start with a foundation year or a diploma.",
      options: [...LEVELS.map((l) => ({ value: l.id, label: l.label })), { value: ANY, label: "Not sure yet" }],
    },
    {
      id: "student", title: "Where are you from?", help: "A few universities only take Malaysian students for some courses.",
      options: [{ value: "malaysian", label: "I'm Malaysian" }, { value: "international", label: "I'm an international student" }],
    },
    {
      id: "budget", title: "What can you spend on fees?", help: "A rough idea is enough. Living costs come on top.",
      options: [
        { value: "1", label: "Keep it low", hint: "Often public universities and not-for-profit private ones" },
        { value: "2", label: "Middle", hint: "Most private universities" },
        { value: "3", label: "Higher is fine", hint: "Foreign branch campuses and top private universities" },
        { value: ANY, label: "Not sure yet" },
      ],
    },
    {
      id: "region", title: "Where in Malaysia would you like to live?", help: "Cities have more choice. Smaller towns usually cost less to live in.",
      options: [...REGIONS.map((r) => ({ value: r.id, label: r.label })), { value: ANY, label: "Anywhere is fine" }],
    },
    {
      id: "type", title: "What kind of university?", help: "Foreign branch campuses give the same degree as the main university abroad.",
      options: [...Object.entries(UNI_TYPES).map(([value, t]) => ({ value, label: t.label })), { value: ANY, label: "No preference" }],
    },
  ];
}

export const BUDGET_LABEL = PRICE_TIERS;

/** How many questions the quiz asks (used on the home page). */
export const QUESTION_COUNT = buildQuestions([]).length;
