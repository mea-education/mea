/** All the question and checklist wording on the home page. Edit it here. */

export type Question = { who: string; question: string; answer: string };

const STUDENT = "A student asks";
const PARENT = "A parent asks";

export const QUESTIONS: Question[] = [
  { who: STUDENT, question: "Which course should I pick?", answer: "Start with what you enjoy and what you're already good at. Then look at the entry rules and the full cost. You'll be studying it for years, so don't pick it for the university's name." },
  { who: PARENT, question: "Is it safe?", answer: "It's a fair question, and a quick yes isn't a real answer. Look at the city, the campus and the housing separately. Ask who your child can call at night." },
  { who: STUDENT, question: "Can I afford it?", answer: "Add up everything: tuition, rent, food, travel, insurance and the visa. If the total doesn't work, it's much better to find out now." },
  { who: PARENT, question: "What will it really cost?", answer: "More than the tuition fee, so ask about rent, food, insurance, deposits and flights too. Get every fee in writing before you pay anything." },
  { who: STUDENT, question: "When should I apply?", answer: "Earlier than you think. Every university has its own dates, so check its official page. Then count backwards and leave extra time for papers." },
  { who: PARENT, question: "Who helps if things go wrong?", answer: "Before the flight, save three contacts: the university's international office, the housing office and your embassy. Keep a copy at home as well." },
  { who: STUDENT, question: "Where will I live?", answer: "Look at campus housing first, then compare it with rooms nearby. Please don't pay a deposit on a place nobody has seen." },
  { who: STUDENT, question: "Is my English good enough?", answer: "It depends on the university, because each one sets its own level. Check the course page, then ask which tests they accept." },
  { who: PARENT, question: "Will they be lonely?", answer: "Maybe for a while, and that's normal. Agree on a weekly call before they leave. Joining a club early helps a lot too." },
  { who: STUDENT, question: "What if I change my mind?", answer: "People do. Ask about the transfer and refund rules before you pay, and get the answer in writing." },
];

/** Ticks are saved by id. Change the text freely, but keep each id the same. */
export const STEPS = [
  { title: "The course", line: "Sort this first. Everything else depends on it.", items: [{ id: "pick-courses", text: "Pick two or three courses you'd actually enjoy" }, { id: "entry-rules", text: "Read the entry rules on each official page" }, { id: "degree-recognised", text: "Check the degree is recognised where you want to work" }] },
  { title: "The money", line: "Sit down together for this one.", items: [{ id: "total-cost", text: "Add up tuition, rent, food, travel and insurance" }, { id: "who-pays", text: "Agree who pays for what" }, { id: "surprise-fund", text: "Keep some aside for surprises" }] },
  { title: "The papers", line: "It's dull, but this is where delays happen.", items: [{ id: "passport-valid", text: "Check how long your passport is valid" }, { id: "certificates", text: "Collect your certificates and transcripts" }, { id: "visa-steps", text: "Read the current visa steps on the official site" }] },
];
