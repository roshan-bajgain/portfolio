import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="shell">
        <SectionHeading title="What I do" />
        {/* One panel split by hairlines: the 1px gaps let the line colour show through. */}
        <Reveal>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ title, text, icon: Icon }) => (
              <li key={title} className="group bg-bg">
                <div className="h-full p-7 transition-colors duration-300 group-hover:bg-surface sm:p-9">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="size-7 text-accent-text transition-transform duration-300 group-hover:-translate-y-1" />
                  <h3 className="mt-8 text-xl tracking-tight">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
