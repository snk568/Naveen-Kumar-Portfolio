export const translations = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      resume: "Resume",
      menu: "Toggle navigation menu",
    },
    hero: {
      ctaPrimary: "View Projects",
      ctaSecondary: "Get in Touch",
      ctaResume: "Download Resume",
      statusOpenToWork: "Open to Opportunities",
      currentlyAt: "Currently at",
    },
    figure: {
      title: "Systems I build on",
      usedIn: "Used in",
      legend: "Components in the diagram",
    },
    sections: {
      about: "About Me",
      principles: "Engineering Principles",
      experience: "Work Experience",
      education: "Education",
      projects: "Featured Projects",
      alsoBuilt: "Also built",
      skills: "Technical Skills",
      exploring: "Currently Exploring",
      contact: "Get in Touch",
    },
    experience: {
      current: "Current",
      projects: "Projects in this role",
    },
    projects: {
      keyContributions: "What I did",
      technologies: "Technologies",
      viewCode: "View code",
    },
    theme: {
      toggle: "Toggle theme",
      light: "Switch to light theme",
      dark: "Switch to dark theme",
    },
    contact: {
      emailLabel: "Email",
    },
    footer: {
      copyright: "© {year} Naveen Kumar Sivakumar.",
    },
  },
};

export type Translations = typeof translations.en;
export type Locale = keyof typeof translations;
