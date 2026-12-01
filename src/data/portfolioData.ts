/**
 * Single source of truth for everything on the site (and for the chatbot's links).
 * Content mirrors the resume dated December 2026. Keep `professional-details.md` in sync.
 */

export interface Project {
  slug: string;
  title: string;
  /** Short label shown above the title, e.g. "E-commerce · microservices". */
  context: string;
  summary: string;
  contributions: string[];
  technologies: string[];
}

export interface SideProject {
  title: string;
  description: string;
  technologies: string[];
  href: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  /** ISO month, used to compute "2+ years". */
  startDate: string;
  duration: string;
  isCurrent?: boolean;
  summary: string;
  highlights: string[];
  /** Slugs of projects delivered in this role. */
  projectSlugs: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  score?: string;
  honors?: string;
  details?: string;
}

export interface EngineeringPrinciple {
  title: string;
  description: string;
}

export type SystemShape = "plate" | "cube" | "cylinder" | "torus" | "octahedron";

export interface SystemNode {
  id: string;
  /** Short label drawn on the diagram. */
  label: string;
  /** Full name shown in the caption. */
  name: string;
  /** Diagram column (left to right) and tier (top to bottom). */
  u: number;
  v: number;
  shape: SystemShape;
  note: string;
  usedIn: string[];
}

export interface SystemEdge {
  from: string;
  to: string;
  async?: boolean;
}

export interface SystemMap {
  tiers: string[];
  nodes: SystemNode[];
  edges: SystemEdge[];
  /** Paths a request takes through the nodes; animated as packets in the hero figure. */
  routes: string[][];
}

