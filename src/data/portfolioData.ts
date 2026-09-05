export interface Project {
  title: string;
  subtitle: string;
  description: string;
  contributions: string[];
  technologies: string[];
  links?: {
    live?: string;
    repo?: string;
  };
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Experience {
  role: string;
  company: string;
  location?: string;
  duration: string;
  isCurrent?: boolean;
  description: string;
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

export interface PortfolioData {
  name: string;
  title: string;
  tagline: string;
  summary: string;
  about: string[];
  principles: EngineeringPrinciple[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
  skills: SkillGroup[];
  corePillars: string[];
  currentlyExploring: string[];
  philosophy: string;
  resumeUrl: string;
  contact: {
    text: string;
    email: string;
    phone?: string;
    github: string;
    linkedin: string;
    leetcode?: string;
    hackerrank?: string;
  };
}

export const portfolioData: PortfolioData = {
  name: "Naveen Kumar Sivakumar",
  title: "Software Engineer",
  tagline: "Building scalable software with clean architecture, modern technologies, and a passion for continuous learning.",
  summary: "Software Engineer with 2 years of experience developing scalable, reliable, and high-performance software solutions. Passionate about building clean, maintainable applications with modern technologies while continuously learning and adapting to new tools, frameworks, and engineering practices. Experienced in delivering end-to-end features, solving complex technical challenges, and collaborating effectively in fast-paced development environments to create impactful software.",
  about: [
    "I'm a Software Engineer passionate about building scalable, reliable, and user-focused software. I enjoy solving complex technical challenges, designing efficient systems, and transforming ideas into impactful digital solutions.",
    "I have experience working across the full software development lifecycle—from understanding business requirements and designing scalable architectures to developing, deploying, optimizing, and maintaining applications. I enjoy learning new technologies, adapting quickly to different tech stacks, and continuously improving my engineering skills to build better products."
  ],
  principles: [
    {
      title: "Maintainability & Clean Code",
      description: "Designing decoupled, well-documented software architectures that are straightforward to debug, test, and expand over time."
    },
    {
      title: "Performance & Reliability",
      description: "Optimizing database query pathways, caching resources, reducing latency, and safeguarding system stability under load."
    },
    {
      title: "Continuous Exploration",
      description: "Quickly mastering emerging frameworks (such as AI Agents, Model Context Protocol, and distributed structures) to solve practical product challenges."
    }
  ],
  experience: [
    {
      role: "Software Engineer",
      company: "Soft Suave Technologies",
      location: "Chennai, Tamil Nadu, India",
      duration: "2+ Years",
      isCurrent: true,
      description: "Soft Suave Technologies is an AI-enabled product engineering and IT services company headquartered in Chennai, India. Currently working as a Software Engineer with 2+ years of experience, contributing to designing and developing scalable enterprise web applications, resilient backend microservices, and high-performance RESTful APIs. Integrated cloud solutions with AWS (S3, CloudFront) and GCP, optimized database schemas and aggregation queries in MongoDB and MySQL, and collaborated across cross-functional Agile engineering teams delivering reliable production-ready software."
    },
    {
      role: "Summer Web Development Intern",
      company: "Vyugam Solutions",
      location: "Hosur, Tamil Nadu, India",
      duration: "Jun 2023 – Jul 2023",
      description: "Contributed to full-stack web development projects utilizing HTML, CSS, MySQL, and CodeIgniter. Communicated with senior engineers regarding application features, database queries, and bug resolution."
    }
  ],
  education: [
    {
      degree: "B.E. in Computer Science and Engineering",
      institution: "Government College of Engineering Bargur",
      location: "Krishnagiri, Tamil Nadu, India",
      duration: "2020 – 2024",
      score: "87.70%",
      honors: "First Class with Distinction",
      details: "Comprehensive coursework in Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and Distributed Computing."
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Government Higher Secondary School Muthugapatti",
      location: "Namakkal, Tamil Nadu, India",
      duration: "2019 – 2020",
      score: "79.83%",
      honors: "Secured School First rank in HSC board examination",
      details: "Specialized in Computer Science, Mathematics, Physics, and Chemistry."
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Government Higher Secondary School Muthugapatti",
      location: "Namakkal, Tamil Nadu, India",
      duration: "2017 – 2018",
      score: "89.80%",
      details: "Secured high academic distinction with strong foundations in science and mathematics."
    }
  ],
  projects: [
    {
      title: "CAMU",
      subtitle: "Enterprise Education & Career Management Platform",
      description: "A comprehensive platform that streamlines education management, career services, campus placements, employer engagement, and student interactions through a unified digital experience.",
      contributions: [
        "Developed and enhanced multiple application modules.",
        "Built scalable backend APIs and business workflows.",
        "Designed responsive and intuitive user interfaces.",
        "Integrated cloud-based file management solutions.",
        "Optimized database queries and application performance.",
        "Contributed to AI-powered feature development and product enhancements.",
        "Worked on messaging, notifications, and opportunity management modules."
      ],
      technologies: ["React", "Angular", "Node.js", "MongoDB", "AWS S3", "CloudFront", "Firebase"],
      links: {
        live: "#",
        repo: "#"
      }
    },
    {
      title: "Phoenix",
      subtitle: "Modern E-Commerce Platform",
      description: "A scalable e-commerce platform designed to deliver a seamless online shopping experience with secure services, modern architecture, and high-performance applications.",
      contributions: [
        "Developed scalable frontend and backend features.",
        "Built secure RESTful APIs and business workflows.",
        "Integrated Google Cloud Platform services.",
        "Containerized applications using Docker.",
        "Improved application performance and code maintainability.",
        "Collaborated on feature development, testing, and production releases."
      ],
      technologies: ["Next.js", "NestJS", "TypeScript", "Google Cloud Platform (GCP)", "Docker"],
      links: {
        live: "#",
        repo: "#"
      }
    },
    {
      title: "Bulletin",
      subtitle: "Legacy Real-Time Signage System",
      description: "A centralized web application for managing, scheduling, and publishing digital advertisements and announcements across multiple display screens in real time.",
      contributions: [
        "Developed and maintained core application features.",
        "Built backend APIs for content and screen management.",
        "Integrated Firebase for real-time synchronization.",
        "Implemented advertisement scheduling and management workflows.",
        "Resolved production issues and improved system stability.",
        "Enhanced application performance and user experience."
      ],
      technologies: ["AngularJS", "Node.js", "Firebase", "JavaScript"],
      links: {
        live: "#",
        repo: "#"
      }
    }
  ],
  skills: [
    {
      category: "Languages",
      items: ["JavaScript (ES6+)", "TypeScript", "Python", "Java", "Go"]
    },
    {
      category: "Frontend Frameworks",
      items: [ "HTML5", "CSS3", "React", "Next.js", "Angular", "AngularJS", "Tailwind CSS", "Bootstrap", "Material UI", "shadcn/ui"]
    },
    {
      category: "Backend Frameworks",
      items: ["Node.js", "Express.js", "NestJS", "FastAPI"]
    },
    {
    category: "Caching & Message Brokers",
    items: ["Redis", "RabbitMQ"]
    },
    {
      category: "API & Real-Time Sync",
      items: ["REST APIs", "GraphQL", "WebSockets", "Socket.IO"]
    },
    {
      category: "AI & Modern Technologies",
      items: ["Large Language Models (LLMs)", "AI Integration", "Prompt Engineering"]
    },
    {
      category: "Databases & Engines",
      items: ["MongoDB", "MySQL", "Firebase Firestore", "Google BigQuery"]
    },
    {
      category: "Cloud & Container Systems",
      items: ["AWS S3", "AWS CloudFront", "Google Cloud Platform (GCP)", "Firebase", "Docker"]
    }
  ],
  corePillars: [
    "Full-Stack Architectures",
    "API Design & Integration",
    "Real-Time Communications",
    "Database Engineering",
    "Cloud & Container Systems",
    "AI Systems Engineering"
  ],
  currentlyExploring: [
    "Artificial Intelligence Agents",
    "Distributed Nodes & Systems",
    "Advanced System Design Patterns",
    "Cloud-Native Serverless Architectures",
    "Retrieval-Augmented Generation (RAG)",
    "Model Context Protocol (MCP)"
  ],
  philosophy: "I believe great software is built through continuous learning, thoughtful engineering, and a commitment to solving real-world problems with scalable, reliable, and maintainable solutions.",
  resumeUrl: "https://drive.google.com/file/d/1Q4v_9pxjwV3VYpDS34nnUZyY4TxLHl6Y/view?usp=sharing",
  contact: {
    text: "I'm always interested in collaborating on innovative projects, exploring emerging technologies, and building software that creates meaningful impact. Feel free to connect with me for opportunities, collaborations, or technical discussions.",
    email: "snknaveen9629@gmail.com",
    github: "https://github.com/snk568",
    linkedin: "https://www.linkedin.com/in/naveen-kumar-s-345372270/",
    leetcode: "https://leetcode.com/pattu_kuttyma/",
    hackerrank: "https://www.hackerrank.com/profile/snknaveen2003"
  }
};

