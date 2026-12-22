import { Reveal } from "@/components/motion/reveal";
import { Timeline } from "@/components/motion/timeline";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="shell grid gap-x-16 lg:grid-cols-[1fr_1.75fr]">
        <SectionHeading title="Experience and education" className="lg:sticky lg:top-28 lg:self-start" />
        <Timeline>
          {experience.map((entry) => (
            <Reveal as="li" key={`${entry.kind}-${entry.role}`} className="relative pb-14 pl-9 last:pb-0 sm:pl-12">
              <span aria-hidden="true" className="absolute top-2 left-0 size-[11px] rounded-full border-2 border-accent-text bg-bg" />
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.95rem] text-muted">
                {entry.kind}
                {entry.period && <span className="tabular-nums">{entry.period}</span>}
                {entry.draft && <span className="rounded-md bg-accent-soft px-2 py-0.5 text-sm text-accent-text">Draft, hidden on the live site</span>}
              </p>
              <h3 className="mt-1.5 text-2xl tracking-tight">{entry.role}</h3>
              <p className="mt-0.5 text-lg text-muted">{entry.organization}</p>
              <ul className="mt-4 max-w-[62ch] list-disc space-y-1.5 pl-5 leading-relaxed text-fg/85 marker:text-muted">
                {entry.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {entry.technologies.length > 0 && (
                <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                  {entry.technologies.map((name) => (
                    <Badge key={name}>{name}</Badge>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
