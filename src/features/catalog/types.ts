export const LEVELS = [
  { id: "foundation", label: "Foundation" },
  { id: "diploma", label: "Diploma" },
  { id: "bachelor", label: "Bachelor's degree" },
  { id: "master", label: "Master's degree" },
  { id: "phd", label: "PhD" },
] as const;
export type Level = (typeof LEVELS)[number]["id"];
export const levelLabel = (id: string) => LEVELS.find((l) => l.id === id)?.label ?? id;

export const UNI_TYPES = {
  public: { label: "Public university", plural: "Public universities", short: "Public" },
  private: { label: "Private university", plural: "Private universities", short: "Private" },
  branch_campus: { label: "Foreign branch campus", plural: "Foreign branch campuses", short: "Branch campus" },
} as const;
export type UniType = keyof typeof UNI_TYPES;

/** Rough cost guide for a typical bachelor's degree. Not a fee. */
export const PRICE_TIERS = { 1: "Lower", 2: "Middle", 3: "Higher" } as const;
export type PriceTier = keyof typeof PRICE_TIERS;

export const REGIONS = [
  { id: "central", label: "Kuala Lumpur, Selangor and nearby", short: "KL & Selangor", states: ["Kuala Lumpur", "Selangor", "Putrajaya", "Negeri Sembilan"] },
  { id: "north", label: "Northern region", states: ["Penang", "Kedah", "Perlis", "Perak"] },
  { id: "south", label: "Southern region", states: ["Johor", "Melaka"] },
  { id: "east-coast", label: "East Coast", states: ["Pahang", "Terengganu", "Kelantan"] },
  { id: "borneo", label: "Sabah and Sarawak", states: ["Sabah", "Sarawak", "Labuan"] },
] as const;
export type RegionId = (typeof REGIONS)[number]["id"];
export const regionOf = (state: string | null) => REGIONS.find((r) => (r.states as readonly string[]).includes(state ?? ""))?.id ?? null;

export type University = {
  id: string;
  slug: string;
  name: string;
  short_name: string | null;
  type: UniType;
  city: string | null;
  state: string | null;
  founded: number | null;
  website: string | null;
  summary: string | null;
  highlights: string[];
  intakes: string[];
  price_tier: PriceTier | null;
  accepts_international_undergrad: boolean;
  featured: boolean;
  source_url: string | null;
  last_checked: string | null;
};

export type Program = {
  id: string;
  slug: string;
  name: string;
  summary: string | null;
  description: string | null;
  careers: string[];
  levels: Level[];
  duration_note: string | null;
  featured: boolean;
  sort_order: number;
};

export type Offering = { university_id: string; program_id: string; levels: Level[]; notes: string | null };

export type Catalog = { universities: University[]; programs: Program[]; offerings: Offering[] };
