"use client";

import React, { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { portfolioData } from "@/data/portfolioData";
import { Send, CheckCircle, AlertTriangle, ArrowUpRight, Code, Award } from "lucide-react";

export function Contact() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer id="contact" className="py-24 px-6 bg-card transition-colors duration-300">
      <div className="mx-auto max-w-6xl w-full space-y-16">
        
        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Narrative & Social Column (takes 5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                {t.sections.contact}
              </h2>
              <p className="font-sans text-base text-muted font-light leading-relaxed">
                {portfolioData.contact.text}
              </p>
            </div>

            {/* Social Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* GitHub Link */}
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 border border-border bg-background hover:border-primary/45 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 text-muted group-hover:text-primary transition-colors"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                  <span className="font-sans text-sm font-medium text-foreground">
                    GitHub
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* LinkedIn Link */}
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 border border-border bg-background hover:border-primary/45 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 text-muted group-hover:text-primary transition-colors"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  <span className="font-sans text-sm font-medium text-foreground">
                    LinkedIn
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* LeetCode Link */}
              {portfolioData.contact.leetcode && (
                <a
                  href={portfolioData.contact.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 border border-border bg-background hover:border-primary/45 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Code className="w-5 h-5 text-muted group-hover:text-primary transition-colors" />
                    <div className="text-left">
                      <span className="block font-sans text-sm font-medium text-foreground">
                        LeetCode
                      </span>
                      <span className="block font-mono text-[9px] text-muted">
                        200+ Solved
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              )}

              {/* HackerRank Link */}
              {portfolioData.contact.hackerrank && (
                <a
                  href={portfolioData.contact.hackerrank}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 border border-border bg-background hover:border-primary/45 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-muted group-hover:text-primary transition-colors" />
                    <div className="text-left">
                      <span className="block font-sans text-sm font-medium text-foreground">
                        HackerRank
                      </span>
                      <span className="block font-mono text-[9px] text-muted">
                        5-Star Problem Solving
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              )}
            </div>
          </div>

          {/* Form Column (takes 7 cols) */}
          <div className="lg:col-span-7 bg-background border border-border p-8 transition-colors duration-300">
            {status === "success" ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle className="w-12 h-12 text-primary mx-auto" />
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Message Sent
                </h3>
                <p className="font-sans text-muted text-sm max-w-sm mx-auto font-light leading-relaxed">
                  Thank you! Your message was sent successfully. I will get back to you shortly.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 font-mono text-[10px] uppercase tracking-widest text-primary font-bold hover:underline"
                >
                  [ Send Another Message ]
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="font-mono text-[10px] uppercase tracking-wider text-muted font-bold block">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-card border border-border text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder="Your Name"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-wider text-muted font-bold block">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-card border border-border text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder="Your Email"
                    />
                  </div>
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label htmlFor="message" className="font-mono text-[10px] uppercase tracking-wider text-muted font-bold block">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-card border border-border text-foreground font-sans text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Your Message"
                  />
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-sm font-sans">
                    <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                    <span>Failed to send message. Please try again later.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-primary text-primary-foreground font-sans font-medium text-sm tracking-wider uppercase transition-all duration-300 hover:opacity-90 disabled:opacity-50"
                >
                  <span>{status === "submitting" ? "Sending..." : "Submit Message"}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Sub-bar */}
        <div className="border-t border-border/80 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted">
            {t.footer.copyright.replace("{year}", currentYear.toString())}
          </p>
        </div>

      </div>
    </footer>
  );
}

