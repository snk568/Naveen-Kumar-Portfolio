export const translations = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact"
    },
    hero: {
      role: "Software Engineer",
      ctaPrimary: "View Projects",
      ctaSecondary: "Get in Touch",
      ctaResume: "Download Resume",
      statusOpenToWork: "Open to Opportunities"
    },
    sections: {
      about: "About Me",
      principles: "Engineering Principles",
      experience: "Work Experience",
      projects: "Featured Projects",
      skills: "Technical Skills",
      expertise: "Core Pillars",
      exploring: "Active Research",
      contact: "Get in Touch"
    },
    projects: {
      keyContributions: "Key Contributions",
      technologies: "Technologies",
      liveDemo: "Live Demo",
      sourceCode: "Source Code"
    },
    theme: {
      toggle: "Toggle Theme",
      light: "Light Theme",
      dark: "Dark Theme"
    },
    contact: {
      buttonLabel: "Send an Email",
      github: "GitHub Profile",
      linkedin: "LinkedIn Connection"
    },
    footer: {
      copyright: "© {year} Naveen Kumar Sivakumar. All rights reserved."
    }
  }
};

export type Translations = typeof translations.en;
export type Locale = keyof typeof translations;
