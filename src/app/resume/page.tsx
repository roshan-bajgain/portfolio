import type { Metadata } from "next";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { site, socials } from "@/data/site";
import { skillGroups } from "@/data/skills";

export const metadata: Metadata = { title: "Resume", robots: { index: false } };

const heading = "mt-5 mb-2 break-after-avoid border-b border-neutral-300 pb-1 text-[15px] font-semibold";

/**
 * Printable resume built from the same data files as the site.
 * To refresh the PDF: open /resume, print, "Save as PDF", and save it over
 * public/Roshan-Bajgain-Resume.pdf.
 */
export default function ResumePage() {
  return (
    <main className="min-h-svh bg-white print:min-h-0 text-neutral-900 [color-scheme:light]">
      <div className="mx-auto max-w-[46rem] px-6 py-12 text-[13px] leading-[1.5] print:max-w-none print:p-0 print:text-[11.5px] print:leading-[1.42]">
        <h1 className="text-[28px] leading-tight font-semibold tracking-tight">{site.name}</h1>
        <p className="text-[15px] text-neutral-600">Full-Stack Developer, React.js and Next.js</p>
        <p className="mt-2 flex flex-wrap gap-x-4 text-neutral-700">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {socials.map((social) => (
            <a key={social.id} href={social.url}>{social.url.replace(/^https:\/\/(www\.)?|\/$/g, "")}</a>
          ))}
          <span>{site.location}</span>
        </p>

        <h2 className={heading}>Summary</h2>
        <p>
          Full-stack developer who builds responsive web applications end to end: React and Next.js interfaces, REST APIs in Node.js, Python and Ruby on
          Rails, and relational and document databases.
        </p>

        <h2 className={heading}>Skills</h2>
        <dl>
          {skillGroups.map((group) => (
            <div key={group.id} className="flex gap-2">
              <dt className="w-20 shrink-0 font-semibold">{group.title}</dt>
              <dd>{group.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>

        <h2 className={heading}>Projects</h2>
        {projects.map((project) => (
          <div key={project.slug} className="mb-2.5 break-inside-avoid">
            <h3 className="font-semibold">{project.title}</h3>
            <p>{project.description} {project.role}</p>
            <ul className="list-disc pl-5">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <p className="text-neutral-600">{project.stack.join(", ")}</p>
            <p className="flex flex-wrap gap-x-4 text-neutral-600">
              {[...(project.liveUrl ? [project.liveUrl] : []), ...project.repos.map((repo) => repo.url)].map((url) => (
                <a key={url} href={url}>{url.replace(/^https:\/\/|\/$/g, "")}</a>
              ))}
            </p>
          </div>
        ))}

        <h2 className={heading}>Experience and education</h2>
        {experience.filter((entry) => !entry.draft).map((entry) => (
          <div key={`${entry.kind}-${entry.role}`} className="mb-2.5 break-inside-avoid">
            <h3 className="flex justify-between gap-4 font-semibold">
              <span>{entry.role}, {entry.organization}</span>
              <span className="font-normal text-neutral-600">{entry.period}</span>
            </h3>
            <ul className="list-disc pl-5">
              {entry.responsibilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </main>
  );
}
