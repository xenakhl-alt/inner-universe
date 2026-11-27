/**
 * Facts the psychologist confirms. Null means the site must show a gap,
 * never an invented biography, price, review, or contact.
 */

export type ServiceId =
  | "anxiety"
  | "esteem"
  | "relations"
  | "burnout"
  | "conflicts"
  | "search"
  | "boundaries";

export type Post = {
  slug: string;
  placeholder: boolean;
  title: string;
  date: string | null;
  body: string[];
};

export type Testimonial = {
  quote: string;
  name: string;
  year: string | null;
};

export type FaqItem = {
  q: string;
  a: string;
  source: "site" | "psychologist";
};

export const profile = {
  name: "Ксения Хлыстова",
  nameLatin: "Ksenia Khlystova",
  roleGivenByBrief: "психолог",
  city: null as string | null,
  email: null as string | null,
  phone: null as string | null,
  telegram: null as string | null,
  instagram: null as string | null,
  whatsapp: null as string | null,
  address: null as string | null,
  hours: null as string | null,
  price: null as string | null,
  duration: null as string | null,
  format: null as string | null,
  sessionLanguages: null as string | null,
  education: [] as string[],
  credentials: [] as string[],
  methods: [] as string[],
  bio: null as string | null,
  approach: null as string | null,
  principlesNote: null as string | null,
  process: [] as string[],
  legalEntity: null as string | null,
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  /** Categories proposed in the brief. They stay drafts until she confirms them. */
  proposedServices: [
    "anxiety",
    "esteem",
    "relations",
    "burnout",
    "conflicts",
    "search",
    "boundaries",
  ] as ServiceId[],
  testimonials: [] as Testimonial[],
  posts: [
    {
      slug: "draft-structure",
      placeholder: true,
      title: "",
      date: null,
      body: [],
    },
  ] as Post[],
  psychologistFaq: [] as { q: string; a: string }[],
};
