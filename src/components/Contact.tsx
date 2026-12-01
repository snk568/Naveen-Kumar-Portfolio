"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AlertTriangle, ArrowUpRight, Award, CheckCircle, Code, Mail, Send } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData } from "@/data/portfolioData";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const PROFILES = [
  { label: "GitHub", href: portfolioData.contact.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: portfolioData.contact.linkedin, Icon: LinkedInIcon },
  { label: "LeetCode", href: portfolioData.contact.leetcode, Icon: Code },
  { label: "HackerRank", href: portfolioData.contact.hackerrank, Icon: Award },
];

const EMPTY_FORM = { name: "", email: "", message: "", company: "" };
const inputClass =
  "w-full border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-primary focus:outline-none";
const labelClass = "block font-mono text-[10px] font-bold uppercase tracking-wider text-muted";

export function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus("success");
        setFormData(EMPTY_FORM);
        return;
      }
      const body = await response.json().catch(() => ({}));
      setErrorMessage(typeof body?.error === "string" ? body.error : "");
      setStatus("error");
    } catch {
      setErrorMessage("");
      setStatus("error");
    }
  };

  return (
    <footer id="contact" className="bg-card px-6 py-24" aria-labelledby="contact-title">
      <div className="mx-auto w-full max-w-6xl space-y-16">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-6">
              <h2 id="contact-title" className="font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                {t.sections.contact}
              </h2>
              <p className="text-base font-light leading-relaxed text-muted">{portfolioData.contact.text}</p>
              <a
                href={`mailto:${portfolioData.contact.email}`}
                className="group inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-foreground transition-colors hover:text-primary md:text-xl"
              >
                <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
                {portfolioData.contact.email}
              </a>
            </div>

            <ul className="grid grid-cols-2 gap-3">
              {PROFILES.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border border-border bg-background p-4 transition-colors hover:border-primary/50"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-muted transition-colors group-hover:text-primary" />
                      <span className="text-sm font-medium text-foreground">{label}</span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-border bg-background p-6 sm:p-8 lg:col-span-7">
            {status === "success" ? (
              <div className="space-y-4 py-12 text-center" role="status">
                <CheckCircle className="mx-auto h-12 w-12 text-primary" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold text-foreground">Message sent</h3>
                <p className="mx-auto max-w-sm text-sm font-light leading-relaxed text-muted">
                  Thank you! I&apos;ll get back to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 font-mono text-[10px] font-bold uppercase tracking-widest text-primary hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="name" className={labelClass}>Name</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required maxLength={100} autoComplete="name" className={inputClass} placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className={labelClass}>Email</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required maxLength={254} autoComplete="email" className={inputClass} placeholder="you@company.com" />
                  </div>
                </div>

                {/* Honeypot: hidden from people, tempting to bots. */}
                <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="company">Company</label>
                  <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} tabIndex={-1} autoComplete="off" />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className={labelClass}>Message</label>
                  <textarea id="message" name="message" rows={6} value={formData.message} onChange={handleChange} required maxLength={5000} className={`${inputClass} resize-none`} placeholder="What would you like to talk about?" />
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-3 border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-400" role="alert">
                    <AlertTriangle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                    <span>{errorMessage || "Failed to send the message. Please try again, or email me directly."}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2.5 bg-primary px-6 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {status === "submitting" ? "Sending..." : "Send message"}
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="font-mono text-xs text-muted" suppressHydrationWarning>
            {t.footer.copyright.replace("{year}", String(new Date().getFullYear()))}
          </p>
          <a href="#top" className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-primary">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
