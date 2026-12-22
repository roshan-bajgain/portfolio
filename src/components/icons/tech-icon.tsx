import {
  siCss, siDjango, siExpress, siFigma, siGit, siGithub, siHtml5, siJavascript, siMongodb, siMysql, siNextdotjs,
  siNodedotjs, siPostgresql, siPostman, siPython, siReact, siRedux, siRubyonrails, siTailwindcss, siTypescript,
} from "simple-icons";
import type { SkillName } from "@/data/skills";
import { cn } from "@/lib/utils";

type Icon = { path: string; hex: string; viewBox?: string };

const icons: Record<SkillName, Icon> = {
  HTML5: siHtml5,
  CSS3: siCss,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  "React.js": siReact,
  "Next.js": siNextdotjs,
  Redux: siRedux,
  "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  Python: siPython,
  Django: siDjango,
  "Ruby on Rails": siRubyonrails,
  "REST APIs": {
    hex: "4F7CFF",
    path: "M8 3a4 4 0 0 0-4 4v2.5A1.5 1.5 0 0 1 2.500 11H2v2h.5A1.500 1.500 0 0 1 4 14.500V17a4 4 0 0 0 4 4h1v-2H8a2 2 0 0 1-2-2v-2.500A3.500 3.500 0 0 0 4.500 12 3.500 3.500 0 0 0 6 9.500V7a2 2 0 0 1 2-2h1V3H8Zm8 0a4 4 0 0 1 4 4v2.500a1.500 1.500 0 0 0 1.500 1.500h.5v2h-.5a1.500 1.500 0 0 0-1.500 1.500V17a4 4 0 0 1-4 4h-1v-2h1a2 2 0 0 0 2-2v-2.500a3.500 3.500 0 0 1 1.500-2.500A3.500 3.500 0 0 1 18 9.500V7a2 2 0 0 0-2-2h-1V3h1Zm-6.500 8h1.500v2H9.500v-2Zm3.500 0h1.500v2H13v-2Z",
  },
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  MongoDB: siMongodb,
  Git: siGit,
  GitHub: siGithub,
  "VS Code": {
    hex: "007ACC",
    viewBox: "0 0 128 128",
    path: "M90.767 127.126a7.968 7.968 0 0 0 6.35-.244l26.353-12.681a8 8 0 0 0 4.53-7.209V21.009a8 8 0 0 0-4.53-7.21L97.117 1.12a7.97 7.97 0 0 0-9.093 1.548l-50.45 46.026L15.6 32.013a5.328 5.328 0 0 0-6.807.302l-7.048 6.411a5.335 5.335 0 0 0-.006 7.888L20.796 64 1.74 81.387a5.336 5.336 0 0 0 .006 7.887l7.048 6.411a5.327 5.327 0 0 0 6.807.303l21.974-16.68 50.45 46.025a7.96 7.96 0 0 0 2.743 1.793Zm5.252-92.183L57.74 64l38.28 29.058V34.943Z",
  },
  Postman: siPostman,
  Figma: siFigma,
};

/** Black logos would vanish on the dark theme, so those use the text colour. */
const isBlack = (hex: string) => /^[01]/.test(hex) && /^(0{6}|0A0A0A|181717)$/i.test(hex);

/** Monochrome by default. Turns to the brand colour when a parent with class "group" is hovered. */
export function TechIcon({ name, className }: { name: SkillName; className?: string }) {
  const { path, hex, viewBox = "0 0 24 24" } = icons[name];
  return (
    <svg
      viewBox={viewBox}
      aria-hidden="true"
      style={{ "--brand": isBlack(hex) ? "var(--fg)" : `#${hex}` } as React.CSSProperties}
      className={cn("size-5 shrink-0 fill-current transition-colors duration-300 group-hover:text-[var(--brand)]", className)}
    >
      <path fillRule="evenodd" d={path} />
    </svg>
  );
}
