import { GitHubStreak } from "@/components/github-streak";
import { Reveal } from "@/components/motion/reveal";
import { about } from "@/data/about";

export function About() {
  return (
    <section id="about" aria-label="About me" className="pt-24 pb-20 sm:pt-36 sm:pb-28">
      <div className="shell grid gap-x-16 gap-y-14 lg:grid-cols-[1.75fr_1fr]">
        <Reveal>
          <h2 className="text-lg text-muted">About me</h2>
          <p className="mt-5 text-[clamp(1.75rem,1.2rem+2vw,2.9rem)] leading-[1.16] tracking-[-0.03em] text-balance">{about.statement}</p>
        </Reveal>

        <Reveal delay={0.1} className="self-end">
          <dl className="rounded-2xl border border-line bg-surface px-6 py-2">
            {about.facts.map((fact) => (
              <div key={fact.label} className="border-b border-line py-4 last:border-0">
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="mt-0.5">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="grid gap-x-12 gap-y-10 border-t border-line pt-12 md:grid-cols-3 lg:col-span-2">
          {about.paragraphs.map((block, index) => (
            <Reveal key={block.title} delay={index * 0.08}>
              <h3 className="text-xl tracking-tight">{block.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{block.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="lg:col-span-2">
          <GitHubStreak />
        </Reveal>
      </div>
    </section>
  );
}
