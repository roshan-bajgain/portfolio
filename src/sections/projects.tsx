import { ArrowUpRight, Check } from "lucide-react";
import { GitHubIcon } from "@/components/icons/brand-icons";
import { Reveal } from "@/components/motion/reveal";
import { ProjectGallery } from "@/components/project-gallery";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { moreProjects, type Project, projects } from "@/data/projects";
import { cn } from "@/lib/utils";

function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {project.liveUrl && (
        <ButtonLink href={project.liveUrl} external aria-label={`Live demo of ${project.title} (opens in a new tab)`}>
          Live demo
          <ArrowUpRight />
        </ButtonLink>
      )}
      {project.repos.map((repo) => (
        <ButtonLink key={repo.url} href={repo.url} external variant="outline" aria-label={`${repo.label} of ${project.title} on GitHub (opens in a new tab)`}>
          <GitHubIcon />
          {repo.label}
        </ButtonLink>
      ))}
    </div>
  );
}

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const first = index === 0;
  const flipped = index % 2 === 1;

  const features = (
    <ul className="space-y-2.5">
      {project.features.map((feature) => (
        <li key={feature} className="flex gap-3">
          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent-text" />
          {feature}
        </li>
      ))}
    </ul>
  );
  const stack = (
    <ul aria-label="Technology stack" className="flex flex-wrap gap-2">
      {project.stack.map((name) => (
        <Badge key={name}>{name}</Badge>
      ))}
    </ul>
  );
  const title = <h3 className="text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-[1.1] tracking-[-0.03em]">{project.title}</h3>;

  /* The first project gets the full width: large picture, then details in two columns. */
  if (first) {
    return (
      <article className="group/project">
        <Reveal>
          <ProjectGallery images={project.images} title={project.title} sizes="(min-width: 80rem) 72rem, 94vw" />
        </Reveal>
        <div className="mt-8 grid gap-x-16 gap-y-8 lg:grid-cols-2">
          <Reveal>
            {title}
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-muted">{project.description}</p>
            <ProjectActions project={project} />
          </Reveal>
          <Reveal delay={0.1} className="space-y-7">
            {features}
            {project.role && <p className="max-w-[56ch] leading-relaxed text-muted">{project.role}</p>}
            {stack}
          </Reveal>
        </div>
      </article>
    );
  }

  return (
    <article className="group/project grid items-center gap-x-14 gap-y-8 lg:grid-cols-12">
      <Reveal className={cn("lg:col-span-7", flipped && "lg:order-2")}>
        <ProjectGallery images={project.images} title={project.title} sizes="(min-width: 80rem) 42rem, (min-width: 64rem) 56vw, 94vw" />
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-5">
        {title}
        <p className="mt-4 mb-6 text-lg leading-relaxed text-muted">{project.description}</p>
        {features}
        {project.role && <p className="mt-5 text-muted">{project.role}</p>}
        <div className="mt-6">{stack}</div>
        <ProjectActions project={project} />
      </Reveal>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="shell">
        <SectionHeading title="Featured projects">Screens show demo data.</SectionHeading>
        <div className="space-y-28 sm:space-y-36">
          {projects.map((project, index) => (
            <FeaturedProject key={project.slug} project={project} index={index} />
          ))}
        </div>

        <div className="mt-28 sm:mt-36">
          <Reveal>
            <h3 className="mb-6 text-2xl tracking-tight">More projects</h3>
          </Reveal>
          <ul className="border-b border-line">
            {moreProjects.map((project) => (
              <Reveal as="li" key={project.slug} className="border-t border-line">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group -mx-3 grid items-baseline gap-x-8 gap-y-1 rounded-xl px-3 py-5 transition-colors hover:bg-surface sm:grid-cols-[1fr_1.6fr_1fr_auto]"
                >
                  <span className="text-lg">{project.title}</span>
                  <span className="text-muted">{project.description}</span>
                  <span className="text-[0.95rem] text-muted">{project.stack.join(", ")}</span>
                  <ArrowUpRight aria-hidden="true" className="hidden size-5 self-center text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg sm:block" />
                  <span className="sr-only">(opens GitHub in a new tab)</span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
