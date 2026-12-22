import { TechIcon } from "@/components/icons/tech-icon";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { type SkillName, skillGroups } from "@/data/skills";
import { projectsUsing } from "@/lib/evidence";
import { cn } from "@/lib/utils";

const spans: Record<string, string> = {
  frontend: "lg:row-span-2",
  tools: "lg:col-span-2",
};

/** Short groups sit in one row on wide screens. */
const lists: Record<string, string> = {
  backend: "xl:grid-cols-3 xl:gap-x-5",
  database: "xl:grid-cols-3 xl:gap-x-5",
  tools: "lg:grid-cols-5",
};

function SkillRow({ name }: { name: SkillName }) {
  const usedIn = projectsUsing(name);
  return (
    <li className="group flex items-center gap-3 border-t border-line py-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-raised transition-transform duration-300 group-hover:-translate-y-0.5">
        <TechIcon name={name} />
      </span>
      <span className="min-w-0">
        <span className="block leading-snug">{name}</span>
        {usedIn.length > 0 && <span className="block text-sm leading-snug text-muted">{usedIn.join(", ")}</span>}
      </span>
    </li>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="shell">
        <SectionHeading title="Technical skills">
          The names under a skill are projects where I used it. Their code is linked below.
        </SectionHeading>
        <div className="grid gap-4 lg:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.id}
              delay={(index % 2) * 0.08}
              className={cn("rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-8", spans[group.id])}
            >
              <h3 className="text-2xl tracking-tight">{group.title}</h3>
              <p className="mt-1 mb-6 text-muted">{group.summary}</p>
              <ul className={cn("grid gap-x-8 sm:grid-cols-2", lists[group.id])}>
                {group.skills.map((name) => (
                  <SkillRow key={name} name={name} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
