import { moreProjects, projects } from "@/data/projects";
import type { SkillName } from "@/data/skills";

/** Finds the projects that list a skill, so Skills can show proof instead of percentages. */
export function projectsUsing(skill: SkillName, limit = 2): string[] {
  return [...projects, ...moreProjects]
    .filter((project) => project.stack.includes(skill))
    .slice(0, limit)
    .map((project) => project.shortName);
}
