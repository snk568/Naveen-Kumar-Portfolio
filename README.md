# Naveen Kumar Sivakumar: Portfolio

Personal site of a full-stack software engineer: experience, projects, skills, an interactive 3D figure of the
systems I build on, and **Portfolio Buddy**, a small RAG assistant that answers questions about my work.

**Live:** https://naveenkumars-portfolio.vercel.app

## Stack

- **Next.js 16** (App Router, React 19, TypeScript), **Tailwind CSS 4**
- **three.js + React Three Fiber** for the hero figure, lazy-loaded on desktop only, with an SVG fallback
- **Gemini** for chat answers, streamed over server-sent events, with a rule-based fallback when no key is set
- **Resend** for the contact form
- Deployed on **Vercel**

## Editing content

Everything on the page comes from one file: [`src/data/portfolioData.ts`](src/data/portfolioData.ts)
(name, summary, experience, projects, skills, links, resume URL, and the nodes of the hero figure).
[`professional-details.md`](professional-details.md) is the readable copy; keep the two in sync.

The chatbot's knowledge lives in [`src/data/ragKnowledgeBase.json`](src/data/ragKnowledgeBase.json). Links in it are
written as `{{resumeUrl}}`, `{{email}}`, `{{linkedin}}` and so on, and are filled in from `portfolioData` at runtime,
so updating the resume link in one place updates the site and the chatbot together.

## The hero figure

`src/lib/systemLayout.ts` places each system from `portfolioData.systemMap` on an isometric grid. The same layout
drives two renderers:

- `src/components/figure/SystemDiagramSvg.tsx`: a static SVG, server-rendered. It is the first paint everywhere,
  and the figure itself on small screens, with reduced motion, or without WebGL.
- `src/components/figure/SystemScene.tsx`: the three.js version, loaded with `next/dynamic` only when the figure is
  on screen and the browser is idle. It pauses when scrolled away.

Labels are real buttons, so the figure works with a keyboard and screen readers.

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build
```

### Environment variables (all optional)

| Variable | Used for | Without it |
| --- | --- | --- |
| `GEMINI_API_KEY` | Portfolio Buddy answers | Rule-based answers from the same knowledge base |
| `RESEND_API_KEY` | Sending contact-form email | Messages are logged to the server console |
| `CONTACT_EMAIL` | Where contact-form email goes | Falls back to the email in `portfolioData` |

## Optional: ChromaDB experiments

`scripts/` and `docs/` hold a Python setup for trying the same knowledge base with ChromaDB
(`docs/rag-setup-guide.md`). The site doesn't need it.
