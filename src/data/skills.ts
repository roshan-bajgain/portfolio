/** Icons are matched by name in components/icons/tech-icon.tsx. */
export const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    summary: "Interfaces that hold up on any screen.",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Redux", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    summary: "The logic and endpoints behind them.",
    skills: ["Node.js", "Express.js", "Python", "Django", "Ruby on Rails", "REST APIs"],
  },
  {
    id: "database",
    title: "Database",
    summary: "Relational and document storage.",
    skills: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    id: "tools",
    title: "Tools",
    summary: "What I plan, build and test with.",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Figma"],
  },
] as const;

export type SkillName = (typeof skillGroups)[number]["skills"][number];
export const allSkills: SkillName[] = skillGroups.flatMap((group) => [...group.skills]);
