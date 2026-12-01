import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData } from "@/data/portfolioData";

export function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="border-y border-border bg-card px-6 py-24 md:py-28" aria-labelledby="about-title">
      <div className="mx-auto w-full max-w-6xl space-y-16">
        <div className="border-b border-border/60 pb-6">
          <h2 id="about-title" className="font-display text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            {t.sections.about}
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-7">
            {portfolioData.about.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "text-xl font-light leading-relaxed tracking-tight text-foreground md:text-2xl"
                    : "text-base font-light leading-relaxed text-muted"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="space-y-6 lg:col-span-5">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-primary">{t.sections.principles}</h3>
            <div className="divide-y divide-border/60">
              {portfolioData.principles.map((principle) => (
                <div key={principle.title} className="space-y-2 py-5 first:pt-0 last:pb-0">
                  <h4 className="font-display text-lg font-bold tracking-tight text-foreground">{principle.title}</h4>
                  <p className="text-sm font-light leading-relaxed text-muted">{principle.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <figure className="mx-auto max-w-4xl border-y border-border/60 py-12 text-center">
          <blockquote>
            <p className="px-4 font-display text-xl font-light italic leading-relaxed text-foreground md:text-3xl">
              <span className="text-primary" aria-hidden="true">&ldquo;</span>
              {portfolioData.philosophy}
              <span className="text-primary" aria-hidden="true">&rdquo;</span>
            </p>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
