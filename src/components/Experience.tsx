"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData } from "@/data/portfolioData";
import { Briefcase, GraduationCap, MapPin, Award } from "lucide-react";

export function Experience() {
  const { t } = useTranslation();

  return (
    <section id="experience" className="py-28 px-6 bg-background transition-colors duration-300 border-b border-border">
      <div className="mx-auto max-w-6xl w-full space-y-16">
        
        {/* Section Header */}
        <div className="border-b border-border/60 pb-6">
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground tracking-tight select-none">
            {t.sections.experience}
          </h2>
        </div>

        {/* Work Experience Table (CV Ledger) */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest font-bold">
            <Briefcase className="w-4 h-4" />
            <span>Professional Experience</span>
          </div>

          <div className="border-t border-border/60 divide-y divide-border/40">
            {portfolioData.experience.map((exp, index) => (
              <div 
                key={index} 
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-10 items-start hover:bg-card/[0.15] transition-all duration-300 px-6 -mx-6 group"
              >
                {/* Column 1: Duration/Timeframe (takes 3 cols) */}
                <div className="lg:col-span-3 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm uppercase tracking-widest text-primary font-bold">
                      {exp.duration}
                    </span>
                    {exp.isCurrent && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shadow-xs">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Current
                      </span>
                    )}
                  </div>
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-muted font-bold">
                    {exp.isCurrent ? "Current Organization" : "Employment Period"}
                  </span>
                </div>
                
                {/* Column 2: Role & Employer (takes 4 cols) */}
                <div className="lg:col-span-4 space-y-2">
                  <div className="inline-flex items-center gap-2">
                    <div className="inline-flex items-center gap-1.5 text-primary/80 font-mono text-[9px] uppercase tracking-widest font-bold">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>{index === 0 ? "Full-Time Role" : "Summer Internship"}</span>
                    </div>
                    {exp.isCurrent && (
                      <span className="inline-flex items-center text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20">
                        Current
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
                      {exp.role}
                    </h3>
                    <p className="font-sans text-sm font-semibold text-muted mt-0.5">
                      {exp.company}
                    </p>
                    {exp.location && (
                      <p className="inline-flex items-center gap-1 font-sans text-xs text-muted/80 mt-1">
                        <MapPin className="w-3 h-3 text-primary/70" />
                        <span>{exp.location}</span>
                      </p>
                    )}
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

        {/* Education & Academic Background */}
        <div className="space-y-6 pt-10 border-t border-border/60">
          <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest font-bold">
            <GraduationCap className="w-4 h-4" />
            <span>Education & Academic Background</span>
          </div>

          <div className="border-t border-border/60 divide-y divide-border/40">
            {portfolioData.education?.map((edu, index) => (
              <div 
                key={index} 
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-10 items-start hover:bg-card/[0.15] transition-all duration-300 px-6 -mx-6 group"
              >
                {/* Column 1: Duration/Timeframe (takes 3 cols) */}
                <div className="lg:col-span-3 space-y-1">
                  <span className="font-mono text-sm uppercase tracking-widest text-primary font-bold">
                    {edu.duration}
                  </span>
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-muted font-bold">
                    Academic Year
                  </span>
                </div>
                
                {/* Column 2: Degree & Institution (takes 4 cols) */}
                <div className="lg:col-span-4 space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-primary/80 font-mono text-[9px] uppercase tracking-widest font-bold">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>{edu.score ? `Score: ${edu.score}` : "Graduated"}</span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
                      {edu.degree}
                    </h3>
                    <p className="font-sans text-sm font-semibold text-muted mt-0.5">
                      {edu.institution}
                    </p>
                    {edu.location && (
                      <p className="inline-flex items-center gap-1 font-sans text-xs text-muted/80 mt-1">
                        <MapPin className="w-3 h-3 text-primary/70" />
                        <span>{edu.location}</span>
                      </p>
                    )}
                    {edu.honors && (
                      <p className="inline-flex items-center gap-1 font-sans text-xs text-primary/90 font-medium mt-1">
                        <Award className="w-3 h-3" />
                        <span>{edu.honors}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Column 3: Description / Details (takes 5 cols) */}
                <div className="lg:col-span-5 text-base text-muted font-light leading-relaxed">
                  {edu.details || "Academic coursework with emphasis on computer science fundamentals and engineering principles."}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