export interface PortfolioData {
  name: string;
  title: string;
  location: string;
  siteUrl: string;
  tagline: string;
  summary: string;
  about: string[];
  principles: EngineeringPrinciple[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
  alsoBuilt: SideProject[];
  skills: SkillGroup[];
  currentlyExploring: string[];
  philosophy: string;
  spokenLanguages: string[];
  resumeUrl: string;
  systemMap: SystemMap;
  contact: {
    text: string;
    email: string;
    github: string;
    linkedin: string;
    leetcode: string;
    hackerrank: string;
  };
}

export const portfolioData: PortfolioData = {
  name: "Naveen Kumar Sivakumar",
  title: "Software Engineer",
  location: "Chennai, Tamil Nadu, India",
  siteUrl: "https://naveenkumars-portfolio.vercel.app",
  tagline:
    "I design and ship production-grade software end to end: scalable APIs and microservices, real-time and event-driven systems, cloud-native deployments, and AI features powered by LLMs and RAG.",
  // Summary and About stay general; project specifics live in `experience` and `projects`.
  summary:
    "Full-stack software engineer with 2+ years of experience building and shipping production web applications with Node.js, NestJS, React, and Python. Experienced across the stack, from REST APIs, microservices, and event-driven systems to real-time features, caching, payment integrations, and cloud deployments on AWS and GCP. Builds LLM-powered features with RAG, owns work end to end from requirements through release, and mentors junior developers.",
  about: [
    "I'm a full-stack software engineer based in Chennai with 2+ years of experience building and shipping production web applications. I work across the stack: backend services and APIs in Node.js and NestJS, frontends in React and Next.js, and the data, messaging, and cloud pieces that connect them.",
    "Much of my work is the kind products rely on every day: real-time features, event-driven services, caching, payment flows, and deployments on AWS and GCP. More recently I've been building LLM-powered features grounded with retrieval-augmented generation (RAG).",
    "I like owning work from start to finish: working out the business logic with stakeholders, shaping workflows with designers, building it, and supporting it once it's live. I also mentor junior developers and review code, and I pick up new tools quickly when a problem calls for them.",
  ],
  principles: [
    {
      title: "Maintainability & Clean Code",
      description:
        "Designing decoupled, well-documented software architectures that are straightforward to debug, test, and expand over time.",
    },
    {
      title: "Performance & Reliability",
      description:
        "Optimizing database query pathways, caching resources, reducing latency, and safeguarding system stability under load.",
    },
    {
      title: "Continuous Exploration",
      description:
        "Quickly mastering emerging frameworks (such as AI Agents, Model Context Protocol, and distributed structures) to solve practical product challenges.",
    },
  ],
  experience: [
    {
      role: "Software Engineer",
      company: "Soft Suave Technologies",
      location: "Chennai, India",
      startDate: "2024-09",
      duration: "Sep 2024 – Present",
      isCurrent: true,
      summary:
        "An AI-enabled product engineering and IT services company. I work on-site with an EdTech client, owning the Career Services product and contributing to AI Content Studio. Earlier I worked on Phoenix and Bulletin.",
      highlights: [
        "Own development of the Career Services product end to end, from requirements through release.",
        "Work with client stakeholders to define business logic and requirements, and share workflow and UI/UX ideas with the design team.",
        "Mentor junior developers and review their code across Career Services and AI Content Studio.",
      ],
      projectSlugs: ["career-services", "ai-content-studio", "phoenix", "bulletin"],
    },
  ],
  education: [
    {
      degree: "B.E. Computer Science and Engineering",
      institution: "Government College of Engineering, Bargur",
      location: "Krishnagiri, Tamil Nadu",
      duration: "2020 – 2024",
      score: "CGPA 8.77",
      honors: "First Class with Distinction",
      details:
        "Coursework in Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and Distributed Systems.",
    },
  ],
  projects: [
    {
      slug: "career-services",
      title: "Career Services Platform",
      context: "EdTech product · on-site at client",
      summary:
        "The career and placement product of a multi-institution EdTech platform: placement workflows, student and employer portals, and dashboards. I own its development end to end.",
      contributions: [
        "Own placement workflows, student and employer portals, and dashboards, built to scale across multiple institutions.",
        "Added real-time notifications with WebSockets, Socket.IO and Firebase, and Redis caching to speed up API responses.",
        "Used AWS SNS and SQS for event-driven messaging and queue-based processing between services.",
        "Built a RAG pipeline on ChromaDB for Career Services, currently in beta.",
        "Migrated legacy AngularJS modules to React.",
        "Wrote the CI/CD deployment scripts; frontend assets are stored in AWS S3 and served through CloudFront.",
      ],
      technologies: ["React", "Node.js", "MongoDB", "Redis", "Socket.IO", "Firebase", "AWS SNS · SQS", "S3 · CloudFront", "ChromaDB"],
    },
    {
      slug: "ai-content-studio",
      title: "AI Content Studio",
      context: "EdTech · LLM · RAG",
      summary:
        "An AI course generator: the learner chooses how many hours to study, and the model builds a full course with matching depth.",
      contributions: [
        "Led the AI course generator, built on the OpenAI and Gemini APIs.",
        "Built the RAG pipeline on ChromaDB behind content and question generation.",
        "Tuned prompts to improve the quality of generated courses and questions.",
      ],
      technologies: ["OpenAI API", "Gemini API", "ChromaDB", "RAG", "Prompt Engineering"],
    },
    {
      slug: "phoenix",
      title: "Phoenix",
      context: "E-commerce · microservices",
      summary:
        "A microservices-based e-commerce platform. I worked mainly on the backend, with some Next.js frontend work.",
      contributions: [
        "Built NestJS microservices for catalogue, cart, and checkout.",
        "Integrated payment gateways and payment providers into the checkout flow.",
        "Used BigQuery for log and subscription management.",
        "Deployed on GCP with Docker.",
      ],
      technologies: ["NestJS", "TypeScript", "Next.js", "Docker", "GCP", "BigQuery", "Payment gateways"],
    },
    {
      slug: "bulletin",
      title: "Bulletin",
      context: "Real-time digital signage",
      summary:
        "A real-time signage platform that manages 100,000+ lead and advertising screens, built on Node.js and Firebase.",
      contributions: [
        "Developed features for the platform's real-time screen and content management.",
        "Added Algolia search with faceted filters across screen and content categories to make search faster.",
        "Worked on migrating the frontend from AngularJS to Angular.",
      ],
      technologies: ["Node.js", "Firebase", "Algolia", "AngularJS", "Angular"],
    },
  ],
  alsoBuilt: [
    {
      title: "Portfolio Buddy",
      description:
        "The assistant on this site. It retrieves from a curated knowledge base and streams grounded answers from Gemini, with a local fallback when the model is unavailable.",
      technologies: ["Next.js route handlers", "Gemini API", "Server-sent events"],
      href: "https://github.com/snk568/Naveen-Kumar-Portfolio",
    },
    {
      title: "Clipboard History for Ubuntu",
      description:
        "Windows-style clipboard history for GNOME: press Super+V to search, pin, and paste anything you copied recently.",
      technologies: ["GNOME Shell extension", "JavaScript"],
      href: "https://github.com/snk568/ubuntu-clipboard-history-custom-genome",
    },
  ],
  skills: [
    { category: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "Go"] },
    {
      category: "Backend",
      items: ["Node.js", "NestJS", "Express.js", "FastAPI", "REST APIs", "GraphQL", "Payment gateway integration"],
    },
    {
      category: "Frontend",
      items: ["React", "Next.js", "Angular", "AngularJS", "Tailwind CSS", "Material UI", "shadcn/ui"],
    },
    {
      category: "Databases & Search",
      items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase Firestore", "BigQuery", "Algolia"],
    },
    {
      category: "AI & LLM",
      items: ["LLM APIs (OpenAI, Gemini, Claude)", "LLM integration", "RAG", "Prompt engineering", "ChromaDB (vector DB)"],
    },
    {
      category: "Messaging & Real-time",
      items: ["RabbitMQ", "WebSockets", "Socket.IO", "Firebase Cloud Messaging"],
    },
    {
      category: "Cloud & DevOps",
      items: [
        "GCP (Cloud Run, Artifact Registry, Pub/Sub, IAM)",
        "AWS (EC2, S3, CloudFront, SNS, SQS)",
        "Docker",
        "CI/CD",
      ],
    },
    { category: "Testing & Tools", items: ["Jest", "Claude Code", "Git", "Linux"] },
    {
      category: "Core Concepts",
      items: ["System design", "Data structures & algorithms", "OOP", "DBMS", "Event-driven architecture", "Caching"],
    },
  ],
  currentlyExploring: [
    "Artificial Intelligence Agents",
    "Distributed Nodes & Systems",
    "Advanced System Design Patterns",
    "Cloud-Native Serverless Architectures",
    "Retrieval-Augmented Generation (RAG)",
    "Model Context Protocol (MCP)",
  ],
  philosophy:
    "I believe great software is built through continuous learning, thoughtful engineering, and a commitment to solving real-world problems with scalable, reliable, and maintainable solutions.",
  spokenLanguages: ["English", "Tamil", "Kannada"],
  resumeUrl: "https://drive.google.com/file/d/1qmxBJUezSjfB_UFNXeuW-2kbpiNgKIR5/view?usp=sharing",
  systemMap: {
    tiers: ["Edge", "Services", "Data", "AI"],
    nodes: [
      {
        id: "client",
        label: "React",
        name: "React · Next.js",
        u: -1,
        v: 0,
        shape: "plate",
        note: "Student and employer portals and dashboards in React, after migrating legacy AngularJS modules; Next.js frontend work on Phoenix.",
        usedIn: ["Career Services", "Phoenix"],
      },
      {
        id: "cdn",
        label: "CloudFront",
        name: "S3 · CloudFront",
        u: 1,
        v: 0,
        shape: "plate",
        note: "Frontend assets stored in S3 and served through CloudFront, shipped by CI/CD deployment scripts I wrote.",
        usedIn: ["Career Services"],
      },
      {
        id: "realtime",
        label: "Socket.IO",
        name: "Socket.IO · Firebase",
        u: -2,
        v: 1,
        shape: "cube",
        note: "Real-time notifications over WebSockets, Socket.IO and Firebase; Firebase also keeps Bulletin's screens in sync.",
        usedIn: ["Career Services", "Bulletin"],
      },
      {
        id: "api",
        label: "NestJS",
        name: "NestJS · Node.js services",
        u: 0,
        v: 1,
        shape: "cube",
        note: "NestJS microservices for catalogue, cart and checkout, deployed on GCP with Docker; Node.js services behind Career Services and Bulletin.",
        usedIn: ["Phoenix", "Career Services", "Bulletin"],
      },
      {
        id: "events",
        label: "SNS · SQS",
        name: "AWS SNS · SQS",
        u: 2,
        v: 1,
        shape: "cube",
        note: "Event-driven messaging and queue-based processing between services.",
        usedIn: ["Career Services"],
      },
      {
        id: "cache",
        label: "Redis",
        name: "Redis cache",
        u: -2,
        v: 2,
        shape: "torus",
        note: "Redis caching in front of the APIs to speed up responses.",
        usedIn: ["Career Services"],
      },
      {
        id: "db",
        label: "MongoDB",
        name: "MongoDB · BigQuery",
        u: 0,
        v: 2,
        shape: "cylinder",
        note: "MongoDB behind Career Services; BigQuery for Phoenix's log and subscription management.",
        usedIn: ["Career Services", "Phoenix"],
      },
      {
        id: "vector",
        label: "ChromaDB",
        name: "ChromaDB (vector DB)",
        u: 2,
        v: 2,
        shape: "cylinder",
        note: "RAG pipelines on ChromaDB: content and question generation for AI Content Studio, and a Career Services pipeline in beta.",
        usedIn: ["AI Content Studio", "Career Services"],
      },
      {
        id: "llm",
        label: "LLM APIs",
        name: "OpenAI · Gemini APIs",
        u: 2,
        v: 3,
        shape: "octahedron",
        note: "LLM APIs behind the AI course generator, with prompts tuned for output quality.",
        usedIn: ["AI Content Studio"],
      },
    ],
    edges: [
      { from: "client", to: "cdn" },
      { from: "client", to: "api" },
      { from: "client", to: "realtime" },
      { from: "api", to: "realtime" },
      { from: "api", to: "events", async: true },
      { from: "api", to: "cache" },
      { from: "api", to: "db" },
      { from: "events", to: "db", async: true },
      { from: "api", to: "vector" },
      { from: "vector", to: "llm" },
    ],
    routes: [
      ["client", "api", "cache", "api", "client"],
      ["client", "api", "db", "api", "client"],
      ["api", "events", "db"],
      ["api", "realtime", "client"],
      ["client", "api", "vector", "llm", "vector", "api", "client"],
      ["client", "cdn", "client"],
    ],
  },
  contact: {
    text: "I'm open to new opportunities. If you're hiring, or want to talk through something you're building, email is the fastest way to reach me.",
    email: "snknaveen9629@gmail.com",
    github: "https://github.com/snk568",
    linkedin: "https://www.linkedin.com/in/naveen-kumar-s-345372270/",
    leetcode: "https://leetcode.com/pattu_kuttyma/",
    hackerrank: "https://www.hackerrank.com/profile/snknaveen2003",
  },
};

/** "2+ years" style label computed from the role's start month. */
export function experienceLabel(startDate: string, now: Date = new Date()): string {
  const [year, month] = startDate.split("-").map(Number);
  const months = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month);
  const years = Math.floor(months / 12);
  if (years < 1) return "Less than a year";
  return `${years}+ year${years === 1 ? "" : "s"}`;
}
