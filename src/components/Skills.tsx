import { Compass } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData } from "@/data/portfolioData";

export function Skills() {
  const { t } = useTranslation();

  return (
    <section id="skills" className="border-b border-border bg-background px-6 py-24 md:py-28" aria-labelledby="skills-title">
      <div className="mx-auto w-full max-w-6xl space-y-16">
        <div className="border-b border-border/60 pb-6">
          <h2 id="skills-title" className="font-display text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            {t.sections.skills}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skills.map((group) => (
            <div key={group.category} className="space-y-4">
              <h3 className="border-b border-border/60 pb-2 font-mono text-xs font-bold uppercase tracking-widest text-primary">
                {group.category}
              </h3>
              <ul className="space-y-2">
                {group.items.map((skill) => (
                  <li key={skill} className="flex items-start gap-2.5 text-sm font-light leading-relaxed text-muted">
                    <span className="mt-[0.6rem] h-1 w-1 shrink-0 bg-primary/50" aria-hidden="true" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 border-t border-border/60 pt-12 lg:grid-cols-12 lg:gap-12">
          <h3 className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-foreground lg:col-span-3">
            <Compass className="h-4 w-4 text-primary" aria-hidden="true" />
            {t.sections.exploring}
          </h3>
          <ul className="flex flex-wrap gap-2 lg:col-span-9">
            {portfolioData.currentlyExploring.map((topic) => (
              <li key={topic} className="border border-border px-3 py-1.5 text-sm font-light text-muted">
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
