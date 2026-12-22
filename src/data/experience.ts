export type TimelineEntry = {
  kind: "Development" | "Technical support" | "Mentoring" | "Internship" | "Education" | "Certification";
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
    kind: "Internship",
    role: "Full-Stack Developer Intern",
    organization: "Quintpros Technology, remote",
    period: "Jan 2026 – Apr 2026",
    responsibilities: [
      "Built responsive pages and reusable React components for an e-commerce site.",
      "Developed basic REST APIs and connected them to the React front end.",
      "Learned Django on the job and worked across the front end and back end.",
    ],
    technologies: ["React.js", "Django", "REST APIs"],
  },
  {
    kind: "Technical support",
    role: "Technical Support Engineer, Code Reviewer",
    organization: "Microverse, remote",
    period: "Mar 2022 – Jul 2022",
    responsibilities: [
      "Held weekly code reviews with junior web developers.",
      "Wrote and documented coding standards for the team.",
    ],
    technologies: ["JavaScript", "React.js", "Git", "GitHub"],
  },
  {
    kind: "Mentoring",
    role: "Volunteer Mentor",
    organization: "Microverse, remote",
    period: "Jan 2022 – Apr 2022",
    responsibilities: ["Mentored 3 junior web developers through code reviews and technical support."],
    technologies: [],
  },
  {
    kind: "Education",
    role: "Bachelor in Computer Applications (BCA)",
    organization: "Vedas Campus",
    period: "Jan 2022 – Nov 2026",
    responsibilities: ["Four-year degree in information technology and computer applications."],
    technologies: [],
  },
  {
    kind: "Education",
    role: "Full-Stack Web Development Program",
    organization: "Microverse, full-time and remote",
    period: "Oct 2021 – Jul 2022",
    responsibilities: [
      "Completed 1,300+ hours of algorithms, data structures and full-stack development.",
      "Practised remote pair programming, Git flow and daily stand-ups with an international team.",
    ],
    technologies: ["Ruby on Rails", "JavaScript", "React.js", "Redux"],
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
