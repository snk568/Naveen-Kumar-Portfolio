"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData } from "@/data/portfolioData";
import { Compass, ShieldCheck } from "lucide-react";

export function Skills() {
  const { t } = useTranslation();

  return (
    <section id="skills" className="py-28 px-6 bg-background transition-colors duration-300 border-b border-border">
      <div className="mx-auto max-w-6xl w-full space-y-20">
        
        {/* Section Header */}
        <div className="border-b border-border/60 pb-6">
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground tracking-tight select-none">
            {t.sections.skills}
          </h2>
        </div>

        {/* Open Columns Skills Spec Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
          {portfolioData.skills.map((skillGroup, index) => (
            <div 
              key={index} 
              className="space-y-4 group"
            >
              <div className="border-b border-border/60 pb-2">
                <h3 className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
                  {skillGroup.category}
                </h3>
              </div>
              
              <ul className="space-y-2.5">
                {skillGroup.items.map((skill) => (
                  <li key={skill} className="font-sans text-sm text-muted font-light flex items-center gap-2 group-hover:text-foreground transition-colors duration-300">
                    <span className="w-1 h-1 bg-primary/45 rounded-full" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Core Pillars & Active Research (Bottom block) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-16 border-t border-border/60">
          
          {/* Core Pillars */}
          <div className="space-y-6">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <h3 className="font-display text-xl font-bold text-foreground tracking-tight">
                {t.sections.expertise}
              </h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
              {portfolioData.corePillars.map((item) => (
                <div key={item} className="font-sans text-sm text-muted font-light flex items-center gap-2 hover:text-foreground transition-colors duration-200">
                  <span className="w-1 h-1 bg-primary" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Currently Exploring / Active Research */}
          <div className="space-y-6 lg:border-l lg:border-border/60 lg:pl-12">
            <div className="flex items-center gap-2.5">
              <Compass className="w-4 h-4 text-primary" />
              <h3 className="font-display text-xl font-bold text-foreground tracking-tight">
                {t.sections.exploring}
              </h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
              {portfolioData.currentlyExploring.map((item) => (
                <div key={item} className="font-sans text-sm text-muted font-light flex items-center gap-2 hover:text-foreground transition-colors duration-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/80 animate-pulse" />
                  {item}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

