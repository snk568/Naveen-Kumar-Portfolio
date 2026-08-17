"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData } from "@/data/portfolioData";
import { ArrowRight, Terminal } from "lucide-react";

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[85vh] flex items-center justify-start py-24 px-6 bg-background transition-colors duration-300">
      {/* Decorative fine architectural grid lines */}
      <div className="absolute inset-0 pointer-events-none grid grid-cols-12 gap-8 max-w-6xl mx-auto px-6 opacity-[0.03] dark:opacity-[0.02]">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="h-full border-l border-foreground" />
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Main typographic info (takes 8 cols on desktop) */}
        <div className="lg:col-span-8 space-y-10 text-left">
          {/* Status Badges Group */}
          <div className="flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-none border border-primary/20 bg-primary/[0.03] text-primary">
              <Terminal className="w-3.5 h-3.5" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold">
                {t.hero.role}
              </span>
            </div>

            {/* Pulsing Availability Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none border border-emerald-500/20 bg-emerald-500/[0.03] text-emerald-600 dark:text-emerald-400">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] font-bold">
                {t.hero.statusOpenToWork}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="font-display font-bold text-5xl sm:text-7xl lg:text-8xl tracking-tighter text-foreground leading-[0.9] select-none">
              {portfolioData.name}
            </h1>
            <p className="font-sans text-xl md:text-2xl text-muted leading-relaxed max-w-2xl font-light tracking-tight">
              {portfolioData.tagline}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-6">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-sans font-medium text-sm tracking-wider uppercase transition-all duration-300 hover:opacity-90 group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              {t.hero.ctaPrimary}
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border bg-transparent text-foreground font-sans font-medium text-sm tracking-wider uppercase transition-all duration-300 hover:bg-card hover:border-foreground/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              {t.hero.ctaResume}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-4 py-3 text-muted hover:text-primary font-sans font-semibold text-sm tracking-wider uppercase transition-all duration-200 focus:outline-none focus:underline"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>

        {/* Asymmetrical side column showing key specs (takes 4 cols on desktop) */}
        <div className="lg:col-span-4 lg:pl-12 border-t lg:border-t-0 lg:border-l border-border/60 pt-12 lg:pt-4 space-y-10 self-center">
          <div className="space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted block">
              Experience
            </span>
            <span className="font-display text-5xl font-bold text-foreground tracking-tight">
              {portfolioData.experience[0].duration}
            </span>
            <span className="font-sans text-sm text-muted block leading-relaxed font-light">
              Developing production services at <strong className="font-medium text-foreground">{portfolioData.experience[0].company}</strong>.
            </span>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted block">
              Engineering Focus
            </span>
            <span className="font-display text-2xl font-bold text-foreground block tracking-tight">
              Clean Architecture
            </span>
            <span className="font-sans text-sm text-muted leading-relaxed font-light">
              Building modular backend systems, scalable databases, and performant web APIs.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
