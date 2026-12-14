export const navigation = [
  { label: "Home", href: "/#top" },
  { label: "Tutors", href: "/tutors" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export const subjectHrefs: Record<string, string> = {
  Mathematics: "/subjects/mathematics",
  Science: "/subjects/science",
  English: "/subjects/english",
  Physics: "/subjects/physics",
  Chemistry: "/subjects/chemistry",
  Biology: "/subjects/biology",
  Hindi: "/subjects/hindi",
  "General Knowledge": "/subjects/gk",
  "Computer Science": "/subjects/computer",
  "Coding & Programming": "/subjects/coding",
  "Social Studies": "/subjects/social-studies",
  Economics: "/subjects/economics",
  "Business Studies": "/subjects/business-studies",
  Languages: "/subjects/languages",
};

export const subjects = Object.keys(subjectHrefs);

export const classLinks = Array.from({ length: 12 }, (_, index) => ({
  label: `Class ${index + 1}`,
  href: `/classes/class-${index + 1}`,
}));
