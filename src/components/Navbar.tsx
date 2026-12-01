"use client";

import { useEffect, useState } from "react";
import { FileDown, Menu, X } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData } from "@/data/portfolioData";
import { ThemeToggle } from "./ThemeToggle";

const SECTION_IDS = ["about", "experience", "projects", "skills", "contact"] as const;

export function Navbar() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const navLinks = SECTION_IDS.map((id) => ({ id, href: `#${id}`, label: t.nav[id] }));

  // Highlight the section that occupies the middle band of the viewport.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="font-display text-lg font-bold tracking-tight text-foreground transition-colors hover:text-primary">
          {portfolioData.name}
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => {
              const current = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={current ? "location" : undefined}
                    className={`relative py-1 text-sm font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-[1px] after:h-px after:origin-left after:bg-primary after:transition-transform ${
                      current ? "text-foreground after:scale-x-100" : "text-foreground/70 after:scale-x-0 hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="flex h-6 items-center gap-3 border-l border-border pl-5">
            <a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-primary/40 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <FileDown className="h-3 w-3" aria-hidden="true" />
              {t.nav.resume}
            </a>
            <ThemeToggle />
          </div>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="border border-border p-2 text-foreground transition-colors hover:bg-card"
            aria-label={t.nav.menu}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
          >
            {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav id="mobile-nav" className="border-b border-border bg-background px-6 py-4 md:hidden" aria-label="Primary">
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-1 text-base font-medium text-foreground/80 transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={portfolioData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-1 text-base font-medium text-primary"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                {t.nav.resume}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
