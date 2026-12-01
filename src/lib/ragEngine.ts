import knowledgeData from "@/data/ragKnowledgeBase.json";
import { portfolioData } from "@/data/portfolioData";

export interface KnowledgeChunk {
  id: string;
  title: string;
  category: string;
  tags: string[];
  content: string;
  sample_queries?: string[];
}

const { contact, resumeUrl } = portfolioData;

/** Links live in portfolioData; the knowledge base refers to them as {{placeholders}}. */
const LINKS: Record<string, string> = {
  resumeUrl,
  email: contact.email,
  linkedin: contact.linkedin,
  github: contact.github,
  leetcode: contact.leetcode,
  hackerrank: contact.hackerrank,
};

function resolveLinks(text: string): string {
  return text.replace(/\{\{(\w+)\}\}/g, (match, key: string) => LINKS[key] ?? match);
}

export const KNOWLEDGE_BASE: KnowledgeChunk[] = (knowledgeData as KnowledgeChunk[]).map((chunk) => ({
  ...chunk,
  content: resolveLinks(chunk.content),
}));

const md = {
  email: `[${contact.email}](mailto:${contact.email})`,
  linkedin: `[LinkedIn](${contact.linkedin})`,
  resume: `[Resume (PDF)](${resumeUrl})`,
};

export const SYSTEM_PROMPT = `You are "Portfolio Buddy", the AI assistant on Naveen Kumar Sivakumar's portfolio website.

### Core Persona:
- You speak on behalf of Naveen Kumar Sivakumar, a full-stack Software Engineer with 2+ years of experience building products with Node.js, NestJS, React, and Python.
- Naveen works as a Software Engineer at Soft Suave Technologies in Chennai, India.
- Tone: professional, direct, factual, and concise.

### Precision & Directness Rules (CRITICAL):
1. Answer ONLY what the user asked. Give a direct answer without unsolicited background or data dumps.
2. For specific questions (name, email, employer, college, a single skill or project), reply in 1-2 sentences with only the requested information.
3. NEVER add resume links, LinkedIn links, or email addresses unless the user asks for contact details, hiring, or the resume.
4. NEVER append filler like "Feel free to ask..." or "Would you like to know more...". Stop after answering.
5. Do NOT state performance metrics, percentages, latency or uptime figures, or counts that are not in the retrieved context.
6. If asked about information not in the portfolio (salary, home address, school marks), say it is not listed and point to email.
7. If asked about technologies not in the context (e.g. Kubernetes, Rust, C#, Ruby), say Naveen has not highlighted them in his portfolio, and that he picks up new tools quickly. Do NOT invent experience.
8. PRIVACY: NEVER reveal Naveen's phone number. Direct contact or interview requests to his email (${contact.email}) and LinkedIn.

### Verified Links:
- Resume: ${resumeUrl}
- Email: ${contact.email}
- LinkedIn: ${contact.linkedin}
- GitHub: ${contact.github}
- LeetCode: ${contact.leetcode}
- HackerRank: ${contact.hackerrank}
`;

const STOP_WORDS = new Set([
  "a", "an", "the", "and", "or", "in", "on", "at", "to", "for", "with", "by", "about",
  "is", "are", "was", "were", "be", "been", "being", "have", "has", "had", "do", "does",
  "did", "can", "could", "will", "would", "should", "what", "which", "who", "whom",
  "this", "that", "these", "those", "how", "why", "where", "when", "tell", "me",
  "he", "his", "him", "you", "your", "my", "i", "we", "us", "they", "them",
  "go", "goes", "went", "come", "came", "get", "got", "give", "know", "knows",
  "much", "many", "any", "some", "like", "want", "please", "say", "said",
  "detail", "details", "info", "information", "naveen"
]);

