"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData } from "@/data/portfolioData";
import { ArrowRight, Terminal, Mail, FileDown } from "lucide-react";
import { motion, type Variants } from "framer-motion";

export function Hero() {
  const { t } = useTranslation();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: "easeOut",
      },
    },
  };

  const sideVariants: Variants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.65,
        delay: 0.25,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-start py-24 px-6 bg-background transition-colors duration-300 overflow-hidden">
      {/* Decorative fine architectural grid lines */}
      <div className="absolute inset-0 pointer-events-none grid grid-cols-12 gap-8 max-w-6xl mx-auto px-6 opacity-[0.03] dark:opacity-[0.02]">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="h-full border-l border-foreground" />
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Main typographic info (takes 8 cols on desktop) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-8 space-y-10 text-left"
        >
          {/* Status Badges Group */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-none border border-primary/25 bg-primary/[0.04] text-primary transition-all duration-300 hover:border-primary/40">
              <Terminal className="w-3.5 h-3.5" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold">
                {t.hero.role}
              </span>
            </div>

            {/* Pulsing Availability Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-none border border-emerald-500/25 bg-emerald-500/[0.04] text-emerald-600 dark:text-emerald-400 transition-all duration-300 hover:border-emerald-500/40">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] font-bold">
                {t.hero.statusOpenToWork}
              </span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="font-display font-bold text-5xl sm:text-7xl lg:text-8xl tracking-tighter text-foreground leading-[0.9] select-none">
              {portfolioData.name}
            </h1>
            <p className="font-sans text-xl md:text-2xl text-muted leading-relaxed max-w-2xl font-light tracking-tight">
              {portfolioData.tagline}
            </p>
          </motion.div>

          {/* CTA Buttons Group with 3 balanced buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-4"
          >
            {/* Primary Action: View Projects */}
            <motion.a
              href="#projects"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-primary text-primary-foreground font-sans font-medium text-xs tracking-widest uppercase transition-all duration-300 hover:opacity-95 shadow-md shadow-primary/15 group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>

            {/* Secondary Action: Download Resume */}
            <motion.a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-border bg-card/60 text-foreground font-sans font-medium text-xs tracking-widest uppercase transition-all duration-300 hover:bg-card hover:border-foreground/30 group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              <FileDown className="w-3.5 h-3.5 text-muted group-hover:text-foreground transition-colors" />
              <span>{t.hero.ctaResume}</span>
            </motion.a>

            {/* Tertiary Action: Get In Touch (Styled button) */}
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-border/80 bg-transparent text-foreground/80 hover:text-foreground hover:border-primary/50 hover:bg-primary/[0.04] font-sans font-medium text-xs tracking-widest uppercase transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              <Mail className="w-3.5 h-3.5 text-muted group-hover:text-primary transition-colors" />
              <span>{t.hero.ctaSecondary}</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Asymmetrical side column showing key specs (takes 4 cols on desktop) */}
        <motion.div
          variants={sideVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-4 lg:pl-12 border-t lg:border-t-0 lg:border-l border-border/60 pt-12 lg:pt-4 space-y-10 self-center"
        >
          <div className="space-y-2 group">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted block">
              Experience
            </span>
            <span className="font-display text-5xl font-bold text-foreground tracking-tight block transition-transform duration-300 group-hover:translate-x-1">
              {portfolioData.experience[0].duration}
            </span>
            <span className="font-sans text-sm text-muted block leading-relaxed font-light">
              Developing production services at <strong className="font-medium text-foreground">{portfolioData.experience[0].company}</strong>.
            </span>
          </div>

          <div className="space-y-2 group">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted block">
              Engineering Focus
            </span>
            <span className="font-display text-2xl font-bold text-foreground block tracking-tight transition-transform duration-300 group-hover:translate-x-1">
              Clean Architecture
            </span>
            <span className="font-sans text-sm text-muted leading-relaxed font-light">
              Building modular backend systems, scalable databases, and performant web APIs.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
