import type { Metadata } from "next";
import type { ReactNode } from "react";
import { experience } from "@/data/experience";
import { resume } from "@/data/resume";
import { site, socials } from "@/data/site";

export const metadata: Metadata = { title: "Resume", robots: { index: false } };

const plainUrl = (url: string) => url.replace(/^https:\/\/(www\.)?|\/$/g, "");

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-[1.35em]">
      <h2 className="mb-[0.55em] break-after-avoid border-b border-neutral-300 pb-[0.2em] text-[1.2em] font-semibold text-[#2447c4]">{title}</h2>
      {children}
    </section>
  );
}

function Entry({ title, detail, period, points }: { title: string; detail: ReactNode; period?: string; points: string[] }) {
  return (
    <div className="mb-[0.75em] break-inside-avoid last:mb-0">
      <h3 className="flex justify-between gap-4">
        <span>
          <span className="font-semibold">{title}</span>, {detail}
        </span>
        {period && <span className="shrink-0 text-neutral-600">{period}</span>}
      </h3>
      <ul className="mt-[0.15em] list-disc pl-[1.4em]">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Printable resume. One column and plain text, so hiring software can read it.
 * To refresh the PDF: open /resume, print, "Save as PDF", and save it over
 * public/Roshan-Bajgain-Resume.pdf.
 */
export default function ResumePage() {
  const visible = experience.filter((entry) => !entry.draft);
  const isStudy = (kind: string) => kind === "Education" || kind === "Certification";
  const list = (entries: typeof visible) =>
    entries.map((entry) => (
      <Entry key={entry.role} title={entry.role} detail={entry.organization} period={entry.period} points={entry.responsibilities} />
    ));

  return (
    <main className="min-h-svh bg-white text-neutral-900 [color-scheme:light] print:min-h-0">
      <div className="mx-auto max-w-[48rem] px-6 py-12 text-[13.5px] leading-[1.45] print:max-w-none print:p-0 print:leading-[1.4] print:text-[11.3px]">
        <h1 className="text-[2.3em] leading-tight font-semibold tracking-tight">{site.name}</h1>
        <p className="text-[1.2em] text-neutral-600">{resume.title}</p>
        <p className="mt-[0.6em] flex flex-wrap gap-x-[1.3em] text-neutral-700">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:${resume.phone.replace(/\s/g, "")}`}>{resume.phone}</a>
          {socials.map((social) => (
            <a key={social.id} href={social.url}>{plainUrl(social.url)}</a>
          ))}
          <span>{site.location}</span>
        </p>

        <Section title="Summary">
          <p>{resume.summary}</p>
        </Section>
        <Section title="Skills">
          <dl>
            {resume.skills.map((group) => (
              <div key={group.label} className="flex">
                <dt className="w-[6.4em] shrink-0 font-semibold">{group.label}</dt>
                <dd>{group.items}</dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section title="Experience">{list(visible.filter((entry) => !isStudy(entry.kind)))}</Section>
        <Section title="Projects">
          {resume.projects.map((project) => (
            <div key={project.title} className="mb-[0.75em] break-inside-avoid last:mb-0">
              <h3>
                <span className="font-semibold">{project.title}</span>, {project.stack}
              </h3>
              <a href={project.link} className="text-[#2447c4]">{plainUrl(project.link)}</a>
              <ul className="mt-[0.15em] list-disc pl-[1.4em]">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
        <Section title="Education">{list(visible.filter((entry) => isStudy(entry.kind)))}</Section>
      </div>
    </main>
  );
}