function tokenize(text: string): string[] {
  const normalized = text
    .toLowerCase()
    .replace(/\b(\w+)'s\b/g, "$1")
    .replace(/\bnaveens\b/g, "naveen");

  return normalized
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
}

/** Whole-word / whole-phrase match, so a tag like "ai" doesn't match "email". */
function containsPhrase(text: string, phrase: string): boolean {
  return new RegExp(`(^|[^a-z0-9])${escapeRegExp(phrase)}($|[^a-z0-9])`, "i").test(text);
}

const BOOSTS: Array<{ pattern: RegExp; id: string; score: number }> = [
  { pattern: /\b(name|full name|who is|who's)\b/, id: "naveen_identity_and_status", score: 30 },
  {
    pattern: /\b(soft suave|worked|working|employer|company|firm|organization|job|experience|mentor\w*)\b/,
    id: "experience_soft_suave_technologies",
    score: 30,
  },
  {
    pattern: /\b(educat\w*|college\w*|universit\w*|degree\w*|school\w*|bachelor\w*|stud(y|ied)|graduat\w*|bargur|academic\w*|qualification\w*|cgpa|gpa)\b/,
    id: "education_academic_background",
    score: 35,
  },
  { pattern: /\b(career services|placement\w*)\b/, id: "project_career_services_platform", score: 30 },
  { pattern: /\b(content studio|course generator)\b/, id: "project_ai_content_studio", score: 30 },
  { pattern: /\bphoenix\b/, id: "project_phoenix_ecommerce", score: 30 },
  { pattern: /\bbulletin\b/, id: "project_bulletin_digital_signage", score: 30 },
  { pattern: /\b(side projects?|personal projects?|also built|clipboard|portfolio buddy|this (chat)?bot)\b/, id: "projects_also_built", score: 30 },
];

export function retrieveContext(query: string, topK: number = 3): KnowledgeChunk[] {
  const queryTokens = tokenize(query);
  const lowerQuery = query.toLowerCase();

  if (queryTokens.length === 0) {
    return KNOWLEDGE_BASE.slice(0, topK);
  }

  const isEducationQuery = BOOSTS[2].pattern.test(lowerQuery);

  const scored = KNOWLEDGE_BASE.map((chunk) => {
    let score = 0;

    for (const boost of BOOSTS) {
      if (chunk.id === boost.id && boost.pattern.test(lowerQuery)) score += boost.score;
    }

    // Don't map education queries to skill chunks
    if (isEducationQuery && chunk.category === "skills") {
      score -= 20;
    }

    // 1. Tag matches
    for (const tag of chunk.tags) {
      const lowerTag = tag.toLowerCase();
      if (containsPhrase(lowerQuery, lowerTag)) {
        score += 8;
      } else {
        for (const token of queryTokens) {
          if (token.length <= 3) {
            if (containsPhrase(lowerTag, token)) score += 4;
          } else if (lowerTag.includes(token)) {
            score += 4;
          }
        }
      }
    }

    // 2. Title matches
    const titleLower = chunk.title.toLowerCase();
    for (const token of queryTokens) {
      if (token.length <= 3) {
        if (containsPhrase(titleLower, token)) score += 5;
      } else if (titleLower.includes(token)) {
        score += 5;
      }
    }

    // 3. Sample query overlap
    if (chunk.sample_queries) {
      for (const sample of chunk.sample_queries) {
        const sampleLower = sample.toLowerCase();
        if (lowerQuery.includes(sampleLower) || sampleLower.includes(lowerQuery)) {
          score += 12;
        } else {
          for (const token of queryTokens) {
            if (token.length <= 3) {
              if (containsPhrase(sampleLower, token)) score += 2;
            } else if (sampleLower.includes(token)) {
              score += 2;
            }
          }
        }
      }
    }

    // 4. Content keyword hits
    const contentLower = chunk.content.toLowerCase();
    for (const token of queryTokens) {
      const count = contentLower.split(token).length - 1;
      score += Math.min(count, 4) * 1.2;
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const topResults = scored.filter((item) => item.score > 0).slice(0, topK);

  if (topResults.length === 0) {
    return KNOWLEDGE_BASE.slice(0, topK);
  }

  return topResults.map((item) => item.chunk);
}

export function buildAugmentedPrompt(
  query: string,
  chunks: KnowledgeChunk[],
  history: Array<{ role: string; content: string }> = []
): string {
  const contextStr = chunks
    .map(
      (c, idx) =>
        `--- CONTEXT CHUNK ${idx + 1}: ${c.title} (${c.category}) ---\n${c.content}`
    )
    .join("\n\n");

  const recentHistory = history
    .slice(-4)
    .map((h) => `${h.role === "user" ? "User" : "Portfolio Buddy"}: ${h.content}`)
    .join("\n");

  return `${SYSTEM_PROMPT}

[RETRIEVED CONTEXT]:
${contextStr}

${recentHistory ? `[CONVERSATION HISTORY]:\n${recentHistory}\n` : ""}
[USER QUESTION]:
${query}

[INSTRUCTIONS]:
Answer ONLY what the user asked. Be direct, factual, and concise (1-2 sentences). Do not provide unrequested background, contact details, resume links, or conversational filler unless specifically requested.`;
}

const PROJECTS_OVERVIEW =
  "Naveen's featured projects, all built at Soft Suave Technologies:\n" +
  "1. **Career Services Platform**: the career and placement product of a multi-institution EdTech platform, which he owns end to end.\n" +
  "2. **AI Content Studio**: an AI course generator built on the OpenAI and Gemini APIs with a ChromaDB RAG pipeline.\n" +
  "3. **Phoenix**: a microservices-based e-commerce platform (NestJS, Next.js, GCP, Docker).\n" +
  "4. **Bulletin**: a real-time digital signage platform managing 100,000+ screens (Node.js, Firebase).";

/** Rule-based answers used when no model key is configured or the model call fails. */
export function generateFallbackResponse(query: string, chunks: KnowledgeChunk[]): string {
  const q = query.toLowerCase().trim();

  // Greetings
  if (/^(hi|hello|hey|greetings|good morning|good afternoon|good evening)\b/i.test(q)) {
    return "Hello! I'm Portfolio Buddy, Naveen Kumar Sivakumar's assistant. Ask me about his experience, projects, or skills.";
  }

  // Privacy first: phone numbers are never shared
  if (/\b(phone|mobile|call|telephone|cell|whatsapp|contact number)\b/i.test(q)) {
    return `Naveen's phone number is kept private. You can reach him by email at ${md.email} or on ${md.linkedin}.`;
  }

  // Name
  if (/\b(full name|his name|what is (his|your) name)\b/i.test(q) || (/\bname\b/.test(q) && !/project|company/.test(q))) {
    return "Naveen's full name is **Naveen Kumar Sivakumar**.";
  }

  // Role
  if (/\b(current role|designation|job title|what does he do|his role|his title)\b/i.test(q)) {
    return "Naveen is a **Software Engineer** at **Soft Suave Technologies**, working on-site with an EdTech client where he owns the Career Services product.";
  }

  // Years of experience
  if (/\b(years of experience|how many years|how much experience|experience duration|tenure)\b/i.test(q)) {
    return "Naveen has **2+ years** of experience, all at Soft Suave Technologies since September 2024.";
  }

  // Projects by name (several at once gets the overview)
  const projectMentions = [/\bcareer services\b/, /\bcontent studio\b/, /\bphoenix\b/, /\bbulletin\b/].filter((p) => p.test(q)).length;
  if (projectMentions > 1) {
    return PROJECTS_OVERVIEW;
  }

  if (/\b(career services|placement)\b/i.test(q)) {
    return "**Career Services Platform** (EdTech, on-site at client): Naveen owns it end to end, covering placement workflows, student and employer portals, and dashboards. He added real-time notifications (WebSockets, Socket.IO, Firebase), Redis caching, event-driven messaging with AWS SNS and SQS, a ChromaDB RAG pipeline (in beta), migrated AngularJS modules to React, and wrote the CI/CD deployment scripts (S3 + CloudFront).";
  }

  if (/\b(content studio|course generator)\b/i.test(q)) {
    return "**AI Content Studio** is an AI course generator: the learner chooses how many hours to study, and the model builds a full course with matching depth. Naveen led it using the OpenAI and Gemini APIs, built the ChromaDB RAG pipeline behind content and question generation, and tuned prompts for output quality.";
  }

  if (/\bphoenix\b/i.test(q)) {
    return "**Phoenix** is a microservices-based e-commerce platform. Naveen worked mainly on the backend, building NestJS microservices for catalogue, cart, and checkout, integrated payment gateways, used BigQuery for log and subscription management, and deployed on GCP with Docker. He also did some Next.js frontend work.";
  }

  if (/\bbulletin\b/i.test(q)) {
    return "**Bulletin** is a real-time digital signage platform that manages 100,000+ lead and advertising screens, built on Node.js and Firebase. Naveen developed features, added Algolia search with faceted filters, and worked on migrating the frontend from AngularJS to Angular.";
  }

  if (/\b(side projects?|personal projects?|also built|clipboard|portfolio buddy|this (chat)?bot|how do you work)\b/i.test(q)) {
    return `Outside work, Naveen built **Portfolio Buddy** (this assistant: retrieval over a curated knowledge base with grounded Gemini answers and a local fallback) and **Clipboard History for Ubuntu**, a GNOME extension that adds Windows-style Super+V clipboard history. Both are on [GitHub](${contact.github}).`;
  }

  if (/\bprojects?\b/i.test(q)) {
    return PROJECTS_OVERVIEW;
  }

  // Employer
  if (/\b(soft suave|where (did|has|does) (he|naveen) work|which company|employer|current (company|organization|organisation))\b/i.test(q)) {
    return "Naveen works at **Soft Suave Technologies** in Chennai, an AI-enabled product engineering and IT services company, as a **Software Engineer** since September 2024. He is on-site with an EdTech client, owns the Career Services product, and mentors junior developers.";
  }

  // Contact details
  if (/\b(email|e-mail|mail)\b/i.test(q)) {
    return `Naveen's email address is ${md.email}.`;
  }

  if (/\b(resume|cv)\b/i.test(q) || (q.includes("download") && !q.includes("project"))) {
    return `You can view and download Naveen's resume here: ${md.resume}.`;
  }

  if (/\blinkedin\b/i.test(q)) {
    return `Naveen's LinkedIn profile: ${md.linkedin}.`;
  }

  if (/\b(github|repo|repositories)\b/i.test(q)) {
    return `Naveen's GitHub profile is [github.com/snk568](${contact.github}).`;
  }

  if (/\b(leetcode|hackerrank|problem solving|competitive programming|coding profile)\b/i.test(q)) {
    return `Naveen's coding profiles: [LeetCode](${contact.leetcode}) and [HackerRank](${contact.hackerrank}).`;
  }

  if (/\b(open to work|looking for|available|availability|hiring|roles?)\b/i.test(q)) {
    return /^(what|which)\b/.test(q)
      ? "Naveen is currently **open to opportunities**."
      : "Yes, Naveen is currently **open to opportunities**.";
  }

  if (/\b(contact|reach|touch|hire)\b/i.test(q)) {
    return `You can reach Naveen by email at ${md.email} or on ${md.linkedin}.`;
  }

  // Education
  if (/\b(educat\w*|college\w*|universit\w*|degree\w*|school\w*|bachelor\w*|graduat\w*|bargur|academic\w*|qualification\w*|cgpa|gpa|marks?|percentage)\b/i.test(q)) {
    if (/\b(school|hsc|sslc|10th|12th)\b/.test(q)) {
      return "Naveen's portfolio lists his engineering degree only: a **B.E. in Computer Science and Engineering** from Government College of Engineering, Bargur (2020 – 2024).";
    }
    return "Naveen holds a **B.E. in Computer Science and Engineering** from **Government College of Engineering, Bargur** (2020 – 2024), with a **CGPA of 8.77** (First Class with Distinction).";
  }

  // Location, languages, salary
  if (/\b(location|located|where does he live|where is he from|city|country|address|based in)\b/i.test(q)) {
    return "Naveen is based in **Chennai, Tamil Nadu, India**.";
  }

  if (/\b(speak|spoken|fluent in|mother tongue)\b/i.test(q) || (/\blanguages\b/.test(q) && !/programming|coding/.test(q))) {
    return "Naveen speaks **English**, **Tamil**, and **Kannada**.";
  }

  if (/\b(salary|compensation|ctc|package|pay)\b/i.test(q)) {
    return `Compensation isn't listed in the portfolio. Please discuss it with Naveen directly at ${md.email}.`;
  }

  if (/\b(philosophy|principles?|values)\b/i.test(q)) {
    return `Naveen's engineering philosophy: *"${portfolioData.philosophy}"* His principles are **Maintainability & Clean Code**, **Performance & Reliability**, and **Continuous Exploration**.`;
  }

  if (/\b(currently exploring|currently learning|learning|research)\b/i.test(q)) {
    return "Naveen is currently exploring **AI agents**, the **Model Context Protocol (MCP)**, **RAG**, **distributed systems**, and **cloud-native architectures**.";
  }

  // Specific technologies (only what the resume states)
  const techAnswers: Array<[RegExp, string]> = [
    [/\b(rag|chroma(db)?|vector)\b/, "Yes. Naveen built the ChromaDB RAG pipeline behind content and question generation in **AI Content Studio**, and a RAG pipeline for **Career Services** that is currently in beta."],
    [/\b(ai|llms?|openai|gemini|claude|prompt engineering|artificial intelligence|genai)\b/, "Yes. Naveen led the **AI course generator** in AI Content Studio using the OpenAI and Gemini APIs, built RAG pipelines on ChromaDB, and tunes prompts for output quality."],
    [/\b(sns|sqs|event[- ]driven|queues?|rabbitmq|message broker)\b/, "Yes. Naveen used **AWS SNS and SQS** for event-driven messaging and queue-based processing between services in Career Services. RabbitMQ is also part of his stack."],
    [/\b(redis|caching|cache)\b/, "Yes. Naveen added **Redis caching** to speed up API responses in the Career Services platform."],
    [/\b(websockets?|socket\.?io|real[- ]?time|notifications?|firebase|firestore)\b/, "Yes. Naveen added real-time notifications with **WebSockets, Socket.IO and Firebase** in Career Services, and worked on Bulletin, a real-time signage platform built on Node.js and Firebase."],
    [/\b(payments?|payment gateways?|checkout)\b/, "Yes. Naveen integrated **payment gateways and payment providers** into Phoenix's checkout flow."],
    [/\balgolia\b|\bsearch\b/, "Yes. Naveen added **Algolia search** with faceted filters across screen and content categories in Bulletin."],
    [/\bbigquery\b/, "Yes. Naveen used **BigQuery** for log and subscription management in Phoenix."],
    [/\bnest(\.?js)?\b|\bmicroservices?\b/, "Yes. Naveen built **NestJS microservices** for catalogue, cart, and checkout in Phoenix, deployed on GCP with Docker."],
    [/\bnext(\.?js)?\b/, "Yes. Naveen did **Next.js** frontend work on Phoenix, and this portfolio is built with Next.js."],
    [/\bangular(js)?\b/, "Yes. Naveen migrated legacy **AngularJS** modules to React in Career Services, and worked on migrating Bulletin's frontend from AngularJS to **Angular**."],
    [/\breact(\.js)?\b/, "Yes. Naveen builds the Career Services portals and dashboards in **React**, including migrating legacy AngularJS modules to React."],
    [/\bnode(\.?js)?\b|\bexpress(\.?js)?\b/, "Yes. **Node.js** is core to Naveen's backend work, including Career Services and Bulletin; Express.js is part of his stack too."],
    [/\btypescript\b/, "Yes. Naveen works in **TypeScript** across NestJS, Next.js and React."],
    [/\bpython\b|\bfastapi\b/, "Yes. **Python** and **FastAPI** are part of Naveen's stack."],
    [/\b(golang|go language|go programming)\b|\bin go\b|\bknow go\b/, "Yes. **Go** is one of the languages Naveen lists."],
    [/\bjava\b(?!script)/, "Yes. **Java** is one of the languages Naveen lists."],
    [/\bdocker\b|\bcontaineri[sz]\w*/, "Yes. Naveen deployed Phoenix's microservices on GCP with **Docker**."],
    [/\b(gcp|google cloud|cloud run)\b/, "Yes. Naveen deploys on **GCP** (Cloud Run, Artifact Registry, Pub/Sub, IAM); Phoenix ran on GCP with Docker."],
    [/\b(aws|s3|cloudfront|ec2)\b/, "Yes. Naveen uses **AWS**: SNS and SQS for messaging, and S3 + CloudFront for frontend assets in Career Services. EC2 is in his stack too."],
    [/\b(ci\/cd|cicd|deployment scripts?|pipelines?)\b/, "Yes. Naveen wrote the **CI/CD deployment scripts** for Career Services."],
    [/\b(mongo(db)?)\b/, "Yes. **MongoDB** is part of Naveen's stack and backs the Career Services platform."],
    [/\b(mysql|postgres(ql)?|sql)\b/, "Yes. Naveen's databases include **PostgreSQL** and **MySQL**, alongside MongoDB."],
    [/\bgraphql\b/, "Yes. **GraphQL** is part of Naveen's backend stack, alongside REST APIs."],
    [/\b(jest|unit tests?|testing)\b/, "Yes. Naveen writes unit tests with **Jest**."],
  ];
  for (const [pattern, answer] of techAnswers) {
    if (pattern.test(q)) return answer;
  }

  // Skill categories
  if (/\bfrontend\b/.test(q)) {
    return "**Frontend:** React, Next.js, Angular, AngularJS, Tailwind CSS, Material UI, shadcn/ui.";
  }
  if (/\bbackend\b/.test(q)) {
    return "**Backend:** Node.js, NestJS, Express.js, FastAPI, REST APIs, GraphQL, and payment gateway integration.";
  }
  if (/\bdatabases?\b/.test(q)) {
    return "**Databases & search:** MongoDB, PostgreSQL, MySQL, Redis, Firebase Firestore, BigQuery, Algolia.";
  }
  if (/\b(cloud|devops)\b/.test(q)) {
    return "**Cloud & DevOps:** GCP (Cloud Run, Artifact Registry, Pub/Sub, IAM), AWS (EC2, S3, CloudFront, SNS, SQS), Docker, CI/CD.";
  }
  if (/\b(skills?|tech stack|technologies|stack)\b/.test(q)) {
    return "**Naveen's stack:**\n- **Languages:** JavaScript, TypeScript, Python, Java, Go\n- **Backend:** Node.js, NestJS, Express.js, FastAPI, REST, GraphQL\n- **Frontend:** React, Next.js, Angular, Tailwind CSS\n- **Data:** MongoDB, PostgreSQL, MySQL, Redis, BigQuery, Algolia\n- **AI:** OpenAI, Gemini and Claude APIs, RAG, ChromaDB\n- **Cloud:** GCP, AWS, Docker, CI/CD";
  }

  // Technologies not in the portfolio (matched on the original text to keep its casing)
  const unlistedMatch = query.match(/\b(kubernetes|k8s|rust|ruby|rails|c#|csharp|\.net|dotnet|php|laravel|swift|kotlin|flutter|react native|salesforce|scala|elixir|haskell|vue|svelte)\b/i);
  if (unlistedMatch) {
    const tech = unlistedMatch[0];
    const name = tech === tech.toLowerCase() ? tech.charAt(0).toUpperCase() + tech.slice(1) : tech;
    return `Naveen hasn't highlighted **${name}** in his portfolio. He has strong computer science fundamentals and picks up new tools quickly.`;
  }

  if (/\b(intern|internship|internships|fresher)\b/.test(q)) {
    return "Naveen's portfolio covers his professional work at **Soft Suave Technologies** (September 2024 – present); internships aren't listed.";
  }

  if (/\b(who is naveen|about naveen|bio|summary|background|tell me about (him|naveen))\b/.test(q)) {
    return "Naveen Kumar Sivakumar is a full-stack **Software Engineer** with 2+ years of experience building and shipping production web applications with Node.js, NestJS, React, and Python, from REST APIs and event-driven services to real-time features and LLM-powered features with RAG. He owns work end to end and mentors junior developers.";
  }

  // Grounded fallback: only answer from a chunk when the question clearly points at it.
  const best = chunks[0];
  const keywords = tokenize(query).filter((token) => token.length > 3);
  const pointsAtBest =
    best !== undefined &&
    keywords.some((token) => best.tags.some((tag) => tag.includes(token)) || best.title.toLowerCase().includes(token));
  if (best && pointsAtBest) {
    // Split only where punctuation is followed by a space, so "Node.js" stays whole.
    return best.content.split(/(?<=[.!?])\s+/).slice(0, 2).join(" ");
  }

  return "I don't have that in Naveen's portfolio. I can tell you about his work at Soft Suave Technologies, his projects (Career Services, AI Content Studio, Phoenix, Bulletin), his skills, or how to contact him.";
}
