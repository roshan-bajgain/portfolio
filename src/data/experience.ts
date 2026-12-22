export type TimelineEntry = {
  kind: "Development" | "Technical support" | "Internship" | "Education" | "Certification";
  role: string;
  organization: string;
  /** For example "Jan 2023 – Jun 2023". Leave out if unknown: the site then shows no date. */
  period?: string;
  responsibilities: string[];
  technologies: string[];
  /**
   * true = a blank for you to fill in. Drafts show while you run `npm run dev`
   * and are hidden on the live site, so visitors never see placeholder text.
   */
  draft?: boolean;
};

const entries: TimelineEntry[] = [
  {
    kind: "Development",
    role: "Full-Stack Developer",
    organization: "Independent and team projects",
    period: "2021 – Present",
    responsibilities: [
      "Built the database, sign-in, APIs and portal screens of a student performance system with a teammate.",
      "Built and deployed the front end and back end of a doctor appointment system.",
      "Built an online shop with a Ruby on Rails API and a React and Redux front end.",
    ],
    technologies: ["React.js", "Next.js", "Node.js", "Python", "Ruby on Rails", "PostgreSQL", "MongoDB"],
  },
  {
    kind: "Internship",
    role: "Your internship role",
    organization: "Company name",
    period: "Start – End",
    responsibilities: ["What you built or were responsible for."],
    technologies: ["Tools you used"],
    draft: true,
  },
  {
    kind: "Technical support",
    role: "Technical Support Engineer",
    organization: "Microverse",
    // period: "Start – End",
    responsibilities: [
      "Gave technical help to junior developers.",
      "Guided them through problems in their own projects.",
    ],
    technologies: ["JavaScript", "React.js", "Ruby on Rails", "Git"],
  },
  {
    kind: "Education",
    role: "Full-stack web development program",
    organization: "Microverse",
    // period: "Start – End",
    responsibilities: ["Practised pair programming, code review and shipping projects with other developers online."],
    technologies: ["JavaScript", "React.js", "Redux", "Ruby on Rails", "PostgreSQL"],
  },
  {
    kind: "Education",
    role: "Your degree",
    organization: "College or university name",
    period: "Start – End",
    responsibilities: ["Main subjects or final-year project."],
    technologies: [],
    draft: true,
  },
  {
    kind: "Certification",
    role: "Certificate name",
    organization: "Issued by",
    period: "Year",
    responsibilities: ["What it covers."],
    technologies: [],
    draft: true,
  },
];

const showDrafts = process.env.NODE_ENV === "development";

export const experience = entries.filter((entry) => showDrafts || !entry.draft);
