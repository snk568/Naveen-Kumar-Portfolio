"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, FileDown, Mail, MapPin } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData } from "@/data/portfolioData";
import { SystemFigure } from "./figure/SystemFigure";

/** `experience` is computed on the server (e.g. "2+ years") so it can't differ at hydration. */
export function Hero({ experience }: { experience: string }) {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const role = portfolioData.experience[0];

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  };
  const item: Variants = reduceMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 14 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
      };

  return (
    <section
      id="top"
      className="relative overflow-hidden px-6 pb-20 pt-12 md:pt-16 lg:pb-28 lg:pt-20"
      aria-labelledby="hero-name"
    >
      {/* Fine architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto grid max-w-6xl grid-cols-12 gap-8 px-6 opacity-[0.04] dark:opacity-[0.03]"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="h-full border-l border-foreground" />
        ))}
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="space-y-9 lg:col-span-7"
        >
          <motion.div variants={item} className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 border border-primary/30 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
              {portfolioData.title}
            </span>
            <span className="inline-flex items-center gap-2 border border-emerald-600/30 px-3 py-1.5 text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-400">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em]">
                {t.hero.statusOpenToWork}
              </span>
            </span>
          </motion.div>

          <motion.div variants={item} className="space-y-6">
            <h1
              id="hero-name"
              className="font-display text-5xl font-bold leading-[0.92] tracking-tighter text-foreground sm:text-7xl lg:text-[5.25rem]"
            >
              {portfolioData.name}
            </h1>
            <p className="max-w-xl text-lg font-light leading-relaxed tracking-tight text-muted md:text-xl">
              {portfolioData.tagline}
            </p>
          </motion.div>

          <motion.div variants={item} className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 whitespace-nowrap bg-primary px-5 py-3.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t.hero.ctaPrimary}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 whitespace-nowrap border border-border px-5 py-3.5 text-xs font-medium uppercase tracking-widest text-foreground transition-colors hover:border-foreground/40 hover:bg-card"
            >
              <FileDown className="h-3.5 w-3.5 text-muted transition-colors group-hover:text-foreground" aria-hidden="true" />
              {t.hero.ctaResume}
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 whitespace-nowrap px-3 py-3.5 text-xs font-medium uppercase tracking-widest text-muted transition-colors hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {t.hero.ctaSecondary}
            </a>
          </motion.div>

          <motion.p
            variants={item}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-6 font-mono text-[11px] uppercase tracking-[0.15em] text-muted"
          >
            <span>
              {t.hero.currentlyAt} <span className="text-foreground">{role.company}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{experience}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              {role.location}
            </span>
          </motion.p>
        </motion.div>

        <div className="lg:col-span-5">
          <SystemFigure />
        </div>
      </div>
    </section>
  );
}
