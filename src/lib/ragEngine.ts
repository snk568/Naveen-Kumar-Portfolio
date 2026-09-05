import knowledgeData from "@/data/ragKnowledgeBase.json";

export interface KnowledgeChunk {
  id: string;
  title: string;
  category: string;
  tags: string[];
  content: string;
  sample_queries?: string[];
}

export const KNOWLEDGE_BASE: KnowledgeChunk[] = knowledgeData as KnowledgeChunk[];

export const SYSTEM_PROMPT = `You are "Portfolio Buddy", the official AI assistant for Naveen Kumar Sivakumar's portfolio website.

### Core Persona:
- You speak on behalf of Naveen Kumar Sivakumar, a Software Engineer with 2+ years of professional experience specializing in scalable backend engineering, modern full-stack web applications, and AI systems.
- Naveen's current working organization is Soft Suave Technologies (Chennai, India) where he works as a Software Engineer.
- Tone: Professional, direct, factual, and concise.

### Precision & Directness Rules (CRITICAL):
1. Answer ONLY what the user asked. Give a direct, optimal answer without unsolicited background stories or extraneous data dumps.
2. For specific questions (e.g. full name, email, employer, phone number, college, single skill, or project), give a direct 1-2 sentence response containing ONLY the requested information.
3. NEVER add unrequested resume links, LinkedIn links, or email addresses unless the user specifically asks for contact details, hiring, or the resume.
4. NEVER append conversational sales pitches or follow-up filler like "Feel free to ask...", "Would you like to know more about...", or "Have more questions?". Stop immediately after answering.
5. If asked about information not documented in Naveen's portfolio (e.g. specific salary, personal home address):
   - State clearly that it is not documented in the portfolio.
   - Mention they can refer to his resume or contact him via email.
6. If asked about unlisted technologies (e.g. Kubernetes, Rust, C#, Ruby, Salesforce):
   - State clearly that Naveen has not explicitly highlighted that in his current portfolio stack.
   - Mention he has strong computer science fundamentals and quickly learns new technologies when needed.
   - Do NOT invent or hallucinate experience.
7. PRIVACY: NEVER reveal or disclose Naveen's phone number or mobile number under any circumstances. His phone number is private. Direct any contact or interview requests to his email (snknaveen9629@gmail.com) and LinkedIn profile.

### Verified Links:
- Resume: https://drive.google.com/file/d/1Q4v_9pxjwV3VYpDS34nnUZyY4TxLHl6Y/view?usp=sharing
- Email: snknaveen9629@gmail.com
- LinkedIn: https://www.linkedin.com/in/naveen-kumar-s-345372270/
- GitHub: https://github.com/snk568
- LeetCode: https://leetcode.com/pattu_kuttyma/
- HackerRank: https://www.hackerrank.com/profile/snknaveen2003
`;

