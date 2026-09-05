"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData } from "@/data/portfolioData";
import { motion } from "framer-motion";

export function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-28 px-6 bg-card transition-colors duration-300 border-b border-border overflow-hidden">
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
            {t.sections.about}
          </h2>
        </motion.div>

        {/* Two-Column Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative Text (Left Column) */}
          <div className="lg:col-span-7 space-y-6 text-foreground/90 font-sans leading-relaxed tracking-tight">
            {portfolioData.about.map((paragraph, index) => (
              <p 
                key={index}
                className={index === 0 ? "text-xl md:text-2xl font-light text-foreground" : "text-base text-muted font-light"}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Engineering Principles (Right Column) */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="font-display text-xl font-bold text-foreground tracking-tight">
              {t.sections.principles}
            </h3>
            
            <div className="divide-y divide-border/60">
              {portfolioData.principles.map((principle, index) => (
                <div key={index} className="py-6 first:pt-0 last:pb-0 space-y-2 group">
                  <h4 className="font-display font-bold text-lg text-primary group-hover:text-primary/80 transition-colors duration-300 tracking-tight">
                    {principle.title}
                  </h4>
                  <p className="font-sans text-sm text-muted font-light leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Philosophy Block (Centered editorial callout) */}
        <div className="relative border-t border-b border-border/60 py-12 text-center max-w-4xl mx-auto">
          <span className="font-mono text-[24px] text-primary font-serif leading-none block mb-2">&ldquo;</span>
          <p className="font-display italic text-xl md:text-3xl text-foreground font-light leading-relaxed px-4">
            {portfolioData.philosophy}
          </p>
          <span className="font-mono text-[24px] text-primary font-serif leading-none block mt-4">&rdquo;</span>
        </div>

      </div>
    </section>
  );
}

