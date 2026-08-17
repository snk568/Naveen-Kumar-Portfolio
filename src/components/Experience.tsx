"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData } from "@/data/portfolioData";
import { Briefcase } from "lucide-react";

export function Experience() {
  const { t } = useTranslation();

  return (
    <section id="experience" className="py-28 px-6 bg-background transition-colors duration-300 border-b border-border">
      <div className="mx-auto max-w-6xl w-full space-y-20">
        
        {/* Section Header */}
        <div className="border-b border-border/60 pb-6">
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground tracking-tight select-none">
            {t.sections.experience}
          </h2>
        </div>

        {/* CV Ledger Table (Grid format) */}
        <div className="border-t border-border/60 divide-y divide-border/40">
          {portfolioData.experience.map((exp, index) => (
            <div 
              key={index} 
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 items-start hover:bg-card/[0.15] transition-all duration-300 px-6 -mx-6 group"
            >
              {/* Column 1: Duration/Timeframe (takes 3 cols) */}
              <div className="lg:col-span-3 space-y-1">
                <span className="font-mono text-sm uppercase tracking-widest text-primary font-bold">
                  {exp.duration}
                </span>
                <span className="block font-mono text-[9px] uppercase tracking-wider text-muted font-bold">
                  Employment Period
                </span>
              </div>
              
              {/* Column 2: Role & Employer (takes 4 cols) */}
              <div className="lg:col-span-4 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-primary/80 font-mono text-[9px] uppercase tracking-widest font-bold">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Full-Time Role</span>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
                    {exp.role}
                  </h3>
                  <p className="font-sans text-sm font-semibold text-muted mt-0.5">
                    {exp.company}
                  </p>
                </div>
              </div>

              {/* Column 3: Description of Responsibilities (takes 5 cols) */}
              <div className="lg:col-span-5 text-base text-muted font-light leading-relaxed">
                {exp.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
