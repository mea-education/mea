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

/** The "Common questions" list. Different from the questions in the hero box, so nothing repeats. */
export type Faq = { question: string; answer: string };

export const FAQS: Faq[] = [
  { question: "What is the difference between public, private and branch campus universities?", answer: "Public universities are funded by the government and usually cost less. Private universities are run independently and often offer more intakes and industry links. Branch campuses are Malaysian campuses of foreign universities, and their degrees usually come from the home university. Each can be the right choice, depending on your course and budget." },
  { question: "Are degrees from Malaysian universities recognised?", answer: "Check that the program is accredited by the Malaysian Qualifications Agency (MQA) and listed on the Malaysian Qualifications Register. If you plan to work in another country, or in a regulated field such as medicine, law or engineering, also check that country's or that profession's rules." },
  { question: "What is a foundation year, and do I need one?", answer: "A foundation program is a pre-university year that prepares you for a bachelor's degree. Whether you need one depends on the qualifications you already have and on the course. Each university's entry rules say which results let you go straight into year one." },
  { question: "When are the intakes?", answer: "Many universities have more than one intake a year, but the dates differ by university and by course. Check the official page for the course you want, then plan your application, papers and visa backwards from that date." },
  { question: "How does the student visa work?", answer: "For international students, the university usually starts the student pass application through Education Malaysia Global Services (EMGS) after you accept your offer. The steps and fees change from time to time, so always follow the current guidance on the official EMGS website." },
  { question: "How do I compare the real cost of universities?", answer: "Ask each university for its full fee schedule for the whole course, not only the first year. Then add housing, food, transport, insurance, visa costs and flights. Our cost guide on each university page is only a rough comparison, not a fee." },
  { question: "How does Find your uni work?", answer: "You answer six quick questions about your course, level, budget, region and the type of university you prefer. We then show universities worth a closer look, with the reasons for each. Your answers stay in your browser unless you choose to send them to us." },
  { question: "What happens after I book a consultation?", answer: "An adviser reads your request and replies by email or WhatsApp. We'll ask a few questions about your plans, then talk you through your options. We will never promise you a place, a visa, a scholarship or a job." },
];

/** Ticks are saved by id. Change the text freely, but keep each id the same. */
export const STEPS = [
  { title: "The course", line: "Sort this first. Everything else depends on it.", items: [{ id: "pick-courses", text: "Pick two or three courses you'd actually enjoy" }, { id: "entry-rules", text: "Read the entry rules on each official page" }, { id: "degree-recognised", text: "Check the degree is recognised where you want to work" }] },
  { title: "The money", line: "Sit down together for this one.", items: [{ id: "total-cost", text: "Add up tuition, rent, food, travel and insurance" }, { id: "who-pays", text: "Agree who pays for what" }, { id: "surprise-fund", text: "Keep some aside for surprises" }] },
  { title: "The papers", line: "This is where most delays happen.", items: [{ id: "passport-valid", text: "Check how long your passport is valid" }, { id: "certificates", text: "Collect your certificates and transcripts" }, { id: "visa-steps", text: "Read the current visa steps on the official site" }] },
];
