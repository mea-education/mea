/** Site-wide settings. Values from the environment are set in .env.local (see .env.example). */
export const SITE = {
  name: "Malaysia Education Advisory",
  shortName: "MEA",
  description: "Clear, honest advice on studying in Malaysia, for students and their parents.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  whatsappLink: process.env.NEXT_PUBLIC_CONTACT_LINK ?? "",
};

/** Header links go to sections of the home page. */
export const NAV = [
  { id: "who", label: "About" },
  { id: "programs", label: "Programs" },
  { id: "universities", label: "Universities" },
  { id: "find", label: "Find your uni" },
  { id: "faq", label: "Questions" },
];
