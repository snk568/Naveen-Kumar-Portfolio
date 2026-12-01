import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData, type Project } from "@/data/portfolioData";

/** Editorial rhythm: wide / narrow, then narrow / wide. */
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useTranslation();
  return (
    <article
      id={`project-${project.slug}`}
      className={`group flex scroll-mt-24 flex-col justify-between border-t border-border pt-7 transition-colors hover:border-primary/60 ${SPANS[index % SPANS.length]}`}
    >
      <div className="space-y-5">
        <div className="flex items-baseline justify-between gap-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
          <span className="text-primary">{project.context}</span>
          <span className="text-muted" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="font-display text-3xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary md:text-4xl">
          {project.title}
        </h3>

        <p className="text-base font-light leading-relaxed text-foreground/85">{project.summary}</p>

        <div className="space-y-3 pt-2">
          <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-foreground">
            {t.projects.keyContributions}
          </h4>
          <ul className="space-y-2.5 border-l-2 border-primary/20 pl-4 text-sm font-light leading-relaxed text-muted">
            {project.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <ul className="mt-8 flex flex-wrap gap-2 border-t border-border/50 pt-5" aria-label={`${project.title}: ${t.projects.technologies}`}>
        {project.technologies.map((tech) => (
          <li key={tech} className="border border-border bg-background px-2.5 py-1 font-mono text-[10px] text-muted">
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Projects() {
  const { t } = useTranslation();

  return (
    <section id="projects" className="border-b border-border bg-card px-6 py-24 md:py-28" aria-labelledby="projects-title">
      <div className="mx-auto w-full max-w-6xl space-y-16">
        <div className="border-b border-border/60 pb-6">
          <h2 id="projects-title" className="font-display text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            {t.sections.projects}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-12 gap-y-16 lg:grid-cols-12">
          {portfolioData.projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-border/60 pt-10 lg:grid-cols-12 lg:gap-12">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-primary lg:col-span-3">
            {t.sections.alsoBuilt}
          </h3>
          <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:col-span-9">
            {portfolioData.alsoBuilt.map((item) => (
              <li key={item.title} className="space-y-3">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-display text-xl font-bold tracking-tight text-foreground transition-colors hover:text-primary"
                >
                  {item.title}
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                  <span className="sr-only">({t.projects.viewCode})</span>
                </a>
                <p className="text-sm font-light leading-relaxed text-muted">{item.description}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {item.technologies.join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
