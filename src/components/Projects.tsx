"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData } from "@/data/portfolioData";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export function Projects() {
  const { t } = useTranslation();

  const [camu, phoenix, bulletin] = portfolioData.projects;

  return (
    <section id="projects" className="py-28 px-6 bg-card transition-colors duration-300 border-b border-border overflow-hidden">
      <div className="mx-auto max-w-6xl w-full space-y-20">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="border-b border-border/60 pb-6"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground tracking-tight select-none">
            {t.sections.projects}
          </h2>
        </motion.div>

        {/* Asymmetrical Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-16">
          
          {/* Project 1: CAMU (Spans 7 columns on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-between border-t border-border/60 pt-8 group"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary font-bold">
                  Enterprise Platform
                </span>
                {camu.links?.live && camu.links.live !== "#" && (
                  <a href={camu.links.live} className="text-muted hover:text-primary transition-colors" aria-label={`${camu.title} ${t.projects.liveDemo}`}>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
              
              <div className="space-y-2">
                <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
                  {camu.title}
                </h3>
                <p className="font-mono text-[11px] text-muted tracking-wider">
                  {camu.subtitle}
                </p>
              </div>

              <p className="font-sans text-base text-muted font-light leading-relaxed">
                {camu.description}
              </p>

              <div className="space-y-4 border-t border-border/40 pt-6">
                <h4 className="font-mono text-[10px] uppercase tracking-[0.15em] text-foreground font-bold">
                  {t.projects.keyContributions}
                </h4>
                <ul className="space-y-3.5 text-sm text-muted font-light pl-3 border-l-2 border-primary/20">
                  {camu.contributions.map((con, idx) => (
                    <li key={idx} className="relative leading-relaxed">
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-border/40">
              <div className="flex flex-wrap gap-2">
                {camu.technologies.map((tech) => (
                  <span key={tech} className="font-mono text-[10px] px-2.5 py-1 bg-background border border-border text-muted select-none">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Project 2: Phoenix (Spans 5 columns on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col justify-between border-t border-border/60 pt-8 group"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary font-bold">
                  E-Commerce
                </span>
                {phoenix.links?.live && phoenix.links.live !== "#" && (
                  <a href={phoenix.links.live} className="text-muted hover:text-primary transition-colors" aria-label={`${phoenix.title} ${t.projects.liveDemo}`}>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
                  {phoenix.title}
                </h3>
                <p className="font-mono text-[11px] text-muted tracking-wider">
                  {phoenix.subtitle}
                </p>
              </div>

              <p className="font-sans text-base text-muted font-light leading-relaxed">
                {phoenix.description}
              </p>

              <div className="space-y-4 border-t border-border/40 pt-6">
                <h4 className="font-mono text-[10px] uppercase tracking-[0.15em] text-foreground font-bold">
                  {t.projects.keyContributions}
                </h4>
                <ul className="space-y-3.5 text-sm text-muted font-light pl-3 border-l-2 border-primary/20">
                  {phoenix.contributions.map((con, idx) => (
                    <li key={idx} className="relative leading-relaxed">
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-border/40">
              <div className="flex flex-wrap gap-2">
                {phoenix.technologies.map((tech) => (
                  <span key={tech} className="font-mono text-[10px] px-2.5 py-1 bg-background border border-border text-muted select-none">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Project 3: Bulletin (Spans full width, 83% width capped, aligned right) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-12 flex flex-col justify-between border-t border-border/60 pt-8 lg:w-[83.33%] lg:ml-auto mt-6 group"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary font-bold block mb-2">
                    Legacy Platform
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
                    {bulletin.title}
                  </h3>
                  <p className="font-mono text-[11px] text-muted tracking-wider">
                    {bulletin.subtitle}
                  </p>
                </div>
                
                <p className="font-sans text-base text-muted font-light leading-relaxed">
                  {bulletin.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-6 border-t border-border/40">
                  {bulletin.technologies.map((tech) => (
                    <span key={tech} className="font-mono text-[10px] px-2.5 py-1 bg-background border border-border text-muted select-none">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-border/60 lg:pl-8">
                <h4 className="font-mono text-[10px] uppercase tracking-[0.15em] text-foreground font-bold">
                  {t.projects.keyContributions}
                </h4>
                <ul className="space-y-3.5 text-sm text-muted font-light pl-3 border-l-2 border-primary/20">
                  {bulletin.contributions.map((con, idx) => (
                    <li key={idx} className="relative leading-relaxed">
                      {con}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

