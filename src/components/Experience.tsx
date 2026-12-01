import { ArrowDownRight, GraduationCap, MapPin } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData } from "@/data/portfolioData";

export function Experience({ experience }: { experience: string }) {
  const { t } = useTranslation();
  const projectsBySlug = Object.fromEntries(portfolioData.projects.map((p) => [p.slug, p]));

  return (
    <section id="experience" className="border-b border-border bg-background px-6 py-24 md:py-28" aria-labelledby="experience-title">
      <div className="mx-auto w-full max-w-6xl space-y-16">
        <div className="border-b border-border/60 pb-6">
          <h2 id="experience-title" className="font-display text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            {t.sections.experience}
          </h2>
        </div>

        {portfolioData.experience.map((role) => (
          <article key={role.company} className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-2 lg:col-span-3">
              <p className="font-mono text-sm font-bold uppercase tracking-widest text-primary">{role.duration}</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
                {experience}
                {role.isCurrent && (
                  <span className="ml-2 inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    {t.experience.current}
                  </span>
                )}
              </p>
            </div>

            <div className="space-y-8 lg:col-span-9">
              <div className="space-y-2">
                <h3 className="font-display text-3xl font-bold tracking-tight text-foreground">{role.role}</h3>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                  <span className="font-semibold text-foreground">{role.company}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-primary/80" aria-hidden="true" />
                    {role.location}
                  </span>
                </p>
              </div>

              <p className="max-w-3xl text-lg font-light leading-relaxed text-foreground/90">{role.summary}</p>

              <ul className="max-w-3xl space-y-3 border-l-2 border-primary/25 pl-5">
                {role.highlights.map((highlight) => (
                  <li key={highlight} className="text-base font-light leading-relaxed text-muted">
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="space-y-3">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-foreground">
                  {t.experience.projects}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {role.projectSlugs.map((slug) => (
                    <li key={slug}>
                      <a
                        href={`#project-${slug}`}
                        className="group inline-flex items-center gap-1.5 border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                      >
                        {projectsBySlug[slug].title}
                        <ArrowDownRight className="h-3.5 w-3.5 text-muted transition-colors group-hover:text-primary" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}

        <div className="grid grid-cols-1 gap-8 border-t border-border/60 pt-12 lg:grid-cols-12 lg:gap-12">
          <h3 className="flex items-center gap-2 self-start font-mono text-xs font-bold uppercase tracking-widest text-primary lg:col-span-3 lg:pt-1.5">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            {t.sections.education}
          </h3>
          {portfolioData.education.map((edu) => (
            <div key={edu.degree} className="space-y-3 lg:col-span-9">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="font-display text-xl font-bold tracking-tight text-foreground">{edu.degree}</p>
                <p className="font-mono text-xs uppercase tracking-widest text-muted">{edu.duration}</p>
              </div>
              <p className="text-sm text-muted">
                <span className="font-semibold text-foreground">{edu.institution}</span>, {edu.location}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-primary">
                {[edu.score, edu.honors].filter(Boolean).join(" · ")}
              </p>
              {edu.details && <p className="max-w-3xl text-sm font-light leading-relaxed text-muted">{edu.details}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
