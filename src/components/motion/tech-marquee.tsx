import { TechIcon } from "@/components/icons/tech-icon";
import { allSkills } from "@/data/skills";
import { MarqueeTrack } from "./marquee-track";

/** Slow strip of technology names. The full, readable list is in the Skills section. */
export function TechMarquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {allSkills.map((name) => (
        <li key={name} className="group flex items-center gap-2.5 px-6 text-muted">
          <TechIcon name={name} />
          <span className="whitespace-nowrap">{name}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <MarqueeTrack>
      {row(false)}
      {row(true)}
    </MarqueeTrack>
  );
}