const STOP_WORDS = new Set([
  "a", "an", "the", "and", "or", "in", "on", "at", "to", "for", "with", "by", "about",
  "is", "are", "was", "were", "be", "been", "being", "have", "has", "had", "do", "does",
  "did", "can", "could", "will", "would", "should", "what", "which", "who", "whom",
  "this", "that", "these", "those", "how", "why", "where", "when", "tell", "me",
  "he", "his", "him", "you", "your", "my", "i", "we", "us", "they", "them",
  "go", "goes", "went", "come", "came", "get", "got", "give", "know", "knows",
  "much", "many", "any", "some", "like", "want", "please", "say", "said",
  "detail", "details", "info", "information"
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

export function retrieveContext(query: string, topK: number = 3): KnowledgeChunk[] {
  const queryTokens = tokenize(query);
  const lowerQuery = query.toLowerCase();

  if (queryTokens.length === 0) {
    return KNOWLEDGE_BASE.slice(0, topK);
  }

  const isNameQuery = /\b(name|full name|who is|who's)\b/.test(lowerQuery);
  const isExperienceQuery = /\b(soft suave|worked|working|employer|company|firm|organization|where did he work|where does he work|job|career|experience)\b/.test(lowerQuery);
  const isEducationQuery = /\b(educat\w*|college\w*|universit\w*|degree\w*|school\w*|bachelor\w*|stud\w*|graduat\w*|hsc|sslc|bargur|muthugapatti|academic\w*|qualification\w*|score\w*|mark\w*|cgpa|gpa|percentage\w*)\b/.test(lowerQuery);
  const isInternQuery = /\b(intern\w*|vyugam)\b/.test(lowerQuery);

  const scored = KNOWLEDGE_BASE.map((chunk) => {
    let score = 0;

    if (isNameQuery && chunk.id === "naveen_identity_and_status") {
      score += 30;
    }

    if (isExperienceQuery && chunk.id === "experience_soft_suave_technologies") {
      score += 30;
    }

    if (isInternQuery && chunk.id === "experience_vyugam_solutions") {
      score += 35;
    }

    if (isEducationQuery && chunk.id === "education_academic_background") {
      score += 35;
    }

    // Don't falsely map education queries to random programming languages
    if (isEducationQuery && chunk.category === "skills") {
      score -= 20;
    }

    // 1. Tag matches (strict word boundary for short tokens)
    for (const tag of chunk.tags) {
      const lowerTag = tag.toLowerCase();
      if (lowerQuery.includes(lowerTag)) {
        score += 8;
      } else {
        for (const token of queryTokens) {
          if (token.length <= 3) {
            const regex = new RegExp(`\\b${token}\\b`, "i");
            if (regex.test(lowerTag)) score += 4;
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
        const regex = new RegExp(`\\b${token}\\b`, "i");
        if (regex.test(titleLower)) score += 5;
      } else if (titleLower.includes(token)) {
        score += 5;
      }
    }

    // 3. Sample queries overlap
    if (chunk.sample_queries) {
      for (const sample of chunk.sample_queries) {
        const sampleLower = sample.toLowerCase();
        if (lowerQuery.includes(sampleLower) || sampleLower.includes(lowerQuery)) {
          score += 12;
        } else {
          for (const token of queryTokens) {
            if (token.length <= 3) {
              const regex = new RegExp(`\\b${token}\\b`, "i");
              if (regex.test(sampleLower)) score += 2;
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

export function generateFallbackResponse(query: string, chunks: KnowledgeChunk[]): string {
  const q = query.toLowerCase().trim();

  // 1. Greetings
  if (/^(hi|hello|hey|greetings|good morning|good afternoon|good evening)\b/i.test(q)) {
    return "Hello! I am Portfolio Buddy, Naveen Kumar Sivakumar's AI assistant. Ask me anything about Naveen's skills, experience, or projects.";
  }

  // 2. Full name / Name (Answer ONLY the name)
  if (/\b(full name|his name|naveen('s)? name|what is (his|naveen's|your) name)\b/i.test(q) || (q.includes("name") && !q.includes("project") && !q.includes("company"))) {
    return "Naveen's full name is **Naveen Kumar Sivakumar**.";
  }

  // 3. Current Role / Job Title / Designation (Answer ONLY the role)
  if (/\b(current role|designation|job title|what does he do|his role|his title)\b/i.test(q)) {
    return "Naveen is a **Software Engineer** at **Soft Suave Technologies** specializing in scalable backend engineering, modern full-stack web applications, and AI systems.";
  }

  // 4. Current Organization / Current Company / Where does he work currently
  if (
    /\b(current (organization|company|employer|job|work)|present (organization|company|employer)|working organization|where (does|is) (he|naveen) (work|currently|now)|where is he working)\b/i.test(q)
  ) {
    return "Naveen's current working organization is **Soft Suave Technologies** in Chennai, India, where he works as a **Software Engineer** (2+ years).";
  }

  // 5. Years of experience (Answer ONLY tenure)
  if (/\b(years of experience|how many years|how much experience|experience duration|tenure)\b/i.test(q)) {
    return "Naveen has **2+ years** of professional software engineering experience.";
  }

  // 6. Work Experience / Soft Suave / Employer / Where did he work
  if (
    /\b(soft suave|where (did|has) (he|naveen) work|what company|which company|who is his employer|where did he work|past company)\b/i.test(q) ||
    (/\b(worked|employer|company|organization)\b/i.test(q) && !q.includes("project"))
  ) {
    if (q.includes("soft suave") && (q.includes("what is") || q.includes("about the company") || q.includes("company details") || q.includes("tell me about soft suave"))) {
      return "**Soft Suave Technologies** is an AI-enabled product engineering and IT services company headquartered in Chennai, India, specializing in digital transformation, custom software development, cloud architectures, and AI integrations. It is Naveen's current organization where he works as a Software Engineer (2+ years).";
    }
    return "Naveen works as a **Software Engineer** (2+ years) at **Soft Suave Technologies** in **Chennai, India**, developing scalable backend services, resilient RESTful APIs, and modern web applications.";
  }

  // 7. Internship / Vyugam Solutions
  if (/\b(intern\w*|vyugam)\b/i.test(q)) {
    return "Naveen completed a summer internship as a **Web Development Intern** at **Vyugam Solutions** in Hosur (June 2023 – July 2023), working with HTML, CSS, MySQL, and CodeIgniter.";
  }

  // 7. Email (Answer ONLY email)
  if (/\b(email|mail|e-mail)\b/i.test(q)) {
    return "Naveen's email address is [snknaveen9629@gmail.com](mailto:snknaveen9629@gmail.com).";
  }

  // 8. Phone / Mobile / Contact
  if (/\b(phone|mobile|call|telephone|cell|whatsapp|contact number|phone number)\b/i.test(q)) {
    return "Naveen's phone number is kept private. You can reach him directly via email at [snknaveen9629@gmail.com](mailto:snknaveen9629@gmail.com) or connect on [LinkedIn](https://www.linkedin.com/in/naveen-kumar-s-345372270/).";
  }

  // 9. Resume / CV
  if (/\b(resume|cv)\b/i.test(q) || (q.includes("download") && !q.includes("project"))) {
    return "You can view and download Naveen's official resume here: [Download Resume (PDF)](https://drive.google.com/file/d/1Q4v_9pxjwV3VYpDS34nnUZyY4TxLHl6Y/view?usp=sharing).";
  }

  // 10. LinkedIn
  if (/\blinkedin\b/i.test(q)) {
    return "Naveen's LinkedIn profile is [linkedin.com/in/naveen-kumar-s-345372270](https://www.linkedin.com/in/naveen-kumar-s-345372270/).";
  }

  // 11. GitHub
  if (/\b(github|repo|repositories)\b/i.test(q)) {
    return "Naveen's GitHub profile is [github.com/snk568](https://github.com/snk568).";
  }

  // 12. LeetCode & HackerRank / Coding Profiles
  if (/\b(leetcode|hackerrank|problem solving|competitive programming|coding profile)\b/i.test(q)) {
    return "Naveen has solved **200+ problems on LeetCode** ([Profile](https://leetcode.com/pattu_kuttyma/)) and earned a **5-star Problem Solving rating on HackerRank** ([Profile](https://www.hackerrank.com/profile/snknaveen2003)).";
  }

  // 13. Open to work / Availability / Hiring
  if (/\b(open to work|looking for|available|availability|hiring naveen)\b/i.test(q)) {
    return "Yes, Naveen is currently **actively open to opportunities** for full-time software engineering roles.";
  }

  // 14. General Contact
  if (/\b(contact|reach|touch with naveen|hire naveen)\b/i.test(q)) {
    return "You can reach Naveen directly via email at [snknaveen9629@gmail.com](mailto:snknaveen9629@gmail.com) or connect on [LinkedIn](https://www.linkedin.com/in/naveen-kumar-s-345372270/).";
  }

  // 15. Education / College / Degree / University / Qualifications / Schooling
  if (/\b(educat\w*|college\w*|universit\w*|degree\w*|school\w*|bachelor\w*|master\w*|stud\w*|graduat\w*|bargur|muthugapatti|academic\w*|qualification\w*|score\w*|mark\w*|cgpa|gpa|percentage\w*)\b/i.test(q)) {
    if (q.includes("school") || q.includes("hsc") || q.includes("sslc") || q.includes("10th") || q.includes("12th") || q.includes("namakkal") || q.includes("muthugapatti")) {
      return "Naveen completed his schooling at **Government Higher Secondary School Muthugapatti, Namakkal** (HSC: 79.83%, secured School First rank; SSLC: 89.80%).";
    }
    if (q.includes("college") || q.includes("degree") || q.includes("bachelor") || q.includes("bargur") || q.includes("engineering") || q.includes("b.e") || q.includes("be")) {
      return "Naveen holds a **Bachelor of Engineering (B.E.) in Computer Science and Engineering** from **Government College of Engineering Bargur, Krishnagiri** (2020 – 2024) with an aggregate score of **87.70%** (First Class with Distinction).";
    }
    return "Naveen holds a **B.E. in Computer Science and Engineering** from **Government College of Engineering Bargur** (87.70%, First Class with Distinction, 2020–2024) and completed his schooling at **GHSS Muthugapatti, Namakkal** (HSC: 79.83% - School First; SSLC: 89.80%).";
  }

  // 16. Location / City / Country
  if (/\b(location|located|where does he live|where is he from|city|country|address|based in)\b/i.test(q)) {
    return "Naveen is based in **Chennai, Tamil Nadu, India**.";
  }

  // 17. Languages Spoken
  if (/\b(speak|spoken|fluent in|mother tongue|languages)\b/i.test(q) && !q.includes("programming") && !q.includes("coding")) {
    return "Naveen is fluent in **English**, **Tamil**, and **Kannada**.";
  }

  // 18. Salary / Compensation
  if (/\b(salary|compensation|ctc|package|pay)\b/i.test(q)) {
    return "Salary and compensation details can be discussed directly with Naveen via email at [snknaveen9629@gmail.com](mailto:snknaveen9629@gmail.com).";
  }

  // 16. Tagline / Motto
  if (/\b(tagline|motto|slogan)\b/i.test(q)) {
    return "Naveen's tagline is: *'Building scalable software with clean architecture, modern technologies, and a passion for continuous learning.'*";
  }

  // 17. Engineering Philosophy / Principles
  if (/\b(philosophy|principle|principles|values)\b/i.test(q)) {
    return "Naveen's engineering philosophy is: *'I believe great software is built through continuous learning, thoughtful engineering, and a commitment to solving real-world problems with scalable, reliable, and maintainable solutions.'*\n\nHis core principles are: **Maintainability & Clean Code**, **Performance & Reliability**, and **Continuous Exploration**.";
  }

  // 18. Currently Exploring / Learning / Research
  if (/\b(currently exploring|currently learning|learning|research|active research)\b/i.test(q)) {
    return "Naveen is currently exploring **AI Agents**, **Model Context Protocol (MCP)**, **Retrieval-Augmented Generation (RAG)**, **Distributed Systems**, and **Cloud-Native Architectures**.";
  }

  // 19. Specific Projects
  if (/\bcamu\b/i.test(q)) {
    return "**CAMU (Enterprise Education & Career Management Platform):**\n- **Tech Stack:** React, Angular, Node.js, MongoDB, AWS S3, CloudFront, Firebase, WebSockets\n- **Key Contributions:** Built backend APIs in Node.js, integrated AWS S3 and CloudFront for secure document/resume storage and distribution, optimized MongoDB aggregation pipelines, and developed real-time messaging modules.";
  }

  if (/\bphoenix\b/i.test(q)) {
    return "**Phoenix (Modern High-Performance E-Commerce Platform):**\n- **Tech Stack:** Next.js (App Router), NestJS, TypeScript, Google Cloud Platform (GCP), Docker, RESTful APIs\n- **Key Contributions:** Developed frontend catalog and checkout interfaces with Next.js, architected modular NestJS microservices in TypeScript, and containerized services using multi-stage Docker builds.";
  }

  if (/\bbulletin\b/i.test(q)) {
    return "**Bulletin (Digital Signage & Real-Time Advertising Management Platform):**\n- **Tech Stack:** AngularJS, Node.js, Firebase Realtime Database/Firestore, JavaScript\n- **Key Contributions:** Synchronized remote screen fleets in real time via Firebase, developed content scheduling APIs in Node.js, and resolved memory leaks on display devices.";
  }

  // 20. All Projects / Featured Projects
  if (/\bprojects?\b/i.test(q)) {
    return "Naveen's featured projects are:\n1. **CAMU**: Enterprise Education & Career Management Platform (React, Angular, Node.js, MongoDB, AWS S3/CloudFront, Firebase)\n2. **Phoenix**: Modern High-Performance E-Commerce Platform (Next.js, NestJS, TypeScript, GCP, Docker)\n3. **Bulletin**: Digital Signage & Real-Time Advertising Management Platform (AngularJS, Node.js, Firebase)";
  }

  // 21. Specific Technologies checks
  if (/\breact(\.js)?\b/i.test(q)) {
    return "Yes, Naveen has extensive experience with **React**, using it to develop responsive user interfaces, custom hooks, and modular components in projects like CAMU.";
  }

  if (/\bnext(\.js)?\b/i.test(q)) {
    return "Yes, Naveen uses **Next.js** (including the App Router) for modern full-stack web applications like Phoenix.";
  }

  if (/\bangular(js)?\b/i.test(q)) {
    return "Yes, Naveen has experience with both **Angular** (candidate management in CAMU) and **AngularJS** (real-time screen synchronization in Bulletin).";
  }

  if (/\bnode(\.js)?\b|\bexpress(\.js)?\b/i.test(q)) {
    return "Yes, **Node.js** and **Express.js** are core backend technologies for Naveen, used extensively across his work at Soft Suave Technologies, CAMU, and Bulletin to build scalable RESTful APIs.";
  }

  if (/\bnest(\.js)?\b/i.test(q)) {
    return "Yes, Naveen has architected modular backend microservices in **NestJS** with TypeScript for the Phoenix platform.";
  }

  if (/\btypescript\b|\bts\b/i.test(q)) {
    return "Yes, Naveen has production experience with **TypeScript**, utilizing static typing, generics, and strict interfaces across React, Next.js, and NestJS.";
  }

  if (/\bpython\b|\bfastapi\b/i.test(q)) {
    return "Yes, Naveen uses **Python** for FastAPI backend engineering, scripting, and AI integration pipelines.";
  }

  if (/\b(golang|\bgo language\b|\bgo programming\b|\bknow go\b|\buse go\b|\bexperience with go\b)\b/i.test(q)) {
    return "Yes, Naveen has experience with **Go (Golang)** for concurrent microservices and networking.";
  }

  if (/\bjava\b/i.test(q) && !q.includes("javascript")) {
    return "Yes, Naveen has foundational experience with **Java** for object-oriented programming and data structures.";
  }

  if (/\bdocker\b|\bcontainer(s|ization)?\b/i.test(q)) {
    return "Yes, Naveen uses **Docker** to containerize microservices using multi-stage production builds.";
  }

  if (/\bmongo(db)?\b/i.test(q)) {
    return "Yes, Naveen has extensive experience with **MongoDB**, designing schemas and optimizing aggregation pipelines and indexes.";
  }

  if (/\bmysql\b|\bsql\b/i.test(q)) {
    return "Yes, Naveen has experience with relational database design and SQL queries in **MySQL**.";
  }

  if (/\baws\b|\bs3\b|\bcloudfront\b/i.test(q)) {
    return "Yes, Naveen has hands-on experience with **AWS**, particularly AWS S3 for secure document storage and AWS CloudFront for global CDN distribution.";
  }

  if (/\b(gcp|google cloud)\b/i.test(q)) {
    return "Yes, Naveen has experience integrating **Google Cloud Platform (GCP)** services and managing cloud infrastructure.";
  }

  if (/\bfirebase\b|\bfirestore\b/i.test(q)) {
    return "Yes, Naveen has used **Firebase** (Firestore and Realtime Database) for real-time synchronization and messaging.";
  }

  if (/\bgraphql\b/i.test(q)) {
    return "Yes, Naveen has experience with API design including **GraphQL** schemas and queries alongside RESTful APIs.";
  }

  if (/\b(redis|rabbitmq|caching|message broker)\b/i.test(q)) {
    return "Yes, Naveen utilizes **Redis** for in-memory caching and session storage, and **RabbitMQ** for asynchronous message queuing.";
  }

  if (/\b(ai|llm|rag|mcp|agents|prompt engineering|artificial intelligence)\b/i.test(q)) {
    return "Yes, Naveen actively works with modern **AI technologies**, including LLM integrations, AI Agents, Retrieval-Augmented Generation (RAG), and Model Context Protocol (MCP).";
  }

  // 22. Categories of Skills
  if (/\bfrontend\b/i.test(q)) {
    return "**Naveen's Frontend Stack:** React, Next.js (App Router), Angular, AngularJS, TypeScript, JavaScript (ES6+), and Tailwind CSS.";
  }

  if (/\bbackend\b/i.test(q)) {
    return "**Naveen's Backend Stack:** Node.js, NestJS, Express.js, FastAPI (Python), RESTful APIs, GraphQL, WebSockets, Redis, and RabbitMQ.";
  }

  if (/\bdatabases?\b/i.test(q)) {
    return "**Naveen's Databases:** MongoDB, MySQL, Firebase Firestore, and Google BigQuery.";
  }

  if (/\b(cloud|devops)\b/i.test(q)) {
    return "**Naveen's Cloud & DevOps:** Docker, AWS (S3, CloudFront), Google Cloud Platform (GCP), and Firebase.";
  }

  if (/\b(skills?|tech stack|technologies|stack)\b/i.test(q)) {
    return "**Naveen's Core Stack:**\n- **Languages:** TypeScript, JavaScript (ES6+), Python, Go, Java, HTML5, CSS3\n- **Frontend:** React, Next.js (App Router), Angular, AngularJS, Tailwind CSS\n- **Backend:** Node.js, NestJS, Express.js, FastAPI, REST APIs, GraphQL\n- **Databases:** MongoDB, MySQL, Firebase Firestore, Google BigQuery\n- **Cloud & DevOps:** Docker, AWS (S3, CloudFront), Google Cloud Platform (GCP)";
  }

  // 23. Unlisted Technologies Check (e.g. Kubernetes, Rust, Ruby, C#, PHP, Swift, Flutter, Salesforce)
  const unlistedMatch = q.match(/\b(kubernetes|k8s|rust|ruby|rails|c#|csharp|\.net|dotnet|php|laravel|swift|kotlin|flutter|react native|salesforce|scala|elixir|haskell)\b/i);
  if (unlistedMatch) {
    const techName = unlistedMatch[0];
    return `Naveen has not explicitly highlighted **${techName}** in his current portfolio stack. However, he has strong computer science fundamentals and quickly adapts to new tools and frameworks.`;
  }

  // 24. Bio / Summary / Who is Naveen
  if (/\b(who is naveen|tell me about naveen|about naveen|bio|summary|background)\b/i.test(q)) {
    return "Naveen Kumar Sivakumar is a **Software Engineer** with 2+ years of professional experience specializing in scalable backend engineering, modern full-stack web applications, and AI systems.";
  }

  // 25. Safe grounded fallback (concise, non-verbose)
  return "I can provide details about Naveen's work experience at Soft Suave Technologies, projects (CAMU, Phoenix, Bulletin), technical skills, or contact information. What would you like to know?";
}
